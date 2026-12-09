import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { OPEN_Y, PadlockEngine } from "./padlock-engine";
import styles from "./padlock-toggle.module.css";

export interface PadlockToggleProps {
  /** Controlled locked state. Leave it out for uncontrolled use. */
  checked?: boolean;
  defaultChecked?: boolean;
  /** Called when a click, a key press, a push or a pull asks to lock or unlock. */
  onCheckedChange?: (locked: boolean) => void;
  /** Called when the shackle lands in the body (true) or hits its collar on the way out (false). */
  onSnap?: (locked: boolean) => void;
  onLabel?: string;
  offLabel?: string;
  onDescription?: string;
  offDescription?: string;
  /** Accessible name of the switch. Defaults to onLabel. */
  label?: string;
  /** Width of the padlock in pixels. It shrinks to 56% of narrow containers. */
  size?: number;
  /** Submits "on" with a form under this name while locked. */
  name?: string;
  haptics?: boolean;
  disabled?: boolean;
  /** Any CSS color for the keyhole light. */
  accent?: string;
  className?: string;
  style?: CSSProperties;
}

const SHACKLE = "M16 108V40a30 30 0 0 1 60 0v32";
const KEYHOLE = "M15 7.9a4.6 4.6 0 0 1 2.3 8.58l1.3 6.72a1 1 0 0 1-1 1.2h-5.2a1 1 0 0 1-1-1.2l1.3-6.72A4.6 4.6 0 0 1 15 7.9Z";
const REDUCE = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia(REDUCE).matches);
  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** A press that has not yet become a drag, or a drag in progress. */
interface Grab {
  id: number;
  startY: number;
  /** Shackle height when grabbed, in % of its box. */
  from: number;
  /** Pixels per % of the shackle box. */
  scale: number;
  dragging: boolean;
  lastY: number;
  lastT: number;
  velocity: number;
}

export function PadlockToggle({
  checked: controlled,
  defaultChecked = false,
  onCheckedChange,
  onSnap,
  onLabel = "Private",
  offLabel = "Public",
  onDescription = "Only you and invited members can open it",
  offDescription = "Anyone with the link can view",
  label,
  size = 132,
  name,
  haptics = true,
  disabled = false,
  accent,
  className,
  style,
}: PadlockToggleProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const [inner, setInner] = useState(defaultChecked);
  const locked = controlled ?? inner;
  const rootRef = useRef<HTMLDivElement>(null);
  const engine = useRef<PadlockEngine>(null);
  engine.current ??= new PadlockEngine();
  const grab = useRef<Grab | null>(null);
  const suppressClick = useRef(false);

  const latest = useRef({ onCheckedChange, onSnap, haptics, controlled });
  latest.current = { onCheckedChange, onSnap, haptics, controlled };

  const request = (next: boolean) => {
    latest.current.onCheckedChange?.(next);
    if (latest.current.controlled === undefined) setInner(next);
  };

  // Mount: attach the engine, pose it, and run it only while the padlock is on screen and the tab is visible.
  useLayoutEffect(() => {
    const e = engine.current!;
    e.attach(rootRef.current!);
    e.pose(locked);
    e.onSnap = (l) => {
      if (latest.current.haptics) navigator.vibrate?.(l ? 12 : 8);
      latest.current.onSnap?.(l);
    };
    e.onRequest = (l) => {
      suppressClick.current = true;
      request(l);
    };
    let onScreen = true;
    const sync = () => e.setVisible(onScreen && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(rootRef.current!);
    document.addEventListener("visibilitychange", sync);
    e.kick();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      e.detach();
    };
  }, []);

  useLayoutEffect(() => {
    const e = engine.current!;
    e.reduced = reduced;
    if (reduced) e.pose(e.locked);
    e.kick();
  }, [reduced]);

  // Follow the locked state; with reduced motion the shackle fades into its new place instead.
  useLayoutEffect(() => {
    const e = engine.current!;
    if (e.locked === locked) return;
    e.setLocked(locked);
    if (reduced) rootRef.current!.querySelector('[data-n="shackle"]')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }, [locked, reduced]);

  const point = (ev: PointerEvent<HTMLButtonElement>, rect: DOMRect) => ({ x: (ev.clientX - rect.left) / rect.width, y: (ev.clientY - rect.top) / rect.height });
  const rect = useRef<DOMRect | null>(null);

  const onPointerEnter = (ev: PointerEvent<HTMLButtonElement>) => {
    if (ev.pointerType !== "mouse") return;
    const e = engine.current!;
    rect.current = ev.currentTarget.getBoundingClientRect();
    const p = point(ev, rect.current);
    e.sheenX.x = p.x < 0.5 ? -140 : 267;
    e.sheenX.v = 0;
    e.hover = p;
    e.kick();
  };

  const onPointerLeave = (ev: PointerEvent<HTMLButtonElement>) => {
    if (ev.pointerType !== "mouse" || grab.current) return;
    engine.current!.hover = null;
  };

  const onPointerDown = (ev: PointerEvent<HTMLButtonElement>) => {
    if (disabled || ev.button !== 0) return;
    const e = engine.current!;
    const r = ev.currentTarget.getBoundingClientRect();
    rect.current = r;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    grab.current = { id: ev.pointerId, startY: ev.clientY, from: e.y.x, scale: (r.height * (56 / 88)) / 100, dragging: false, lastY: ev.clientY, lastT: ev.timeStamp, velocity: 0 };
    e.requested = false;
    e.setPressed(true);
  };

  const onPointerMove = (ev: PointerEvent<HTMLButtonElement>) => {
    const e = engine.current!;
    if (ev.pointerType === "mouse" && rect.current && !grab.current) e.hover = point(ev, rect.current);
    const g = grab.current;
    if (!g || g.id !== ev.pointerId) return;
    const dy = ev.clientY - g.startY;
    if (!g.dragging && Math.abs(dy) > 4) g.dragging = true;
    const dt = Math.max(1, ev.timeStamp - g.lastT);
    g.velocity = (ev.clientY - g.lastY) / g.scale / (dt / 1000);
    g.lastY = ev.clientY;
    g.lastT = ev.timeStamp;
    if (g.dragging && !e.requested) {
      e.setPressed(false);
      e.drag = g.from + dy / g.scale;
    }
  };

  const release = (ev: PointerEvent<HTMLButtonElement>) => {
    const g = grab.current;
    if (!g || g.id !== ev.pointerId) return;
    const e = engine.current!;
    grab.current = null;
    e.setPressed(false);
    if (g.dragging) {
      suppressClick.current = true;
      // A flick toward the body locks on release.
      if (!e.requested && !e.locked && g.velocity > 120 && e.y.x > OPEN_Y * 0.9) {
        e.requested = true;
        request(true);
      }
      e.drag = null;
    }
    if (ev.pointerType === "mouse" && rect.current) {
      const p = point(ev, rect.current);
      e.hover = p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 ? p : null;
    }
    e.kick();
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!disabled) request(!locked);
  };

  const onKeyDown = (ev: KeyboardEvent<HTMLButtonElement>) => {
    if (ev.key === " " && !ev.repeat) engine.current!.setPressed(true);
  };

  const onKeyUp = (ev: KeyboardEvent<HTMLButtonElement>) => {
    if (ev.key === " ") engine.current!.setPressed(false);
  };

  const syncFocus = (ev: { currentTarget: HTMLButtonElement }) => {
    engine.current!.focused = ev.currentTarget.matches(":focus-visible");
    engine.current!.kick();
  };

  const description = locked ? onDescription : offDescription;
  const vars = { "--pl-size": `${size}px`, ...(accent ? { "--pl-accent": accent } : null), ...style } as CSSProperties;

  return (
    <div ref={rootRef} className={className ? `${styles.root} ${className}` : styles.root} style={vars} data-locked={locked ? "" : undefined}>
      <button
        type="button"
        role="switch"
        aria-checked={locked}
        aria-label={label ?? onLabel}
        aria-describedby={description ? `${id}-desc` : undefined}
        className={styles.pad}
        data-n="pad"
        disabled={disabled}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onFocus={syncFocus}
        onBlur={() => {
          engine.current!.focused = false;
          engine.current!.setPressed(false);
        }}
      >
        <span className={styles.rig} data-n="rig" aria-hidden="true">
          <span className={styles.floor} data-n="floor" />
          <span className={styles.lock} data-n="lock">
            <span className={styles.topLayer} data-n="top">
              <span className={styles.top}>
                <span className={styles.hole} data-leg="long" />
                <span className={styles.hole} data-leg="short" />
                <span className={styles.ao} data-n="ao" />
              </span>
            </span>
            <span className={styles.shackle} data-n="shackle">
              <svg className={styles.art} viewBox="0 0 92 112" focusable="false">
                <defs>
                  <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0" className={styles.barHi} />
                    <stop offset=".45" className={styles.barMid} />
                    <stop offset="1" className={styles.barLo} />
                  </linearGradient>
                </defs>
                <path d={SHACKLE} className={styles.barEdge} />
                <path d={SHACKLE} className={styles.barBody} stroke={`url(#${id}-bar)`} />
                <path d={SHACKLE} className={styles.barCore} transform="translate(-1.3 -.9)" />
                <path d="M76 66v3" className={styles.groove} />
              </svg>
              <span className={styles.shade} data-n="shade">
                <svg className={styles.art} viewBox="0 0 92 112" focusable="false">
                  <path d={SHACKLE} className={styles.shadeBar} />
                </svg>
              </span>
              <span className={styles.spec} data-n="spec">
                <svg className={styles.art} viewBox="0 0 92 112" focusable="false">
                  <path d={SHACKLE} className={styles.specBar} transform="translate(-2.7 -1.8)" />
                </svg>
              </span>
            </span>
            <span className={styles.frontLayer} data-n="front">
              <span className={styles.body}>
                <span className={styles.chamfer} />
                <span className={styles.escutcheon}>
                  <span className={styles.spill} data-n="spill" />
                  <svg className={styles.keyhole} viewBox="0 0 30 30" focusable="false">
                    <defs>
                      <linearGradient id={`${id}-well`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" className={styles.wellTop} />
                        <stop offset="1" className={styles.wellBottom} />
                      </linearGradient>
                    </defs>
                    <path d={KEYHOLE} fill={`url(#${id}-well)`} />
                  </svg>
                  <svg className={styles.glow} viewBox="0 0 30 30" focusable="false" data-n="glow">
                    <defs>
                      <radialGradient id={`${id}-lit`} cx="15" cy="13" r="11" gradientUnits="userSpaceOnUse">
                        <stop offset="0" className={styles.litCore} />
                        <stop offset=".55" className={styles.litMid} />
                        <stop offset="1" className={styles.litEdge} />
                      </radialGradient>
                    </defs>
                    <path d={KEYHOLE} fill={`url(#${id}-lit)`} />
                  </svg>
                  <span className={styles.bloom} data-n="bloom" />
                  <span className={styles.ring} data-n="ring" />
                </span>
                <span className={styles.sheen} data-n="sheen" />
                <span className={styles.sweep} data-n="sweep" />
              </span>
            </span>
          </span>
        </span>
      </button>
      <div className={styles.caption} aria-hidden="true">
        <span className={styles.words}>
          <span className={styles.word} data-w="on" data-active={locked ? "" : undefined}>
            {onLabel}
          </span>
          <span className={styles.word} data-w="off" data-active={locked ? undefined : ""}>
            {offLabel}
          </span>
        </span>
        <span className={styles.descs}>
          <span className={styles.desc} data-w="on" data-active={locked ? "" : undefined}>
            {onDescription}
          </span>
          <span className={styles.desc} data-w="off" data-active={locked ? undefined : ""}>
            {offDescription}
          </span>
        </span>
      </div>
      <span id={`${id}-desc`} className={styles.sr}>
        {description}
      </span>
      {name && locked && <input type="hidden" name={name} value="on" />}
    </div>
  );
}
