import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { ButtonMotion } from "./button-motion";
import { Confetti, REACH } from "./confetti";
import { Ticker } from "../lib/spring";
import "../lib/pui-foundation.css";
import styles from "./celebrate-button.module.css";

export type CelebrateStatus = "idle" | "pending" | "success" | "error";

export interface CelebrateButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The resting label. */
  children: ReactNode;
  /** Runs on press. A promise shows the pending state; a rejection shows the error label without a burst. */
  onAction?: () => void | Promise<unknown>;
  /** Controlled status. Moving to success plays the burst. */
  status?: CelebrateStatus;
  /** Called on every status change, including the reset to idle. */
  onStatusChange?: (status: CelebrateStatus) => void;
  successLabel?: ReactNode;
  /** Label while the action runs. Defaults to the resting label. */
  pendingLabel?: ReactNode;
  errorLabel?: ReactNode;
  /** Milliseconds before returning to rest. 0 stays done. */
  resetAfter?: number;
  /** Shortest time in ms between two bursts. */
  cooldown?: number;
  /** Confetti colours. Defaults to the accent in three tones, a sunny yellow and a little ink. */
  colors?: string[];
  /** Pieces per burst. */
  particles?: number;
  className?: string;
}

/** Theme tokens the default palette is drawn from, weighted toward the accent and the yellow. */
const PALETTE = ["--cb-accent", "--cb-accent", "--cb-accent-soft", "--cb-accent-soft", "--cb-accent-strong", "--cb-sun", "--cb-sun", "--cb-ink"];

/** The success label rises from below and leaves upward; every other label drops in from above and leaves below. */
const offsets = (status: CelebrateStatus) => (status === "success" ? { enter: 4, exit: -4 } : { enter: -4, exit: 4 });

interface Layer {
  key: number;
  status: CelebrateStatus;
  exiting: boolean;
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="var(--pui-icon-stroke, 2)"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={styles.icon}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** Reads the palette tokens as resolved colours, so the confetti follows the accent and the theme. */
function resolveColors(root: HTMLElement) {
  const probe = document.createElement("span");
  probe.style.display = "none";
  root.appendChild(probe);
  const out = PALETTE.map((token) => {
    probe.style.color = `var(${token})`;
    return getComputedStyle(probe).color;
  });
  probe.remove();
  return out;
}

export function CelebrateButton({
  children,
  onAction,
  status: controlled,
  onStatusChange,
  successLabel = "Done",
  pendingLabel,
  errorLabel = "Try again",
  resetAfter = 2400,
  cooldown = 1200,
  colors,
  particles = 44,
  className,
  onClick,
  onPointerDown,
  ...rest
}: CelebrateButtonProps) {
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const [inner, setInner] = useState<CelebrateStatus>("idle");
  const status = controlled ?? inner;

  const rootRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLSpanElement>(null);
  const motion = useRef<ButtonMotion>(null);
  motion.current ??= new ButtonMotion(buttonRef, popRef);
  const confetti = useRef(new Confetti());
  const lastBurst = useRef(-Infinity);
  const run = useRef(0);
  const [bursting, setBursting] = useState(false);
  const pendingBurst = useRef<number | null>(null);
  const canvasSize = useRef({ w: 0, h: 0, dpr: 1 });

  const latest = useRef({ onStatusChange, controlled, onAction });
  latest.current = { onStatusChange, controlled, onAction };

  const change = (next: CelebrateStatus) => {
    if (latest.current.controlled === undefined) setInner(next);
    latest.current.onStatusChange?.(next);
  };

  // Label layers: the current label plus any still fading out.
  const [layers, setLayers] = useState<Layer[]>(() => [{ key: 0, status, exiting: false }]);
  const [shown, setShown] = useState(status);
  if (shown !== status) {
    setShown(status);
    setLayers((ls) => [...ls.map((l) => (l.exiting ? l : { ...l, exiting: true })), { key: ls[ls.length - 1].key + 1, status, exiting: false }]);
  }

  // Reset to idle after success or error.
  useEffect(() => {
    if ((status !== "success" && status !== "error") || resetAfter <= 0) return;
    const id = window.setTimeout(() => change("idle"), resetAfter);
    return () => window.clearTimeout(id);
  }, [status, resetAfter]);

  // Width follows the measured label; the first measure snaps, later ones spring (or snap with reduced motion).
  useLayoutEffect(() => {
    const m = motion.current!;
    const measure = measureRef.current!;
    m.setWidth(measure.offsetWidth, true);
    const ro = new ResizeObserver(() => m.setWidth(measure.offsetWidth, reducedRef.current));
    ro.observe(measure);
    return () => {
      ro.disconnect();
      m.dispose();
    };
  }, []);

  // Burst and kick on the move to success.
  const prevStatus = useRef(status);
  useLayoutEffect(() => {
    const prev = prevStatus.current;
    prevStatus.current = status;
    if (status !== "success" || prev === "success" || reduced) return;
    const now = performance.now();
    if (now - lastBurst.current < cooldown) return;
    lastBurst.current = now;
    motion.current!.kickOff();
    pendingBurst.current = now;
    if (bursting) spawn();
    else setBursting(true);
  }, [status]);

  const ticker = useRef<Ticker>(null);
  const spawn = () => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    const root = rootRef.current;
    if (!canvas || !button || !root || pendingBurst.current === null) return;
    const w = button.offsetWidth;
    const h = button.offsetHeight;
    const cw = w + 2 * REACH.side;
    const ch = h + REACH.top + REACH.bottom;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = canvasSize.current;
    if (size.w !== cw || size.h !== ch || size.dpr !== dpr) {
      canvasSize.current = { w: cw, h: ch, dpr };
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      Object.assign(canvas.style, { left: `${-REACH.side}px`, top: `${-REACH.top}px`, width: `${cw}px`, height: `${ch}px` });
    }
    confetti.current.burst(particles, w, h, colors?.length ? colors : resolveColors(root), pendingBurst.current);
    pendingBurst.current = null;
    ticker.current ??= new Ticker((_, now) => {
      const c = canvasRef.current;
      const ctx = c?.getContext("2d");
      if (!c || !ctx) return false;
      confetti.current.step(now);
      const { w, h, dpr } = canvasSize.current;
      confetti.current.draw(ctx, w, h, dpr);
      if (confetti.current.alive) return true;
      canvasSize.current = { w: 0, h: 0, dpr: 1 };
      setBursting(false);
      return false;
    });
    ticker.current.kick();
  };

  useLayoutEffect(() => {
    if (bursting) spawn();
  }, [bursting]);

  useEffect(() => () => ticker.current?.stop(), []);

  const press = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || status === "pending" || status === "success") return;
    const token = ++run.current;
    let result: void | Promise<unknown>;
    try {
      result = latest.current.onAction?.();
    } catch {
      change("error");
      return;
    }
    if (result && typeof (result as Promise<unknown>).then === "function") {
      change("pending");
      (result as Promise<unknown>).then(
        () => token === run.current && change("success"),
        () => token === run.current && change("error"),
      );
    } else change("success");
  };

  useEffect(() => () => void run.current++, []);

  const pointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    if (e.button !== 0 || rest.disabled || status === "pending" || status === "success") return;
    const m = motion.current!;
    m.pressIn(reduced);
    const release = () => {
      m.pressOut();
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };

  const content = (s: CelebrateStatus) => {
    if (s === "pending")
      return (
        <>
          <span className={styles.spinner} aria-hidden="true" />
          <span>{pendingLabel ?? children}</span>
        </>
      );
    if (s === "success")
      return (
        <>
          <CheckIcon />
          <span>{successLabel}</span>
        </>
      );
    return <span>{s === "error" ? errorLabel : children}</span>;
  };

  const layerRef = (layer: Layer) => (el: HTMLSpanElement | null) => {
    if (!el) return;
    const m = motion.current!;
    const seen = el.dataset.phase;
    if (layer.exiting) {
      if (seen === "exit") return;
      el.dataset.phase = "exit";
      m.exit(el, offsets(layer.status).exit, reducedRef.current, () => setLayers((ls) => ls.filter((l) => l.key !== layer.key)));
    } else if (!seen) {
      el.dataset.phase = "enter";
      if (layer.key > 0) m.enter(el, offsets(layer.status).enter, reducedRef.current);
    }
  };

  const announcement = status === "success" ? successLabel : status === "error" ? errorLabel : null;

  return (
    <span ref={rootRef} className={className ? `${styles.root} ${className}` : styles.root}>
      <span ref={measureRef} className={styles.measure} aria-hidden="true">
        <span className={styles.label}>{content(status)}</span>
      </span>
      <span ref={popRef} className={styles.pop}>
        <button
          type="button"
          {...rest}
          ref={buttonRef}
          className={styles.button}
          data-status={status}
          tabIndex={rest.tabIndex ?? (reduced || status === "pending" ? undefined : 0)}
          aria-disabled={status === "pending" ? true : rest["aria-disabled"]}
          aria-busy={status === "pending" ? true : rest["aria-busy"]}
          onClick={press}
          onPointerDown={pointerDown}
        >
          {layers.map((layer) => (
            <span key={layer.key} ref={layerRef(layer)} className={styles.label}>
              {content(layer.status)}
            </span>
          ))}
        </button>
      </span>
      {bursting && <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />}
      <span className={styles.srOnly} role="status" aria-live="polite">
        {announcement}
      </span>
    </span>
  );
}
