// Packs pui, installs the tarball into a throwaway React app that imports every
// entry by its subpath, then checks that the app typechecks, builds, and ships
// every entry's CSS. Prints one line per entry and exits non-zero on any failure.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = join(import.meta.dirname, "..");
const work = mkdtempSync(join(tmpdir(), "pui-verify-"));
const app = join(work, "app");

function run(cmd, args, cwd) {
  const started = performance.now();
  return new Promise((resolve) => {
    let output = "";
    const child = spawn(cmd, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    for (const stream of [child.stdout, child.stderr]) stream.setEncoding("utf8").on("data", (text) => { output += text; });
    child.on("error", (error) => resolve({ ok: false, output: output + error }));
    child.on("close", (status) => {
      console.log(`      ${[cmd.split("/").at(-1), args[0]].join(" ")} took ${((performance.now() - started) / 1000).toFixed(1)}s`);
      resolve({ ok: status === 0, output });
    });
  });
}

async function mustRun(step, cmd, args, cwd) {
  const result = await run(cmd, args, cwd);
  if (!result.ok) {
    console.error(`FAIL  ${step}\n${result.output}\nwork dir kept at ${work}`);
    process.exit(1);
  }
}

// Every class selector in a stylesheet, read from rule preludes only so that
// values such as data URIs never count.
/** Whether an entry's source folder holds a stylesheet, so its CSS must reach the consumer. */
function hasOwnStyles(name) {
  for (const root of ["", "blocks", "screens"]) {
    try {
      return readdirSync(join(repo, "src/components/pui", root, name)).some((file) => file.endsWith(".css"));
    } catch {}
  }
  return true;
}

function classSelectors(css) {
  const classes = new Set();
  for (const [, prelude] of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{};]*)\{/g)) {
    if (prelude.trim().startsWith("@")) continue;
    for (const [, name] of prelude.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) classes.add(name);
  }
  return [...classes];
}

function namedExports(js) {
  const block = js.match(/export\s*\{([^}]*)\}\s*;?\s*$/)?.[1] ?? "";
  return block
    .split(",")
    .map((part) => part.trim().split(/\s+as\s+/).at(-1))
    .filter(Boolean);
}

function pascalCase(name) {
  return name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
}

// 1. Pack while the app installs React and the toolchain pui is built with. prepack runs the library build, so the
// tarball is always fresh.
const packDir = join(work, "pack");
mkdirSync(packDir);
const tools = JSON.parse(readFileSync(join(repo, "package.json"), "utf8")).devDependencies;
const toolSpecs = ["@types/react", "@types/react-dom", "typescript", "vite", "@vitejs/plugin-react"].map(
  (name) => `${name}@${tools[name]}`,
);
mkdirSync(join(app, "src"), { recursive: true });
writeFileSync(join(app, "package.json"), JSON.stringify({ name: "pui-consumer", private: true, type: "module" }));
// motion is a peer (^14 || ^15); PUI_VERIFY_MOTION=14 checks the package against the older major an app may pin.
const motion = `motion@${process.env.PUI_VERIFY_MOTION ?? "15"}`;
console.log(`consumer app installs ${motion}`);
const npmInstall = ["install", "--no-audit", "--no-fund"];
await Promise.all([
  mustRun("npm pack", "npm", ["pack", "--pack-destination", packDir], repo),
  mustRun("npm install", "npm", [...npmInstall, "react@19", "react-dom@19", motion, ...toolSpecs], app),
]);

// 2. Add the tarball to the app.
const tarball = join(packDir, readdirSync(packDir).find((file) => file.endsWith(".tgz")));
await mustRun("npm install pui", "npm", [...npmInstall, tarball], app);

// 3. Import a named export from each entry and check any default export as well.
const dist = join(app, "node_modules", "pui", "dist");
const entries = readdirSync(dist)
  .filter((file) => file.endsWith(".js"))
  .map((file) => {
    const name = file.slice(0, -".js".length);
    const exports = namedExports(readFileSync(join(dist, file), "utf8"));
    const binding =
      exports.find((e) => e === pascalCase(name)) ?? exports.find((e) => /^[A-Z][a-z]/.test(e)) ?? exports[0];
    return { name, binding, hasDefault: exports.includes("default") };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const imports = entries
  .filter((entry) => entry.binding)
  .flatMap(({ name, binding, hasDefault }) => [binding, ...(hasDefault && binding !== "default" ? ["default"] : [])]
    .map((symbol) => ({ name, symbol })))
  .map(({ name, symbol }, i) => `import { ${symbol} as e${i} } from "pui/${name}";`);
writeFileSync(
  join(app, "src", "main.tsx"),
  `import "pui/base.css";\n${imports.join("\n")}\n\nconsole.log([${imports.map((_, i) => `e${i}`).join(", ")}]);\n`,
);
writeFileSync(
  join(app, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      target: "ES2022",
      lib: ["ES2022", "DOM", "DOM.Iterable"],
      module: "ESNext",
      moduleResolution: "bundler",
      jsx: "react-jsx",
      strict: true,
      noEmit: true,
      skipLibCheck: false,
    },
    include: ["src"],
  }),
);
writeFileSync(
  join(app, "vite.config.js"),
  `import react from "@vitejs/plugin-react";\nimport { defineConfig } from "vite";\n\nexport default defineConfig({ plugins: [react()] });\n`,
);
writeFileSync(
  join(app, "index.html"),
  `<!doctype html>\n<html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n`,
);

// 4. Typecheck and build like a consumer would. Neither reads what the other writes, so they run together.
const bin = (name) => join(app, "node_modules", ".bin", name);
const [tsc] = await Promise.all([
  run(bin("tsc"), ["--noEmit", "-p", "."], app),
  mustRun("vite build", bin("vite"), ["build"], app),
]);

const assets = join(app, "dist", "assets");
const bundledCss = readdirSync(assets)
  .filter((file) => file.endsWith(".css"))
  .map((file) => readFileSync(join(assets, file), "utf8"))
  .join("\n");
const bundledClasses = new Set(Array.from(bundledCss.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g), ([, name]) => name));
const baseClasses = new Set(classSelectors(readFileSync(join(dist, "base.css"), "utf8")));

// 5. Every entry's CSS must reach the consumer's bundle.
let failed = !tsc.ok || entries.length === 0;
if (entries.length === 0) console.log("FAIL  the package has no dist/*.js entries");
const width = Math.max(...entries.map((e) => e.name.length));
for (const { name, binding } of entries) {
  const label = `${name.padEnd(width)}  ${(binding ?? "-").padEnd(22)}`;
  if (!binding) {
    failed = true;
    console.log(`FAIL  ${label}  no named export to import`);
    continue;
  }
  // base.css is in the bundle too, so its theme classes (.dark, .light) prove nothing here.
  let classes;
  try {
    classes = classSelectors(readFileSync(join(dist, `${name}.css`), "utf8")).filter((cls) => !baseClasses.has(cls));
  } catch {
    classes = [];
  }
  const missing = classes.filter((cls) => !bundledClasses.has(cls));
  if (classes.length === 0 && !hasOwnStyles(name)) {
    // A logic-only entry, such as a context provider, ships no stylesheet of its own.
    console.log(`ok    ${label}  no styles of its own`);
  } else if (classes.length === 0) {
    failed = true;
    console.log(`FAIL  ${label}  no CSS file with class selectors in the package`);
  } else if (missing.length > 0) {
    failed = true;
    console.log(`FAIL  ${label}  CSS missing from consumer bundle (${missing.length}/${classes.length} classes, e.g. .${missing[0]})`);
  } else {
    console.log(`ok    ${label}  css ${classes.length}/${classes.length} classes`);
  }
}

const baseOk = bundledCss.includes(":root[data-theme=");
failed ||= !baseOk;
console.log(`${baseOk ? "ok  " : "FAIL"}  ${"base.css".padEnd(width)}  ${baseOk ? "in consumer bundle" : "missing from consumer bundle"}`);
console.log(`${tsc.ok ? "ok  " : "FAIL"}  tsc --noEmit (moduleResolution bundler, strict)${tsc.ok ? "" : `\n${tsc.output}`}`);
console.log(`ok    vite build`);

if (failed) {
  console.log(`\npackage verification FAILED (${entries.length} entries). Work dir kept at ${work}`);
  process.exit(1);
}
rmSync(work, { recursive: true, force: true });
console.log(`\npackage verification passed (${entries.length} entries)`);
