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

  // ModelPicker's pill layout sits in PromptStudio's header as the version chip does: as tall, as round, the same
  // hairline and no shadow, as wide as its text, its menu at its end.
  await go("prompt-studio");
  const modelPill = preview.locator('[data-layout="inline"] button').first();
  const chip = preview.locator('[class*="_header_"] button').first();
  const look = (button) => button.evaluate((node) => {
    const style = getComputedStyle(node);
    return [node.getBoundingClientRect().height, style.borderRadius, style.borderColor, style.boxShadow, style.fontSize];
  });
  assert.deepEqual(await look(modelPill), await look(chip), "the model pill doesn't match the version chip");
  assert.deepEqual(await modelPill.evaluate((node) => {
    const box = node.getBoundingClientRect();
    const header = node.closest('[class*="_header_"]').getBoundingClientRect();
    return {
      containment: getComputedStyle(node.closest('[data-layout="inline"]')).containerType,
      collapsed: box.width < 100,
      inside: box.left >= header.left && box.right <= header.right + .5,
    };
  }), { containment: "normal", collapsed: false, inside: true }, "the model pill collapsed or spilled out of the header");
  const pillBox = await modelPill.boundingBox();
  await modelPill.click();
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Search models");
  const menuBox = await page.locator('[data-slot="menu"]').boundingBox();
  assert.ok(Math.abs(menuBox.x + menuBox.width - (pillBox.x + pillBox.width)) < 8, "the pill's menu isn't at its end");
  await page.keyboard.type("opus");
  await page.keyboard.press("Enter");
  await preview.getByRole("button", { name: /^Model: Opus 5\.5 \w+ effort$/ }).waitFor();
  // The header's controls take the theme's corners, round only when the theme's radius is full.
  const studioCorners = () => preview.locator('[class*="_header_"] button, [class*="_run_"], [class*="_field_"] input').evaluateAll((nodes) =>
    nodes.map((node) => parseFloat(getComputedStyle(node).borderTopLeftRadius)));
  assert.ok((await studioCorners()).every((radius) => radius > 0 && radius < 20), "a header control is a pill at the default radius");
  const studioTheme = preview.locator("[data-pui-theme]").first();
  const themeRadius = await studioTheme.getAttribute("data-pui-radius");
  await studioTheme.evaluate((node) => node.setAttribute("data-pui-radius", "full"));
  assert.ok((await studioCorners()).every((corner) => corner > 100), "a header control isn't round at the full radius");
  await studioTheme.evaluate((node, value) => node.setAttribute("data-pui-radius", value), themeRadius);
  // idleOutput="hidden": no reply frame until a run, then the reply.
  const studio = page.locator("#examples");
  assert.equal(await studio.locator('[class*="_outputFrame_"]').count(), 0, "an idle reply frame shows");
  await studio.getByRole("button", { name: "Run prompt" }).click();
  await studio.getByText(/^P2\. The customer cannot export reports/).waitFor();

  // Every model mark draws, no two copies share a gradient id, and a model id served through a platform finds its maker.
  await go("model-marks");
  const marks = await preview.locator("svg[data-mark]").evaluateAll((nodes) => nodes.map((node) => {
    const box = node.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && node.getAttribute("aria-hidden") === "true" && node.childElementCount > 0;
  }));
  assert.ok(marks.length >= 15 && marks.every(Boolean), "a model mark draws nothing or is announced");
  assert.equal(await page.evaluate(() => {
    const ids = [...document.querySelectorAll("svg[data-mark] [id]")].map((node) => node.id);
    return ids.length - new Set(ids).size;
  }), 0, "two model marks share a gradient id");
  const lookup = preview.getByTestId("mark-lookup");
  assert.equal(await lookup.innerText(), "Made by claude");
  for (const [id, said] of [["@cf/meta/llama-3.1-8b-instruct", "Made by meta"], ["openai/gpt-4o-mini", "Made by openai"],
    ["o3-mini", "Made by openai"], ["deepseek-r1-distill-qwen-32b", "Made by deepseek"], ["amazon.nova-pro", "No mark for this id"]]) {
    await preview.getByRole("textbox", { name: "Model id" }).fill(id);
    assert.equal(await lookup.innerText(), said, id);
  }

  // Every Button variant casts the same drop under its box and nothing above it, so buttons in a row read as one height.
  await go("button");
  const drops = await page.evaluate(() => Object.fromEntries(["primary", "secondary", "danger"].map((variant) => {
    const button = document.querySelector(`#preview button[class*="_${variant}_"]`);
    const outer = getComputedStyle(button).boxShadow.split(/,(?![^(]*\))/).filter((shadow) => !shadow.includes("inset"))
      .map((shadow) => shadow.match(/-?[\d.]+px/g).map(parseFloat));
    return [variant, outer];
  })));
  assert.deepEqual(drops.primary, drops.secondary, "a primary button's drop differs from a secondary one's");
  assert.deepEqual(drops.danger, drops.secondary, "a danger button's drop differs from a secondary one's");
  assert.ok(drops.secondary.every(([, y, blur, spread]) => blur + spread - y <= 0), "a button's drop reaches above its box");

  // A cost under a hundredth of a cent shows its significant digits, and a free model reads $0.00, never $0.0000.
  await go("generation-stats");
  const costs = page.locator("#examples");
  await costs.getByText("$0.000038", { exact: true }).first().waitFor();
  await costs.getByText("$0.00", { exact: true }).first().waitFor();
  assert.equal(await costs.getByText("$0.0000", { exact: true }).count(), 0, "a cost reads as $0.0000");

  // A failed run says so in the danger tone, shows its error, and Run again starts it over.
  await go("agent-run");
  const failedRun = page.locator("#examples section").filter({ hasText: "Summarize the incident log" });
  const failedStatus = failedRun.locator('[data-status="failed"]');
  assert.equal((await failedStatus.innerText()).trim(), "Failed");
  assert.equal(await failedStatus.evaluate((node) => getComputedStyle(node).color),
    await failedStatus.evaluate((node) => { const probe = node.appendChild(document.createElement("i"));
      probe.style.color = "var(--pui-danger)"; const color = getComputedStyle(probe).color; probe.remove(); return color; }), "a failed run isn't in the danger tone");
  await failedRun.getByRole("region", { name: "Run failed" }).getByText(/^The provider rejected the request/).waitFor();
  await failedRun.getByRole("button", { name: "Run again" }).click();
  await failedRun.getByRole("button", { name: "Start run", exact: true }).click();
  await failedRun.locator('[data-status="failed"]').waitFor();

  // A running workflow draws the square on its Stop button.
  await go("ai-workflow");
  await preview.getByRole("button", { name: /^(Test run|Run again)$/ }).first().click();
  const square = await preview.getByRole("button", { name: "Stop" }).evaluate((button) => {
    // Whatever element draws the square, a rect or a path, it has to have an area.
    const shape = button.querySelector("svg :is(rect, path)")?.getBBox();
    return Boolean(shape && shape.width > 0 && shape.height > 0);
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

  // The arming status pill is as wide as its current label, with no room kept for a longer one.
  await go("arming-switch");
  const pill = await preview.locator("header > span[data-status]").first().evaluate((status) => {
    const labels = status.lastElementChild;
    const range = document.createRange();
    range.selectNodeContents(labels.querySelector("[data-active]"));
    return Math.abs(labels.getBoundingClientRect().width - range.getBoundingClientRect().width) < .5;
  });
  assert.ok(pill, "the arming status pill keeps room for a longer label");

  // The switch thumb keeps the same gap on every side, and a press stretches it inward, never past the track's end.
  await go("switch");
  const track = preview.getByRole("switch").first();
  const gaps = (control) => control.evaluate((element) => {
    const a = element.getBoundingClientRect();
    const b = element.querySelector('[data-slot="thumb"]').getBoundingClientRect();
    const outer = element.dataset.state === "checked" ? a.right - b.right : b.left - a.left;
    return [outer, b.top - a.top, a.bottom - b.bottom];
  });
  // Equal fractional DOM gaps can paint a pixel apart on a 1x screen.
  for (const control of await preview.getByRole("switch").all()) {
    assert.deepEqual(await gaps(control), [3, 3, 3], "switch thumb needs equal whole-pixel insets");
  }
  const box = await track.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await track.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((a) => a.finished)));
  const held = await gaps(track);
  await page.mouse.move(0, 0);
  await page.mouse.up();
  assert.deepEqual(held, [3, 3, 3], "a held switch thumb moves off its end");

  // Calendar month buttons round their hover to the bar's corner, inset by its padding.
  await go("calendar");
  const corner = await preview.getByRole("button", { name: "Previous month" }).first().evaluate((button) => {
    const bar = getComputedStyle(button.parentElement);
    return parseFloat(getComputedStyle(button).borderTopLeftRadius) - (parseFloat(bar.borderTopLeftRadius) - parseFloat(bar.paddingTop));
  });
  assert.ok(Math.abs(corner) < .5, "calendar month buttons are not concentric with their bar");

  // The pill's last inline action sits as far from its end as from its top and bottom, so its corners share the end cap's centre.
  await go("agent-status");
  for (const name of ["Approve", "Retry"]) {
    const gap = await page.getByRole("button", { name, exact: true }).last().evaluate((button) => {
      const pill = button.closest("[data-expanded]");
      const p = pill.getBoundingClientRect();
      const b = button.getBoundingClientRect();
      const edge = parseFloat(getComputedStyle(pill).borderTopWidth);
      const inset = [b.top - p.top, p.bottom - b.bottom, p.right - b.right].map((n) => n - edge);
      const cap = parseFloat(getComputedStyle(pill).borderTopRightRadius) - edge;
      const radius = Math.min(parseFloat(getComputedStyle(button).borderTopRightRadius), b.height / 2);
      return Math.max(...inset.map((n) => Math.abs(n - inset[0])), Math.abs(cap - inset[0] - radius));
    });
    assert.ok(gap < .5, name + " is not concentric with the agent status pill: " + gap);
  }

  // DropdownMenu takes the menu radius and the menu-item radius, like Select and Combobox.
  await go("dropdown-menu");
  await preview.getByRole("button", { name: "Project actions", exact: true }).click();
  const corners = await page.locator('[data-slot="menu"]').evaluate((menu) => {
    const probe = menu.appendChild(document.createElement("div"));
    const token = (name) => {
      probe.style.borderTopLeftRadius = `var(${name})`;
      return getComputedStyle(probe).borderTopLeftRadius;
    };
    const row = menu.querySelector('[data-slot="menu-item"]');
    const result = [getComputedStyle(menu).borderTopLeftRadius, token("--pui-radius-menu"),
      getComputedStyle(row).borderTopLeftRadius, token("--pui-radius-menu-item")];
    probe.remove();
    return result;
  });
  assert.equal(corners[0], corners[1], "menu corner " + corners);
  assert.equal(corners[2], corners[3], "menu row corner " + corners);
  await page.keyboard.press("Escape");

  // A small TagInput stands as tall as the small Input beside it, with its tags still on one row.
  await go("tag-input");
  const examples = page.locator("#examples");
  const [inputHeight, tagHeight] = await Promise.all(["Deployment", "Model names"].map((name) =>
    examples.getByRole("textbox", { name, exact: true }).evaluate((field) =>
      (field.closest('[class*="_control_"]') ?? field).getBoundingClientRect().height)));
  assert.ok(Math.abs(inputHeight - tagHeight) < .5, `small TagInput is ${tagHeight}px beside a ${inputHeight}px Input`);

  // The colour chip sits as far from the pill's rounded end as from its top and bottom, at any scale.
  await go("color-picker");
  for (const scale of [".8", "1", "1.2"]) {
    const inset = await preview.locator(".stage-frame").evaluate((stage, scale) => {
      stage.setAttribute("data-pui-theme", "");
      stage.style.setProperty("--pui-scale", scale);
      const chip = stage.querySelector("button [class*=chip]");
      const a = chip.closest("button").getBoundingClientRect();
      const c = chip.getBoundingClientRect();
      return [c.left - a.left, c.top - a.top, a.bottom - c.bottom];
    }, scale);
    assert.ok(inset.every((gap) => Math.abs(gap - inset[0]) < .5), "colour chip is off centre at scale " + scale + ": " + inset);
  }
  console.log("ok    table checkbox, one button silhouette, small costs, failed agent run, studio model pill, header corners and hidden idle reply, model marks and lookup, workflow stop mark, reveal countdown, arming pill, switch thumb, calendar buttons, agent status actions, menu corners, small tag input and colour chip");
}
