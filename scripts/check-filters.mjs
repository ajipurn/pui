import { strict as assert } from "node:assert";

export async function checkFilters({ page, go, role, checkAccessibility }) {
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
  await office.fill("japan");
  await role("option", "Tokyo").click();
  assert.equal(await office.inputValue(), "Tokyo");
  await office.fill("none");
  await page.getByText("No matches found", { exact: true }).waitFor();
  await office.press("Escape");
  assert.equal(await office.inputValue(), "Tokyo");
  assert.equal(await office.evaluate((field) => getComputedStyle(field).outlineStyle), "solid");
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
  await model.fill("anthropic/lyra-5-pro");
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
    await page.locator(popup).waitFor();
    await page.keyboard.press(last);
    const state = await page.locator(popup).evaluate(async (host) => {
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
  assert.ok(await find("button", "Previous page").isDisabled());
  await find("button", "Page 5").click();
  await find("button", "Page 7").click();
  await find("button", "Next page").click();
  assert.ok(await find("button", "Next page").isDisabled());
  assert.equal(await find("button", "Page 8").getAttribute("aria-current"), "page");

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
  assert.equal(await apply.evaluate((button) => getComputedStyle(button).backgroundColor), "rgb(229, 229, 229)");
  await page.keyboard.press("Escape");
  await range.waitFor({ state: "detached" });
  await role("button", "System").click();
}
