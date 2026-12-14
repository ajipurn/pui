import { inputHints, isComposing } from "@ui-sdk/core";
import { useLayoutEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent, type RefObject } from "react";
import { Button } from "../../button/button";
import { Select } from "../../select/select";
import { CircleAlert, X } from "./icons";
import { failure, isEmail, text, type Invite, type Member, type RoleOption } from "./model";
import { EASE_OUT, SPRING } from "./motion";
import { useAutoHeight, useSwap } from "./swap";
import styles from "./team-members.module.css";

type Check = { email: string } | { error: string; keep: boolean } | { skip: true };

interface InviteFormProps {
  id: string;
  members: Member[];
  invites: Invite[];
  /** The plan's seats and how many are free. Without it no send is refused for lack of seats. */
  seats?: { total: number; left: number };
  roles: RoleOption[];
  defaultRole: string;
  hint: string;
  reduced: boolean;
  onStatus: (status: string) => void;
  /** The app's send; the button is busy until it settles. */
  onInvite: (emails: string[], role: string) => void | Promise<void>;
  /** Called once onInvite went through, with where each chip stood so its address can fly from there. */
  onInvited: (emails: string[], role: string, from: Map<string, DOMRect>) => void;
}

/**
 * The invite row: typed addresses turn into chips on Enter, comma, semicolon or space; Backspace on an empty
 * field takes the last chip back; Enter on an empty field sends. Validation and seat warnings sit in a polite
 * live region under the row.
 */
export function InviteForm({ id, members, invites, seats, roles, defaultRole, hint, reduced, onStatus, onInvite, onInvited }: InviteFormProps) {
  const [chips, setChips] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState(defaultRole);
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const message = useRef<HTMLDivElement>(null);
  const chipEls = useRef(new Map<string, HTMLElement>());
  const sent = useRef(false);

  const over = seats ? chips.length - seats.left : 0;
  const warning = !seats
    ? null
    : seats.left <= 0
      ? chips.length
        ? text.fullWithChips(seats.total)
        : text.full(seats.total)
      : over > 0
        ? text.overSeats(seats.left, over)
        : null;
  const tone = error ? "error" : warning ? "warning" : "hint";
  const note = error ?? warning ?? hint;
  const count = chips.length + (isEmail(draft.trim().toLowerCase()) ? 1 : 0);
  const blocked = sending || over > 0 || (chips.length === 0 && !draft.trim());

  useAutoHeight(field, inner, reduced);
  useAutoHeight(slot, message, reduced);
  useSwap(message, `${tone}:${note}`, reduced);
  useChipMotion(inner, chips, chipEls, sent, reduced);

  const check = (raw: string, taken: string[]): Check => {
    const email = raw.trim().toLowerCase();
    if (!email) return { skip: true };
    if (!isEmail(email)) return { error: text.incomplete(raw.trim()), keep: true };
    const member = members.find((m) => m.email.toLowerCase() === email);
    if (member) return { error: text.alreadyMember(member.name), keep: false };
    if (invites.some((i) => i.email.toLowerCase() === email)) return { error: text.alreadyInvited(email), keep: false };
    if (taken.includes(email)) return { skip: true };
    return { email };
  };

  /** Turns the draft into a chip; returns the chips as they stand after, or null when the draft was refused. */
  const commit = (raw = draft): string[] | null => {
    const result = check(raw, chips);
    if ("error" in result) {
      setError(result.error);
      if (!result.keep) setDraft("");
      return null;
    }
    setDraft("");
    setError(null);
    if ("skip" in result) return chips;
    const next = [...chips, result.email];
    setChips(next);
    return next;
  };

  const removeChip = (email: string) => {
    setChips((list) => list.filter((c) => c !== email));
    setError(null);
    onStatus(text.chipRemoved(email));
  };

  const send = async () => {
    if (sending) return;
    const list = draft.trim() ? commit() : chips;
    if (!list || list.length === 0 || (seats && list.length > seats.left)) return;
    setSending(true);
    try {
      await onInvite(list, role);
    } catch (reason) {
      // The chips stay, so the same invites can go again.
      setSending(false);
      setError(failure(reason, text.inviteFailed));
      return;
    }
    const from = new Map<string, DOMRect>();
    for (const email of list) {
      const el = chipEls.current.get(email);
      if (el?.isConnected) from.set(email, el.getBoundingClientRect());
    }
    sent.current = true;
    setChips([]);
    setSending(false);
    onInvited(list, role, from);
    input.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(e)) return;
    if (sending) {
      if (e.key === "Enter") e.preventDefault();
      return;
    }
    const filled = draft.trim() !== "";
    if (e.key === "," || e.key === ";" || (e.key === " " && filled)) {
      e.preventDefault();
      if (filled) commit();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filled) commit();
      else if (chips.length) send();
    } else if (e.key === "Backspace" && draft === "" && chips.length) {
      e.preventDefault();
      removeChip(chips[chips.length - 1]);
    }
  };

  // A pasted list becomes chips at once; anything that is not an address stays in the field with its error.
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text");
    if (!/[\s,;]/.test(pasted.trim())) return;
    e.preventDefault();
    const next = [...chips];
    const rest: string[] = [];
    let firstError: string | null = null;
    for (const token of `${draft} ${pasted}`.split(/[\s,;]+/)) {
      const result = check(token, next);
      if ("email" in result) next.push(result.email);
      else if ("error" in result) {
        firstError ??= result.error;
        if (result.keep) rest.push(token);
      }
    }
    setChips(next);
    setDraft(rest.join(" "));
    setError(firstError);
  };

  return (
    <form
      className={styles.invite}
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        send();
      }}
    >
      <label className={styles.inviteLabel} htmlFor={`${id}-invite`}>
        Invite people
      </label>
      <div className={styles.inviteRow}>
        <div
          ref={field}
          className={styles.field}
          data-invalid={error ? "" : undefined}
          onMouseDown={(e) => {
            if (e.target === input.current || (e.target as HTMLElement).closest("button")) return;
            e.preventDefault();
            input.current?.focus();
          }}
        >
          <div ref={inner} className={styles.fieldInner}>
            {chips.map((email) => (
              <span
                key={email}
                data-chip={email}
                className={styles.chip}
                ref={(el) => {
                  if (el) chipEls.current.set(email, el);
                }}
              >
                <span className={styles.chipText}>{email}</span>
                <button
                  type="button"
                  className={styles.chipRemove}
                  aria-label={`Remove ${email}`}
                  disabled={sending}
                  onClick={() => {
                    removeChip(email);
                    input.current?.focus();
                  }}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
            <input
              ref={input}
              id={`${id}-invite`}
              data-draft=""
              className={styles.draft}
              type="text"
              {...inputHints("email", { enter: "done" })}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={chips.length ? "" : "name@example.com"}
              aria-describedby={`${id}-message`}
              aria-invalid={error ? true : undefined}
              readOnly={sending}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setError(null);
              }}
              onKeyDown={onKeyDown}
              onPaste={onPaste}
              onBlur={() => {
                const result = check(draft, chips);
                if ("email" in result) commit();
              }}
            />
          </div>
        </div>
        <div className={styles.inviteActions}>
          <Select
              rootClassName={styles.inviteRole}
              label="Invite as"
              hideLabel
              size="sm"
              value={role}
              onValueChange={setRole}
              disabled={sending}
              options={roles.map((r) => ({ value: r.value, label: r.label, description: r.description }))}
            />
          <Button variant="primary" size="sm" type="submit" loading={sending} disabled={blocked && !sending}>
            {text.sendLabel(count)}
          </Button>
        </div>
      </div>
      <div ref={slot} className={styles.messageSlot}>
        <div ref={message} id={`${id}-message`} className={styles.messageInner} aria-live="polite">
          <p key={`${tone}:${note}`} data-swap="" className={styles.message} data-tone={tone}>
            {tone !== "hint" && <CircleAlert />}
            <span>{note}</span>
          </p>
        </div>
      </div>
    </form>
  );
}

/**
 * Chips pop in from slightly smaller and blurred; removed chips (not sent ones, which fly away as pending rows)
 * fade out where they stood while the remaining chips and the draft slide to their new places.
 */
function useChipMotion(
  inner: RefObject<HTMLDivElement | null>,
  chips: string[],
  chipEls: RefObject<Map<string, HTMLElement>>,
  sent: RefObject<boolean>,
  reduced: boolean,
) {
  const last = useRef<{ keys: string[]; at: Map<string, { left: number; top: number }> }>({ keys: chips, at: new Map() });
  useLayoutEffect(() => {
    const box = inner.current;
    if (!box) return;
    const nodes = new Map<string, HTMLElement>();
    for (const email of chips) {
      const el = chipEls.current.get(email);
      if (el) nodes.set(email, el);
    }
    const draft = box.querySelector<HTMLElement>("[data-draft]");
    if (draft) nodes.set("", draft);
    const at = new Map([...nodes].map(([k, el]) => [k, { left: el.offsetLeft, top: el.offsetTop }]));
    const prev = last.current;
    last.current = { keys: chips, at };
    const wasSent = sent.current;
    sent.current = false;
    const removed = prev.keys.filter((k) => !chips.includes(k));
    const ghosts = removed.map((k) => [k, chipEls.current.get(k)] as const);
    for (const k of removed) chipEls.current.delete(k);
    if (reduced || prev.keys === chips) return;

    for (const [key, el] of nodes) {
      const from = prev.at.get(key);
      const to = at.get(key)!;
      if (!from) {
        el.animate(
          [
            { opacity: 0, filter: "blur(4px)" },
            { opacity: 1, filter: "blur(0px)" },
          ],
          { duration: 150, easing: EASE_OUT },
        );
        el.animate([{ transform: "scale(0.9)" }, { transform: "none" }], SPRING);
        continue;
      }
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], SPRING);
      }
    }
    if (wasSent) return;
    for (const [key, ghost] of ghosts) {
      const from = prev.at.get(key);
      if (!ghost || !from || ghost.isConnected) continue;
      ghost.classList.add(styles.ghost);
      ghost.setAttribute("aria-hidden", "true");
      ghost.inert = true;
      Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px` });
      box.appendChild(ghost);
      ghost.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" },
        ],
        { duration: 130, easing: EASE_OUT, fill: "forwards" },
      ).onfinish = () => ghost.remove();
    }
  }, [chips, inner, chipEls, sent, reduced]);
}
