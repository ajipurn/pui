import { strict as assert } from "node:assert";

export async function checkControls({ page, go, role, checkAccessibility }) {
  const preview = page.locator("#preview .stage-frame");
  const find = (role, name) => preview.getByRole(role, { name, exact: true });
  const open = async (key) => {
    await go(key);
    await checkAccessibility("#preview .stage-frame");
  };

  await open("search-field");
  const search = find("searchbox", "Find a page");
  await search.fill("settings");
  assert.doesNotMatch(await preview.innerText(), /Overview/);
  await find("button", "Clear search").click();
  assert.equal(await search.inputValue(), "");
  assert.ok(await search.evaluate((el) => el === document.activeElement));

  await open("password-field");
  const password = preview.locator("input");
  for (const [action, type] of [["Show", "text"], ["Hide", "password"]]) {
    await find("button", action + " password").click();
    assert.equal(await password.getAttribute("type"), type);
    assert.equal(await password.inputValue(), "sample-only");
  }

  await open("textarea");
  const notes = find("textbox", "Release notes");
  await notes.fill("");
  assert.equal(await notes.getAttribute("aria-invalid"), "true");
  await notes.fill("Release 1");
  assert.equal(await preview.getByRole("alert").count(), 0);

  await open("radio-group");
  await find("radio", "Daily digest").press("ArrowDown");
  assert.ok(await find("radio", "Never").isChecked());
  console.log("ok    search, password, textarea validation and radio navigation");

  // Number field: steps from the preview, then the examples' settings rows, whose fields hide their labels and may be empty.
  await open("number-field");
  const seats = find("spinbutton", "Seats");
  await find("button", "Increase Seats").click();
  assert.equal(await seats.getAttribute("aria-valuenow"), "9");
  const settings = page.locator("#examples");
  const temperature = settings.getByRole("spinbutton", { name: "Temperature", exact: true });
  const request = settings.locator("pre");
  await temperature.scrollIntoViewIfNeeded();
  // hideLabel: the field is named "Temperature", yet no label row sits above its control.
  const labelRow = await temperature.evaluate((input) => {
    const top = (part) => input.closest(`[class*="_${part}_"]`).getBoundingClientRect().top;
    return Math.round(top("control") - top("field"));
  });
  assert.equal(labelRow, 0);
  assert.equal(await temperature.getAttribute("aria-valuenow"), null);
  assert.equal(await temperature.getAttribute("aria-valuetext"), "Default");
  assert.equal(await request.innerText(), '{"retries":2}');
  // The first step on an empty field sets emptyStart; the next one steps from it.
  await settings.getByRole("button", { name: "Increase Temperature" }).click();
  assert.equal(await temperature.inputValue(), "1.0");
  await settings.getByRole("button", { name: "Increase Temperature" }).click();
  assert.equal(await request.innerText(), '{"temperature":1.1,"retries":2}');
  // Clearing the text unsets it, and a controlled null empties it again.
  await temperature.fill("");
  assert.equal(await request.innerText(), '{"retries":2}');
  assert.equal(await temperature.getAttribute("aria-valuetext"), "Default");
  await temperature.press("ArrowDown");
  await settings.getByRole("button", { name: "Increase Max tokens" }).click();
  assert.equal(await request.innerText(), '{"temperature":1,"max_tokens":4096,"retries":2}');
  await settings.getByRole("button", { name: "Use defaults", exact: true }).click();
  assert.equal(await request.innerText(), '{"retries":2}');
  assert.equal(await temperature.inputValue(), "");
  await checkAccessibility("#examples");
  console.log("ok    number field steps, hidden labels, empty values and emptyStart");

  // Elastic and ruler sliders in settings rows: hideLabel keeps the name for the control but nothing sits above it, and
  // the compact ruler draws no readout.
  for (const [key, name, from, to] of [["elastic-slider", "Corners", "Medium", "Large"], ["ruler-slider", "Scale", "100 %", "105 %"]]) {
    await open(key);
    const slider = page.locator("#examples").getByRole("slider", { name, exact: true });
    await slider.scrollIntoViewIfNeeded();
    const above = await slider.evaluate((el) => {
      const root = el.closest('[class*="_root_"]');
      const top = (node) => node.getBoundingClientRect().top;
      return Math.round(top(el.closest('[class*="_body_"], [class*="_viewport_"]')) - top(root));
    });
    assert.equal(above, 0, `${name}: nothing above the control`);
    assert.equal(await slider.getAttribute("aria-valuetext"), from);
    await slider.press("ArrowRight");
    await page.waitForFunction(([el, text]) => el.getAttribute("aria-valuetext") === text, [await slider.elementHandle(), to]);
  }
  assert.equal(await page.locator('#examples [class*="_readout_"]').count(), 0);
  await checkAccessibility("#examples");
  console.log("ok    elastic and ruler sliders with hidden labels in settings rows, ruler without readout");

  await open("badge");
  await find("button", "Approve review").click();
  await preview.getByText("Approved", { exact: true }).waitFor();
  await find("button", "Reopen review").waitFor();

  await open("progress");
  const checklist = find("progressbar", "Review checklist");
  assert.equal(await checklist.getAttribute("aria-valuetext"), "2 of 5");
  await find("button", "Mark complete").click();
  assert.equal(await checklist.getAttribute("aria-valuenow"), "3");

  await open("breadcrumb");
  await find("button", "Projects").click();
  await find("button", "Orbit launch").click();
  assert.equal(await preview.locator('[aria-current="page"]').innerText(), "Orbit launch");

  await open("segmented-control");
  await find("button", "In review").press("End");
  assert.equal(await find("button", "Approved").getAttribute("aria-pressed"), "true");

  await open("accordion");
  const first = find("button", "What is included?");
  assert.equal(await first.getAttribute("aria-expanded"), "true");
  await first.press("ArrowDown");
  await page.keyboard.press("Enter");
  assert.equal(await first.getAttribute("aria-expanded"), "false");
  assert.equal(await find("button", "Can I use this in a product?").getAttribute("aria-expanded"), "true");

  await open("tabs");
  const draft = find("textbox", "Draft notes");
  await draft.fill("Keep this draft");
  await find("tab", "Draft").press("ArrowRight");
  await preview.getByRole("tab", { name: "History", selected: true }).waitFor();
  assert.ok(await draft.isHidden());
  await find("tab", "History").press("ArrowLeft");
  assert.equal(await draft.inputValue(), "Keep this draft");
  console.log("ok    badge, progress, breadcrumb, segments, accordion and mounted tabs");

  await open("file-dropzone");
  const picker = preview.locator('input[type="file"]');
  const file = (name, mimeType) => ({ name, mimeType, buffer: Buffer.from("preview") });
  await picker.setInputFiles([file("keep.pdf", "application/pdf"), file("skip.xyz", "text/plain")]);
  assert.match(await preview.getByRole("alert").innerText(), /skip.xyz/);
  await find("button", "Remove keep.pdf").click();
  assert.equal(await preview.getByText("keep.pdf", { exact: true }).count(), 0);

  await open("tooltip");
  const star = find("button", "Favorite");
  await star.hover();
  await role("tooltip", "Add to favorites").waitFor();
  await star.click();
  await role("tooltip", "Remove from favorites").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("tooltip").waitFor({ state: "detached" });
  console.log("ok    file validation, removal and tooltip updates");

  await open("drawer");
  const launch = find("button", "Export options");
  await find("button", "Left").click();
  await launch.click();
  const panel = role("dialog", "Export project");
  assert.equal(await panel.getAttribute("data-side"), "left");
  const handle = await panel.locator('[data-slot="drag-handle"]').boundingBox();
  await page.mouse.move(handle.x + handle.width - 4, handle.y + 10);
  await page.mouse.down();
  await page.mouse.move(1, handle.y + 10, { steps: 5 });
  await page.mouse.up();
  await panel.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement.textContent === "Export options");

  await page.setViewportSize({ width: 320, height: 720 });
  await open("dropdown-menu");
  await find("button", "Project actions").press("Enter");
  await role("menuitem", "Download brief").press("Enter");
  await preview.getByText("Brief queued", { exact: true }).waitFor();
  // The submenu and the menu-to-dialog cases live in the Examples section under the preview.
  await page.getByRole("button", { name: "View options", exact: true }).press("Enter");
  await page.getByRole("menuitem", { name: /^Theme/ }).press("ArrowRight");
  const dark = role("menuitemradio", "Dark");
  await dark.waitFor();
  const submenu = await page.locator('[data-slot="submenu"]').boundingBox();
  assert.ok(submenu.x >= 0 && submenu.x + submenu.width <= 320, "submenu fits phone screen");
  await dark.press("Enter");
  await page.getByText("Last action: Theme: dark", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Connection actions", exact: true }).click();
  await role("menuitem", "Edit connection").click();
  await role("dialog", "Edit connection").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement.getAttribute("aria-label") === "Connection actions");
  console.log("ok    drawer drag, mobile submenu selection, menu to dialog and focus return");
  const phone = page.viewportSize();
  await page.setViewportSize({ width: 1366, height: 940 });

  // Provider connection: a test validates first and lists the models; the API choice switches Bedrock's fields; an edit
  // keeps a blank stored key until its endpoint changes; typed deployments test the key; a failed save stays open.
  await open("provider-connection");
  const card = preview.locator("section").filter({ has: page.getByRole("heading", { name: "Add a connection" }) });
  await card.getByRole("button", { name: "Load models" }).click();
  await card.getByText("API key is required.").waitFor();
  await card.getByLabel("API key", { exact: true }).fill("sk-test-1234");
  await card.getByRole("button", { name: "Load models" }).click();
  await card.getByText("Connected. The provider lists 14 models.").waitFor();
  assert.equal(await card.getByRole("region", { name: "14 models" }).locator("li").count(), 14);
  await card.getByLabel("Organization").fill("org-1");
  await card.getByText("Not loaded yet. Load the models to check the connection.").waitFor();
  await card.getByRole("combobox", { name: "Provider" }).click();
  await page.getByRole("option", { name: /^Amazon Bedrock/ }).click();
  await card.getByLabel("Access key ID").waitFor();
  await card.getByRole("button", { name: "Mantle", exact: true }).click();
  await card.getByLabel("Endpoint URL").waitFor();
  assert.equal(await card.getByLabel("Access key ID").count(), 0);

  const examples = page.locator("#examples");
  await examples.getByRole("listitem").filter({ hasText: "Team vLLM" }).getByRole("button", { name: "Edit" }).click();
  const edit = role("dialog", "Edit Team vLLM");
  await edit.getByText("Stored as nw-…7f21. Leave blank to keep it.").waitFor();
  await checkAccessibility('[role="dialog"]');
  await edit.getByLabel("Base URL").fill("https://llm-2.northwind.dev/v1");
  await edit.getByRole("button", { name: "Save" }).click();
  await edit.getByRole("alert").filter({ hasText: "The endpoint changed, so enter this again." }).waitFor();
  await edit.getByLabel("Base URL").fill("https://llm.northwind.dev/v1");
  await edit.getByRole("button", { name: "Save" }).click();
  await edit.waitFor({ state: "detached" });
  await examples.getByText("Saved Team vLLM.").waitFor();

  await examples.getByRole("listitem").filter({ hasText: "Production Foundry" }).getByRole("button", { name: "Edit" }).click();
  const foundry = role("dialog", "Edit Production Foundry");
  await foundry.getByRole("button", { name: "Test key" }).click();
  await foundry.getByText("The key works for 2 deployments.").waitFor();
  await page.keyboard.press("Escape");
  await foundry.waitFor({ state: "detached" });

  await examples.getByLabel("Make the next save fail").check();
  await examples.getByRole("button", { name: "Add connection" }).click();
  const add = role("dialog", "Add a connection");
  await add.getByLabel("Name").fill("Bedrock");
  await add.getByLabel("Access key ID").fill("AKIAEXAMPLE");
  await add.getByLabel("Secret access key").fill("secret");
  await add.getByRole("button", { name: "Save" }).click();
  await add.getByRole("alert").filter({ hasText: "a connection with this name already exists" }).waitFor();
  assert.ok(await add.isVisible(), "a failed save closed the dialog");
  await page.keyboard.press("Escape");
  console.log("ok    provider connection test, conditional fields, stored and re-entered secrets, typed models, failed save");

  // SelectionToolbar: "2 selected" on screen; floating, it docks 16px above the window's foot, centred under its anchor
  // even after the anchor resizes; the clear button has a tooltip; Escape clears; a phone's dock spans the window.
  await open("selection-toolbar");
  const inlineBar = preview.getByRole("toolbar", { name: "Selection actions" });
  assert.match((await inlineBar.innerText()).replace(/\s+/g, " "), /^2 selected/);
  const modelTable = page.getByTestId("st-table");
  await modelTable.scrollIntoViewIfNeeded();
  await modelTable.getByLabel("o3", { exact: true }).check();
  await modelTable.getByLabel("gpt-4.1", { exact: true }).check();
  const floatingBar = page.locator('[data-slot="selection-dock"]').getByRole("toolbar");
  await floatingBar.waitFor();
  const placed = async () => {
    await floatingBar.evaluate((node) => Promise.all(node.getAnimations().map((animation) => animation.finished)).then(() => {}));
    const [t, b] = [await modelTable.boundingBox(), await floatingBar.boundingBox()];
    return [Math.round(Math.abs(t.x + t.width / 2 - (b.x + b.width / 2))), Math.round(page.viewportSize().height - (b.y + b.height))];
  };
  assert.deepEqual(await placed(), [0, 16], "floating bar off its anchor's centre or the foot");
  await checkAccessibility('[data-slot="selection-dock"]');
  await modelTable.evaluate((node) => { node.style.width = "60%"; });
  await page.waitForTimeout(100);
  assert.deepEqual(await placed(), [0, 16], "floating bar did not follow its anchor");
  await floatingBar.getByRole("button", { name: "Delete" }).focus();
  await page.keyboard.press("Tab");
  await page.getByRole("tooltip", { name: "Clear selection" }).waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("tooltip").waitFor({ state: "detached" });
  await page.keyboard.press("Escape");
  await floatingBar.waitFor({ state: "detached" });
  assert.equal(await modelTable.getByRole("checkbox", { checked: true }).count(), 0);
  await page.setViewportSize({ width: 375, height: 812 });
  await modelTable.getByLabel("o4-mini", { exact: true }).check();
  await floatingBar.waitFor();
  assert.deepEqual(await floatingBar.evaluate((node) => {
    const box = node.getBoundingClientRect();
    return [box.left >= 0 && box.right <= innerWidth, box.width > innerWidth * .8];
  }), [true, true], "a phone's floating bar should span the window");
  await page.keyboard.press("Escape");
  await page.setViewportSize(phone);
  console.log("ok    selection toolbar count, floating dock under its anchor, tooltip, Escape and phone width");
}
