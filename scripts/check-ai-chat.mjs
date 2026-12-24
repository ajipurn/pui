import { strict as assert } from "node:assert";

// The AI chat preview: the trailing question streams a reply on view; send, stop, retry, edit, version switching,
// the model and chat menus, and the reasoning toggle all work from the keyboard-visible controls. The workbench and
// compare examples below it have a check of their own.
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
  const reasoning = turns.first().locator(`#${CSS_ESCAPE(await thought.getAttribute("aria-controls"))}`);
  await reasoning.getByText("validated CHECK", { exact: false }).waitFor();
  // Reasoning is markdown: a summary's bold part titles render bold, with no literal asterisks.
  await reasoning.locator("strong", { hasText: "Skipping the NOT NULL scan" }).waitFor();
  assert.ok(!(await reasoning.innerText()).includes("**"));
  await thought.click();

  // The model menu changes the chip; the next reply is written by that model.
  await find("Model: Claude Opus 5.5").click();
  await page.getByRole("menuitemradio", { name: /^Claude Sonnet 5\.5/ }).click();
  await find("Model: Claude Sonnet 5.5").waitFor();
  await announced("Model: Claude Sonnet 5.5");
  console.log("ok    ai chat answers on view, markdown reasoning disclosure, model menu");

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

export async function checkAiChatExamples(context) {
  await checkWorkbench(context);
  await checkCompare(context);
}

// The workbench example: fill, a ModelPicker slot, no chat menu, image uploads, a saved conversation, meta under each
// reply, and a deploy that asks for approval and waits in the queue.
async function checkWorkbench({ page, go, checkAccessibility }) {
  const scope = '#examples section[aria-label="AI chat"]';
  const STORE = "pui-ai-chat-workbench";
  const chat = page.locator(scope);
  const find = (name, kind = "button") => chat.getByRole(kind, { name, exact: true });
  const turns = chat.locator("article");
  const announced = (text) => chat.locator(':scope > [role="status"]').filter({ hasText: text }).waitFor({ state: "attached", timeout: 15000 });
  const idle = () => chat.locator('article[aria-busy="true"]').waitFor({ state: "detached", timeout: 15000 });
  const shown = (locator) => locator.evaluate((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  // Folds fade in from opacity 0, so give one a moment to show.
  const showsSoon = (locator) => locator.evaluate((el) => new Promise((resolve) => {
    const started = performance.now();
    const look = () => (el.checkVisibility({ opacityProperty: true }) ? resolve(true) : performance.now() - started > 2000 ? resolve(false) : requestAnimationFrame(look));
    look();
  }));
  // A reload happens in a fresh context that starts with this page's localStorage, so this page keeps the gallery
  // settings and the axe script that later checks rely on.
  const fresh = async (check) => {
    const context = await page.context().browser().newContext({ storageState: await page.context().storageState(), viewport: page.viewportSize() });
    try {
      const other = await context.newPage();
      await other.goto(page.url());
      const workbench = other.locator(scope);
      await workbench.waitFor();
      await workbench.scrollIntoViewIfNeeded();
      await check(workbench);
    } finally {
      await context.close();
    }
  };
  // Leaving the entry and coming back mounts the example again, reading the cleared store.
  await page.evaluate((key) => localStorage.removeItem(key), STORE);
  await go("tabs");
  await go("ai-chat");
  await chat.scrollIntoViewIfNeeded();

  // It fills its panel, shows the title as text with no chat menu, and the picker in place of the model chip.
  const [panel, block] = await chat.evaluate((el) => [el.parentElement.getBoundingClientRect().bottom, el.getBoundingClientRect().bottom]);
  assert.ok(Math.abs(panel - block) < 1, `fill: the block ends at ${block}, its panel at ${panel}`);
  const header = chat.locator("header");
  assert.equal(await chat.getByRole("button", { name: /^Chats, current/ }).count(), 0);
  await header.getByText("New chat", { exact: true }).waitFor();
  // The picker names its effort; the built-in chip would not.
  await header.getByRole("button", { name: "Model: Claude Sonnet 5.5 High effort", exact: true }).waitFor();
  assert.equal(await header.getByRole("button", { name: /^Model: / }).count(), 1);

  // A refused type is announced; an image uploads, then shows as a thumbnail in the composer and the sent bubble.
  const input = chat.locator('input[type="file"]');
  assert.equal(await input.getAttribute("accept"), "image/png,image/jpeg,image/gif,image/webp");
  await input.setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("plan") });
  await announced("Can't attach notes.txt");
  assert.equal(await chat.locator('form [aria-label="Attachments"] li').count(), 0);
  const png = await page.evaluate(() => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 96, height: 64 });
    const g = canvas.getContext("2d");
    g.fillStyle = "#e07a5f";
    g.fillRect(0, 0, 96, 64);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  const send = find("Send message");
  // The demo upload is short, so watch for the held button from inside the page before it starts.
  const held = page.waitForFunction((scope) =>
    document.querySelector(`${scope} button[aria-label="Send message"]:disabled`)?.title === "Wait for the upload to finish", scope);
  await Promise.all([held, input.setInputFiles({ name: "sketch.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") })]);
  await announced("Attached sketch.png");
  const loaded = (img) => img.evaluate((el) => el.complete && el.naturalWidth > 0);
  const draft = chat.locator('form [aria-label="Attachments"] img');
  await draft.waitFor();
  assert.ok(await loaded(draft));
  assert.ok(!(await send.isDisabled()));
  const composer = find("Message", "textbox");
  await composer.fill("What is in this sketch?");
  await composer.press("Enter");
  await announced("Reply finished");
  await idle();
  const sent = turns.first().getByRole("img", { name: "sketch.png" });
  await sent.waitFor();
  assert.ok(await loaded(sent));
  // The reply names the upload's id, which only reaches respond on the user message's attachments.
  const id = await turns.first().locator("code").filter({ hasText: /^upl-\w+$/ }).textContent();
  console.log("ok    ai chat workbench fill, plain title, picker slot, uploads with thumbnails and ids, refused type");

  // Meta shows under a finished reply without hover and is reachable with Tab; no thumbs without onFeedback.
  await composer.fill("Thanks");
  await composer.press("Enter");
  await announced("Reply finished");
  await idle();
  assert.equal(await turns.count(), 2);
  assert.equal(await chat.getByRole("button", { name: "Good response" }).count(), 0);
  await page.mouse.move(0, 0);
  const firstReply = turns.first();
  const trace = firstReply.getByRole("link", { name: "Trace" });
  assert.ok(!(await shown(firstReply.getByRole("button", { name: "Retry", exact: true }))), "the earlier reply's actions wait for hover");
  assert.ok(await shown(trace), "meta is visible without hover");
  await firstReply.getByText("tok/s", { exact: false }).first().waitFor();
  await firstReply.getByRole("button", { name: "Retry", exact: true }).focus();
  let reached = false;
  for (let i = 0; i < 8 && !reached; i++) {
    await page.keyboard.press("Tab");
    reached = await trace.evaluate((el) => el === document.activeElement);
  }
  assert.ok(reached, "Tab reaches the meta link");
  console.log("ok    ai chat workbench meta visible and tabbable, no thumbs without onFeedback");

  // onMessagesChange saved the conversation: it comes back after a reload, settled, with the reply's meta.
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORE);
  assert.equal(saved.messages.length, 4);
  assert.equal(saved.messages[0].attachments[0].id, id);
  await fresh(async (workbench) => {
    const loaded = workbench.locator("article");
    await loaded.first().getByText("What is in this sketch?").waitFor();
    assert.equal(await loaded.count(), 2);
    await loaded.first().getByRole("link", { name: "Trace" }).waitFor();
  });
  console.log("ok    ai chat workbench conversation survives a reload");

  // A suggestion's onSelect picks its model; the deploy asks for approval, then waits in the queue before it runs.
  await find("New chat").click();
  await chat.getByRole("heading", { name: "What should we try?" }).waitFor();
  assert.deepEqual((await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORE)).messages, []);
  await find("Deploy the fix to staging").click();
  await header.getByRole("button", { name: /^Model: Claude Opus 5\.5/ }).waitFor();
  await announced("Approval needed: Deploy web to staging");
  const approval = chat.getByRole("group", { name: "Approve Deploy web to staging?" });
  await approval.getByRole("button", { name: "Approve" }).click();
  assert.equal(await approval.getByRole("button", { name: "Approve" }).getAttribute("aria-busy"), "true");
  assert.equal(await approval.getByRole("button", { name: "Deny" }).getAttribute("aria-disabled"), "true");
  const queued = turns.last().getByText("The worker is offline: runs wait in the queue");
  await queued.waitFor();
  assert.ok(await showsSoon(queued), "the status line shows while the run waits");
  await turns.last().getByRole("button", { name: /^Deploying web to staging/ }).waitFor();
  assert.ok(await queued.evaluate((el) => el.closest("[inert]") != null), "the status line clears before the tool runs");
  await announced("Reply finished");
  await idle();
  await turns.last().getByRole("button", { name: /^Deployed web to staging/ }).waitFor();
  assert.equal(await queued.count(), 0);
  assert.equal(await approval.count(), 0);
  console.log("ok    ai chat workbench suggestion hook, approve, queued status line");

  // Deny marks the tool, and the reply goes on without it.
  await composer.fill("Deploy the fix to staging");
  await composer.press("Enter");
  await approval.getByRole("button", { name: "Deny" }).click();
  await announced("Reply finished");
  await idle();
  await turns.last().getByRole("button", { name: /^Deploy to staging.*Denied/ }).waitFor();
  await turns.last().getByText("I left staging as it is", { exact: false }).waitFor();
  await checkAccessibility(scope);

  // Clear starts a new chatId: the block empties, and so does the store.
  await page.locator("#examples").getByRole("button", { name: "Clear", exact: true }).click();
  await chat.getByRole("heading", { name: "What should we try?" }).waitFor();
  assert.equal(await turns.count(), 0);
  assert.equal(await page.evaluate((key) => localStorage.getItem(key), STORE), null);
  await fresh(async (workbench) => {
    await workbench.getByRole("heading", { name: "What should we try?" }).waitFor();
    assert.equal(await workbench.locator("article").count(), 0);
  });
  await checkAccessibility(scope);
  console.log("ok    ai chat workbench deny, clear, accessibility");
}

// The compare example: two chats with composer={false} and one ChatComposer that sends to both through their refs.
async function checkCompare({ page, checkAccessibility }) {
  const cards = ["Chat A", "Chat B"].map((label) => page.locator(`#examples section[aria-label="${label}"]`));
  const composer = page.locator('#examples form:has(textarea[placeholder="Ask both models"])');
  const field = composer.getByRole("textbox", { name: "Message" });
  const button = (name) => composer.getByRole("button", { name, exact: true });
  const busy = () => Promise.all(cards.map((card) => card.locator('article[aria-busy="true"]').count()));

  await cards[0].scrollIntoViewIfNeeded();
  for (const [card, model] of [[cards[0], "Claude Opus 5.5"], [cards[1], "GPT-6.1 Sol"]]) {
    // No composer and no sending suggestions inside: the greeting is all the empty state shows.
    assert.equal(await card.locator("form").count(), 0);
    await card.getByRole("heading", { name: model }).waitFor();
  }

  await field.fill("Why is the replica lagging?");
  await field.press("Enter");
  await button("Stop reply").waitFor();
  assert.deepEqual(await busy(), [1, 1]);
  // The shared composer stays on Stop until both replies are all on screen.
  await button("Send message").waitFor({ timeout: 20000 });
  assert.deepEqual(await busy(), [0, 0]);
  for (const [card, model] of [[cards[0], "Claude Opus 5.5"], [cards[1], "GPT-6.1 Sol"]]) {
    assert.equal(await card.locator("article").count(), 1);
    await card.locator("article").getByText("Why is the replica lagging?").waitFor();
    await card.locator("article").getByText(model, { exact: true }).waitFor({ state: "attached" });
  }

  // Stop stops both, keeping what each had shown.
  await field.fill("And the primary?");
  await field.press("Enter");
  await button("Stop reply").click();
  await button("Send message").waitFor();
  for (const card of cards) await card.locator("article").last().getByText("Stopped", { exact: true }).waitFor();
  for (const label of ["Chat A", "Chat B"]) await checkAccessibility(`#examples section[aria-label="${label}"]`);
  console.log("ok    ai chat compare: one composer sends to and stops both chats, busy until both settle");
}

const CSS_ESCAPE = (id) => id.replace(/[^\w-]/g, (c) => `\\${c}`);
