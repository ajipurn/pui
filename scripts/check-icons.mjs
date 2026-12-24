// Opens every catalog page and lists each Tabler icon (svg.tabler-icon) a screen reader would meet unnamed: not
// aria-hidden itself or through an ancestor, and with no aria-label, aria-labelledby or <title>. Tabler icons are not
// hidden by default, so a decorative one needs aria-hidden="true" where it renders.
// --plant adds one unnamed Tabler-classed svg to the first page and expects the check to report it.
// Usage: node scripts/check-icons.mjs [--plant] [key...]   Exits 1 when it finds any, or when the plant goes unseen.
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const args = process.argv.slice(2);
const plant = args.includes("--plant");
const only = args.filter((a) => !a.startsWith("--"));
const catalog = readFileSync("src/catalog.ts", "utf8");
const keys = only.length ? only : [...catalog.matchAll(/^\s+"?([a-z0-9-]+)"?: \{ kind: "/gm)].map((m) => m[1]);

const server = await createServer({ cacheDir: "node_modules/.vite-check-icons", server: { host: "127.0.0.1", port: 0 }, logLevel: "error" });
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const errors = [];
// Most of a visit is waiting for the page to settle, so several tabs share the list. Each takes the next key when free.
const TABS = 8;
const queue = [...keys.entries()];
const results = [];

async function visitPages() {
  const page = await browser.newPage({ viewport: { width: 1366, height: 940 } });
  page.on("pageerror", (e) => errors.push(e.message));
  for (let next = queue.shift(); next; next = queue.shift()) {
    const [i, key] = next;
    // Vite bundles every dependency before it answers the first request.
    await page.goto(`${url}#${key}`, { timeout: 120000 });
    await page.waitForFunction((key) => document.querySelector(".doc-lead code")?.textContent === `ajipurn/pui/${key}`
      || (key === "theme" && document.querySelector('[aria-label="Live preview"]')), key, { timeout: 30000 });
    // The preview and its examples load lazily, so a busy machine can reach the timer below before they are on the page.
    await page.waitForFunction(() => [...document.querySelectorAll(".stage-frame")].every((frame) => frame.childElementCount > 0),
      null, { timeout: 30000 });
    await page.waitForTimeout(700);
    if (plant && i === 0) await page.evaluate(() => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "tabler-icon tabler-icon-planted");
      document.querySelector("#preview")?.append(svg);
    });
    results[i] = await page.evaluate(() => {
      const all = [...document.querySelectorAll("svg.tabler-icon")];
      const unnamed = all.filter((svg) => !svg.closest('[aria-hidden="true"]') && !svg.getAttribute("aria-label")
        && !svg.getAttribute("aria-labelledby") && !svg.querySelector("title"));
      return { count: all.length, unnamed: unnamed.map((svg) => {
        const cls = [...svg.classList].find((c) => c.startsWith("tabler-icon-")) ?? "?";
        const host = svg.closest("[class]")?.parentElement?.closest("[class]");
        return `${cls} in ${host ? host.className.toString().split(" ")[0] : "?"}`;
      }) };
    });
  }
}
await Promise.all(Array.from({ length: Math.min(TABS, keys.length) }, visitPages));

let found = 0;
let icons = 0;
for (const [i, result] of results.entries()) {
  icons += result.count;
  for (const u of new Set(result.unnamed)) console.log(`${keys[i]}: ${u}`);
  found += result.unnamed.length;
}
await browser.close();
await server.close();
console.log(`${keys.length} pages, ${icons} Tabler icons, ${found} unnamed and not hidden${errors.length ? `, ${errors.length} page errors` : ""}`);
for (const e of [...new Set(errors)].slice(0, 5)) console.log(`  page error: ${e}`);
if (plant) {
  const seen = found > 0;
  console.log(seen ? "planted icon reported" : "PLANTED ICON MISSED");
  process.exit(seen ? 0 : 1);
}
process.exit(found ? 1 : 0);
