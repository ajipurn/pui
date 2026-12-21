// Builds pui, tags a commit that adds the built dist/ on top of HEAD as `v<version>`, and pushes the tag.
// The shadcn CLI reads registry.json from the tag, and package managers install its dist/. main never carries dist/.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = join(import.meta.dirname, "..");

function run(cmd, args, env) {
  const result = spawnSync(cmd, args, { cwd: repo, encoding: "utf8", env: { ...process.env, ...env } });
  if (result.status !== 0) {
    console.error(`${cmd} ${args.join(" ")} failed\n${result.stdout ?? ""}${result.stderr ?? ""}`);
    process.exit(1);
  }
  return result.stdout.trim();
}

const { version } = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"));
const tag = `v${version}`;

if (run("git", ["status", "--porcelain"])) {
  console.error("Commit or discard local changes first: the release must match a commit.");
  process.exit(1);
}
if (run("git", ["tag", "--list", tag]) || run("git", ["ls-remote", "--tags", "origin", `refs/tags/${tag}`])) {
  console.error(`${tag} already exists. Bump "version" in package.json first.`);
  process.exit(1);
}

run("node", ["scripts/registry.mjs", "--check"]);
run("bun", ["run", "build"]);

// Stage HEAD's tree plus dist/ in a throwaway index, leaving the real index alone.
const indexDir = mkdtempSync(join(tmpdir(), "pui-release-"));
const index = { GIT_INDEX_FILE: join(indexDir, "index") };
run("git", ["read-tree", "HEAD"], index);
run("git", ["add", "--force", "dist"], index);
const tree = run("git", ["write-tree"], index);
rmSync(indexDir, { recursive: true, force: true });

const commit = run("git", ["commit-tree", tree, "-p", "HEAD", "-m", `Release ${tag}`]);
// Push first: a push that fails then leaves no local tag to block the next try.
run("git", ["push", "origin", `${commit}:refs/tags/${tag}`]);
run("git", ["tag", tag, commit]);

console.log(`Released ${tag}. Add an entry to an app with:\n  npx shadcn@latest add ajipurn/pui/button#${tag}`);
