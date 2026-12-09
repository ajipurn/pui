import { TeamMembers } from "@/components/pui/blocks/team-members/team-members";

/** The block is its own demo; the wrapper matches the docs preview's frame. */
export function TeamMembersDemo() {
  return (
    <div style={{ width: "min(864px, 100%)" }}>
      <TeamMembers />
    </div>
  );
}
