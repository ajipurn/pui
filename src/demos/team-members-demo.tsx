import { TeamMembers } from "@/components/pui/blocks/team-members/team-members";
import { INVITES, INVITE_HINT, MEMBERS, ROLES, SEATS, WORKSPACE } from "./data/team-members";
import { useTeamSimulation } from "./team-members-simulation";

/** The Fieldnote team from the docs preview against a simulated backend; the wrapper matches the preview's frame. */
export function TeamMembersDemo() {
  const team = useTeamSimulation({ members: MEMBERS, invites: INVITES });
  return (
    <div style={{ width: "min(864px, 100%)" }}>
      <TeamMembers workspace={WORKSPACE} seats={SEATS} roles={ROLES} defaultInviteRole="member" inviteHint={INVITE_HINT} {...team} />
    </div>
  );
}
