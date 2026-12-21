// Installs every registry item into a throwaway React app with the shadcn CLI, then checks that the copied
// source typechecks and builds there. The app is stricter than pui itself: it has the newest TypeScript and
// Vite, the ES2017 target of a new Next.js app, and the "pure" CSS modules that Next.js enforces.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const SHADCN = "shadcn@4.24.1";
const repo = join(import.meta.dirname, "..");
const work = mkdtempSync(join(tmpdir(), "pui-registry-"));
const app = join(work, "app");

function step(label, cmd, args, cwd) {
  const result = spawnSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  if (result.status !== 0) {
    console.error(`FAIL  ${label}\n${result.stdout ?? ""}${result.stderr ?? ""}${result.error ?? ""}\nwork dir kept at ${work}`);
    process.exit(1);
  }
  console.log(`ok    ${label}`);
}

const write = (path, content) => {
  mkdirSync(dirname(join(app, path)), { recursive: true });
  writeFileSync(join(app, path), typeof content === "string" ? content : JSON.stringify(content, null, 2));
};

step("registry.json is up to date", "node", ["scripts/registry.mjs", "--check"], repo);
const { items } = JSON.parse(readFileSync(join(repo, "registry.json"), "utf8"));
step("shadcn accepts registry.json", "npx", ["-y", SHADCN, "registry", "validate", "./registry.json"], repo);
step("shadcn reads every file", "npx", ["-y", SHADCN, "build", "registry.json", "-o", join(work, "items")], repo);

write("package.json", {
  name: "pui-consumer",
  private: true,
  type: "module",
  dependencies: { react: "^19.0.0", "react-dom": "^19.0.0" },
  devDependencies: {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^6.0.0",
    lightningcss: "^1.30.0",
    typescript: "^7.0.0",
    vite: "^8.0.0",
  },
});
write("components.json", {
  $schema: "https://ui.shadcn.com/schema.json",
  style: "new-york",
  rsc: true,
  tsx: true,
  tailwind: { config: "", css: "src/index.css", baseColor: "neutral", cssVariables: true },
  aliases: { components: "@/components", ui: "@/components/ui", lib: "@/lib", utils: "@/lib/utils", hooks: "@/hooks" },
});
write("tsconfig.json", {
  compilerOptions: {
    target: "ES2017",
    lib: ["ESNext", "DOM", "DOM.Iterable"],
    module: "ESNext",
    moduleResolution: "bundler",
    jsx: "react-jsx",
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    verbatimModuleSyntax: true,
    erasableSyntaxOnly: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noFallthroughCasesInSwitch: true,
    types: ["vite/client"],
    paths: { "@/*": ["./src/*"] },
  },
  include: ["src"],
});
write(
  "vite.config.js",
  `import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  css: { transformer: "lightningcss", lightningcss: { cssModules: { pure: true } } },
});
`,
);
write("src/index.css", "");
write("index.html", `<!doctype html>\n<html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n`);

step(`shadcn installs ${items.length} items`, "npx", ["-y", SHADCN, "add", "-y", ...items.map(({ name }) => join(work, "items", `${name}.json`))], app);

const installed = (file) => file.target.replace("@components/", "components/");
const missing = [...new Set(items.flatMap((item) => item.files.map(installed)))].filter((path) => !existsSync(join(app, "src", path)));
if (missing.length) {
  console.error(`FAIL  not installed: ${missing.join(", ")}\nwork dir kept at ${work}`);
  process.exit(1);
}

const modules = items
  .map(({ name, files }) => files.find(({ path }) => path.endsWith(`/${name}/${name}.tsx`)))
  .filter(Boolean)
  .map((file) => installed(file).replace(/\.tsx$/, ""));
write(
  "src/main.tsx",
  `import "@/components/pui/base.css";\n${modules.map((path, i) => `import * as e${i} from "@/${path}";`).join("\n")}\n\nconsole.log([${modules.map((_, i) => `e${i}`).join(", ")}]);\n`,
);
step(`tsc accepts ${modules.length} entries`, join(app, "node_modules/.bin/tsc"), ["--noEmit", "-p", "."], app);
step("vite build", join(app, "node_modules/.bin/vite"), ["build"], app);
rmSync(work, { recursive: true, force: true });
