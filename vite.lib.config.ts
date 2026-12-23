import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const componentsDir = "src/components/pui";
const componentRoots = ["", "blocks", "screens"];

// An entry is every folder under a root whose `<folder>/<folder>.tsx` exists.
// `path` is relative to componentsDir, without extension.
type Entry = { name: string; path: string };

function discoverEntries(): Entry[] {
  const pathByName = new Map<string, string>();
  for (const root of componentRoots) {
    for (const dir of readdirSync(join(componentsDir, root), { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      const path = posix.join(root, dir.name, dir.name);
      if (!existsSync(join(componentsDir, `${path}.tsx`))) continue;
      const taken = pathByName.get(dir.name);
      if (taken) {
        throw new Error(`Two component folders are named "${dir.name}" (${taken}, ${path}). Entry names must be unique.`);
      }
      pathByName.set(dir.name, path);
    }
  }
  return [...pathByName].map(([name, path]) => ({ name, path }));
}

// Vite's lib mode writes each entry's CSS to its own file but leaves it to the
// consumer to load. Importing it from the entry makes the styles come along.
function importOwnCss(): Plugin {
  return {
    name: "pui:import-own-css",
    enforce: "post",
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== "chunk") continue;
        const dir = posix.dirname(chunk.fileName);
        const imports = [...(chunk.viteMetadata?.importedCss ?? [])].map((css) => {
          const rel = posix.relative(dir, css);
          return `import "${rel.startsWith(".") ? rel : `./${rel}`}";\n`;
        });
        chunk.code = imports.join("") + chunk.code;
      }
    },
  };
}

// The optional base stylesheet, and a flat `<name>.d.ts` per entry that points
// at the declarations tsc writes to dist/types (see tsconfig.lib.json).
function emitPackageFiles(entries: Entry[]): Plugin {
  return {
    name: "pui:package-files",
    generateBundle(_options, bundle) {
      this.emitFile({ type: "asset", fileName: "base.css", source: readFileSync("src/base.css", "utf8") });
      for (const { name, path } of entries) {
        const chunk = bundle[`${name}.js`];
        if (chunk?.type !== "chunk") this.error(`Missing entry chunk for ${name}`);
        // A wildcard only forwards named exports. Match the actual JS entry for default imports.
        let source = `export * from "./types/${path}";\n`;
        if (chunk.exports.includes("default")) source += `export { default } from "./types/${path}";\n`;
        this.emitFile({ type: "asset", fileName: `${name}.d.ts`, source });
      }
    },
  };
}

const entries = discoverEntries();
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const externals = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})];

export default defineConfig({
  plugins: [react(), importOwnCss(), emitPackageFiles(entries)],
  build: {
    lib: {
      entry: Object.fromEntries(entries.map(({ name, path }) => [name, join(componentsDir, `${path}.tsx`)])),
      formats: ["es"],
      fileName: (_format, name) => `${name}.js`,
    },
    cssCodeSplit: true,
    // public/ holds the gallery's files.
    copyPublicDir: false,
    rollupOptions: {
      // React and every runtime dependency stay imports, so the app installs them once.
      external: (id) => externals.some((name) => id === name || id.startsWith(`${name}/`)),
      // Code shared by entries (such as the motion tokens) goes in a subfolder, so every .js file at the top
      // of dist stays an import path.
      output: { chunkFileNames: "chunks/[name]-[hash].js" },
    },
  },
});
