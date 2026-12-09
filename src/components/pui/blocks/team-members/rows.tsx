import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Avatar } from "./avatar";
import { Button } from "./button";
import { Check, UserMinus } from "./icons";
import { EASE_OUT, FLIGHT } from "./motion";
import { PresenceRow } from "./presence";
import { RoleSelect } from "./role-select";
import { TextSwap, useSwap } from "./swap";
import { WORKSPACE, initials, roleLabel, type Invite, type Member, type Role } from "./team-data";
import styles from "./team-members.module.css";

const CONFIRM_SWAP = { settle: "spring" } as const;
const DETAIL_BLUR = 2;

interface Presence {
  leaving: boolean;
  appear: boolean;
  reduced: boolean;
  onGone: () => void;
}

interface MemberRowProps extends Presence {
  member: Member;
  confirming: boolean;
  layerClass: string;
  onRoleChange: (role: Role) => void;
  onAskRemove: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * A member: avatar, name and email, last active, role and remove. Remove swaps the row in place for a
 * confirmation (Cancel takes focus); Escape or Cancel swaps back and returns focus to the remove button.
 */
export function MemberRow({ member, confirming, layerClass, onRoleChange, onAskRemove, onCancel, onConfirm, ...presence }: MemberRowProps) {
  const body = useRef<HTMLDivElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const remove = useRef<HTMLButtonElement>(null);
  const was = useRef(confirming);
  useSwap(body, confirming ? "confirm" : "view", presence.reduced, CONFIRM_SWAP);

  useLayoutEffect(() => {
    if (was.current === confirming) return;
    was.current = confirming;
    if (confirming) {
      cancel.current?.focus({ preventScroll: true });
      return;
    }
    const active = document.activeElement;
    if (!active || active === document.body || body.current?.contains(active)) remove.current?.focus({ preventScroll: true });
  }, [confirming]);

  return (
    <PresenceRow
      {...presence}
      className={styles.row}
      data-confirming={confirming || undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && confirming) {
          e.preventDefault();
          onCancel();
        }
      }}
    >
      <div>
        <div className={styles.rowInner}>
          <Avatar name={member.name} photo={member.photo} online={member.online} />
          <div ref={body} className={styles.rowBody}>
            {confirming ? (
              <div key="confirm" data-swap="" className={styles.confirm}>
                <div className={styles.identity}>
                  <span className={styles.name}>Remove {member.name}?</span>
                  <span className={styles.detail}>They lose access to {WORKSPACE} right away</span>
                </div>
                <div className={styles.confirmActions}>
                  <Button ref={cancel} variant="secondary" onClick={onCancel}>
                    Cancel
                  </Button>
                  <Button variant="danger" onClick={onConfirm}>
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div key="view" data-swap="" className={styles.view}>
                <div className={styles.identity}>
                  <span className={styles.name}>
                    {member.name}
                    {member.you && <span className={styles.you}>You</span>}
                  </span>
                  <span className={styles.detail}>{member.email}</span>
                  <span className={`${styles.detail} ${styles.activeInline}`}>{member.active}</span>
                </div>
                <span className={styles.active}>{member.active}</span>
                {member.role === "owner" ? (
                  <>
                    <span className={styles.owner}>Owner</span>
                    <span className={styles.spacer} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <RoleSelect
                      aria-label={`Role for ${member.name}`}
                      value={member.role}
                      onValueChange={onRoleChange}
                      reduced={presence.reduced}
                      layerClass={layerClass}
                    />
                    <Button
                      ref={remove}
                      variant="ghost"
                      className={styles.iconButton}
                      aria-label={`Remove ${member.name}`}
                      data-remove={member.id}
                      onClick={onAskRemove}
                    >
                      <UserMinus />
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </PresenceRow>
  );
}

export interface Flight {
  from: DOMRect;
  /** Position in the batch that was sent together; later ones land a beat after. */
  order: number;
}

interface PendingRowProps extends Presence {
  invite: Invite;
  resend?: "busy" | "sent";
  onResend: () => void;
  onRevoke: () => void;
}

/**
 * Lands a freshly sent invite: its address flies from where the chip stood into the row, shedding the chip's
 * shell as it arrives, then the dashed initials, details and actions settle in. Call it once every new row has
 * started growing, so the measured start already accounts for the rows opening around it.
 */
export function launchFlight(li: HTMLElement, flight: Flight) {
  const email = li.querySelector<HTMLElement>(`.${styles.inviteEmail}`);
  if (!email) return;
  const at = email.getBoundingClientRect();
  li.dataset.flying = "";
  email.animate(
    [{ transform: `translate(${flight.from.left - at.left}px, ${flight.from.top + 3 - at.top}px)` }, { transform: "none" }],
    FLIGHT,
  );
  email.animate(
    [
      { backgroundColor: "var(--tm-fill)", boxShadow: "inset 0 0 0 1px var(--tm-border)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" },
    ],
    { duration: 400, delay: 250, easing: EASE_OUT, fill: "backwards" },
  );
  const beat = flight.order * 80;
  const settle = (sel: string, from: Keyframe, delay: number, duration: number) =>
    li.querySelector(sel)?.animate([from, { opacity: 1, transform: "none" }], { duration, delay: delay + beat, easing: EASE_OUT, fill: "backwards" });
  settle(`.${styles.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320);
  settle(`.${styles.identity} > .${styles.detail}`, { opacity: 0, transform: "none" }, 250, 220);
  settle(`.${styles.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220);
  window.setTimeout(() => delete li.dataset.flying, FLIGHT.duration + beat);
}

/** A pending invite: dashed initials, the address, its role and when it went out, Resend and Revoke. */
export function PendingRow({ invite, resend, onResend, onRevoke, ...presence }: PendingRowProps) {
  const role = roleLabel(invite.role);

  return (
    <PresenceRow {...presence} className={styles.row} data-invite={invite.id}>
      <div>
        <div className={styles.rowInner}>
          <span className={styles.pendingAvatar} aria-hidden="true">
            {initials(invite.email)}
          </span>
          <div className={styles.pendingBody}>
            <div className={styles.identity}>
              <span className={styles.inviteEmail}>{invite.email}</span>
              <span className={styles.detail}>
                <span className={styles.srOnly}>
                  {role}, {invite.sent}
                </span>
                <TextSwap text={`${role} · ${invite.sent}`} reduced={presence.reduced} fadeBlur={DETAIL_BLUR} />
              </span>
            </div>
            <div className={styles.pendingActions}>
              <Button
                variant="ghost"
                busy={resend === "busy"}
                labelKey={resend === "sent" ? "sent" : "resend"}
                aria-label={resend === "sent" ? `Sent, invite to ${invite.email} resent` : `Resend invite to ${invite.email}`}
                data-resend={invite.id}
                onClick={onResend}
              >
                {resend === "sent" ? (
                  <>
                    <Check size={15} /> Sent
                  </>
                ) : (
                  "Resend"
                )}
              </Button>
              <Button variant="ghost" aria-label={`Revoke invite to ${invite.email}`} data-revoke={invite.id} onClick={onRevoke}>
                Revoke
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PresenceRow>
  );
}

/** A full-width line for an empty list, which arrives and leaves like any other row. */
export function EmptyRow({ children, ...presence }: Presence & { children: ReactNode }) {
  return (
    <PresenceRow {...presence} className={styles.emptyRow}>
      <div>{children}</div>
    </PresenceRow>
  );
}
