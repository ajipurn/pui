import { useState } from "react";
import type { Invite, Member, MemberAction, TeamMembersMode, TeamMembersProps } from "@/components/pui/blocks/team-members/team-members";

/** How long the gallery's fake requests take. */
const SEND_MS = 700;
const RESEND_MS = 550;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The members half of the fake backend, the same in both modes. With `rejectRemove`, removing a member fails. */
function useMembers<Mode extends TeamMembersMode>(initial: Member<Mode>[], rejectRemove: boolean) {
  const [members, setMembers] = useState(initial);
  const actions = {
    members,
    onRoleChange: (member: Member<Mode>, role: string) => setMembers((list) => list.map((m) => (m.id === member.id ? { ...m, role } : m))),
    onRemove: async (member: Member<Mode>) => {
      if (rejectRemove) {
        await wait(SEND_MS);
        throw new Error(`Only the owner can remove ${member.name}`);
      }
      setMembers((list) => list.filter((m) => m.id !== member.id));
    },
  };
  return { actions, setMembers };
}

/**
 * A fake team backend for the gallery: holds the members and invites and answers the block's actions after a short
 * delay, the way an API would. With `rejectRemove`, removing a member fails, so the error path shows.
 */
export function useTeamSimulation(initial: { members: Member[]; invites: Invite[] }, { rejectRemove = false } = {}) {
  const { actions: team } = useMembers(initial.members, rejectRemove);
  const [invites, setInvites] = useState(initial.invites);
  const actions: Pick<TeamMembersProps, "members" | "invites" | "onInvite" | "onRoleChange" | "onRemove" | "onResend" | "onRevoke"> = {
    ...team,
    invites,
    onInvite: async (emails, role) => {
      await wait(SEND_MS);
      setInvites((list) => [...list, ...emails.map((email) => ({ id: email, email, role, sent: "Invited just now" }))]);
    },
    onResend: async (invite) => {
      await wait(RESEND_MS);
      setInvites((list) => list.map((i) => (i.id === invite.id ? { ...i, sent: "Resent just now" } : i)));
    },
    onRevoke: (invite) => setInvites((list) => list.filter((i) => i.id !== invite.id)),
  };
  return actions;
}

/**
 * The same backend for an app that adds people by name: each name becomes a member at once with an access key of
 * its own, and the row action makes a new key.
 */
export function useAddSimulation(initial: Member<"add">[]) {
  const { actions: team, setMembers } = useMembers(initial, false);
  const actions: Pick<TeamMembersProps<"add">, "mode" | "members" | "onAdd" | "onRoleChange" | "onRemove"> & { memberAction: MemberAction<"add"> } = {
    ...team,
    mode: "add",
    onAdd: async (names, role) => {
      await wait(SEND_MS);
      setMembers((list) => [...list, ...names.map((name) => ({ id: name, name, role, detail: "Key made just now", active: "Added just now" }))]);
    },
    memberAction: {
      label: "New key",
      onAction: async (member) => {
        await wait(RESEND_MS);
        setMembers((list) => list.map((m) => (m.id === member.id ? { ...m, detail: "New key made just now" } : m)));
      },
    },
  };
  return actions;
}
