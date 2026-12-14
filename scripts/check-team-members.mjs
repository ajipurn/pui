import { strict as assert } from "node:assert";

// TeamMembers with and without seats. The preview's ten seats draw the meter and refuse a send past the free seats;
// the example with no `seats` draws no meter, never mentions seats, and sends more addresses than the preview has seats.
// The example in mode="add" adds typed names as members, refuses a name already there, and runs the app's row action.
export async function checkTeamMembers({ page, go, checkAccessibility }) {
  await go("team-members");
  const seated = page.locator("#preview section");
  assert.equal(await seated.getByRole("meter", { name: "Seats used" }).getAttribute("aria-valuemax"), "10");
  await seated.getByText("of 10 seats").waitFor();
  // Five members and two invites leave three seats: a fourth address blocks Send.
  const seatedField = seated.getByRole("textbox", { name: "Invite people" });
  for (const email of ["a@example.com", "b@example.com", "c@example.com", "d@example.com"]) {
    await seatedField.fill(email);
    await seatedField.press("Enter");
  }
  await seated.getByText("3 seats left. Remove 1 address to send").waitFor();
  assert.ok(await seated.getByRole("button", { name: "Send 4 invites" }).isDisabled());

  const unlimited = page.locator("#examples section").nth(1);
  await unlimited.scrollIntoViewIfNeeded();
  await unlimited.getByRole("heading", { name: "Members", exact: true }).waitFor();
  const noSeats = async () => {
    assert.equal(await unlimited.getByRole("meter").count(), 0);
    assert.doesNotMatch(await unlimited.innerText(), /seat/i);
  };
  await noSeats();
  const emails = Array.from({ length: 12 }, (_, i) => `guest${i + 1}@example.com`);
  const field = unlimited.getByRole("textbox", { name: "Invite people" });
  for (const email of emails) {
    await field.fill(email);
    await field.press("Enter");
  }
  await noSeats();
  await unlimited.getByRole("button", { name: "Send 12 invites" }).click();
  await unlimited.locator('[role="status"]').filter({ hasText: "Invited 12 people as members" }).waitFor({ state: "attached" });
  for (const email of emails) await unlimited.locator(`li[data-invite="${email}"]`).waitFor();
  await noSeats();

  // mode="add": typed names become members at once. Nothing on screen or read aloud speaks of addresses or invitations.
  const byName = page.locator("#examples section").nth(2);
  await byName.scrollIntoViewIfNeeded();
  await byName.getByRole("heading", { name: "Members", exact: true }).waitFor();
  const plain = async () => {
    const said = await byName.evaluate((el) =>
      [el.innerText, ...[...el.querySelectorAll("[placeholder], [aria-label]")].flatMap((n) => [n.getAttribute("placeholder"), n.getAttribute("aria-label")])]
        .filter(Boolean)
        .join("\n"),
    );
    assert.doesNotMatch(said, /email|@|invit|pending|resend|revoke/i);
  };
  await plain();
  const names = byName.getByRole("textbox", { name: "Add members" });
  assert.equal(await names.getAttribute("placeholder"), "Full name");
  // Spaces belong to the name; the comma and Enter end one.
  await names.pressSequentially("Jordan Blake, Sam Lee");
  await names.press("Enter");
  await plain();
  await byName.getByRole("button", { name: "Add 2 members" }).click();
  await byName.locator('[role="status"]').filter({ hasText: "Added 2 people as members" }).waitFor({ state: "attached" });
  for (const name of ["Jordan Blake", "Sam Lee"]) assert.match(await byName.locator(`li[data-member="${name}"]`).innerText(), new RegExp(name));
  await plain();
  // A name already on the team is refused, whatever its case, and nothing is left to add.
  await names.pressSequentially("jordan blake");
  await names.press("Enter");
  await byName.getByText("Jordan Blake is already a member").waitFor();
  assert.ok(await byName.getByRole("button", { name: "Add", exact: true }).isDisabled());
  await plain();
  // The app's row action runs for that member, pending until it settles, and the row shows the app's answer.
  const newKey = byName.getByRole("button", { name: "New key, Jordan Blake" });
  await newKey.click();
  assert.equal(await newKey.getAttribute("aria-busy"), "true");
  await byName.locator('li[data-member="Jordan Blake"]').getByText("New key made just now").waitFor();
  assert.notEqual(await newKey.getAttribute("aria-busy"), "true");
  assert.equal(await byName.locator("li", { hasText: "Emma Collins" }).getByRole("button", { name: /New key/ }).count(), 0);
  await plain();
  await checkAccessibility("#examples");
  console.log("ok    team members: seats draw the meter and refuse past the limit; no seats, no meter and no limit; names add members");
}
