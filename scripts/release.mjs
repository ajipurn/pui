// Builds pui, tags a commit that adds the built dist/ on top of HEAD as `v<version>`,
// publishes that build to npm, then pushes the tag. main never carries dist/.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = join(import.meta.dirname, "..");

function attempt(cmd, args, env) {
  const result = spawnSync(cmd, args, { cwd: repo, encoding: "utf8", env: { ...process.env, ...env } });
  return { ok: result.status === 0, stdout: (result.stdout ?? "").trim(), stderr: result.stderr ?? "" };
}

function run(cmd, args, env) {
  const result = attempt(cmd, args, env);
  if (!result.ok) {
    console.error(`${cmd} ${args.join(" ")} failed\n${result.stdout}${result.stderr}`);
    process.exit(1);
  }
  return result.stdout;
}

const { name, version } = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"));
const tag = `v${version}`;

if (run("git", ["status", "--porcelain"])) {
  console.error("Commit or discard local changes first: the release must match a commit.");
  process.exit(1);
}
if (run("git", ["tag", "--list", tag]) || run("git", ["ls-remote", "--tags", "origin", `refs/tags/${tag}`])) {
  console.error(`${tag} already exists. Bump "version" in package.json first.`);
  process.exit(1);
}
if (!attempt("npm", ["whoami"]).ok) {
  console.error("Log in to npm first: npm login");
  process.exit(1);
}
if (attempt("npm", ["view", `${name}@${version}`, "version"]).stdout === version) {
  console.error(`${name}@${version} is already on npm. Bump "version" in package.json first.`);
  process.exit(1);
}

run("bun", ["run", "build"]);

// Stage HEAD's tree plus dist/ in a throwaway index, leaving the real index alone.
const indexDir = mkdtempSync(join(tmpdir(), "pui-release-"));
const index = { GIT_INDEX_FILE: join(indexDir, "index") };
run("git", ["read-tree", "HEAD"], index);
run("git", ["add", "--force", "dist"], index);
const tree = run("git", ["write-tree"], index);
rmSync(indexDir, { recursive: true, force: true });

const commit = run("git", ["commit-tree", tree, "-p", "HEAD", "-m", `Release ${tag}`]);
run("git", ["tag", tag, commit]);

// The tree is clean and dist/ was just built, so skip prepack's second build. stdio is
// inherited so npm's two-factor prompt or browser link reaches the terminal.
const publish = spawnSync("npm", ["publish", "--ignore-scripts"], { cwd: repo, stdio: "inherit" });
if (publish.status !== 0) {
  run("git", ["tag", "-d", tag]);
  console.error(`npm publish failed. Deleted the local ${tag} tag; nothing was pushed.`);
  process.exit(1);
}

if (!attempt("git", ["push", "origin", `refs/tags/${tag}`]).ok) {
  console.error(`Published ${name}@${version} to npm, but pushing ${tag} failed. Push it with:\n  git push origin refs/tags/${tag}`);
  process.exit(1);
}

console.log(`Released ${tag}. Install it in an app with:\n  bun add ${name}@${version}`);
