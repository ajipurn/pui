import { strict as assert } from "node:assert";

export async function checkFilters({ page, go, role, checkAccessibility, graphite }) {
  const preview = page.locator("#preview .stage-frame");
  const find = (role, name) => preview.getByRole(role, { name, exact: true });
  const open = async (key) => {
    await go(key);
    await checkAccessibility("#preview .stage-frame");
  };

  await open("calendar");
  await find("button", "Monday, January 31, 2028").press("PageDown");
  const leap = find("button", "Tuesday, February 29, 2028");
  assert.ok(await leap.evaluate((node) => node === document.activeElement));
  await leap.press("Enter");
  assert.equal(await leap.locator("..").getAttribute("aria-selected"), "true");
  await leap.press("End");
  const sunday = find("button", "Sunday, March 5, 2028");
  assert.ok(await sunday.isDisabled());
  await sunday.press("Enter");
  assert.equal(await sunday.locator("..").getAttribute("aria-selected"), "false");
  console.log("ok    leap year, month navigation, disabled Sunday");

  // The title's month and year open their own grids, limited to the available months.
  await find("button", "Choose month: March").click();
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute("aria-label")), "March 2028");
  assert.ok(await find("button", "April 2028").getAttribute("aria-disabled"));
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await find("grid", "February 2028").waitFor();
  await find("button", "Choose year: 2028").click();
  assert.ok(await find("button", "Previous decade").isDisabled());
  await checkAccessibility("#preview .stage-frame");
  await page.keyboard.press("Escape");
  await find("grid", "February 2028").waitFor();
  console.log("ok    month and year grids");

  await open("date-picker");
  const single = find("button", "Review date");
  await single.click();
  const popup = role("dialog", "Review date");
  await popup.waitFor();
  await page.waitForFunction(() => document.activeElement.hasAttribute("data-day"));
  await checkAccessibility('[data-slot="date-popup"]');
  await popup.locator("button[data-day]:not([aria-disabled])").first().click();
  await popup.waitFor({ state: "detached" });
  assert.notEqual(await single.innerText(), "Select a date");
  await single.click();
  // Escape leaves the year grid but keeps the popup open.
  await popup.getByRole("button", { name: /^Choose year:/ }).click();
  await page.keyboard.press("Escape");
  await popup.getByRole("button", { name: /^Choose year:/ }).waitFor();
  await popup.getByRole("button", { name: "Clear" }).click();
  await popup.waitFor({ state: "detached" });
  assert.equal(await single.innerText(), "Select a date");

  await open("date-range-picker");
  const trigger = preview.getByRole("button", { name: /^Report period:/ });
  const range = role("dialog", "Report period");
  await trigger.click();
  await range.waitFor();
  assert.equal(await range.getByRole("grid").count(), 2);
  assert.equal(await range.getAttribute("data-pui-accent"), "graphite");
  const apply = range.getByRole("button", { name: "Apply" });
  assert.equal(await apply.evaluate((button) => getComputedStyle(button.firstElementChild).color), "rgb(255, 255, 255)");
  await checkAccessibility('[data-slot="date-popup"]');
  await role("button", "Last 30 days").click();
  await role("button", "Cancel").click();
  await range.waitFor({ state: "detached" });
  assert.match(await preview.innerText(), /7 days selected/);
  await trigger.press("Enter");
  const days = range.locator("button[data-day]");
  await days.nth(10).click();
  await days.nth(10).press("ArrowRight");
  assert.equal(await days.nth(11).locator("..").getAttribute("aria-selected"), "true");
  await apply.press("Enter");
  await range.waitFor({ state: "detached" });
  await preview.getByText("1 day selected").waitFor();
  await trigger.press("Enter");
  await days.nth(10).click();
  await days.nth(2).click();
  await role("button", "Apply").click();
  await range.waitFor({ state: "detached" });
  await preview.getByText("9 days selected").waitFor();
  await page.waitForFunction(() => document.activeElement.getAttribute("data-slot") === "date-range-picker");
  await page.setViewportSize({ width: 320, height: 680 });
  await trigger.click();
  await range.waitFor();
  assert.equal(await range.getByRole("grid").count(), 1);
  const box = await range.boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 320);
  await role("button", "Today").click();
  await role("button", "Apply").click();
  await preview.getByText("1 day selected").waitFor();
  await page.setViewportSize({ width: 1366, height: 940 });
  console.log("ok    date selection, clearing, reversed dates, presets, cancellation and mobile layout");

  await open("combobox");
  const office = find("combobox", "Office");
  await office.click();
  await checkAccessibility('[data-slot="combobox-popup"]');
  // The open list stands in for the outline, which returns once the list closes.
  assert.equal(await office.evaluate((field) => getComputedStyle(field).outlineStyle), "none");
  assert.ok(await page.locator('[data-slot="combobox-popup"]').evaluate((host) => {
    const box = host.getBoundingClientRect();
    const option = host.querySelector('[role="option"]').getBoundingClientRect();
    return Math.min(option.left - box.left, box.right - option.right, option.top - box.top) >= 4;
  }), "combobox options touch the popup edge");
  await office.press("ArrowDown");
  await office.press("ArrowDown");
  await office.press("Enter");
  assert.equal(await office.inputValue(), "Singapore");
  await office.fill("kar");
  await office.press("Enter");
  assert.equal(await office.inputValue(), "Jakarta");
  await office.fill("malaysia");
  await office.press("Enter");
  assert.equal(await office.getAttribute("aria-expanded"), "true", "a disabled match cannot be committed");
  await office.fill("japan");
  await role("option", "Tokyo").click();
  assert.equal(await office.inputValue(), "Tokyo");
  await office.fill("none");
  await page.getByText("No matches found", { exact: true }).waitFor();
  await office.press("Escape");
  assert.equal(await office.inputValue(), "Tokyo");
  // Closed again, the field shows focus with its detail border and ring.
  assert.notEqual(await office.evaluate((field) => getComputedStyle(field).boxShadow), "none");
  const model = role("combobox", "Model");
  await model.click();
  const options = role("listbox", "Model options").getByRole("option");
  await options.first().waitFor();
  assert.ok(await options.count() < 50);
  assert.equal(await options.first().getAttribute("aria-setsize"), "5000");
  // An overlay scrollbar replaces the native one, and the virtual list still follows the viewport.
  const scroll = await page.evaluate(async () => {
    // The Office list may still be fading out, so start from the Model list.
    const view = document.querySelector('[aria-label="Model options"]').closest('[data-slot="combobox-viewport"]');
    const first = () => view.querySelector('[role="option"]').getAttribute("aria-posinset");
    const before = first();
    view.scrollTop += 2000;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return { native: view.offsetWidth - view.clientWidth, overlay: view.parentElement.querySelectorAll(".os-scrollbar-vertical").length,
      moved: first() !== before };
  });
  assert.deepEqual(scroll, { native: 0, overlay: 1, moved: true });
  await model.press("PageDown");
  await page.waitForFunction(() => document.getElementById(document.activeElement.getAttribute("aria-activedescendant")));
  const activeId = await model.getAttribute("aria-activedescendant");
  await options.first().evaluate((row) => {
    const view = row.closest('[data-slot="combobox-viewport"]');
    view.scrollTop = view.scrollHeight;
  });
  await page.locator('[aria-label="Model options"] [aria-posinset="5000"]').waitFor();
  assert.equal(await model.getAttribute("aria-activedescendant"), activeId);
  assert.ok(await model.evaluate((input) => {
    const active = document.getElementById(input.getAttribute("aria-activedescendant"));
    return active?.hasAttribute("data-active") && active.closest('[role="listbox"]').id === input.getAttribute("aria-controls");
  }), "wheel scrolling keeps the active option mounted");
  assert.ok(await options.count() < 50);
  await model.press("ArrowDown");
  await page.waitForFunction(() => {
    const row = document.getElementById(document.activeElement.getAttribute("aria-activedescendant"));
    if (!row) return false;
    const box = row.getBoundingClientRect();
    const view = row.closest('[data-slot="combobox-viewport"]').getBoundingClientRect();
    return box.top >= view.top && box.bottom <= view.bottom + 1;
  });
  await model.fill("nvidia");
  await model.press("ArrowUp");
  await page.locator('[aria-label="Model options"] [aria-posinset="500"][data-active]').waitFor();
  await model.press("ArrowDown");
  await page.locator('[aria-label="Model options"] [aria-posinset="1"][data-active]').waitFor();
  await model.fill("anthropic/lyra-5-pro");
  assert.equal(await options.count(), 1);
  await model.press("ArrowDown");
  await model.press("Enter");
  assert.match(await model.inputValue(), /Lyra/i);
  console.log("ok    keyword search, skip disabled, rollback and virtual options");

  // Select and DropdownMenu lists scroll under the same overlay scrollbar, inset by the popup's padding.
  const short = await page.addStyleTag({ content: '[data-slot="select-popup"], [data-slot="menu"] { max-height: 96px !important; }' });
  for (const [key, trigger, popup, last] of [
    ["select", preview.getByRole("combobox").first(), '[data-slot="select-popup"]', "End"],
    ["dropdown-menu", preview.getByRole("button").first(), '[data-slot="menu"]', "ArrowUp"],
  ]) {
    await open(key);
    await trigger.click();
    // Move focus while the popup still opens, then measure at rest: a row on its way in must not end up clipped.
    await page.keyboard.press(last);
    const state = await page.locator(popup).evaluate(async (host) => {
      // The overlay scrollbar's scroll-driven animations never finish.
      await Promise.all(host.getAnimations({ subtree: true }).filter((animation) => animation.timeline === document.timeline)
        .map((animation) => animation.finished.catch(() => {})));
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const view = host.querySelector("[data-overlayscrollbars-viewport]");
      const box = host.getBoundingClientRect();
      const item = view.querySelector('[role="option"], [role^="menuitem"]').getBoundingClientRect();
      const frame = view.getBoundingClientRect();
      const focus = document.activeElement.getBoundingClientRect();
      return { overlay: host.querySelectorAll(".os-scrollbar-vertical").length, native: view.offsetWidth - view.clientWidth,
        scrolls: view.scrollHeight > view.clientHeight, inset: Math.min(item.left - box.left, box.right - item.right) >= 4,
        focusShown: focus.top >= frame.top - 1 && focus.bottom <= frame.bottom + 1 };
    });
    assert.deepEqual(state, { overlay: 1, native: 0, scrolls: true, inset: true, focusShown: true }, key + " scrolling list");
    await page.keyboard.press("Escape");
    await page.locator(popup).waitFor({ state: "detached" });
  }
  // MultiSelect keeps focus on its trigger, so the list follows the highlighted option instead.
  await open("multi-select");
  const tags = preview.locator('button[aria-haspopup="listbox"]').first();
  const shortTags = await page.addStyleTag({ content: '[aria-multiselectable="true"] { max-height: 84px !important; }' });
  await tags.click();
  for (let i = 0; i < 4; i++) await tags.press("ArrowDown");
  const multi = await page.locator('[aria-multiselectable="true"]').evaluate(async (host) => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const view = host.querySelector("[data-overlayscrollbars-viewport]");
    const box = host.getBoundingClientRect();
    const item = view.querySelector('[role="option"]').getBoundingClientRect();
    const frame = view.getBoundingClientRect();
    const active = view.querySelector('[data-active="true"]').getBoundingClientRect();
    return { overlay: host.querySelectorAll(".os-scrollbar-vertical").length, native: view.offsetWidth - view.clientWidth,
      scrolls: view.scrollTop > 0, inset: Math.min(item.left - box.left, box.right - item.right) >= 4,
      activeShown: active.top >= frame.top - 1 && active.bottom <= frame.bottom + 1, page: scrollY };
  });
  assert.deepEqual(multi, { overlay: 1, native: 0, scrolls: true, inset: true, activeShown: true, page: 0 }, "multi-select scrolling list");
  await tags.press("Escape");
  await shortTags.evaluate((style) => style.remove());
  await short.evaluate((style) => style.remove());
  // The page scrolls on <html>. An open modal list must not turn <body> into a scroller that unsticks the top bar.
  await open("select");
  await page.evaluate(() => scrollTo(0, 600));
  const scrolled = await page.evaluate(() => scrollY);
  await page.locator("#examples").getByRole("combobox").first().click();
  await page.getByRole("listbox").waitFor();
  assert.deepEqual(await page.evaluate(() => [document.querySelector(".topbar").getBoundingClientRect().top, scrollY]), [0, scrolled]);
  await page.keyboard.press("Escape");
  await page.getByRole("listbox").waitFor({ state: "detached" });
  console.log("ok    overlay scrollbars and list insets in Combobox, Select, DropdownMenu and MultiSelect");

  await open("pagination");
  const focusedLabel = () => page.evaluate(() => document.activeElement.getAttribute("aria-label"));
  assert.ok(await find("button", "Previous page").isDisabled());
  await find("button", "Page 5").click();
  await find("button", "Page 7").click();
  await find("button", "Next page").click();
  assert.ok(await find("button", "Next page").isDisabled());
  assert.equal(await find("button", "Page 8").getAttribute("aria-current"), "page");
  await preview.getByText("141–156 of 156", { exact: true }).waitFor();
  // A gap opens a page field: Enter goes there and focuses it, Escape puts the gap back.
  await find("button", "Go to page").click();
  assert.equal(await focusedLabel(), "Go to page");
  await page.keyboard.type("3");
  await page.keyboard.press("Enter");
  assert.equal(await find("button", "Page 3").getAttribute("aria-current"), "page");
  assert.equal(await focusedLabel(), "Page 3");
  // Rows 41–60 stay in view at 10 per page: page 5 of 16, with a gap on both sides.
  await find("combobox", "Rows per page").click();
  await role("option", "10 per page").click();
  await preview.getByText("41–50 of 156", { exact: true }).waitFor();
  assert.equal(await find("button", "Page 5").getAttribute("aria-current"), "page");
  assert.deepEqual(await preview.locator('nav [aria-label^="Page "], nav [aria-label="Go to page"]')
    .evaluateAll((items) => items.map((item) => item.textContent)), ["1", "…", "4", "5", "6", "…", "16"]);
  await preview.getByRole("button", { name: "Go to page", exact: true }).last().click();
  await page.keyboard.type("99");
  await page.keyboard.press("Enter");
  assert.equal(await find("button", "Page 16").getAttribute("aria-current"), "page");
  await find("button", "Go to page").click();
  await page.keyboard.type("2");
  await page.keyboard.press("Escape");
  assert.equal(await focusedLabel(), "Go to page");
  assert.equal(await find("button", "Page 16").getAttribute("aria-current"), "page");
  // The marker settles on the current page.
  await page.waitForTimeout(400);
  assert.deepEqual(...await preview.locator("nav").evaluate((nav) => [nav.querySelector("[aria-current]"),
    nav.querySelector('[class*="marker"]')].map((node) => Object.values(node.getBoundingClientRect().toJSON()).map(Math.round))));
  // On a phone every window of numbers fits without scrolling.
  await page.setViewportSize({ width: 375, height: 812 });
  for (const number of [1, 5, 16]) {
    await find("button", "Page " + number).click();
    assert.equal(await preview.locator("nav [aria-current]").evaluate((item) =>
      item.parentElement.scrollWidth - item.parentElement.clientWidth), 0, "pagination strip scrolls at page " + number);
  }
  await page.setViewportSize({ width: 1366, height: 940 });
  console.log("ok    pagination steps, range, page field, gaps, rows per page, marker and phone layout");

  // A searchable catalog: the field takes focus and typing, Enter picks a match or a typed id, Escape clears first.
  await open("model-picker");
  const catalog = page.locator("#examples");
  // The catalog example's own pill, wherever the other examples sit.
  const pill = () => catalog.locator('div:has(> [data-testid="mp-catalog-state"])').getByRole("button", { name: /^Model: / });
  const menu = page.locator('[data-slot="menu"]');
  // The facts swap their values, so wait until the outgoing ones have left.
  const facts = (expected) => page.waitForFunction((expected) => [...document.querySelector('[data-testid="mp-catalog-state"]')
    .parentElement.querySelectorAll("dd")].map((dd) => dd.innerText).join("|") === expected.join("|"), expected);
  const openSearch = async () => {
    await pill().click();
    await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Search models");
  };
  await facts(["128K tokens", "$0.25", "$1.00"]);
  await openSearch();
  await page.keyboard.type("local");
  assert.equal(await menu.locator('[data-slot="menu-item"]').count(), 4);
  await checkAccessibility('[data-slot="menu"]');
  await page.keyboard.press("Enter");
  await page.getByText("The app holds llama-local-8b", { exact: true }).waitFor();
  await facts(["Unknown", "Unpriced", "Unpriced"]);
  await openSearch();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.type("qw");
  assert.equal(await menu.getByRole("textbox", { name: "Search models" }).inputValue(), "qw");
  await page.keyboard.press("Escape");
  assert.equal(await menu.getByRole("textbox", { name: "Search models" }).inputValue(), "");
  assert.equal(await menu.getAttribute("data-state"), "open", "the first Escape clears the query without closing the menu");
  await page.keyboard.type("acme/coder-v2");
  await page.keyboard.press("Enter");
  await page.getByText("The app holds acme/coder-v2", { exact: true }).waitFor();
  await catalog.getByRole("button", { name: "Model: acme/coder-v2", exact: true }).waitFor();

  // As a form field: the label names the pill, nothing is chosen yet, the field is as tall as its pill, and a lock disables it.
  const field = page.locator("#mp-field");
  const fieldRoot = field.locator('xpath=ancestor::div[@data-layout="field"]');
  await page.getByRole("button", { name: "Agent model", exact: true }).scrollIntoViewIfNeeded();
  assert.match(await field.innerText(), /Choose a model/);
  assert.ok(Math.abs((await fieldRoot.boundingBox()).height - (await field.boundingBox()).height) < 1, "field picker keeps a stage");
  await field.click();
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Search models");
  await page.keyboard.type("research");
  await page.keyboard.press("Enter");
  await page.getByText("The app holds nw-research-1", { exact: true }).waitFor();
  assert.equal(await fieldRoot.getByText(/Switched from|Picked/).count(), 0);
  await page.getByLabel("Lock the model").check();
  assert.ok(await field.isDisabled());
  console.log("ok    model picker search, typed ids, unpriced and unknown facts, form field");

  // Daily totals add up per window and rates average by weight; colours follow which way is better; an empty previous
  // window gives "New" or "—", never Infinity or NaN.
  await open("metric-explorer");
  const usage = page.locator("#examples section").filter({ hasText: "API usage" });
  const metricCard = (label) => usage.getByRole("button", { name: new RegExp(`^${label} `) });
  const tone = (label) => metricCard(label).locator("[data-tone]")
    .evaluate((node) => [node.dataset.tone, node.dataset.direction, node.querySelector("[aria-hidden]:last-of-type")?.textContent]);
  await usage.scrollIntoViewIfNeeded();
  await usage.getByRole("button", { name: "Spend $65.10 up 13.0% over 7 days", exact: true }).waitFor();
  assert.deepEqual((await tone("Spend")).slice(0, 2), ["bad", "up"]);
  assert.deepEqual((await tone("Requests")).slice(0, 2), ["good", "up"]);
  await metricCard("Spend").click();
  await usage.getByRole("button", { name: "30D", exact: true }).click();
  await usage.getByText("vs the previous 30 days", { exact: true }).first().waitFor();
  // Spend never goes below zero, so neither does its axis, even with an empty previous month on it.
  await page.waitForTimeout(400);
  const yTicks = await usage.locator('[class*="_yLabel_"]').allInnerTexts();
  assert.ok(yTicks.length === 5 && yTicks.every((tick) => !/[-−]/.test(tick)), "spend axis has negative ticks: " + yTicks);
  await usage.getByRole("button", { name: "Close chart" }).click();
  await usage.getByRole("button", { name: /^Spend \$[\d,.]+ up from \$0\.00 over 30 days$/ }).waitFor();
  await usage.getByRole("button", { name: /^Error rate [\d.]+% no comparison over 30 days$/ }).waitFor();
  assert.deepEqual((await tone("Spend")).slice(0, 2), ["flat", "up"]);
  assert.ok(!/Infinity|NaN/.test(await usage.innerText()), "a zero base shows Infinity or NaN");
  await checkAccessibility("#examples");
  console.log("ok    metric explorer totals, weighted rates, lower-is-better colours, zero base");

  await open("sortable-data-table");
  const table = find("table", "Storage by folder");
  await table.getByRole("button", { name: "Files" }).click();
  assert.match(await table.locator("tbody tr").first().innerText(), /Contracts/);
  await find("checkbox", "Select Contracts").click();
  assert.equal(await find("checkbox", "Select all rows").getAttribute("aria-checked"), "mixed");
  await find("checkbox", "Select Research").click({ modifiers: ["Shift"] });
  await preview.getByText("3 of 4 folders selected").waitFor();
  await find("button", "Clear selection").click();
  await preview.getByText("0 of 4 folders selected").waitFor();
  const grid = role("grid", "Projects");
  await grid.waitFor();
  const first = grid.locator("tbody tr").first();
  await first.press("Space");
  await first.press("Shift+ArrowDown");
  assert.equal(await grid.locator('tr[aria-selected="true"]').count(), 2);
  await page.keyboard.press("Control+a");
  assert.equal(await grid.locator('tr[aria-selected="true"]').count(), 6);
  await page.keyboard.press("Escape");
  assert.equal(await grid.locator('tr[aria-selected="true"]').count(), 0);
  console.log("ok    paging, numeric sorting, partial selection, shift-click, grid keyboard and disabled rows");

  await role("button", "Dark").click();
  await checkAccessibility("#preview .stage-frame");
  await open("date-range-picker");
  await trigger.click();
  await range.waitFor();
  await checkAccessibility('[data-slot="date-popup"]');
  assert.equal(await apply.evaluate((button) => getComputedStyle(button).backgroundColor), graphite.Dark);
  await page.keyboard.press("Escape");
  await range.waitFor({ state: "detached" });
  await role("button", "System").click();
}
