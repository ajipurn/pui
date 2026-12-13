import { strict as assert } from "node:assert";

const hasActiveRow = (control) => control.evaluate((node) =>
  !!document.getElementById(node.getAttribute("aria-activedescendant")));

async function checkMorphSelect({ page, go, checkAccessibility }) {
  await go("morph-select");
  const example = page.locator("#examples");
  const trigger = example.getByRole("combobox", { name: "Deployment target", exact: true });
  const input = example.getByRole("combobox", { name: "Search deployment target" });
  const list = example.getByRole("listbox");
  const active = list.locator('[role="option"][data-active]');
  const options = example.locator('[role="option"]');
  await trigger.waitFor();
  assert.equal(await options.count(), 0, "closed picker does not mount its options");
  await trigger.click();
  await page.mouse.move(0, 0);
  await input.press("ArrowDown");
  assert.equal(await active.getAttribute("aria-posinset"), "3", "skip disabled node");
  await input.press("End");
  await list.getByRole("group", { name: "São Paulo" }).locator("[data-active]").waitFor();
  assert.equal(await active.getAttribute("aria-posinset"), "1000");
  assert.equal(await active.getAttribute("aria-setsize"), "1000");
  assert.ok(await options.count() < 50);
  await checkAccessibility("#examples");
  await list.evaluate((view) => { view.scrollTop = 0; });
  await list.getByRole("group", { name: "Singapore" }).getByText("Node 0001").waitFor();
  assert.ok(await hasActiveRow(input), "keyboard target survives wheel scrolling");
  await input.press("End");
  assert.ok(await list.evaluate(view => view.scrollTop + view.clientHeight >= view.scrollHeight - 1));
  await input.press("Enter");
  await options.first().waitFor({ state: "detached" });
  assert.equal(await example.locator('input[type="hidden"]').inputValue(), "5000");
  assert.ok(await trigger.evaluate(node => document.activeElement === node));

  await trigger.click();
  await page.mouse.move(0, 0);
  assert.equal(await active.getAttribute("aria-selected"), "true");
  await input.fill("Tokyo");
  assert.equal(await active.getAttribute("aria-setsize"), "1000");
  await input.fill("4098");
  assert.equal(await options.count(), 1);
  await input.fill("nowhere");
  await list.getByText(/No matches/).waitFor();
  assert.equal(await input.getAttribute("aria-activedescendant"), null);
  assert.ok(await list.evaluate(view => view.scrollHeight <= view.clientHeight + 1));
  await input.fill("");
  await input.press("PageDown");
  assert.ok(Number(await active.getAttribute("aria-posinset")) > 3);
  await input.press("Escape");
  await options.first().waitFor({ state: "detached" });
  assert.equal(await example.locator('input[type="hidden"]').inputValue(), "5000");

  const priority = page.locator("#preview").getByRole("combobox", { name: "Priority" });
  await priority.press("l");
  await priority.press("Enter");
  await page.getByText("You set priority to Low").waitFor();
  console.log("ok    Morph Select groups, search, offscreen focus, typeahead and exit cleanup");
}

export async function checkVirtualization({ page, go, checkAccessibility }) {
  await checkMorphSelect({ page, go, checkAccessibility });
  await go("multi-select");
  const preview = page.locator("#preview");
  const areas = preview.getByRole("combobox", { name: /^Focus areas/ });
  assert.ok(await areas.evaluate((button) => !!document.getElementById(button.getAttribute("aria-describedby"))));
  await page.mouse.move(0, 0);
  await areas.press("r");
  const research = preview.getByRole("option", { name: "Research" });
  assert.equal(await research.getAttribute("id"), await areas.getAttribute("aria-activedescendant"));
  await areas.press("Space");
  assert.equal(await research.getAttribute("aria-selected"), "true");
  await areas.press("Escape");
  await preview.getByRole("button", { name: "Clear selections" }).press("Enter");
  assert.ok(await areas.evaluate(node => node === document.activeElement), "clearing restores focus to the trigger");
  assert.equal(await areas.getAttribute("aria-expanded"), "false");

  const projects = page.locator("#examples").getByRole("combobox", { name: /^Projects/ });
  await projects.click();
  await page.mouse.move(0, 0);
  const list = page.getByRole("listbox", { name: "Projects" });
  const active = list.locator('[data-active="true"]');
  await projects.press("Home");
  await projects.press("ArrowDown");
  assert.equal(await active.getAttribute("aria-posinset"), "3", "skip disabled option");
  await projects.press("End");
  assert.equal(await active.getAttribute("aria-posinset"), "5000");
  assert.equal(await active.getAttribute("aria-setsize"), "5000");
  assert.ok(await active.evaluate((row) => {
    const view = row.closest("[data-slot=multi-select-viewport]").getBoundingClientRect();
    const box = row.getBoundingClientRect();
    return box.top >= view.top - 1 && box.bottom <= view.bottom + 1;
  }), "End reveals the last option");
  await projects.press("Enter");
  assert.equal(await active.getAttribute("aria-selected"), "true");
  assert.ok(await list.getByRole("option").count() < 50);
  await list.locator('[data-slot="multi-select-viewport"]').evaluate((view) => { view.scrollTop = 0; });
  await list.locator('[aria-posinset="1"]').waitFor();
  assert.ok(await hasActiveRow(projects), "keep the offscreen active option mounted");
  await projects.press("ArrowDown");
  assert.equal(await active.getAttribute("aria-posinset"), "1");
  await projects.press("Escape");
  await list.waitFor({ state: "detached" });
  await projects.press("End");
  assert.equal(await active.getAttribute("aria-selected"), "true", "keep selection across opens");
  await projects.press("PageUp");
  const previous = Number(await active.getAttribute("aria-posinset"));
  assert.ok(previous > 1 && previous < 4999);
  await projects.press("PageDown");
  assert.equal(await active.getAttribute("aria-posinset"), "5000");
  await projects.press("Escape");

  await go("data-grid");
  const grid = page.locator("#preview").getByRole("grid", { name: "Renewals" });
  await grid.focus();
  const bottom = () => grid.evaluate(({ parentElement: view }) => { view.scrollTop = view.scrollHeight; });
  const last = grid.locator('[data-r="9999"][data-c="0"]');
  await bottom();
  await last.waitFor({ state: "attached" });
  assert.ok(await grid.locator('[role="row"][data-id]').count() < 45);
  assert.ok(await hasActiveRow(grid), "keep active cell mounted when scrolling");
  await grid.press("ArrowDown");
  await last.waitFor({ state: "detached" });
  await grid.press("F2");
  const editor = grid.locator("[data-editing] input");
  await editor.waitFor();
  await bottom();
  await last.waitFor({ state: "attached" });
  assert.ok(await editor.evaluate((node) => document.activeElement === node), "preserve editor focus");
  await page.keyboard.press("Escape");
  await editor.waitFor({ state: "detached" });
  console.log("ok    virtualized Multi Select and Data Grid, offscreen focus, editing and keyboard selection");
}
