import { strict as assert } from "node:assert";

// The AI chat preview: the trailing question streams a reply on view; send, stop, retry, edit, version switching,
// the model and chat menus, and the reasoning toggle all work from the keyboard-visible controls.
export async function checkAiChat({ page, go, role, checkAccessibility }) {
  await go("ai-chat");
  const scope = '#preview section[aria-label="AI chat"]';
  const chat = page.locator(scope);
  const find = (name, kind = "button") => chat.getByRole(kind, { name, exact: true });
  const turns = chat.locator("article");
  const announced = (text) => chat.locator('[role="status"]').filter({ hasText: text }).waitFor({ state: "attached", timeout: 15000 });
  const idle = () => chat.locator('article[aria-busy="true"]').waitFor({ state: "detached", timeout: 15000 });
  const version = (article, n, of) => article.getByRole("group", { name: `Version ${n} of ${of}`, exact: true });
  await chat.scrollIntoViewIfNeeded();

  // The trailing question is answered once the block is in view, with its tool, and the reply finishes.
  await announced("Reply finished");
  await idle();
  const last = turns.last();
  assert.equal(await turns.count(), 2);
  await last.getByRole("button", { name: /^Queried orders/ }).waitFor();
  await last.getByText("About 23 minutes.", { exact: false }).waitFor();
  assert.equal(await find("Stop reply").count(), 0);
  await checkAccessibility(scope);

  // The reasoning line is a disclosure.
  const thought = turns.first().getByRole("button", { name: /^Thought for 4s/ });
  assert.equal(await thought.getAttribute("aria-expanded"), "false");
  await thought.click();
  assert.equal(await thought.getAttribute("aria-expanded"), "true");
  await turns.first().locator(`#${CSS_ESCAPE(await thought.getAttribute("aria-controls"))}`).getByText("validated CHECK", { exact: false }).waitFor();
  await thought.click();

  // The model menu changes the chip; the next reply is written by that model.
  await find("Model: Claude Opus 5.5").click();
  await page.getByRole("menuitemradio", { name: /^Claude Sonnet 5\.5/ }).click();
  await find("Model: Claude Sonnet 5.5").waitFor();
  await announced("Model: Claude Sonnet 5.5");
  console.log("ok    ai chat answers on view, reasoning disclosure, model menu");

  // Sending streams a reply; Stop ends it and says so.
  const composer = find("Message", "textbox");
  await composer.fill("Any tips for faster deploys?");
  await composer.press("Enter");
  assert.equal(await composer.inputValue(), "");
  await find("Stop reply").click();
  await announced("Reply stopped");
  await idle();
  assert.equal(await turns.count(), 3);
  await turns.last().getByText("Stopped", { exact: true }).waitFor();
  await find("Send message").waitFor();

  // Retry adds a version; Previous switches back to the stopped one.
  await turns.last().getByRole("button", { name: "Retry", exact: true }).click();
  await announced("Reply finished");
  await idle();
  await version(turns.last(), 2, 2).getByText("2 / 2").waitFor();
  assert.equal(await turns.last().getByText("Stopped", { exact: true }).count(), 0);
  await version(turns.last(), 2, 2).getByRole("button", { name: "Previous version" }).click();
  await version(turns.last(), 1, 2).waitFor();
  await turns.last().getByText("Stopped", { exact: true }).waitFor();
  console.log("ok    ai chat send, stop, retry versions and version switching");

  // Editing a question makes a version of its turn; later turns stay with the version they followed.
  const first = turns.first();
  await first.getByRole("button", { name: "Edit", exact: true }).click();
  const edit = first.getByRole("textbox", { name: "Edit message" });
  assert.ok(await edit.evaluate((el) => el === document.activeElement));
  await edit.press("Escape");
  await first.getByRole("button", { name: "Edit", exact: true }).waitFor();
  await first.getByRole("button", { name: "Edit", exact: true }).click();
  await edit.fill("How do we add a non-null region column to a 40M row table without downtime?");
  await edit.press("Enter");
  await announced("Reply finished");
  await idle();
  assert.equal(await turns.count(), 1);
  await version(first, 2, 2).waitFor();
  await first.getByText("without downtime?", { exact: false }).waitFor();
  await version(first, 2, 2).getByRole("button", { name: "Previous version" }).click();
  await version(first, 1, 2).waitFor();
  assert.equal(await turns.count(), 3);
  console.log("ok    ai chat edit versions keep their own later turns");

  // The chat menu opens an earlier chat settled, and New chat shows the empty state.
  await find("Chats, current: Add region to orders").click();
  await page.getByRole("menuitem", { name: "Partition the events table" }).click();
  await find("Chats, current: Partition the events table").waitFor();
  await turns.first().getByText("Range partitions by month", { exact: false }).waitFor();
  assert.equal(await find("Stop reply").count(), 0);
  await find("New chat").click();
  await chat.getByRole("heading", { name: "What are we working on?" }).waitFor();
  assert.equal(await turns.count(), 0);
  await checkAccessibility(scope);
  console.log("ok    ai chat history menu, new chat empty state, accessibility");
}

const CSS_ESCAPE = (id) => id.replace(/[^\w-]/g, (c) => `\\${c}`);
