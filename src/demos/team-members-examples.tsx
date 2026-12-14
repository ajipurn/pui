import type { CSSProperties } from "react";
import { TeamMembers } from "@/components/pui/blocks/team-members/team-members";
import { KEY_HOLDERS, MEMBERS, ROLES, STUDIO_MEMBERS, STUDIO_ROLES, WORKSPACE } from "./data/team-members";
import { useAddSimulation, useTeamSimulation } from "./team-members-simulation";

const root: CSSProperties = { display: "grid", gap: 40, width: "min(640px, 100%)" };
const example: CSSProperties = { display: "grid", gap: 12 };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", lineHeight: "var(--pui-leading-compact)" };

/**
 * A three-seat studio: two roles, no photos, no pending invites, a very long name, and a backend that refuses removals.
 * Then the preview's team with no seat limit, and the same team in an app that adds people by name.
 */
export function Examples() {
  const studio = useTeamSimulation({ members: STUDIO_MEMBERS, invites: [] }, { rejectRemove: true });
  const unlimited = useTeamSimulation({ members: MEMBERS, invites: [] });
  const byName = useAddSimulation(KEY_HOLDERS);
  return (
    <div style={root}>
      <div style={example}>
        <p style={caption}>
          Two custom roles, initials instead of photos, the empty invite list, and a backend that rejects Remove, so the row stays
          and the status line reports the error.
        </p>
        <TeamMembers workspace="Atelier" seats={3} roles={STUDIO_ROLES} {...studio} />
      </div>
      <div style={example}>
        <p style={caption}>No seat limit: without seats the header has no meter, and a send of any size goes through.</p>
        <TeamMembers workspace={WORKSPACE} roles={ROLES} defaultInviteRole="member" {...unlimited} />
      </div>
      <div style={example}>
        <p style={caption}>
          Adding by name: each name becomes a member right away, with no address and no invitation to accept. New key is the
          app’s own row action, and the line under each name is the app’s own detail.
        </p>
        <TeamMembers workspace={WORKSPACE} roles={ROLES} defaultInviteRole="member" {...byName} />
      </div>
    </div>
  );
}
