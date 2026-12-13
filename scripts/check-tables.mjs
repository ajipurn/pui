import { strict as assert } from "node:assert";

async function checkReadOnlyGrid({ page, go, checkAccessibility }) {
  await go("data-grid");
  // The editable preview keeps its editing tools.
  const preview = page.locator("#preview");
  assert.ok(await preview.getByRole("button", { name: "Undo" }).count(), "an editable grid lost Undo");
  assert.ok(await preview.locator("[data-fill-handle]").count(), "an editable grid lost the fill handle");

  const grid = page.locator("#examples").getByRole("grid", { name: "Renewals, read-only" });
  await grid.scrollIntoViewIfNeeded();
  const root = page.locator("#examples [data-locked]");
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

  await grid.focus();
  await page.keyboard.press("ArrowDown");
  assert.equal(await outline(), "1", "the keyboard shows the active cell");
  await checkAccessibility("#examples");
  console.log("ok    read-only Data Grid: no status bar, Undo or fill handle, keyboard outline, shift-click ranges");
}

export async function checkTables(context) {
  await checkReadOnlyGrid(context);
}
