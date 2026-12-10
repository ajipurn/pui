import { useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { Check, Plus, UserPlus, createLucideIcon } from "lucide-react";
import { ActionSwap, type ActionSwapState } from "@/components/pui/action-swap/action-swap";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./action-swap-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { letterSpacing: "-0.15px", lineHeight: 1.4 };

// The paper plane the uiarc preview draws: lucide's Send before v1 redrew it.
const Send = createLucideIcon("send", [
  ["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z", key: "plane" }],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "fold" }],
]);

/** One row of the demo. `request` makes the move into one state a network call that fails while the connection is lost. */
interface Row {
  title: string;
  detail: string;
  states: ActionSwapState[];
  /** Status line text for each state the row commits to. */
  announce: Record<string, string>;
  request?: { into: string; ms: number; failure: string };
}

const ROWS: Row[] = [
  {
    title: "Emma Collins",
    detail: "Design lead at Arc",
    states: [
      { id: "follow", label: "Follow", icon: <UserPlus size={16} /> },
      { id: "following", label: "Following", icon: <Check size={16} />, tone: "quiet" },
    ],
    announce: { following: "You’re following Emma Collins", follow: "You unfollowed Emma Collins" },
  },
  {
    title: "Designing calm interfaces",
    detail: "Article · 8 min read",
    states: [
      { id: "add", label: "Add to library", icon: <Plus size={16} />, tone: "quiet" },
      { id: "added", label: "Added", icon: <Check size={16} />, tone: "success" },
    ],
    announce: { added: "Saved to your library", add: "Removed from your library" },
    request: { into: "added", ms: 1100, failure: "Couldn’t save the article. Try again" },
  },
  {
    title: "Ava Mitchell",
    detail: "ava@example.com",
    states: [
      { id: "send", label: "Send invite", icon: <Send size={16} />, tone: "accent" },
      { id: "sent", label: "Sent", icon: <Check size={16} />, tone: "success", pendingLabel: "Sending", holdFor: 2200 },
    ],
    announce: { sent: "Invite sent to Ava Mitchell" },
    request: { into: "sent", ms: 1300, failure: "Couldn’t send the invite. Try again" },
  },
];

// Stands in for a network call.
const request = (ms: number, fail: boolean) => new Promise<void>((resolve, reject) => setTimeout(fail ? reject : resolve, ms));

/** Follow, save, and invite actions that each morph through their states, with a switch that makes the next requests fail. */
export function ActionSwapDemo() {
  const [lost, setLost] = useState(false);
  const [status, setStatus] = useState("");

  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <div className={styles.list}>
          {ROWS.map((row) => (
            <div key={row.title} className={styles.row}>
              <span className={styles.text}>
                <strong>{row.title}</strong>
                <span>{row.detail}</span>
              </span>
              <ActionSwap
                size="sm"
                states={row.states}
                onAction={(next) => {
                  const work = row.request;
                  if (next.id !== work?.into) return;
                  const pending = request(work.ms, lost);
                  pending.catch(() => setStatus(work.failure));
                  return pending;
                }}
                onValueChange={(value) => {
                  const said = row.announce[value];
                  if (said) setStatus(said);
                }}
              />
            </div>
          ))}
          <DemoSwitch
            label="Simulate a lost connection"
            checked={lost}
            onCheckedChange={(next) => {
              setLost(next);
              setStatus(next ? "Connection lost: the next request will fail" : "Connection restored");
            }}
          />
        </div>
      </div>
      <div className={styles.status} role="status">
        {status}
      </div>
    </div>
  );
}

/** Thumb travel inside the 42px track (minus 6px padding and the 18px thumb), and how far a press widens it toward the other side. */
const THUMB = 18;
const TRAVEL = 18;
const STRETCH = 5;
const glide = motionTokens.spring.smooth;

/** Arc's Switch as the uiarc preview renders it: the thumb stretches while held, then glides on a spring. */
function DemoSwitch({ label, checked, onCheckedChange }: { label: string; checked: boolean; onCheckedChange: (next: boolean) => void }) {
  const reduced = useReducedMotion() ?? false;
  const [pressed, setPressed] = useState(false);
  const scaleX = useMotionValue(1);
  const shown = useRef(checked);
  // A pointer or Space press already stretched the thumb, so its release adds no second stretch.
  const releasedAt = useRef(-Infinity);
  useEffect(() => {
    if (shown.current === checked) return;
    shown.current = checked;
    if (reduced || performance.now() - releasedAt.current < 250) return;
    const controls = animate(scaleX, [1, 1.16, 1], { duration: glide.visualDuration, times: [0, 0.4, 1], ease: ["easeOut", "easeInOut"] });
    return () => controls.stop();
  }, [checked, reduced, scaleX]);
  const release = () => {
    if (pressed) releasedAt.current = performance.now();
    setPressed(false);
  };
  const extra = pressed && !reduced ? STRETCH : 0;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-state={checked ? "checked" : "unchecked"}
      value="on"
      className={styles.switch}
      onClick={() => onCheckedChange(!checked)}
      onPointerDown={(event) => event.button === 0 && setPressed(true)}
      onPointerUp={release}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onKeyDown={(event) => event.key === " " && setPressed(true)}
      onKeyUp={release}
      onBlur={() => setPressed(false)}
    >
      <span className={styles.track}>
        <motion.span
          className={styles.thumb}
          style={{ scaleX }}
          initial={false}
          animate={{ x: checked ? TRAVEL - extra : 0, width: THUMB + extra }}
          transition={reduced ? { duration: 0 } : { x: glide, width: motionTokens.spring.snappy }}
        />
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
