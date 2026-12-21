// Builds the docs site, serves the build and measures it, so a redesign can be compared with the tree before it.
//   node scripts/measure-docs.mjs --out <dir> [--shots] [--perf] [--only key,key] [--site <built dir>]
// --shots writes <dir>/shots/<key>-<light|dark>.png for every entry.
// --perf writes <dir>/perf.json: transferred bytes and paint timings of a cold load, and per-entry navigation timings.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";
import { build, preview } from "vite";

const { values: args } = parseArgs({
  options: {
    out: { type: "string" },
    shots: { type: "boolean", default: false },
    perf: { type: "boolean", default: false },
    only: { type: "string" },
    rounds: { type: "string", default: "3" },
    site: { type: "string" },
  },
});
if (!args.out || (!args.shots && !args.perf)) {
  console.error("usage: node scripts/measure-docs.mjs --out <dir> [--shots] [--perf] [--only key,key]");
  process.exit(2);
}

// --site measures an existing build (for example the tree before a change) instead of building this one.
const site = args.site ?? join(args.out, "site");
await mkdir(args.out, { recursive: true });
if (!args.site) await build({ logLevel: "warn", build: { outDir: site, emptyOutDir: true } });
const server = await preview({ build: { outDir: site }, preview: { host: "127.0.0.1", port: 0, open: false } });
const url = server.resolvedUrls.local[0];
// Hardware WebGL: headless Chromium otherwise renders shaders in software, which turns a GPU demo into CPU blocking
// that no reader's browser has.
const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

async function waitForDemo(page, key) {
  await page.waitForFunction((key) => document.querySelector(".doc-lead code")?.textContent === "ajipurn/pui/" + key
    || (key === "theme" && document.querySelector('[aria-label="Live preview"]')), key);
  await page.locator(key === "theme" ? '[aria-label="Live preview"]' : "#preview .stage-frame > *").first().waitFor();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(url);
  await waitForDemo(page, "theme");
  const all = await page.$$eval('nav[aria-label="Components"] a[href^="#"]', (links) => links.map((a) => a.hash.slice(1)));
  const keys = args.only ? args.only.split(",") : all;
  console.log(`${keys.length} entries at ${url}`);

  if (args.shots) {
    const dir = join(args.out, "shots");
    await mkdir(dir, { recursive: true });
    for (const scheme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      for (const key of keys) {
        await page.goto(url + "#" + key);
        await waitForDemo(page, key);
        await page.waitForTimeout(400);
        await page.screenshot({ path: join(dir, `${key}-${scheme}.png`) });
      }
    }
    console.log(`shots: ${keys.length * 2} in ${dir}`);
  }

  if (args.perf) {
    const rounds = Number(args.rounds);
    const cold = [];
    for (let i = 0; i < rounds; i++) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const fresh = await context.newPage();
      let bytes = { js: 0, css: 0, font: 0, other: 0 };
      fresh.on("response", async (response) => {
        const type = response.request().resourceType();
        const size = (await response.body().catch(() => Buffer.alloc(0))).length;
        const bucket = type === "script" ? "js" : type === "stylesheet" ? "css" : type === "font" ? "font" : "other";
        bytes[bucket] += size;
      });
      await fresh.goto(url + "#button", { waitUntil: "networkidle" });
      await waitForDemo(fresh, "button");
      const paint = await fresh.evaluate(() => new Promise((resolve) => {
        let lcp = 0;
        new PerformanceObserver((list) => { for (const entry of list.getEntries()) lcp = entry.startTime; })
          .observe({ type: "largest-contentful-paint", buffered: true });
        setTimeout(() => {
          const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
          const cls = performance.getEntriesByType("layout-shift").reduce((sum, entry) => sum + (entry.hadRecentInput ? 0 : entry.value), 0);
          resolve({ fcp, lcp, cls });
        }, 300);
      }));
      cold.push({ ...paint, ...bytes });
      await context.close();
    }

    // Navigate between entries the way a reader does, and time each until the demo has painted.
    const nav = {};
    await page.evaluate(() => {
      window.__long = 0;
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) window.__long += entry.duration - 50; })
        .observe({ type: "longtask", buffered: false });
    });
    for (let round = 0; round < rounds; round++) {
      for (const key of keys) {
        const start = await page.evaluate((key) => { window.__long = 0; const t = performance.now(); location.hash = key; return t; }, key);
        await waitForDemo(page, key);
        const [end, long] = await page.evaluate(() => [performance.now(), window.__long]);
        (nav[key] ??= []).push({ ms: end - start, blocking: long });
      }
    }
    const perEntry = Object.fromEntries(Object.entries(nav).map(([key, runs]) => [key, {
      ms: Math.round(median(runs.map((r) => r.ms))),
      blocking: Math.round(median(runs.map((r) => r.blocking))),
    }]));
    const summary = {
      cold: Object.fromEntries(Object.keys(cold[0]).map((k) => [k, Math.round(median(cold.map((c) => c[k])) * 1000) / 1000])),
      navigation: {
        entries: keys.length,
        medianMs: median(Object.values(perEntry).map((e) => e.ms)),
        totalBlockingMs: Object.values(perEntry).reduce((sum, e) => sum + e.blocking, 0),
        slowest: Object.entries(perEntry).sort((a, b) => b[1].ms - a[1].ms).slice(0, 8),
      },
      errors,
      perEntry,
    };
    await writeFile(join(args.out, "perf.json"), JSON.stringify(summary, null, 2));
    console.log(JSON.stringify({ cold: summary.cold, navigation: { ...summary.navigation, slowest: undefined }, errors }, null, 2));
  }
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
