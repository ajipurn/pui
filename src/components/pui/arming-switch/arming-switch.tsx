import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArmingEngine, COVER_OPEN, LEVER_ARMED, LEVER_SAFE } from "./arming-engine";
import "../lib/pui-foundation.css";
import styles from "./arming-switch.module.css";

export type ArmingSwitchStatus = "safe" | "open" | "armed" | "running" | "done" | "failed";

export interface ArmingSwitchProps {
  title?: string;
  description?: string;
  armLabel?: string;
  safeLabel?: string;
  holdLabel?: string;
  readyLabel?: string;
  statusLabels?: Partial<Record<ArmingSwitchStatus, string>>;
  hints?: Partial<Record<ArmingSwitchStatus, string>>;
  /** How long the lamp must be held, in ms, from 300 to 6000. */
  holdDuration?: number;
  /** Return nothing or true for success; false, a throw or a rejection fails. A promise shows running. */
  onConfirm?: () => void | boolean | Promise<void | boolean>;
  /** After a success, close the cover a moment later, which throws the switch back to safe. */
  autoSafe?: boolean;
  disabled?: boolean;
  haptics?: boolean;
  /** Any CSS color for the hold ring. */
  accent?: string;
  /** Any CSS color for the translucent cover and its tinted shadow. */
  coverColor?: string;
  onStatusChange?: (status: ArmingSwitchStatus) => void;
  onCoverChange?: (open: boolean) => void;
  onArmChange?: (armed: boolean) => void;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const STATUSES: readonly ArmingSwitchStatus[] = ["safe", "open", "armed", "running", "done", "failed"];

const LABELS: Record<ArmingSwitchStatus, string> = {
  safe: "Safe",
  open: "Cover open",
  armed: "Armed",
  running: "Deploying",
  done: "Deployed",
  failed: "Failed",
};

const HINTS: Record<ArmingSwitchStatus, string> = {
  safe: "Lift the safety cover to begin.",
  open: "Throw the switch up to arm it.",
  armed: "Press and hold the lamp to deploy.",
  running: "Deploying. This can take a moment.",
  done: "Deployed. Lift the cover to run it again.",
  failed: "The deploy did not finish. Hold the lamp to retry.",
};

const ICONS: Record<ArmingSwitchStatus, string> = {
  safe: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  open: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  armed: '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
  running: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  done: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  failed: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
};

const SCREWS = [
  { left: 5, top: 5, r: 14 },
  { left: 95, top: 5, r: 71 },
  { left: 5, top: 57, r: 43 },
  { left: 95, top: 57, r: 104 },
];

const LIFT_FIRST = "Lift the safety cover first.";
const LOCKED = "This switch is locked.";

type Result = "none" | "done" | "failed";
type Drag = { id: number; y0: number; a0: number; moved: boolean };

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** Calls `fn` when `value` changes after mount. */
function useChange<T>(value: T, fn: (v: T) => void) {
  const prev = useRef(value);
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    if (Object.is(prev.current, value)) return;
    prev.current = value;
    cb.current(value);
  }, [value]);
}

/**
 * An aircraft style guarded switch for a dangerous action: lift the cover, throw the bat toggle to
 * arm, then press and hold the lamp to run. The cover, the switch and the lamp are real buttons laid
 * over a decorative drawing.
 */
export function ArmingSwitch({
  title = "Deploy to production",
  description = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel = "Arm",
  safeLabel = "Safe",
  holdLabel = "Hold to deploy",
  readyLabel = "Ready",
  statusLabels,
  hints,
  holdDuration = 1200,
  onConfirm,
  autoSafe = true,
  disabled = false,
  haptics = true,
  accent,
  coverColor,
  onStatusChange,
  onCoverChange,
  onArmChange,
  label,
  className,
  style,
}: ArmingSwitchProps) {
  const labels = { ...LABELS, ...statusLabels };
  const hintText = { ...HINTS, ...hints };
  const holdMs = Math.min(6000, Math.max(300, holdDuration));
  const hintId = `${useId()}-hint`;
  const reduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const [holding, setHolding] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Result>("none");
  const [notice, setNotice] = useState<{ text: string; key: number } | null>(null);
  const [live, setLive] = useState("");
  const status: ArmingSwitchStatus = running ? "running" : result === "done" ? "done" : result === "failed" ? "failed" : armed ? "armed" : open ? "open" : "safe";

  const root = useRef<HTMLDivElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  const engine = useRef<ArmingEngine | null>(null);
  engine.current ??= new ArmingEngine();
  const touched = useRef(false);
  const latest = useRef({ open, armed, running, result, disabled, onConfirm, autoSafe, haptics });
  latest.current = { open, armed, running, result, disabled, onConfirm, autoSafe, haptics };

  const buzz = (ms: number) => {
    if (latest.current.haptics && touched.current) navigator.vibrate?.(ms);
  };

  const refuse = (text: string) => {
    setNotice({ text, key: Date.now() });
    setLive(text);
    engine.current!.hop(latest.current.disabled ? 120 : 90);
    buzz(12);
  };

  const setCover = (next: boolean) => {
    const s = latest.current;
    if (s.disabled) return refuse(LOCKED);
    if (s.running || next === s.open) return;
    setOpen(next);
    if (next && s.result !== "none") setResult("none");
    if (!next && s.result === "failed") setResult("none");
    // Closing throws an armed switch back to safe; without motion it happens at once.
    if (!next && reduced) setArmed(false);
  };

  const setArm = (next: boolean) => {
    const s = latest.current;
    if (s.disabled) return refuse(LOCKED);
    if (s.running || next === s.armed) return;
    if (!s.open) return refuse(LIFT_FIRST);
    setArmed(next);
    if (!next && s.result === "failed") setResult("none");
    buzz(10);
  };

  const startHold = () => {
    const s = latest.current;
    if (s.disabled) return refuse(LOCKED);
    if (!s.armed || s.running || s.result === "done") return;
    if (s.result === "failed") setResult("none");
    setHolding(true);
  };

  const makeSafe = () => {
    if (latest.current.running) return;
    setHolding(false);
    setOpen(false);
    if (reduced || !latest.current.open) setArmed(false);
  };

  // The engine reports a full hold and a closing cover catching the bat.
  useEffect(() => {
    const eng = engine.current!;
    eng.onCoverThrow = () => {
      if (latest.current.armed) setArmed(false);
    };
    eng.onComplete = () => {
      setHolding(false);
      buzz(18);
      const succeed = () => {
        setRunning(false);
        setResult("done");
        buzz(24);
      };
      const fail = () => {
        setRunning(false);
        setResult("failed");
        buzz(40);
      };
      let out: ReturnType<NonNullable<ArmingSwitchProps["onConfirm"]>>;
      try {
        out = latest.current.onConfirm?.();
      } catch {
        return fail();
      }
      if (out && typeof (out as Promise<unknown>).then === "function") {
        setRunning(true);
        (out as Promise<void | boolean>).then((v) => (v === false ? fail() : succeed()), fail);
      } else if (out === false) fail();
      else succeed();
    };
  });

  // Auto safe: a moment after a success the cover falls shut.
  useEffect(() => {
    if (result !== "done" || !autoSafe || !open) return;
    const timer = setTimeout(() => setOpen(false), reduced ? 1500 : 1180);
    return () => clearTimeout(timer);
  }, [result, autoSafe, open, reduced]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 1800);
    return () => clearTimeout(timer);
  }, [notice]);

  useChange(status, (s) => {
    setLive(`${labels[s]}. ${hintText[s]}`);
    onStatusChange?.(s);
  });
  useChange(open, (o) => onCoverChange?.(o));
  useChange(armed, (a) => onArmChange?.(a));

  useLayoutEffect(() => {
    engine.current!.update({ open, armed, holding, running, result, holdMs, reduced });
  }, [open, armed, holding, running, result, holdMs, reduced]);

  useEffect(() => {
    const eng = engine.current!;
    const el = root.current!;
    eng.attach(el);
    eng.paint();
    let seen = false;
    const io = new IntersectionObserver(([entry]) => {
      eng.setVisible(entry.isIntersecting && document.visibilityState === "visible");
      if (entry.isIntersecting && !seen) {
        seen = true;
        eng.hop(60);
      }
    });
    io.observe(el);
    const onVis = () => eng.setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      eng.stop();
    };
  }, []);

  /* ---------- Pointer ---------- */

  const lean = (e: PointerEvent<HTMLDivElement>) => {
    const r = stageBox.current!.getBoundingClientRect();
    engine.current!.setLean((e.clientX - r.left - r.width / 2) / (r.width / 2), -(e.clientY - r.top - r.height / 2) / (r.height / 2));
  };

  const coverDrag = useRef<Drag | null>(null);
  const leverDrag = useRef<Drag | null>(null);
  const dragged = useRef(false);

  const unit = () => (stageBox.current?.getBoundingClientRect().width ?? 456) / 100;

  const onCoverDown = (e: PointerEvent<HTMLButtonElement>) => {
    touched.current ||= e.pointerType === "touch";
    if (e.button !== 0 || latest.current.disabled || latest.current.running) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    coverDrag.current = { id: e.pointerId, y0: e.clientY, a0: engine.current!.cover.a, moved: false };
    dragged.current = false;
  };
  const onCoverMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = coverDrag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.abs(e.clientY - d.y0) < 4) return;
    d.moved = true;
    // Keep the lip under the finger: solve the hinge angle from the pointer's height over the hinge.
    const len = 40 * unit();
    const h0 = len * Math.cos((d.a0 * Math.PI) / 180);
    const c = Math.max(-1, Math.min(1, (h0 + e.clientY - d.y0) / len));
    let a = (Math.acos(c) * 180) / Math.PI;
    if (a > COVER_OPEN) a = COVER_OPEN + (a - COVER_OPEN) * 0.35;
    const eng = engine.current!;
    eng.cover.drag = a;
    eng.cover.v = ((a - eng.cover.a) / 0.016) * 0.5;
    eng.kick();
  };
  const onCoverUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = coverDrag.current;
    if (!d || d.id !== e.pointerId) return;
    coverDrag.current = null;
    const eng = engine.current!;
    if (d.moved) {
      dragged.current = true;
      const a = eng.cover.drag ?? eng.cover.a;
      eng.cover.drag = null;
      const next = a > COVER_OPEN / 2 || eng.cover.v > 300 ? !(eng.cover.v < -300) : false;
      if (next !== latest.current.open) setCover(next);
      eng.kick();
    }
  };
  const onCoverClick = () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    setCover(!latest.current.open);
  };

  const onLeverDown = (e: PointerEvent<HTMLButtonElement>) => {
    touched.current ||= e.pointerType === "touch";
    if (e.button !== 0 || !latest.current.open || latest.current.disabled || latest.current.running) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    leverDrag.current = { id: e.pointerId, y0: e.clientY, a0: engine.current!.lever.a, moved: false };
    dragged.current = false;
  };
  const onLeverMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = leverDrag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.abs(e.clientY - d.y0) < 4) return;
    d.moved = true;
    // The bat follows the finger until it passes centre, then the spring takes it.
    const len = 13.5 * unit();
    const a = Math.max(LEVER_SAFE, Math.min(LEVER_ARMED, d.a0 - ((e.clientY - d.y0) / len) * (180 / Math.PI)));
    const eng = engine.current!;
    const wasArmed = latest.current.armed;
    if ((wasArmed && a < -90) || (!wasArmed && a > -90)) {
      eng.lever.drag = null;
      leverDrag.current = null;
      dragged.current = true;
      setArm(!wasArmed);
      return;
    }
    eng.lever.drag = a;
    eng.kick();
  };
  const onLeverUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = leverDrag.current;
    if (!d || d.id !== e.pointerId) return;
    leverDrag.current = null;
    if (d.moved) {
      dragged.current = true;
      engine.current!.lever.drag = null;
      engine.current!.kick();
    }
  };
  const onLeverClick = () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    setArm(!latest.current.armed);
  };

  const onLampDown = (e: PointerEvent<HTMLButtonElement>) => {
    touched.current ||= e.pointerType === "touch";
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startHold();
  };
  const endHold = () => setHolding(false);

  /* ---------- Keyboard ---------- */

  const onCoverKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      setCover(e.key === "ArrowUp");
    }
  };
  const onLeverKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      setArm(e.key === "ArrowUp");
    }
  };
  const onLampKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (!e.repeat) startHold();
  };
  const onLampKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") endHold();
  };
  const onRootKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") makeSafe();
  };

  const vars: Record<string, string> = {};
  if (accent) vars["--as-ring"] = accent;
  if (coverColor) {
    vars["--as-cover"] = coverColor;
    vars["--as-cover-shadow"] = `color-mix(in oklab, ${coverColor} 60%, black)`;
  }
  const activeHint = notice ? null : status;
  const leverDisabled = disabled || !open || running;
  const lampDisabled = disabled || !armed || running || result === "done";

  return (
    <div
      ref={root}
      role="group"
      aria-label={label ?? title}
      className={className ? `${styles.root} ${className}` : styles.root}
      data-status={status}
      data-open={open ? "" : undefined}
      data-holding={holding ? "" : undefined}
      style={{ ...vars, ...style }}
      onKeyDown={onRootKey}
    >
      <div className={styles.card}>
        <header className={styles.header}>
          <div className={styles.titles}>
            <h3 className={styles.title}>{title}</h3>
            {description ? <p className={styles.description}>{description}</p> : null}
          </div>
          <span className={styles.status} data-status={status}>
            <span className={styles.statusIcons} aria-hidden="true">
              {STATUSES.map((s) => (
                <span key={s} className={styles.statusIcon} data-key={s} data-active={s === status ? "" : undefined}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: ICONS[s] }}
                  />
                </span>
              ))}
            </span>
            <span className={styles.statusLabels}>
              {STATUSES.map((s) => (
                <span key={s} className={styles.statusLabel} data-active={s === status ? "" : undefined} aria-hidden={s === status ? undefined : "true"}>
                  {labels[s]}
                </span>
              ))}
            </span>
          </span>
        </header>

        <div className={styles.stageWrap}>
          <div
            ref={stageBox}
            data-n="stageBox"
            className={styles.stageBox}
            onPointerMove={lean}
            onPointerLeave={() => engine.current!.setLean(0, 0)}
          >
            <div className={styles.stage}>
              <div data-n="rig" className={styles.rig} style={{ transform: "translate3d(0cqw, 0cqw, 0px) rotateX(6deg) rotateY(-6deg)" }}>
                <div data-n="plate" className={styles.plate} aria-hidden="true">
                  <span className={styles.brush} />
                  <span className={styles.drift}>
                    <span data-n="streaks" className={styles.streaks}>
                      <span className={styles.streak} />
                      <span className={styles.streakFaint} />
                    </span>
                  </span>
                  <span data-n="glow" className={styles.glow} />
                  {(["amber", "green", "red"] as const).map((h) => (
                    <span key={h} data-n={`spill-${h}`} className={styles.spill} data-hue={h} />
                  ))}
                  <span className={styles.base} />
                  <span className={styles.barrelShadow} />
                  <span className={styles.ear} data-side="left" />
                  <span className={styles.ear} data-side="right" />
                  <span className={styles.caustic}>
                    <span data-n="coverShadow" className={styles.coverShadow} />
                  </span>
                  <span data-n="coverContact" className={styles.coverContact} />
                  <span data-n="leverShadow" className={styles.leverShadow} />
                  <span className={styles.engrave} data-at="arm">
                    {armLabel}
                  </span>
                  <span className={styles.tick} data-at="arm" />
                  <span className={styles.engrave} data-at="safe">
                    {safeLabel}
                  </span>
                  <span className={styles.tick} data-at="safe" />
                  <span className={styles.led} />
                  <span className={styles.engrave} data-at="ready">
                    {readyLabel}
                  </span>
                  <span className={styles.engrave} data-at="hold">
                    {holdLabel}
                  </span>
                  {SCREWS.map((s) => (
                    <span key={`${s.left}-${s.top}`} className={styles.screw} style={{ left: `${s.left}cqw`, top: `${s.top}cqw`, ["--r" as string]: `${s.r}deg` }}>
                      <i />
                    </span>
                  ))}
                  <span className={styles.lamp}>
                    <svg className={styles.ring} viewBox="0 0 100 100" focusable="false">
                      <circle cx="50" cy="50" r="46" className={styles.ringTrack} />
                      <circle cx="50" cy="50" r="46" className={styles.ringTrackHi} />
                      <circle
                        data-n="ringFill"
                        cx="50"
                        cy="50"
                        r="46"
                        pathLength={1}
                        strokeDasharray="1 1"
                        strokeDashoffset="1"
                        transform="rotate(-90 50 50)"
                        className={styles.ringFill}
                        style={{ opacity: 0 }}
                      />
                      <g data-n="head" className={styles.head}>
                        <circle cx="50" cy="4" r="2.4" className={styles.headDot} />
                      </g>
                      <g data-n="spin" className={styles.spin}>
                        <circle cx="50" cy="50" r="46" pathLength={1} strokeDasharray=".22 .78" className={styles.spinArc} />
                      </g>
                    </svg>
                    <span className={styles.bezel} />
                    <span data-n="lens" className={styles.lens}>
                      <span className={styles.litWrap}>
                        {(["amber", "green", "red"] as const).map((h) => (
                          <span key={h} data-n={`lit-${h}`} className={styles.lit} data-hue={h} />
                        ))}
                      </span>
                      <span className={styles.facets} />
                      <span className={styles.gloss} />
                    </span>
                    <span data-n="blooms" className={styles.blooms}>
                      {(["amber", "green", "red"] as const).map((h) => (
                        <span key={h} data-n={`bloom-${h}`} className={styles.bloom} data-hue={h} />
                      ))}
                    </span>
                    {(["accent", "green", "red"] as const).map((h) => (
                      <span key={h} data-n={`burst-${h}`} className={styles.burst} data-hue={h} />
                    ))}
                  </span>
                  <span data-n="sweep" className={styles.sweep} />
                </div>

                <div className={styles.assembly} aria-hidden="true">
                  <span className={styles.washer} />
                  <span className={styles.nut} />
                  <span className={styles.bushing} />
                  <span data-n="lever" className={styles.lever}>
                    <span className={styles.shaft}>
                      <span data-n="band" className={styles.band} />
                    </span>
                    <span data-n="ball" className={styles.ball}>
                      <span data-n="ballSpec" className={styles.ballSpec} />
                    </span>
                  </span>
                  <span className={styles.barrel} />
                  <span data-n="cover" className={styles.cover}>
                    {(["top", "left", "right", "bottom"] as const).map((s) => (
                      <span key={s} className={styles.wall} data-side={s} />
                    ))}
                    <span className={styles.lid}>
                      <span data-n="graze" className={styles.graze} />
                      <span data-n="glare" className={styles.glare} />
                    </span>
                    <span className={styles.tab} />
                  </span>
                </div>

                <div className={styles.hits}>
                  <button
                    type="button"
                    className={`${styles.hit} ${styles.coverHit}`}
                    aria-label={open ? "Close safety cover" : "Lift safety cover"}
                    aria-describedby={hintId}
                    aria-disabled={disabled || running ? "true" : undefined}
                    data-open={open ? "" : undefined}
                    onClick={onCoverClick}
                    onKeyDown={onCoverKey}
                    onPointerDown={onCoverDown}
                    onPointerMove={onCoverMove}
                    onPointerUp={onCoverUp}
                    onPointerCancel={onCoverUp}
                    onPointerEnter={() => engine.current!.update({ hover: true })}
                    onPointerLeave={() => engine.current!.update({ hover: false })}
                  />
                  <button
                    type="button"
                    role="switch"
                    aria-checked={armed}
                    className={`${styles.hit} ${styles.leverHit}`}
                    aria-label={`${armLabel} switch`}
                    aria-describedby={hintId}
                    aria-disabled={leverDisabled ? "true" : undefined}
                    onClick={onLeverClick}
                    onKeyDown={onLeverKey}
                    onPointerDown={onLeverDown}
                    onPointerMove={onLeverMove}
                    onPointerUp={onLeverUp}
                    onPointerCancel={onLeverUp}
                  />
                  <button
                    type="button"
                    className={`${styles.hit} ${styles.lampHit}`}
                    aria-label={holdLabel}
                    aria-describedby={hintId}
                    aria-disabled={lampDisabled ? "true" : undefined}
                    onKeyDown={onLampKeyDown}
                    onKeyUp={onLampKeyUp}
                    onBlur={endHold}
                    onPointerDown={onLampDown}
                    onPointerUp={endHold}
                    onPointerCancel={endHold}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <p data-n="hint" id={hintId} className={styles.hint}>
            {STATUSES.map((s) => (
              <span key={s} className={styles.hintLine} data-active={s === activeHint ? "" : undefined} aria-hidden={s === activeHint ? undefined : "true"}>
                {hintText[s]}
              </span>
            ))}
            <span key={notice?.key} className={styles.hintLine} data-notice="" data-active={notice ? "" : undefined} aria-hidden={notice ? undefined : "true"}>
              {notice?.text}
            </span>
          </p>
        </footer>
      </div>
      <p className={styles.sr} role="status" aria-live="polite">
        {live}
      </p>
    </div>
  );
}
