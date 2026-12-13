import { strict as assert } from "node:assert";

async function checkReadOnlyGrid({ page, go, checkAccessibility }) {
  await go("data-grid");
  // The editable preview keeps its editing tools.
  const preview = page.locator("#preview");
  assert.ok(await preview.getByRole("button", { name: "Undo" }).count(), "an editable grid lost Undo");
  assert.ok(await preview.locator("[data-fill-handle]").count(), "an editable grid lost the fill handle");

  const grid = page.locator("#examples").getByRole("grid", { name: "Renewals, read-only" });
  await grid.scrollIntoViewIfNeeded();
  const root = grid.locator("xpath=ancestor::*[@data-locked][1]");
  assert.equal(await root.count(), 1, "a grid with rows and no onRowsChange is read-only");
  assert.equal(await root.locator('[class*="statusBar"]').count(), 0, "a status bar with nothing to show");
  assert.equal(await root.getByRole("button", { name: "Undo" }).count(), 0);
  assert.equal(await root.locator("[data-fill-handle]").count(), 0);
  const outline = () => root.locator('[class*="activeCell"]').evaluate((node) => getComputedStyle(node).opacity);
  assert.equal(await outline(), "0", "a read-only grid outlines a cell before anyone uses it");

  // Shift-click sets every row from the last one clicked to match it.
  const boxes = root.locator("[data-check]");
  await boxes.nth(1).click();
  await boxes.nth(4).click({ modifiers: ["Shift"] });
  assert.equal(await root.locator('[data-check][aria-checked="true"]').count(), 4, "shift-click checks the range");
  await boxes.nth(2).click();
  await boxes.nth(4).click({ modifiers: ["Shift"] });
  assert.equal(await root.locator('[data-check][aria-checked="true"]').count(), 1, "shift-click clears the range");

  await grid.locator('[role="gridcell"][data-r="1"][data-c="1"]').click();
  assert.equal(await outline(), "0", "a click outlined a cell in a read-only grid");
  await page.keyboard.press("ArrowDown");
  assert.equal(await outline(), "1", "the keyboard shows the active cell");
  await checkAccessibility("#examples");
  console.log("ok    read-only Data Grid: no status bar, Undo or fill handle, outline for the keyboard only, shift-click ranges");
}

async function checkRowGrid({ page, checkAccessibility }) {
  const grid = page.locator("#examples").getByRole("grid", { name: "Renewals to review" });
  await grid.scrollIntoViewIfNeeded();
  const root = grid.locator("xpath=ancestor::*[@data-cell-selection][1]");
  assert.equal(await root.getAttribute("data-cell-selection"), "false");
  assert.equal(await root.getByRole("button", { name: "Undo" }).count(), 0, "a grid of rows offers Undo");
  assert.equal(await root.locator('[class*="statusBar"]').count(), 0, "a grid of rows shows selection stats");

  // A click marks no cell: no wash or outline, no lit header or gutter, no selected cell, and a plain cursor.
  await grid.locator('[role="gridcell"][data-r="2"][data-c="1"]').click();
  const rowOutline = () => grid.locator('[role="row"][data-active]').evaluate((row) => getComputedStyle(row, "::after").opacity);
  assert.equal(await rowOutline(), "0", "a click outlined the row");
  assert.deepEqual(await root.evaluate((node) => ({
    marks: [...node.querySelectorAll('[class*="_selection_"], [class*="_activeCell_"]')]
      .filter((mark) => getComputedStyle(mark).display !== "none").length,
    header: node.querySelectorAll("[data-selected]").length,
    gutter: node.querySelectorAll("[data-in-range]").length,
    cells: node.querySelectorAll('[role="gridcell"][aria-selected]').length,
    cursor: getComputedStyle(node.querySelector('[class*="_body_"]')).cursor,
  })), { marks: 0, header: 0, gutter: 0, cells: 0, cursor: "default" }, "a grid of rows marked a cell");

  // The keyboard moves the row, outlined, and leaves the columns where they were scrolled.
  const activeRow = grid.locator('[role="row"][data-active]');
  const scroller = grid.locator("xpath=..");
  await scroller.evaluate((node) => { node.scrollLeft = 120; });
  await page.keyboard.press("ArrowDown");
  assert.equal(await activeRow.locator("[data-r]").first().getAttribute("data-r"), "3");
  assert.equal(await rowOutline(), "1", "the keyboard didn't outline the row");
  assert.equal(await scroller.evaluate((node) => node.scrollLeft), 120, "a row move scrolled the columns");

  // Space ticks the row, Shift+Space ticks back to the last one ticked, ⌘A ticks all, Escape clears.
  const ticked = () => root.locator('[data-check][aria-checked="true"]').count();
  await page.keyboard.press("Space");
  assert.equal(await root.locator('[data-check="3"]').getAttribute("aria-checked"), "true");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Shift+Space");
  assert.equal(await ticked(), 3, "Shift+Space ticks the rows between");
  await page.keyboard.press("ControlOrMeta+a");
  assert.equal(await ticked(), 12);
  await page.keyboard.press("Escape");
  assert.equal(await ticked(), 0);

  // Copying takes the whole active row.
  const copied = await grid.evaluate((node) => {
    const data = new DataTransfer();
    document.dispatchEvent(new ClipboardEvent("copy", { clipboardData: data, cancelable: true }));
    return data.getData("text/plain");
  });
  const cells = await activeRow.locator('[role="gridcell"][data-c]').count();
  assert.equal(copied.split("\t").length, cells, "copy didn't take the whole row: " + JSON.stringify(copied));
  await checkAccessibility("#examples");
  console.log("ok    Data Grid without cell selection: no marks, row keys and outline, ticks, copy");
}

async function checkResizableTable({ page, go, checkAccessibility }) {
  await go("sortable-data-table");
  const examples = page.locator("#examples");
  const table = examples.getByRole("grid", { name: "Projects with budgets" });
  await table.scrollIntoViewIfNeeded();
  const scroller = table.locator("xpath=..");
  const head = (key) => table.locator(`thead th[data-column="${key}"]`);
  const width = async (key) => Math.round((await head(key).boundingBox()).width);
  const saved = page.getByTestId("dt-widths");

  // The checkbox column keeps the large control height; a pinned column holds its width and stays put.
  const box = Math.round((await table.locator("thead th").first().boundingBox()).width);
  const large = await table.evaluate((node) => {
    const probe = node.appendChild(document.createElement("div"));
    probe.style.width = "var(--pui-control-height-lg)";
    const size = Math.round(probe.getBoundingClientRect().width);
    probe.remove();
    return size;
  });
  assert.equal(box, large, "the checkbox column shrank");
  // The checkbox's mark lands on whole pixels, and the box sits in the exact middle of its cell.
  const fit = await table.locator("tbody td").first().evaluate((cell) => {
    const box = cell.querySelector('[data-slot="checkbox"]').getBoundingClientRect();
    const glyph = cell.querySelector('[data-slot="checkbox"] svg').getBoundingClientRect();
    const frame = cell.getBoundingClientRect();
    const inner = frame.height - parseFloat(getComputedStyle(cell).borderBottomWidth);
    return { glyph: glyph.width, drift: Math.abs(box.top + box.height / 2 - (frame.top + inner / 2)) };
  });
  assert.ok(Number.isInteger(fit.glyph) && fit.drift < .1, "an imprecise checkbox: " + JSON.stringify(fit));
  // An overlay scrollbar replaces the native one.
  assert.equal(await scroller.evaluate((node) => node.offsetHeight - node.clientHeight), 0, "a native scrollbar shows");
  await table.locator("xpath=../..").locator(".os-scrollbar-horizontal.os-scrollbar-visible").waitFor();
  // Short separators part the headers, none after the last.
  const [mark, markHeight, headHeight] = await head("owner").evaluate((node) => {
    const after = getComputedStyle(node, "::after");
    return [after.content, parseFloat(after.height), node.getBoundingClientRect().height];
  });
  assert.ok(mark !== "none" && markHeight < headHeight / 2, "a header separator is missing or full height");
  assert.equal(await head("score").evaluate((node) => getComputedStyle(node, "::after").content), "none");
  assert.ok(await width("name") >= 180, "a column's width is the least it takes before a resize");
  const x = (await head("name").boundingBox()).x;
  await scroller.evaluate((node) => { node.scrollLeft = 200; });
  await page.waitForFunction((node) => node.dataset.scrolled === "true", await scroller.elementHandle());
  assert.ok(Math.abs((await head("name").boundingBox()).x - x) < 1, "the pinned column scrolled away");
  await scroller.evaluate((node) => { node.scrollLeft = 0; });

  // A drag resizes without sorting; Escape mid-drag puts the width back.
  const natural = await width("owner");
  const handle = head("owner").getByRole("separator", { name: "Resize Owner column" });
  const drag = async (by, cancel) => {
    const { x, y, width, height } = await handle.boundingBox();
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + width / 2 + by, y + height / 2, { steps: 5 });
    if (cancel) await page.keyboard.press("Escape");
    await page.mouse.up();
  };
  await drag(60, true);
  assert.equal(await width("owner"), natural, "Escape kept the dragged width");
  assert.equal(await saved.innerText(), "Natural widths");
  await drag(60, false);
  assert.ok(Math.abs(await width("owner") - (natural + 60)) <= 2, "the drag didn't resize");
  assert.equal(await head("owner").getAttribute("aria-sort"), "none", "a drag sorted the column");
  assert.equal(await table.getAttribute("data-fixed"), "true");
  assert.match(await saved.innerText(), /"owner":\d+/);

  // Alt+arrows step the focused header's width and announce it; a header that doesn't sort takes focus too.
  const dragged = await width("owner");
  await head("owner").getByRole("button").focus();
  await page.keyboard.press("Alt+ArrowRight");
  assert.equal(await width("owner"), dragged + 16);
  await examples.getByText(/^Owner column, \d+ pixels$/).waitFor({ state: "attached" });
  const team = await width("team");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Alt+ArrowLeft");
  assert.equal(await width("team"), team - 16);

  // A narrow column ends its text with an ellipsis, and its rows stay one line tall.
  const row = table.locator("tbody tr").first();
  const tall = (await row.boundingBox()).height;
  await head("owner").getByRole("button").focus();
  for (let step = 0; step < 12; step += 1) await page.keyboard.press("Alt+ArrowLeft");
  assert.equal(await width("owner"), 64, "a resize went under the 64px floor");
  const owner = row.locator(":scope > *").nth(2);
  assert.deepEqual(await owner.evaluate((node) => [node.scrollWidth > node.clientWidth, getComputedStyle(node).textOverflow]),
    [true, "ellipsis"], "a narrow column wrapped or cut its text");
  assert.equal((await row.boundingBox()).height, tall, "narrowing a column made its rows taller");

  // Double-clicking the edge gives the column its natural width back; with no widths left the layout is automatic.
  await handle.dblclick();
  assert.doesNotMatch(await saved.innerText(), /"owner"/);
  await examples.getByRole("button", { name: "Reset widths" }).click();
  assert.equal(await table.getAttribute("data-fixed"), null);
  await checkAccessibility("#examples");
  console.log("ok    Data Table pinned and resizable columns: checkbox, overlay scrollbar, separators, drag, Escape, Alt+arrows, ellipsis, double-click, reset");
}

export async function checkTables(context) {
  await checkReadOnlyGrid(context);
  await checkRowGrid(context);
  await checkResizableTable(context);
}
