import type { CSSProperties } from "react";
import { TeamMembers } from "@/components/pui/blocks/team-members/team-members";
import { STUDIO_MEMBERS, STUDIO_ROLES } from "./data/team-members";
import { useTeamSimulation } from "./team-members-simulation";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(640px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", lineHeight: "var(--pui-leading-compact)" };

/** A three-seat studio: two roles, no photos, no pending invites, a very long name, and a backend that refuses removals. */
export function Examples() {
  const team = useTeamSimulation({ members: STUDIO_MEMBERS, invites: [] }, { rejectRemove: true });
  return (
    <div style={root}>
      <p style={caption}>
        Two custom roles, initials instead of photos, the empty invite list, and a backend that rejects Remove, so the row stays
        and the status line reports the error.
      </p>
      <TeamMembers workspace="Atelier" seats={3} roles={STUDIO_ROLES} {...team} />
    </div>
  );
}
