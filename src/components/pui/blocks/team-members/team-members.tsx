import { useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatedCounter } from "./animated-counter";
import { Button } from "./button";
import { InviteForm } from "./invite-form";
import { SPRING, useReducedMotion } from "./motion";
import { useMounted, usePresence } from "./presence";
import { EmptyRow, MemberRow, PendingRow, launchFlight, type Flight } from "./rows";
import { SearchField } from "./search-field";
import { TextSwap } from "./swap";
import { IDLE_STATUS, INVITES, MEMBERS, SEATS, WORKSPACE, text, type Invite, type Member, type Role } from "./team-data";
import styles from "./team-members.module.css";

/** How long the simulated resend takes, and how long its "Sent" confirmation stays. */
const RESEND_MS = 550;
const SENT_MS = 1800;

const EMPTY = "empty";
type MemberItem = Member | typeof EMPTY;
type InviteItem = Invite | typeof EMPTY;

/**
 * A workspace's members and pending invites. Typed emails turn into chips and, when sent, fly into the pending
 * list while the seat count rolls; roles change through a select; removing a member asks first. Every change
 * is simulated and announced in a status region.
 */
export function TeamMembers() {
  const id = useId();
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const [members, setMembers] = useState(MEMBERS);
  const [invites, setInvites] = useState(INVITES);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [resending, setResending] = useState<Record<string, "busy" | "sent">>({});
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(IDLE_STATUS);
  const flights = useRef(new Map<string, Flight>());
  const focusNext = useRef<string | null>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLElement>(null);

  const used = members.length + invites.length;
  const q = query.trim().toLowerCase();
  const shownMembers = members.filter((m) => !q || m.name.toLowerCase().includes(q) || m.email.includes(q));
  const shownInvites = invites.filter((i) => !q || i.email.includes(q));
  const [memberRows, memberGone] = usePresence<MemberItem>(shownMembers.length ? shownMembers : q ? [EMPTY] : [], (m) =>
    m === EMPTY ? EMPTY : m.id,
  );
  const [inviteRows, inviteGone] = usePresence<InviteItem>(shownInvites.length ? shownInvites : [EMPTY], (i) =>
    i === EMPTY ? EMPTY : i.id,
  );

  // The seat bar follows the count on the spring.
  const lastUsed = useRef(used);
  useLayoutEffect(() => {
    const from = lastUsed.current;
    lastUsed.current = used;
    if (from === used || reduced) return;
    fill.current?.animate([{ width: `${(from / SEATS) * 100}%` }, { width: `${(used / SEATS) * 100}%` }], SPRING);
  }, [used, reduced]);

  // Runs after every row's own entrance has started, so each flight measures where its row really stands.
  // Focus moves once the rows it points at exist.
  useLayoutEffect(() => {
    if (!reduced) {
      for (const [email, flight] of flights.current) {
        const li = root.current?.querySelector<HTMLElement>(`li[data-invite="${CSS.escape(email)}"]`);
        if (li) launchFlight(li, flight);
      }
    }
    flights.current.clear();
    const target = focusNext.current;
    focusNext.current = null;
    if (target) root.current?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  });

  /** After a row goes, focus the same action on the next row, or the previous one at the end of the list. */
  const aimFocus = <T extends { id: string }>(list: T[], gone: T, attr: string) => {
    const at = list.indexOf(gone);
    const next = list[at + 1] ?? list[at - 1];
    focusNext.current = next ? `[${attr}="${CSS.escape(next.id)}"]` : "input[data-draft]";
  };

  const invited = (emails: string[], role: Role, from: Map<string, DOMRect>) => {
    emails.forEach((email, order) => {
      const rect = from.get(email);
      if (rect) flights.current.set(email, { from: rect, order });
    });
    setInvites((list) => [...list, ...emails.map((email) => ({ id: email, email, role, sent: "Invited just now" }))]);
    setStatus(text.invited(emails, role));
  };

  const removeMember = (member: Member) => {
    aimFocus(
      shownMembers.filter((m) => m.role !== "owner"),
      member,
      "data-remove",
    );
    setConfirming(null);
    setMembers((list) => list.filter((m) => m.id !== member.id));
    setStatus(text.memberRemoved(member.name));
  };

  const changeRole = (member: Member, role: Role) => {
    setMembers((list) => list.map((m) => (m.id === member.id ? { ...m, role } : m)));
    setStatus(text.roleChanged(member.name, role));
  };

  const resend = (invite: Invite) => {
    if (resending[invite.id]) return;
    setResending((s) => ({ ...s, [invite.id]: "busy" }));
    window.setTimeout(() => {
      setResending((s) => ({ ...s, [invite.id]: "sent" }));
      setInvites((list) => list.map((i) => (i.id === invite.id ? { ...i, sent: "Resent just now" } : i)));
      setStatus(text.resent(invite.email));
      window.setTimeout(
        () =>
          setResending((s) => {
            const { [invite.id]: _, ...rest } = s;
            return rest;
          }),
        SENT_MS,
      );
    }, RESEND_MS);
  };

  const revoke = (invite: Invite) => {
    aimFocus(shownInvites, invite, "data-revoke");
    setInvites((list) => list.filter((i) => i.id !== invite.id));
    setStatus(text.revoked(invite.email));
  };

  const appear = mounted.current;
  return (
    <section ref={root} className={`${styles.tokens} ${styles.block}`} aria-labelledby={`${id}-title`}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h2 id={`${id}-title`}>Members</h2>
          <p>Manage who can work in the {WORKSPACE} workspace.</p>
        </div>
        <div className={styles.seats}>
          <p className={styles.seatText}>
            <span className={styles.number}>
              <AnimatedCounter value={String(used)} reduced={reduced} />
            </span>{" "}
            of {SEATS} seats
          </p>
          <div
            className={styles.seatTrack}
            role="meter"
            aria-label="Seats used"
            aria-valuemin={0}
            aria-valuemax={SEATS}
            aria-valuenow={used}
            aria-valuetext={`${used} of ${SEATS} seats used`}
          >
            <span ref={fill} className={styles.seatFill} style={{ width: `${(used / SEATS) * 100}%` }} />
          </div>
        </div>
      </header>

      <InviteForm
        id={id}
        members={members}
        invites={invites}
        seatsLeft={SEATS - used}
        reduced={reduced}
        layerClass={styles.tokens}
        onStatus={setStatus}
        onInvited={invited}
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
            <SearchField
              label="Search people"
              placeholder="Search by name or email"
              value={query}
              onValueChange={setQuery}
              reduced={reduced}
            />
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
                confirming={confirming === item.id && !leaving}
                layerClass={styles.tokens}
                onRoleChange={(role) => changeRole(item, role)}
                onAskRemove={() => setConfirming(item.id)}
                onCancel={() => setConfirming(null)}
                onConfirm={() => removeMember(item)}
              />
            );
          })}
        </ul>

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
                resend={resending[item.id]}
                onResend={() => resend(item)}
                onRevoke={() => revoke(item)}
              />
            );
          })}
        </ul>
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
