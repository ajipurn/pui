import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Button, IconButton } from "../../button/button";
import { Select } from "../../select/select";
import { Avatar } from "./avatar";
import { Check, UserMinus } from "./icons";
import { initials, roleLabel, type Invite, type Member, type RoleOption, type TeamMembersMode } from "./model";
import { EASE_OUT, FLIGHT } from "./motion";
import { PresenceRow } from "./presence";
import { TextSwap, useSwap } from "./swap";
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
  member: Member<TeamMembersMode>;
  /** The role to show: the member's own, or one picked while its change is pending. */
  role: string;
  roles: RoleOption[];
  workspace: string;
  confirming: boolean;
  removing: boolean;
  onRoleChange: (role: string) => void;
  onAskRemove: () => void;
  onCancel: () => void;
  onConfirm: () => void;
  /** Your app's button for this member. The owner's row holds its place without one. */
  action?: { label: string; busy: boolean; onRun: () => void };
}

/**
 * A member: avatar, name and detail (the email by default), last active, role, your action and remove. Remove
 * swaps the row in place for a confirmation (Cancel takes focus); Escape or Cancel swaps back and returns focus to
 * the remove button.
 */
export function MemberRow({ member, role, roles, workspace, confirming, removing, onRoleChange, onAskRemove, onCancel, onConfirm, action, ...presence }: MemberRowProps) {
  const body = useRef<HTMLDivElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const remove = useRef<HTMLButtonElement>(null);
  const was = useRef(confirming);
  useSwap(body, confirming ? "confirm" : "view", presence.reduced, CONFIRM_SWAP);
  const detail = member.detail ?? member.email;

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
      data-member={member.name}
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
                  <span className={styles.detail}>They lose access to {workspace} right away</span>
                </div>
                <div className={styles.confirmActions}>
                  <Button ref={cancel} variant="secondary" size="sm" disabled={removing} onClick={onCancel}>
                    Cancel
                  </Button>
                  <Button variant="danger" size="sm" loading={removing} onClick={onConfirm}>
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div key="view" data-swap="" className={styles.view} data-action={action ? "" : undefined}>
                <div className={styles.identity}>
                  <span className={styles.name} data-flight="">
                    {member.name}
                    {member.you && <span className={styles.you}>You</span>}
                  </span>
                  {detail && <span className={styles.detail}>{detail}</span>}
                  <span className={`${styles.detail} ${styles.activeInline}`}>{member.active}</span>
                </div>
                <span className={styles.active}>{member.active}</span>
                {member.owner ? (
                  <>
                    <span className={styles.owner}>Owner</span>
                    {action && (
                      <Button variant="ghost" size="sm" className={styles.placeholder} tabIndex={-1} aria-hidden="true">
                        {action.label}
                      </Button>
                    )}
                    <span className={styles.spacer} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Select
                      rootClassName={styles.role}
                      label={`Role for ${member.name}`}
                      hideLabel
                      size="sm"
                      variant="quiet"
                      value={role}
                      onValueChange={onRoleChange}
                      options={roles.map((r) => ({ value: r.value, label: r.label, description: r.description }))}
                    />
                    {action && (
                      <Button
                        variant="ghost"
                        size="sm"
                        loading={action.busy}
                        aria-label={`${action.label}, ${member.name}`}
                        data-action={member.id}
                        onClick={action.onRun}
                      >
                        {action.label}
                      </Button>
                    )}
                    <IconButton
                      ref={remove}
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${member.name}`}
                      data-remove={member.id}
                      onClick={onAskRemove}
                    >
                      <UserMinus />
                    </IconButton>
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
  roles: RoleOption[];
  resend?: "busy" | "sent";
  revoking: boolean;
  onResend: () => void;
  onRevoke: () => void;
}

/**
 * Lands a freshly sent invite, or a freshly added member: its address or name flies from where the chip stood into
 * the row, shedding the chip's shell as it arrives, then the avatar, details and actions settle in. Call it once
 * every new row has started growing, so the measured start already accounts for the rows opening around it.
 */
export function launchFlight(li: HTMLElement, flight: Flight) {
  const text = li.querySelector<HTMLElement>("[data-flight]");
  if (!text) return;
  const at = text.getBoundingClientRect();
  li.dataset.flying = "";
  text.animate(
    [{ transform: `translate(${flight.from.left - at.left}px, ${flight.from.top + 3 - at.top}px)` }, { transform: "none" }],
    FLIGHT,
  );
  text.animate(
    [
      { backgroundColor: "var(--pui-wash)", boxShadow: "inset 0 0 0 1px var(--pui-line)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" },
    ],
    { duration: 400, delay: 250, easing: EASE_OUT, fill: "backwards" },
  );
  const beat = flight.order * 80;
  const settle = (sel: string, from: Keyframe, delay: number, duration: number) => {
    for (const el of li.querySelectorAll(sel)) {
      el.animate([from, { opacity: 1, transform: "none" }], { duration, delay: delay + beat, easing: EASE_OUT, fill: "backwards" });
    }
  };
  settle(`.${styles.rowInner} > :first-child`, { opacity: 0, transform: "scale(0.7)" }, 200, 320);
  settle(`.${styles.identity} > .${styles.detail}`, { opacity: 0, transform: "none" }, 250, 220);
  settle(`.${styles.pendingActions}, .${styles.view} > :not(.${styles.identity})`, { opacity: 0, transform: "translateY(4px)" }, 245, 220);
  window.setTimeout(() => delete li.dataset.flying, FLIGHT.duration + beat);
}

/** A pending invite: dashed initials, the address, its role and when it went out, Resend and Revoke. */
export function PendingRow({ invite, roles, resend, revoking, onResend, onRevoke, ...presence }: PendingRowProps) {
  const role = roleLabel(roles, invite.role);

  return (
    <PresenceRow {...presence} className={styles.row} data-invite={invite.email}>
      <div>
        <div className={styles.rowInner}>
          <span className={styles.pendingAvatar} aria-hidden="true">
            {initials(invite.email)}
          </span>
          <div className={styles.pendingBody}>
            <div className={styles.identity}>
              <span className={styles.inviteEmail} data-flight="">
                {invite.email}
              </span>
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
                size="sm"
                loading={resend === "busy"}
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
              <Button
                variant="ghost"
                size="sm"
                loading={revoking}
                aria-label={`Revoke invite to ${invite.email}`}
                data-revoke={invite.id}
                onClick={onRevoke}
              >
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
