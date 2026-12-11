import { useState } from "react";
import type { Invite, Member, TeamMembersProps } from "@/components/pui/blocks/team-members/team-members";

/** How long the gallery's fake requests take. */
const SEND_MS = 700;
const RESEND_MS = 550;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A fake team backend for the gallery: holds the members and invites and answers the block's actions after a short
 * delay, the way an API would. With `rejectRemove`, removing a member fails, so the error path shows.
 */
export function useTeamSimulation(initial: { members: Member[]; invites: Invite[] }, { rejectRemove = false } = {}) {
  const [members, setMembers] = useState(initial.members);
  const [invites, setInvites] = useState(initial.invites);
  const actions: Pick<TeamMembersProps, "members" | "invites" | "onInvite" | "onRoleChange" | "onRemove" | "onResend" | "onRevoke"> = {
    members,
    invites,
    onInvite: async (emails, role) => {
      await wait(SEND_MS);
      setInvites((list) => [...list, ...emails.map((email) => ({ id: email, email, role, sent: "Invited just now" }))]);
    },
    onRoleChange: (member, role) => setMembers((list) => list.map((m) => (m.id === member.id ? { ...m, role } : m))),
    onRemove: async (member) => {
      if (rejectRemove) {
        await wait(SEND_MS);
        throw new Error(`Only the owner can remove ${member.name}`);
      }
      setMembers((list) => list.filter((m) => m.id !== member.id));
    },
    onResend: async (invite) => {
      await wait(RESEND_MS);
      setInvites((list) => list.map((i) => (i.id === invite.id ? { ...i, sent: "Resent just now" } : i)));
    },
    onRevoke: (invite) => setInvites((list) => list.filter((i) => i.id !== invite.id)),
  };
  return actions;
}
