// Checks that every pui entry is reusable: it takes its data from props and builds on pui's own components.
//   no-sample-data   no file under src/components/pui holds sample data (sample*.ts, data.ts, *-data.ts, *-sample.ts);
//                    sample data lives in src/demos and reaches the entry through props.
//   no-demo-import   no file under src/components/pui imports from src/demos.
//   no-private-copy  no entry keeps its own copy of another pui component (blocks/agent-run/button.tsx); it imports
//                    that component instead, for example `../../button/button`.
// Usage: node scripts/check-reusable.mjs [entry,entry]   Prints one line per violation; exits non-zero if any.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const repo = join(import.meta.dirname, "..");
const root = join(repo, "src/components/pui");
const only = process.argv[2]?.split(",");

const entryDirs = (dir) =>
  readdirSync(join(root, dir))
    .filter((name) => !["lib", "blocks", "screens"].includes(name) && statSync(join(root, dir, name)).isDirectory())
    .map((name) => ({ name, dir: join(root, dir, name) }));
const entries = [...entryDirs(""), ...entryDirs("blocks"), ...entryDirs("screens")];
// Only top-level components can be copied privately: blocks and screens are never building blocks of each other.
const componentNames = new Set(entryDirs("").map((entry) => entry.name));

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

const sampleFile = /^(sample[\w-]*|data|[\w-]+-data|[\w-]+-sample)\.tsx?$/;
const demoImport = /from\s+["'](?:@\/demos\/|(?:\.\.\/)+demos\/)/;

const violations = [];
for (const entry of entries) {
  if (only && !only.includes(entry.name)) continue;
  for (const path of files(entry.dir)) {
    const name = path.slice(path.lastIndexOf("/") + 1);
    const where = relative(repo, path);
    if (sampleFile.test(name)) violations.push([entry.name, "no-sample-data", `${where}: move the sample data to src/demos and pass it in through props`]);
    const base = name.replace(/\.(tsx|ts|module\.css)$/, "");
    if (base !== entry.name && componentNames.has(base) && /\.tsx$/.test(name))
      violations.push([entry.name, "no-private-copy", `${where}: import pui's ${base} (src/components/pui/${base}) instead of a private copy`]);
    if (/\.tsx?$/.test(name) && demoImport.test(readFileSync(path, "utf8")))
      violations.push([entry.name, "no-demo-import", `${where}: an entry must not import from src/demos`]);
  }
}

for (const [entry, rule, message] of violations) console.log(`${rule.padEnd(16)} ${entry.padEnd(22)} ${message}`);
const affected = new Set(violations.map(([entry]) => entry)).size;
console.log(violations.length ? `\n${violations.length} violations in ${affected} entries` : "every entry is reusable");
process.exit(violations.length ? 1 : 0);
