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
}
