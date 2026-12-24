import { strict as assert } from "node:assert";
import axe from "axe-core";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import { checkControls } from "./check-controls.mjs";
import { checkRadius } from "./check-radius.mjs";
import { checkMotion } from "./check-motion.mjs";
import { checkBlocks } from "./check-blocks.mjs";
import { checkVirtualization } from "./check-virtualization.mjs";
import { checkSDK } from "./check-sdk.mjs";
import { checkFilters } from "./check-filters.mjs";
import { checkTables } from "./check-tables.mjs";
import { checkAiChat, checkAiChatExamples } from "./check-ai-chat.mjs";
import { checkTeamMembers } from "./check-team-members.mjs";

const option = (name) => process.argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const graphite = { Light: "oklch(0.255 0.008 264)", Dark: "oklch(0.93 0.004 264)" };
const desktop = { width: 1366, height: 940 };
const phone = { width: 320, height: 720 };
// Mounting a catalog preview is not timing sensitive, so several tabs share the list.
const TABS = 4;

// Each part opens its own page and sets the studio up itself, so parts run in any order and on any shard.
// The seconds are what a part takes on a CI runner. They only balance the shards: a stale one costs time, not coverage.
const PARTS = [
  { name: "studio", seconds: 8, run: checkStudio },
  { name: "radius", seconds: 4, run: checkRadius },
  { name: "filters", seconds: 25, run: checkFilters },
  { name: "data", seconds: 10, run: async (t) => { await checkVirtualization(t); await checkTables(t); } },
  { name: "blocks", seconds: 11, run: checkBlocks },
  { name: "motion", seconds: 15, run: checkMotion },
  { name: "theme", seconds: 10, run: checkTheme },
  { name: "controls", seconds: 22, run: async (t) => { await customise(t); await checkControls(t); } },
  { name: "ai-chat", seconds: 16, viewport: phone, run: async (t) => { await customise(t); await checkAiChat(t); } },
  { name: "ai-chat-examples", seconds: 17, viewport: phone,
    run: async (t) => { await customise(t); await checkAiChatExamples(t); } },
  { name: "team-members", seconds: 6, viewport: phone, run: async (t) => { await customise(t); await checkTeamMembers(t); } },
  { name: "reduced-motion", seconds: 12, viewport: phone,
    run: async (t) => { await customise(t); await checkMotion({ ...t, reduced: true }); } },
  // With the theme on "system", the OS preference alone must hold every sample still.
  { name: "system-reduced-motion", seconds: 12, viewport: phone, reducedMotion: "reduce",
    run: async (t) => { await t.role("button", "Dark").click(); await checkMotion({ ...t, reduced: true }); } },
  { name: "responsive", seconds: 8, reducedMotion: "reduce", run: checkResponsive },
  ...(process.argv.includes("--catalog")
    ? [{ name: "catalog", seconds: 15, viewport: { width: 1440, height: 920 }, reducedMotion: "reduce", run: checkCatalog }] : []),
];

// Longest part first, each to the shard with the least work so far.
function selectParts(shard) {
  if (!shard) return PARTS;
  const [index, total] = shard.split("/").map(Number);
  assert.ok(index >= 1 && index <= total && total <= PARTS.length, `--shard=${shard}: want i/n with n up to ${PARTS.length}`);
  const shards = Array.from({ length: total }, () => ({ seconds: 0, parts: [] }));
  for (const part of PARTS.toSorted((a, b) => b.seconds - a.seconds)) {
    const lightest = shards.reduce((a, b) => (b.seconds < a.seconds ? b : a));
    lightest.parts.push(part);
    lightest.seconds += part.seconds;
  }
  return shards[index - 1].parts;
}
const parts = selectParts(option("shard"));

// Run against the working tree. Each run gets a private port and an empty browser profile.
// A separate dependency cache keeps a running `bun run dev` from serving chunks this run optimized.
const server = await createServer({
  cacheDir: "node_modules/.vite-check-ui",
  server: { host: "127.0.0.1", port: 0, open: false },
});
let browser;
let url;
try {
  await server.listen();
  url = server.resolvedUrls.local[0];
  browser = await chromium.launch();
  for (const { name, run, viewport = desktop, reducedMotion } of parts) {
    const started = performance.now();
    const t = await openPage({ viewport, reducedMotion });
    await run(t);
    assert.deepEqual(t.errors, []);
    await t.page.context().close();
    console.log(`      ${name} took ${((performance.now() - started) / 1000).toFixed(1)}s`);
  }
} finally {
  await browser?.close();
  await server.close();
}

/** A page of its own on the Theme Studio, with the locators and helpers the parts share. */
async function openPage(options) {
  const context = await browser.newContext({ colorScheme: "light", ...options });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // The first visit to a page waits for Vite to transform its modules, which is slow on a CI runner.
  page.setDefaultTimeout(30000);
  const role = (role, name) => page.getByRole(role, { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  const height = async (locator) => (await locator.boundingBox()).height;
  const css = (locator, property) => locator.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), property);
  const studio = role("region", "Live preview");
  const input = role("textbox", "Project name");
  const select = role("combobox", "Visibility");
  const review = role("button", "Review project");
  const scale = role("slider", "Scale");
  const report = role("region", "Usage report");
  const list = page.getByRole("listbox");
  const go = async (key) => {
    await page.goto(url + "#" + key);
    await page.waitForFunction((key) => document.querySelector(".doc-lead code")?.textContent === "ajipurn/pui/" + key, key);
    await page.locator("#preview .stage-frame > *").first().waitFor();
  };
  // Wait for finite entrances to settle before measuring bounds or checking contrast.
  async function settle(scope) {
    await page.locator(scope).evaluate(async (node) => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await Promise.all(node.getAnimations({ subtree: true })
        .filter((animation) => animation.effect.getComputedTiming().endTime <= 500)
        .map((animation) => animation.finished.catch(() => {})));
    });
  }
  async function checkAccessibility(scope) {
    await settle(scope);
    const issues = await page.evaluate(async (scope) => {
      // Earlier steps can leave the page scrolled so the scope sits under the sticky top bar, where axe would judge
      // hidden targets. Bring an in-page scope's top just below the bar first; portals and dialogs stay where they are.
      const node = document.querySelector(scope);
      const before = scrollY;
      const under = node && document.querySelector(".shell")?.contains(node) ? node.getBoundingClientRect().top - 80 : 0;
      if (under < 0) scrollBy(0, under);
      const { violations } = await window.axe.run(scope, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      });
      if (under < 0) scrollTo(scrollX, before);
      return violations.map(({ id, nodes }) => [id, nodes.length, nodes[0].target, nodes[0].failureSummary]);
    }, scope);
    assert.deepEqual(issues, [], "Accessibility check failed for " + scope + ": " + JSON.stringify(issues));
  }

  // Vite bundles every dependency before it answers the first request.
  await page.goto(url, { timeout: 120000 });
  await page.addScriptTag({ content: axe.source });
  await input.waitFor();
  return { page, options, errors, role, press, height, css, studio, input, select, review, scale, report, list, go, settle, checkAccessibility, graphite };
}

/** The settings most parts run under: every one off its default, so a control that ignores the theme shows. */
async function customise({ page, role }) {
  await page.setViewportSize(desktop);
  await role("radio", "none").check();
  await role("radio", "jade").check();
  await role("switch", "Reduce motion").click();
  await role("button", "Dark").click();
}

async function checkStudio({ page, role, css, height, settle, checkAccessibility, studio, input, select, review, scale, report }) {
  // Every token is rem-based: a shell that changes the root size moves the whole library off the 4px grid.
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize), "16px");
  assert.equal(await studio.getAttribute("data-pui-accent"), "graphite");
  assert.ok(await role("radio", "graphite").isChecked());
  assert.equal(await css(review, "background-color"), graphite.Light);
  await checkAccessibility("main");
  await page.evaluate(() => document.fonts.ready);
  for (const [scheme, gray] of Object.entries(graphite)) {
    await role("button", scheme).click();
    await page.waitForFunction((scheme) => document.documentElement.classList.contains(scheme), scheme.toLowerCase());
    await page.waitForFunction((gray) => getComputedStyle(document.querySelector('button[type="submit"]')).backgroundColor
      === gray, gray);
    const accent = await css(review, "background-color");
    assert.equal(await css(input, "caret-color"), accent);
    assert.equal(await css(role("checkbox", "Add a README"), "background-color"), accent);
    assert.equal(await css(role("switch", "Email updates"), "background-color"), accent);
    await checkAccessibility("main");
    if (process.argv.includes("--screenshots")) {
      await page.mouse.move(0, 0);
      await page.screenshot({ path: ".github/assets/gallery-" + scheme.toLowerCase() + ".png", animations: "disabled" });
    }
  }
  await role("button", "System").click();
  for (const preset of ["blue", "jade", "amber", "rose", "iris"]) {
    await role("radio", preset).check();
    await settle("main");
    const accent = await css(review, "background-color");
    assert.equal(await css(input, "caret-color"), accent);
    assert.ok((await css(scale, "background-image")).includes(accent));
  }
  assert.equal(await studio.getAttribute("data-pui-accent"), "iris");
  for (const [key, density, factor, adjustment] of [
    [null, "default", 1, 0], ["Home", "compact", .8, -4], ["End", "comfortable", 1.2, 4],
  ]) {
    await role("radio", density).check();
    if (key) await scale.press(key);
    for (const item of [input, select, review]) assert.ok(Math.abs(await height(item) - (40 + adjustment) * factor) < .05);
    for (const control of [select, review]) {
      const { width, height, offset, stroke } = await control.evaluate((node) => {
        const svg = node.querySelector("svg");
        const icon = svg.getBoundingClientRect();
        const box = node.getBoundingClientRect();
        return {
          width: icon.width, height: icon.height, stroke: parseFloat(getComputedStyle(svg).strokeWidth),
          offset: (icon.top + icon.bottom - box.top - box.bottom) / 2,
        };
      });
      assert.ok(Math.abs(width - 16 * factor) < .05 && Math.abs(height - width) < .05, density + " icon size");
      assert.ok(Math.abs(offset) < .1, density + " icon alignment");
      assert.equal(stroke, 2);
    }
    const label = input.locator('xpath=ancestor::*[@data-slot="field"][1]').locator('[data-slot="label"]');
    for (const [element, size, weight, leading] of [
      [label, 13, 500, 1.5], [input, 14, 400, "normal"], [select, 14, 400, "normal"], [review, 14, 600, "normal"],
    ]) {
      const [fontSize, fontWeight, lineHeight] = await element.evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.fontSize, style.fontWeight, style.lineHeight];
      });
      const near = (value, expected) => Math.abs(parseFloat(value) - expected) < .05;
      const lineHeightMatches = leading === "normal" ? lineHeight === leading : near(lineHeight, size * factor * leading);
      assert.ok(near(fontSize, size * factor) && near(fontWeight, weight) && lineHeightMatches, density + " " + element + " typography " + [fontSize, fontWeight, lineHeight]);
    }
    const spacing = await input.evaluate((el) => {
      const field = el.closest('[data-slot="field"]');
      const group = field.parentElement;
      return [getComputedStyle(field).rowGap, getComputedStyle(group).rowGap, getComputedStyle(group).paddingInlineStart].map(parseFloat);
    });
    const expected = [6 + adjustment / 2, 16 + adjustment, 20 + adjustment];
    assert.ok(spacing.every((n, i) => Math.abs(n - expected[i] * factor) < .05), density + " spacing " + spacing);
  }
  await role("button", "Reset").click();
  assert.equal(await studio.getAttribute("data-pui-accent"), "graphite");
  assert.ok(await role("radio", "graphite").isChecked());
  console.log("ok    Graphite defaults in light and dark, accent override and reset");
  await role("button", "Usage").click();
  await report.waitFor();
  await checkAccessibility("main");
  if (process.argv.includes("--screenshots")) {
    await page.mouse.move(0, 0);
    await report.screenshot({ path: ".github/assets/usage-light.png", animations: "disabled" });
  }
  const requests = report.locator("tbody tr td:nth-child(2)").first();
  const before = await requests.innerText();
  await role("combobox", "Region").click();
  await role("option", "Jakarta").click();
  assert.notEqual(await requests.innerText(), before);
  await role("button", "Next page").click();
  await report.getByText("5–7 of 7 days").waitFor();
  await role("button", "Requests").click();
  await report.getByText("1–4 of 7 days").waitFor();
  await report.getByRole("button", { name: /^Usage period/ }).click();
  await role("button", "Last 30 days").click();
  await role("button", "Apply").click();
  await report.getByText("1–4 of 30 days").waitFor();
  console.log("ok    usage report region, dates, cross-page sorting and pagination");
}

async function checkTheme(t) {
  const { page, role, press, css, height, settle, go, checkAccessibility, studio, input, select, review, list } = t;
  await settle('[aria-label="Live preview"]');
  for (const item of [input, select, review]) assert.equal(await height(item), 40);
  const projectForm = role("form", "Project preview");
  for (const [preset, corner, surface] of [
    ["small", 4, 14], ["medium", 8, 18], ["large", 12, 22], ["full", 9999, 22], ["none", 0, 0],
  ]) {
    await role("radio", preset).check();
    for (const item of [input, select, review]) assert.equal(await css(item, "border-top-left-radius"), corner + "px");
    assert.equal(await css(projectForm, "border-top-left-radius"), surface + "px");
  }
  await customise(t);
  assert.equal(await css(studio, "color-scheme"), "dark");
  await checkAccessibility("main");
  await input.fill(" ");
  assert.equal(await input.getAttribute("aria-invalid"), "true");
  assert.equal(await input.getAttribute("aria-describedby"), await page.getByRole("alert").getAttribute("id"));
  assert.ok(await review.isDisabled());
  await input.fill("Vega");
  await select.press("Enter");
  await list.waitFor();
  await checkAccessibility('[role="listbox"]');
  await role("option", "Team Everyone in this workspace").waitFor();
  assert.equal(await list.getAttribute("data-pui-accent"), "jade");
  assert.equal(await css(list, "animation-duration"), "0s");
  await page.waitForFunction(() => document.activeElement.getAttribute("role") === "option");
  await press("End");
  await page.waitForFunction(() => document.activeElement.textContent.includes("Public"));
  await press("Enter");
  await list.waitFor({ state: "hidden" });
  assert.equal(await select.innerText(), "Public");
  await role("checkbox", "Add a README").press("Space");
  await role("switch", "Email updates").press("Space");
  await review.press("Enter");
  const dialog = role("dialog", "Review project");
  await dialog.waitFor();
  await checkAccessibility('[role="dialog"]');
  assert.equal(await dialog.getAttribute("data-pui-accent"), "jade");
  assert.match(await dialog.innerText(), /Vega/);
  assert.match(await dialog.innerText(), /None/);
  assert.match(await dialog.innerText(), /Off/);
  await press("Escape");
  await dialog.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement.matches("button[type=submit]"));
  assert.ok(await review.evaluate((el) => el === document.activeElement));
  console.log("ok    studio size, radius, appearance, validation, keyboard, portals, focus return");

  console.log("ok    axe on light and dark studio, open list and dialog");
  await role("button", "Workspace").click();
  const search = role("searchbox", "Find files");
  await search.waitFor();
  await checkAccessibility("main");
  await search.fill("brief");
  assert.equal(await role("list", "Files").getByRole("listitem").count(), 1);
  await search.press("Escape");
  assert.equal(await search.inputValue(), "");
  const actions = role("button", "Folder actions");
  await actions.click();
  await role("menuitemcheckbox", "Sort by name").click();
  assert.equal(await role("menuitemcheckbox", "Sort by name").getAttribute("aria-checked"), "true");
  await role("menuitem", "Access settings").click();
  const drawer = role("dialog", "Access settings");
  await drawer.waitFor();
  assert.equal(await drawer.getAttribute("data-pui-accent"), "jade");
  await checkAccessibility('[role="dialog"]');
  await drawer.getByRole("radio", { name: "Public link" }).check();
  await press("Escape");
  await drawer.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement.getAttribute("aria-label") === "Folder actions");
  console.log("ok    workspace search, menu to drawer, focus return");
  await go("checkbox");
  const all = role("checkbox", "Select all files");
  await all.waitFor();
  assert.equal(await all.getAttribute("aria-checked"), "mixed");
  await all.press("Space");
  assert.ok(await all.isChecked());
  await all.press("Space");
  assert.equal(await all.getAttribute("aria-checked"), "false");
  await go("button");
  const save = role("button", "Save draft");
  const width = (await save.boundingBox()).width;
  await save.click();
  assert.equal(await save.getAttribute("aria-busy"), "true");
  assert.equal((await save.boundingBox()).width, width);
  await role("button", "Saved").waitFor();
  await go("dialog");
  const edit = role("button", "Edit project");
  await edit.click();
  const project = role("dialog", "Edit project");
  await project.waitFor();
  await project.getByRole("textbox").fill("Nova");
  await project.getByRole("combobox").click();
  await role("option", "Private").click();
  await role("button", "Save changes").click();
  await project.waitFor({ state: "detached" });
  await page.getByText("Nova · Private", { exact: true }).waitFor();
  await role("checkbox", "Make the next delete fail").check();
  const trigger = page.locator("#examples").getByRole("button", { name: "Delete project" });
  await trigger.click();
  const decision = page.getByRole("alertdialog");
  await decision.waitFor();
  await page.waitForFunction(() => document.activeElement.textContent === "Cancel");
  const medium = (await decision.getByRole("button", { name: "Cancel" }).boundingBox()).height;
  await decision.getByRole("button", { name: "Delete project" }).click();
  await press("Escape");
  assert.equal(await decision.getAttribute("aria-busy"), "true");
  assert.ok(await decision.getByRole("button", { name: "Cancel" }).isDisabled());
  await page.getByText(/Delete failed, so/).waitFor();
  assert.ok(await decision.isVisible());
  await press("Escape");
  await decision.waitFor({ state: "detached" });
  // ConfirmDialog's size reaches both footer buttons: Archive's are small, Delete's keep the default medium.
  await page.locator("#examples").getByRole("button", { name: "Archive", exact: true }).click();
  const archive = page.getByRole("alertdialog");
  await archive.waitFor();
  const [cancelSmall, confirmSmall] = await Promise.all(["Cancel", "Archive"]
    .map(async (name) => (await archive.getByRole("button", { name, exact: true }).boundingBox()).height));
  assert.ok(cancelSmall < medium && confirmSmall === cancelSmall, `ConfirmDialog size: ${cancelSmall}, ${confirmSmall} vs ${medium}`);
  await press("Escape");
  await archive.waitFor({ state: "detached" });
  console.log("ok    mixed state, loading, form submission inside dialog, rejected confirmation, confirm size");
}

async function checkResponsive({ page, role, press, css, height, go, studio, input, scale, report, list }) {
  await role("button", "Dark").click();
  await scale.press("End");
  for (const width of [320, 375, 768, 920, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "page overflow at " + width);
    assert.ok(await studio.evaluate((node) => node.scrollWidth <= node.clientWidth), "preview overflow at " + width);
    if (width < 640) assert.ok(parseFloat(await css(input, "font-size")) >= 16);
    await role("button", "Workspace").click();
    const workspace = role("region", "Workspace preview");
    assert.ok(await workspace.evaluate((node) => node.scrollWidth <= node.clientWidth), "workspace overflow at " + width);
    await role("button", "Usage").click();
    await report.waitFor();
    assert.ok(await report.evaluate((node) => node.scrollWidth <= node.clientWidth), "report overflow at " + width);
    assert.ok(await report.locator("table").evaluate((node) => node.scrollWidth <= node.parentElement.clientWidth),
      "report columns clipped at " + width);
    await role("button", "Project").click();
  }
  assert.equal(await css(studio, "--pui-motion-distance"), "0");
  await role("radio", "comfortable").check();
  await page.setViewportSize({ width: 320, height: 800 });
  for (const key of ["team-members", "usage-billing", "call-insights"]) {
    await go(key);
    const frame = page.locator("#preview .stage-frame");
    assert.ok(await frame.evaluate((el) => el.scrollWidth <= el.clientWidth), key + " overflows at 320px");
    if (key === "team-members") {
      const member = frame.locator("[data-swap]").filter({ has: page.locator("[data-remove]") }).first();
      assert.ok(await member.evaluate((el) => [...el.children].every((item) => item.scrollWidth <= item.clientWidth + 1)),
        "member activity overlaps role controls");
    }
    if (key === "usage-billing") {
      const remove = frame.getByRole("button", { name: /^Remove the .* alert$/ }).first();
      assert.ok(await remove.evaluate((button) => button.getBoundingClientRect().right <= button.closest("li").getBoundingClientRect().right + 1),
        "spend alert actions clipped");
    }
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(url + "#theme");
  await role("radio", "default").check();
  await role("button", "Light").click();
  await checkSDK(page);
  await page.evaluate(() => import("/scripts/ui-fixture.tsx").then(() => undefined));
  const remote = role("grid", "Remote accounts");
  await remote.locator('[data-id="0"]').waitFor();
  assert.equal(await css(remote, "color-scheme"), "dark", "grid follows its nearest explicit theme");
  const columnsButton = page.locator('[data-pui-accent="jade"]').getByRole("button", { name: "Columns", exact: true });
  await columnsButton.click();
  const columnMenu = role("menu", "Columns");
  assert.equal(await css(columnMenu, "color-scheme"), "dark");
  assert.equal(await columnMenu.getAttribute("data-pui-accent"), "jade");
  assert.equal(await columnMenu.getAttribute("data-pui-motion"), "reduced");
  await press("Escape");
  await columnMenu.waitFor({ state: "detached" });
  await remote.evaluate(({ parentElement: view }) => { view.scrollTop = view.scrollHeight; });
  await remote.locator('[data-id="9999"]').waitFor();
  assert.equal(await page.locator("[data-ranges]").getAttribute("data-ranges"), "[0,100)[9900,10000)",
    "a pinned active row must not fetch the intervening remote blocks");
  const nested = role("textbox", "Nested name");
  await nested.waitFor();
  await role("button", "Open filters").click();
  const filters = role("dialog", "Filters");
  const location = role("combobox", "Location");
  await location.click();
  await role("option", "Jakarta").click();
  assert.equal(await location.inputValue(), "Jakarta");
  assert.equal(await role("form", "Report filters").evaluate((form) => new FormData(form).get("location")), "jkt");
  await location.click();
  await press("Escape");
  await page.getByRole("listbox").waitFor({ state: "detached" });
  assert.ok(await filters.isVisible());
  await role("button", "Start day").click();
  await page.waitForFunction(() => document.activeElement.hasAttribute("data-day"));
  await press("Escape");
  await role("dialog", "Start day").waitFor({ state: "detached" });
  assert.ok(await filters.isVisible());
  await press("Escape");
  await filters.waitFor({ state: "detached" });
  console.log("ok    nested popup focus, form value and Escape inside a modal");
  assert.equal(await css(nested, "color-scheme"), "dark");
  assert.equal(await css(studio, "color-scheme"), "light");
  assert.equal(await css(role("button", "Unthemed action"), "background-color"), graphite.Light);
  const localSearch = role("searchbox", "Uncontrolled search");
  await localSearch.press("Escape");
  assert.equal(await localSearch.inputValue(), "");
  await role("button", "Restore search").click();
  assert.equal(await localSearch.inputValue(), "Orbit");
  await role("form", "Search test").getByRole("button", { name: "Clear search" }).click();
  assert.equal(await localSearch.inputValue(), "");
  assert.equal(await role("form", "Search test").getByRole("button", { name: "Clear search" }).count(), 0);
  const upload = role("group", "Upload test");
  const pick = (name) => upload.locator('input[type="file"]').setInputFiles({
    name, mimeType: "text/plain", buffer: Buffer.from("file"),
  });
  await pick("retry.txt");
  await role("button", "Retry retry.txt").click();
  await upload.getByText(/Uploaded/).waitFor();
  await pick("cancel.txt");
  assert.equal(await role("progressbar", "Uploading cancel.txt").getAttribute("aria-valuenow"), "42");
  await role("button", "Remove cancel.txt").click();
  await page.locator('[data-aborted="cancel.txt"]').waitFor({ state: "attached" });
  console.log("ok    native search reset, upload retry, progress and cancellation");
  assert.equal(await height(role("button", "Outer action")), 48);
  assert.ok(Math.abs(await height(nested) - 28.8) < .05);
  assert.equal(await role("link", "Custom adapter").getAttribute("data-router"), "custom");
  await role("combobox", "Review policy").click();
  await list.waitFor();
  assert.equal(await css(list, "background-color"), "rgb(31, 38, 48)");
  assert.equal(await css(list, "color-scheme"), "dark");
  assert.equal(await list.getAttribute("data-pui-accent"), "rose");
  await role("option", "Skip").click();
  const policy = await role("form", "Settings test").evaluate((form) => new FormData(form).getAll("policy"));
  assert.deepEqual(policy, [""]);
  await page.setViewportSize({ width: 375, height: 780 });
  assert.ok(parseFloat(await css(nested, "font-size")) >= 16);
  console.log("ok    nested themes, clamping, token overrides, router adapter and empty form value");
  console.log("ok    reduced motion, responsive layout from 320px to 1280px");
}

// Each tab takes the next page when free.
async function mountPreviews({ page, role, errors }, queue) {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const [hash, label] = next;
    await page.goto(url + hash);
    await role("heading", label).first().waitFor();
    await page.locator("#preview .stage-frame > *").first().waitFor({ state: "attached" });
    const key = hash.slice(1);
    const expected = await page.evaluate(async (key) => {
      const kind = document.querySelector(".doc").dataset.kind;
      const root = kind === "component" ? "" : kind + "s/";
      const entry = await import(`/src/components/pui/${root}${key}/${key}.tsx`);
      // Model marks exports a logo per vendor, so its import shows two of them and the lookup helpers.
      const names = key === "model-marks"
        ? ["ClaudeMark", "MODEL_MARKS", "modelMark", "OpenAIMark"].filter((name) => name in entry)
        : Object.keys(entry).filter((name) => /^[A-Z][a-z]/.test(name));
      return `import { ${names.join(", ")} } from "@/components/pui/${root}${key}/${key}";`;
    }, key);
    assert.deepEqual(await page.locator("#install pre code").allTextContents(), [`npx shadcn@latest add ajipurn/pui/${key}`, expected], hash);
    assert.deepEqual(errors, [], hash);
  }
}

async function checkCatalog(t) {
  const { page, role, press } = t;
  await press("Control+k");
  const docsSearch = role("searchbox", "Search components");
  await page.waitForFunction(() => document.activeElement.matches('.sidebar input[type="search"]'));
  await docsSearch.fill("Date picker");
  await press("Enter");
  await role("heading", "Date picker").first().waitFor();
  await page.locator(".sidebar a[aria-current=page]").waitFor();
  assert.equal(await docsSearch.inputValue(), "");
  await role("tab", "Code").click();
  await page.locator("#doc-panel code").getByText("DatePicker", { exact: true }).first().waitFor();
  await role("tab", "Code").press("ArrowLeft");
  await role("button", "Phone width").click();
  await page.locator('#preview .stage[data-viewport="mobile"]').waitFor();
  await role("button", "Full width").click();
  console.log("ok    docs search, active category, source tab, keyboard and preview widths");
  const links = await page.locator(".sidebar a").evaluateAll((nodes) =>
    nodes.filter((el) => el.hash && el.hash !== "#theme").map((el) => [el.hash, el.textContent]));
  assert.ok(links.length >= 96);
  const queue = [...links];
  const tabs = await Promise.all(Array.from({ length: TABS - 1 }, () => openPage(t.options)));
  await Promise.all([t, ...tabs].map((tab) => mountPreviews(tab, queue)));
  await page.goto(url + links.at(-1)[0]);
  await page.reload();
  await page.locator("#preview .stage-frame > *").first().waitFor({ state: "attached" });
  await page.waitForFunction(() => {
    const rect = document.querySelector(".sidebar a[aria-current=page]")?.getBoundingClientRect();
    return rect && rect.top >= 0 && rect.bottom <= innerHeight;
  });
  console.log("ok    mounted " + links.length + " catalog previews, verified imports and direct navigation");
}
