"use client";

import "../../lib/pui-foundation.css";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../../button/button";
import { AnimatedCounter } from "../../lib/animated-counter";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { SearchField } from "../../search-field/search-field";
import { InviteForm } from "./invite-form";
import { SPRING } from "./motion";
import { failure, MODES, roleLabel, text, type Invite, type Member, type MemberAction, type RoleOption, type TeamMembersMode } from "./model";
import { useMounted, usePresence } from "./presence";
import { EmptyRow, MemberRow, PendingRow, launchFlight, type Flight } from "./rows";
import { TextSwap } from "./swap";
import styles from "./team-members.module.css";

export type { Invite, Member, MemberAction, RoleOption, TeamMembersMode } from "./model";

/** How long a resent invite's "Sent" confirmation stays. */
const SENT_MS = 1800;

const EMPTY = "empty";
type MemberItem<Mode extends TeamMembersMode> = Member<Mode> | typeof EMPTY;
type InviteItem = Invite | typeof EMPTY;

/** An action your app runs. It may return a Promise: the control shows it pending until it settles, and a rejection's message goes to the status line. */
type Action = void | Promise<void>;

interface SharedProps<Mode extends TeamMembersMode> {
  /** "invite" (the default) sends invites to typed email addresses. "add" adds typed names as members right away. */
  mode?: Mode;
  /** The workspace's name, used in the copy ("Manage who can work in the Fieldnote workspace"). */
  workspace: string;
  /** Seats on the plan. Members and pending invites both take one; invites past the limit are refused. Without it there is no seat meter and no limit. */
  seats?: number;
  /** The roles a member or invite can hold, in menu order. */
  roles: RoleOption[];
  members: Member<Mode>[];
  /** The select shows the new role while this is pending, and the member's own role again if it rejects. */
  onRoleChange: (member: Member<Mode>, role: string) => Action;
  /** Called by Remove in the row's confirmation. Remove the member from `members` to let the row leave. */
  onRemove: (member: Member<Mode>) => Action;
  /** A button of your app's on every member row but the owner's, pending while it runs. */
  memberAction?: MemberAction<Mode>;
  /** The role the invite or add row starts on. Defaults to the first role. */
  defaultInviteRole?: string;
  /** The line under the invite or add row while nothing is wrong. */
  inviteHint?: string;
  /** The status line before anything changes. */
  idleStatus?: string;
  className?: string;
}

/** Mode "invite": people join by accepting an invite sent to their address, and wait in the pending list until then. */
interface InviteProps {
  mode?: "invite";
  invites: Invite[];
  /** Sends invites. On success the chips fly into the pending list once your `invites` holds them; on rejection the chips stay. */
  onInvite: (emails: string[], role: string) => Action;
  /** "Sent" shows once it settles. */
  onResend: (invite: Invite) => Action;
  /** Remove the invite from `invites` to let the row leave. */
  onRevoke: (invite: Invite) => Action;
  onAdd?: never;
}

/** Mode "add": there is nothing to accept, so there are no invites. */
interface AddProps {
  mode: "add";
  /** Adds members by name. On success the chips fly into the members list once your `members` holds them; on rejection the chips stay. */
  onAdd: (names: string[], role: string) => Action;
  invites?: never;
  onInvite?: never;
  onResend?: never;
  onRevoke?: never;
}

/** The props for inviting by email. `TeamMembersProps<"add">` is the props for adding by name. */
export type TeamMembersProps<Mode extends TeamMembersMode = "invite"> = SharedProps<Mode> & (Mode extends "add" ? AddProps : InviteProps);

const without = (set: ReadonlySet<string>, key: string) => new Set([...set].filter((k) => k !== key));
const omit = <T,>(record: Record<string, T>, key: string) => Object.fromEntries(Object.entries(record).filter(([k]) => k !== key));

/**
 * A workspace's members and pending invites. Typed emails turn into chips and, when sent, fly into the pending
 * list while the seat count, if there is one, rolls; roles change through a select; removing a member asks first.
 * With `mode="add"`, typed names fly straight into the members list and there are no invites.
 * Every change goes to your app through a callback and is announced in a status region.
 */
export function TeamMembers<Mode extends TeamMembersMode = "invite">(props: TeamMembersProps<Mode>) {
  const { workspace, seats, roles, members, onRoleChange, onRemove, memberAction, className } = props;
  const way: InviteProps | AddProps = props;
  const inviting = way.mode === "add" ? null : way;
  const rules = MODES[way.mode ?? "invite"];
  const { defaultInviteRole = roles[0]?.value ?? "", inviteHint = rules.hint, idleStatus = "Changes apply right away" } = props;
  const invites = inviting?.invites ?? [];
  const id = useId();
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const [confirming, setConfirming] = useState<string | null>(null);
  const [removing, setRemoving] = useState<ReadonlySet<string>>(new Set());
  const [revoking, setRevoking] = useState<ReadonlySet<string>>(new Set());
  /** Members whose `memberAction` is running, by id. */
  const [acting, setActing] = useState<ReadonlySet<string>>(new Set());
  /** Roles picked while their onRoleChange is pending, by member id. */
  const [roleDrafts, setRoleDrafts] = useState<Record<string, string>>({});
  const [resending, setResending] = useState<Record<string, "busy" | "sent">>({});
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(idleStatus);
  const flights = useRef(new Map<string, Flight>());
  const focusNext = useRef<string | null>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLElement>(null);

  const used = members.length + invites.length;
  const q = query.trim().toLowerCase();
  const matches = (...fields: (string | undefined)[]) => !q || fields.some((field) => field?.toLowerCase().includes(q));
  const shownMembers = members.filter((m) => matches(m.name, m.email));
  const shownInvites = invites.filter((i) => matches(i.email));
  const [memberRows, memberGone] = usePresence<MemberItem<Mode>>(shownMembers.length ? shownMembers : q ? [EMPTY] : [], (m) =>
    m === EMPTY ? EMPTY : m.id,
  );
  const [inviteRows, inviteGone] = usePresence<InviteItem>(inviting ? (shownInvites.length ? shownInvites : [EMPTY]) : [], (i) =>
    i === EMPTY ? EMPTY : i.id,
  );

  // The seat bar follows the count on the spring.
  const lastUsed = useRef(used);
  useLayoutEffect(() => {
    const from = lastUsed.current;
    lastUsed.current = used;
    if (from === used || reduced || seats === undefined) return;
    fill.current?.animate([{ transform: `scaleX(${Math.min(1, from / seats)})` }, { transform: `scaleX(${Math.min(1, used / seats)})` }], SPRING);
  }, [used, seats, reduced]);

  // Runs after every row's own entrance has started, so each flight measures where its row really stands. A flight
  // waits until your invites hold its address, or your members its name. Focus moves once the rows it points at exist.
  useLayoutEffect(() => {
    for (const [entry, flight] of flights.current) {
      const li = root.current?.querySelector<HTMLElement>(`li[${rules.lands}="${CSS.escape(entry)}"]`);
      if (!li) continue;
      if (!reduced) launchFlight(li, flight);
      flights.current.delete(entry);
    }
    const target = focusNext.current;
    focusNext.current = null;
    if (target) root.current?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  });

  /** Runs one of your actions; a rejection's message (or the fallback) goes to the status line. Resolves to whether it went through. */
  const attempt = async (action: () => Action, fallback: string) => {
    try {
      await action();
      return true;
    } catch (error) {
      setStatus(failure(error, fallback));
      return false;
    }
  };

  /** After a row goes, focus the same action on the next row, or the previous one at the end of the list. */
  const aimFocus = <T extends { id: string }>(list: T[], gone: T, attr: string) => {
    const at = list.indexOf(gone);
    const next = list[at + 1] ?? list[at - 1];
    focusNext.current = next ? `[${attr}="${CSS.escape(next.id)}"]` : "input[data-draft]";
  };

  const sent = (entries: string[], role: string, from: Map<string, DOMRect>) => {
    entries.forEach((entry, order) => {
      const rect = from.get(entry);
      if (rect) flights.current.set(entry, { from: rect, order });
    });
    setStatus(rules.done(entries, roleLabel(roles, role)));
  };

  const removeMember = async (member: Member<Mode>, list: Member<Mode>[]) => {
    setRemoving((s) => new Set(s).add(member.id));
    const ok = await attempt(() => onRemove(member), text.removeFailed(member.name));
    setRemoving((s) => without(s, member.id));
    if (!ok) return;
    aimFocus(
      list.filter((m) => !m.owner),
      member,
      "data-remove",
    );
    setConfirming(null);
    setStatus(text.memberRemoved(member.name, workspace));
  };

  const changeRole = async (member: Member<Mode>, role: string) => {
    setRoleDrafts((d) => ({ ...d, [member.id]: role }));
    const ok = await attempt(() => onRoleChange(member, role), text.roleFailed(member.name));
    setRoleDrafts((d) => omit(d, member.id));
    if (ok) setStatus(text.roleChanged(member.name, roleLabel(roles, role)));
  };

  const runAction = async (action: MemberAction<Mode>, member: Member<Mode>) => {
    setActing((s) => new Set(s).add(member.id));
    await attempt(() => action.onAction(member), text.actionFailed(action.label, member.name));
    setActing((s) => without(s, member.id));
  };

  const resend = async (invite: Invite, onResend: InviteProps["onResend"]) => {
    if (resending[invite.id]) return;
    setResending((s) => ({ ...s, [invite.id]: "busy" }));
    const ok = await attempt(() => onResend(invite), text.resendFailed(invite.email));
    if (!ok) {
      setResending((s) => omit(s, invite.id));
      return;
    }
    setResending((s) => ({ ...s, [invite.id]: "sent" }));
    setStatus(text.resent(invite.email));
    window.setTimeout(() => setResending((s) => omit(s, invite.id)), SENT_MS);
  };

  const revoke = async (invite: Invite, list: Invite[], onRevoke: InviteProps["onRevoke"]) => {
    setRevoking((s) => new Set(s).add(invite.id));
    const ok = await attempt(() => onRevoke(invite), text.revokeFailed(invite.email));
    setRevoking((s) => without(s, invite.id));
    if (!ok) return;
    aimFocus(list, invite, "data-revoke");
    setStatus(text.revoked(invite.email));
  };

  const appear = mounted.current;
  return (
    <section ref={root} className={[styles.block, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h2 id={`${id}-title`}>Members</h2>
          <p>Manage who can work in the {workspace} workspace.</p>
        </div>
        {seats !== undefined && (
          <div className={styles.seats}>
            <p className={styles.seatText}>
              <span className={styles.number}>
                <AnimatedCounter value={String(used)} reduced={reduced} />
              </span>{" "}
              of {seats} seats
            </p>
            <div
              className={styles.seatTrack}
              role="meter"
              aria-label="Seats used"
              aria-valuemin={0}
              aria-valuemax={seats}
              aria-valuenow={used}
              aria-valuetext={`${used} of ${seats} seats used`}
            >
              <span ref={fill} className={styles.seatFill} style={{ transform: `scaleX(${Math.min(1, used / seats)})` }} />
            </div>
          </div>
        )}
      </header>

      <InviteForm
        id={id}
        rules={rules}
        members={members}
        invites={invites}
        seats={seats === undefined ? undefined : { total: seats, left: seats - used }}
        roles={roles}
        defaultRole={defaultInviteRole}
        hint={inviteHint}
        reduced={reduced}
        onStatus={setStatus}
        onSend={way.mode === "add" ? way.onAdd : way.onInvite}
        onSent={sent}
      />

      <div className={styles.lists}>
        <div className={styles.sectionHead}>
          <h3 id={`${id}-members`} className={styles.sectionTitle}>
            Members{" "}
            <span className={styles.count}>
              <AnimatedCounter value={String(shownMembers.length)} reduced={reduced} />
            </span>
          </h3>
          <div className={styles.search}>
            <SearchField label="Search people" hideLabel size="sm" placeholder={rules.search} value={query} onValueChange={setQuery} />
          </div>
        </div>
        <ul className={styles.list} aria-labelledby={`${id}-members`}>
          {memberRows.map(({ key, item, leaving }) => {
            const presence = { leaving, appear, reduced, onGone: () => memberGone(key) };
            if (item === EMPTY) {
              return (
                <EmptyRow key={key} {...presence}>
                  <div className={styles.empty}>
                    <p>{text.noMembers(query.trim())}</p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setQuery("");
                        root.current?.querySelector<HTMLElement>('input[type="search"]')?.focus();
                      }}
                    >
                      Clear search
                    </Button>
                  </div>
                </EmptyRow>
              );
            }
            return (
              <MemberRow
                key={key}
                {...presence}
                member={item}
                role={roleDrafts[item.id] ?? item.role}
                roles={roles}
                workspace={workspace}
                confirming={confirming === item.id && !leaving}
                removing={removing.has(item.id)}
                onRoleChange={(role) => changeRole(item, role)}
                onAskRemove={() => setConfirming(item.id)}
                onCancel={() => setConfirming(null)}
                onConfirm={() => removeMember(item, shownMembers)}
                action={
                  memberAction && {
                    label: memberAction.label,
                    busy: acting.has(item.id),
                    onRun: () => runAction(memberAction, item),
                  }
                }
              />
            );
          })}
        </ul>

        {inviting && (
          <>
            <div className={styles.sectionHead}>
              <h3 id={`${id}-pending`} className={styles.sectionTitle}>
                Pending invites{" "}
                <span className={styles.count}>
                  <AnimatedCounter value={String(shownInvites.length)} reduced={reduced} />
                </span>
              </h3>
            </div>
            <ul className={styles.list} aria-labelledby={`${id}-pending`}>
              {inviteRows.map(({ key, item, leaving }) => {
                const presence = { leaving, appear, reduced, onGone: () => inviteGone(key) };
                if (item === EMPTY) {
                  return (
                    <EmptyRow key={key} {...presence}>
                      <p className={styles.emptyLine}>{q ? "No invites match your search" : "No pending invites"}</p>
                    </EmptyRow>
                  );
                }
                return (
                  <PendingRow
                    key={key}
                    {...presence}
                    invite={item}
                    roles={roles}
                    resend={resending[item.id]}
                    revoking={revoking.has(item.id)}
                    onResend={() => resend(item, inviting.onResend)}
                    onRevoke={() => revoke(item, shownInvites, inviting.onRevoke)}
                  />
                );
              })}
            </ul>
          </>
        )}
      </div>

      <footer className={styles.footer}>
        <p className={styles.srOnly} role="status" aria-live="polite">
          {status}
        </p>
        <span className={styles.status}>
          <TextSwap text={status} reduced={reduced} />
        </span>
      </footer>
    </section>
  );
}
