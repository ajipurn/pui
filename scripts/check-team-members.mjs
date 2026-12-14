import { strict as assert } from "node:assert";

// TeamMembers with and without seats. The preview's ten seats draw the meter and refuse a send past the free seats;
// the example with no `seats` draws no meter, never mentions seats, and sends more addresses than the preview has seats.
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
  await checkAccessibility("#examples");
  console.log("ok    team members: seats draw the meter and refuse past the limit; no seats, no meter and no limit");
}
