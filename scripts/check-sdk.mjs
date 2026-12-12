import { strict as assert } from "node:assert";

export async function checkSDK(page) {
  await page.evaluate(() => import("/scripts/sdk-fixture.tsx").then(() => undefined));
  const fixture = page.locator("#sdk-fixture");
  try {
    const tags = fixture.getByRole("textbox", { name: "Languages" });
    await tags.fill("東京");
    for (const detail of [{ isComposing: true }, { keyCode: 229 }]) {
      await tags.dispatchEvent("keydown", { key: "Enter", ...detail });
      assert.equal(await tags.inputValue(), "東京", "IME confirmation must not create a tag");
    }
    await tags.press("Enter");
    assert.equal(await tags.inputValue(), "");

    const segments = fixture.getByRole("group", { name: "Section" });
    await segments.getByText("One").press("ArrowLeft");
    assert.equal(await segments.getByText("Three").getAttribute("aria-pressed"), "true");
    const select = fixture.getByRole("combobox", { name: "Dessert" });
    await select.press("e");
    await select.press("t");
    await fixture.getByRole("option", { name: "Étoile" }).and(page.locator("[data-active]")).waitFor();
    await select.press("Escape");
    await fixture.getByRole("option").first().waitFor({ state: "detached" });

    const hold = fixture.getByRole("button", { name: "Hold to save" });
    await hold.focus();
    await page.keyboard.down("Space");
    await fixture.locator('[data-state="holding"]').waitFor();
    await page.keyboard.press("Escape");
    await page.keyboard.up("Space");
    assert.equal(await hold.getAttribute("data-state"), "idle");
    await page.keyboard.down("Space");
    await fixture.locator('[data-state="done"]').waitFor();
    await page.keyboard.up("Space");
    assert.equal(await fixture.locator("output").textContent(), "1");

    const grid = fixture.getByRole("grid", { name: "Locations" });
    const cell = grid.locator('[data-r="0"][data-c="0"]');
    await grid.press("Alt+ArrowDown");
    const editor = grid.locator("[data-editing] input");
    await editor.press("ArrowUp");
    const active = grid.locator('[role="option"][aria-selected="true"]');
    assert.equal(await active.getAttribute("aria-posinset"), "1000");
    assert.equal(await active.getAttribute("aria-setsize"), "1000");
    assert.ok(await grid.getByRole("option").count() < 40);
    assert.ok(await active.evaluate(node => {
      const list = node.closest('[role="listbox"]').getBoundingClientRect();
      const row = node.getBoundingClientRect();
      return row.top >= list.top - 1 && row.bottom <= list.bottom + 1;
    }), "last option should scroll into view");
    await editor.press("Enter");
    await cell.getByText("Site 999", { exact: true }).waitFor();
    await grid.press("Control+z");
    await cell.getByText("Site 0", { exact: true }).waitFor();
    await grid.press("Control+Shift+z");
    await cell.getByText("Site 999", { exact: true }).waitFor();

    // Leaving the editor by pointer should not send focus back to the grid on the next frame.
    await grid.press("Alt+ArrowDown");
    await editor.press("Escape");
    await select.click();
    await fixture.getByRole("listbox").waitFor();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await select.getAttribute("aria-expanded"), "true");
    await page.mouse.click(6, 6);
    await fixture.getByRole("listbox").waitFor({ state: "detached" });

    const header = grid.getByRole("columnheader").filter({ hasText: "Site" });
    const handle = header.locator(":scope > div[aria-hidden]").last();
    await handle.scrollIntoViewIfNeeded();
    const initial = (await header.boundingBox()).width;
    for (const cancel of ["escape", "blur"]) {
      const box = await handle.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + 56, box.y + box.height / 2, { steps: 3 });
      await page.waitForFunction(({ node, width }) => node.offsetWidth > width, { node: await header.elementHandle(), width: initial });
      if (cancel === "escape") await page.keyboard.press("Escape");
      else await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      await page.mouse.up();
      assert.equal((await header.boundingBox()).width, initial, "cancel restores the original width");
    }

    const draft = fixture.getByRole("textbox", { name: "Draft" });
    await draft.focus();
    await page.keyboard.type("Orbit");
    assert.equal(await draft.textContent(), "Orbit");
    await draft.press("Control+z");
    assert.equal(await draft.textContent(), "");
    await draft.press("Control+Shift+z");
    assert.equal(await draft.textContent(), "Orbit");

    const pad = fixture.getByRole("img", { name: /^Sign here/ });
    await pad.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await pad.boundingBox();
    await page.mouse.move(x + width / 3, y + height / 3);
    await page.mouse.down();
    await page.mouse.move(x + width / 2, y + height / 2, { steps: 8 });
    await page.mouse.up();
    await fixture.getByRole("img", { name: /1 stroke/ }).waitFor();
    await pad.press("Control+z");
    await fixture.getByRole("img", { name: /Sign here. Empty/ }).waitFor();
    await pad.press("Control+Shift+z");
    await fixture.getByRole("img", { name: /1 stroke/ }).waitFor();
    await fixture.getByRole("button", { name: "Browse projects" }).click();
    const search = page.getByRole("combobox", { name: "Search commands" });
    const list = page.getByRole("listbox", { name: "Commands" });
    await search.waitFor();
    await list.getByRole("option", { name: "Site 0", exact: true }).waitFor();
    assert.ok(await list.getByRole("option").count() < 40, "long command lists stay windowed");
    await list.evaluate(node => { node.scrollTop = node.scrollHeight; });
    await list.getByRole("option", { name: "Site 999" }).waitFor();
    assert.ok(await search.evaluate(node => !!document.getElementById(node.getAttribute("aria-activedescendant"))));
    await search.fill("Site 99");
    await search.press("ArrowDown");
    await search.press("Enter");
    assert.equal(await fixture.getAttribute("data-command"), "Site 990");
    await list.waitFor({ state: "detached" });
    console.log("ok    SDK composition, RTL, typeahead, hold and drag cancellation, focus transfer, virtual lists and undo/redo");
  } finally {
    await page.evaluate(() => import("/scripts/sdk-fixture.tsx").then(m => m.unmount()));
  }
}
