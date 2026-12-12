import { strict as assert } from "node:assert";

// Blocks built on the rebuilt controls: sizes and marks that once depended on the old control markup.
export async function checkBlocks({ page, go }) {
  const preview = page.locator("#preview");

  // The table's checkbox keeps its 18px box, centred in the cell, with a hit area wider than the box.
  await go("table");
  const cell = await preview.locator('tbody [role="checkbox"]').first().evaluate((box) => {
    const b = box.getBoundingClientRect();
    const c = box.closest("td").getBoundingClientRect();
    const hit = document.elementFromPoint(b.left + b.width / 2 - 13, b.top + b.height / 2)?.closest('[role="checkbox"]');
    return { size: [b.width, b.height], centred: Math.abs((b.left - c.left) - (c.right - b.right)) <= 1, wideHit: hit === box };
  });
  assert.deepEqual(cell, { size: [18, 18], centred: true, wideHit: true }, "table checkbox");

  // A running workflow draws the square on its Stop button.
  await go("ai-workflow");
  await preview.getByRole("button", { name: /^(Test run|Run again)$/ }).first().click();
  const square = await preview.getByRole("button", { name: "Stop" }).evaluate((button) => {
    const shape = button.querySelector("svg rect").getBBox();
    return shape.width > 0 && shape.height > 0;
  });
  assert.ok(square, "the Stop button draws no square");

  // The reveal countdown rings the whole reveal button, not a 16px corner of it.
  await go("provider-keys");
  const reveal = preview.locator("button[data-reveal]").first();
  await reveal.click();
  const ring = await reveal.evaluate((button) => {
    const svg = button.parentElement.closest("span").querySelector('svg[aria-hidden="true"]:has(circle)');
    const a = button.getBoundingClientRect();
    const b = svg.getBoundingClientRect();
    return [a.left, a.top, a.width, a.height].every((v, i) => Math.abs(v - [b.left, b.top, b.width, b.height][i]) < .5);
  });
  assert.ok(ring, "the reveal countdown does not ring its button");
  await reveal.click();
  console.log("ok    table checkbox, workflow stop mark and reveal countdown");
}
