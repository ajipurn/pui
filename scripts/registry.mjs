// Writes registry.json, which lets the shadcn CLI install any entry straight from this GitHub repo:
//   npx shadcn@latest add ajipurn/pui/<name>
// Every item lists all the files its entry reaches, shared ones included, so it needs no other item and a
// pinned address (ajipurn/pui/button#v0.5.7) never mixes files from two versions.
// Usage: node scripts/registry.mjs          rewrite registry.json
//        node scripts/registry.mjs --check  exit 1 when registry.json is out of date
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, posix } from "node:path";
import ts from "typescript";

const repo = join(import.meta.dirname, "..");
const root = "src/components/pui";
const read = (path) => readFileSync(join(repo, path), "utf8");
const pkg = JSON.parse(read("package.json"));

const entries = ["", "blocks", "screens"].flatMap((group) =>
  readdirSync(join(repo, root, group), { withFileTypes: true })
    .filter((dir) => dir.isDirectory() && existsSync(join(repo, root, group, dir.name, `${dir.name}.tsx`)))
    .map((dir) => ({ name: dir.name, group, path: posix.join(root, group, dir.name, `${dir.name}.tsx`) })),
);

const labels = new Map([...read("src/catalog.ts").matchAll(/^\s+"([a-z0-9-]+)": \{ kind: "[a-z]+", label: "([^"]+)"/gm)].map(([, key, label]) => [key, label]));
const summaries = new Map([...read("src/reference.ts").matchAll(/^\s+"?([a-z0-9-]+)"?: "([^"]+\.)",$/gm)].map(([, key, summary]) => [key, summary]));
if (!labels.size || !summaries.size) throw new Error("Could not read the labels from src/catalog.ts or the summaries from src/reference.ts; update the patterns in scripts/registry.mjs.");

/** What a script imports, or what a stylesheet composes from or imports. */
const specifiers = (path, source) =>
  path.endsWith(".css")
    ? [...source.matchAll(/(?:composes:[^;]*\bfrom|@import)\s+"([^"]+)"/g)].map((match) => match[1])
    : ts.preProcessFile(source).importedFiles.map((imported) => imported.fileName);

function resolve(from, specifier) {
  const base = posix.join(dirname(from), specifier);
  const path = [base, `${base}.ts`, `${base}.tsx`].find((candidate) => extname(candidate) && existsSync(join(repo, candidate)));
  if (!path?.startsWith(`${root}/`)) throw new Error(`${from} imports "${specifier}", which is not a file under ${root}`);
  return path;
}

function dependency(from, specifier) {
  const name = specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
  if (name === "react" || name === "react-dom") return null;
  const range = pkg.dependencies[name] ?? (pkg.peerDependencies[name] && pkg.devDependencies[name]);
  if (!range) throw new Error(`${from} imports "${name}", which package.json does not list as a dependency`);
  return `${name}@${range}`;
}

const fileType = { ".tsx": "registry:component", ".ts": "registry:lib" };
const file = (path, target) => ({ path, type: fileType[extname(path)] ?? "registry:file", target: `@components/pui/${target}` });

function item({ name, group, path }) {
  const files = new Set([path]);
  const dependencies = new Set();
  let borrowed = false;
  // A Set visits members added while it is being walked, so this follows the whole import graph.
  for (const current of files) {
    const source = read(current);
    borrowed ||= /\bMIT\b/.test(source);
    for (const specifier of specifiers(current, source)) {
      if (specifier.startsWith(".")) files.add(resolve(current, specifier));
      else dependencies.add(dependency(current, specifier));
    }
  }
  dependencies.delete(null);
  return {
    name,
    type: group ? "registry:block" : "registry:ui",
    title: labels.get(name) ?? name.replace(/-/g, " ").replace(/^./, (letter) => letter.toUpperCase()),
    ...(summaries.has(name) && { description: summaries.get(name) }),
    dependencies: [...dependencies].sort(),
    files: [
      ...[...files].sort().map((path) => file(path, path.slice(root.length + 1))),
      // Borrowed code names its MIT licence in a comment, which the CLI may strip. The licence asks for its notice in every copy.
      ...(borrowed ? [file("THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.md")] : []),
    ],
  };
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "pui",
  homepage: pkg.homepage,
  items: [
    {
      name: "base",
      type: "registry:ui",
      title: "Base styles",
      description: "Set the page's color scheme, font stack and box sizing.",
      files: [file("src/base.css", "base.css")],
    },
    ...entries.map(item).sort((a, b) => a.name.localeCompare(b.name)),
  ],
};

const next = `${JSON.stringify(registry, null, 2)}\n`;
if (process.argv.includes("--check")) {
  if (!existsSync(join(repo, "registry.json")) || read("registry.json") !== next) {
    console.error("registry.json is out of date. Run: bun run registry");
    process.exit(1);
  }
  console.log(`registry.json is up to date (${registry.items.length} items).`);
} else {
  writeFileSync(join(repo, "registry.json"), next);
  console.log(`Wrote registry.json (${registry.items.length} items).`);
}
