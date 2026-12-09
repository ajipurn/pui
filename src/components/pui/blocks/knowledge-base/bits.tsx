import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CheckIcon, CopyIcon } from "./icons";
import { SMOOTH, slideHeight, springTo, useReducedMotion } from "./motion";
import styles from "./parts.module.css";

/**
 * Crossfades content when `swapKey` changes: the old copy fades out in place while the new one fades in,
 * so a meta line or status never jumps. Reduced motion swaps at once.
 */
export function Swap({ swapKey, children, className, itemClassName }: { swapKey: string; children: ReactNode; className?: string; itemClassName?: string }) {
  const reduced = useReducedMotion();
  const shown = useRef({ key: swapKey, node: children });
  const [swap, setSwap] = useState<{ key: string; leaving: ReactNode | null; n: number }>({ key: swapKey, leaving: null, n: 0 });
  let s = swap;
  if (s.key !== swapKey) {
    s = { key: swapKey, leaving: reduced ? null : shown.current.node, n: s.n + 1 };
    setSwap(s);
  }
  shown.current = { key: swapKey, node: children };
  return (
    <span className={className ? `${styles.swap} ${className}` : styles.swap}>
      <span key={`in-${s.n}`} className={[styles.swapItem, s.n && !reduced ? styles.swapIn : "", itemClassName].filter(Boolean).join(" ")}>
        {children}
      </span>
      {s.leaving !== null && (
        <span
          key={`out-${s.n}`}
          className={[styles.swapItem, styles.swapOut, itemClassName].filter(Boolean).join(" ")}
          aria-hidden="true"
          onAnimationEnd={(e) => e.target === e.currentTarget && setSwap((cur) => (cur.n === s.n ? { ...cur, leaving: null } : cur))}
        >
          {s.leaving}
        </span>
      )}
    </span>
  );
}

/**
 * Mounts its content when `open` turns on and springs the height open from zero; closing springs it shut and
 * unmounts it afterwards, so hidden content never lingers in the page.
 */
export function Collapse({ open, className, children }: { open: boolean; className?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const el = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const appear = useRef(false);
  if (open && !mounted) {
    appear.current = true;
    setMounted(true);
  }
  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    if (open) {
      if (!appear.current) return;
      appear.current = false;
      node.style.height = "0px";
      node.style.opacity = "0";
      slideHeight(node, true, { reduced });
    } else slideHeight(node, false, { reduced, onDone: () => setMounted(false) });
  }, [open, mounted, reduced]);
  if (!mounted) return null;
  return (
    <div ref={el} className={className} inert={!open || undefined}>
      {children}
    </div>
  );
}

const SWEEP_MS = 1500;
const PAUSE_MS = 500;
const RAMP_MS = 300;
/** A bell-shaped band 4.4em wide: [offset from the band's leading edge in em, share of the highlight]. */
const BAND: [number, number][] = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0],
];

function gradient(p: number, strength: number) {
  const pct = (p * 100).toFixed(2);
  const lead = p * 4.4;
  const mix = (share: number) => `color-mix(in oklab, var(--ts-highlight) ${(share * strength).toFixed(1)}%, var(--ts-base))`;
  const stops = BAND.map(([em, share]) => `${mix(share)} calc(${pct}% + ${(lead + em).toFixed(3)}em)`);
  return `linear-gradient(90deg, var(--ts-base), ${stops.join(", ")}, var(--ts-base))`;
}

/**
 * A working label: a brighter band sweeps across the muted text while the work runs. The band fades in, and
 * stops when the label unmounts or motion is reduced.
 */
export function TextShimmer({ children }: { children: string }) {
  const label = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = label.current;
    if (!el || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      const t = now - t0;
      const cycle = SWEEP_MS + PAUSE_MS;
      const phase = t % cycle;
      el.style.backgroundImage = gradient(phase > SWEEP_MS ? 0 : phase / SWEEP_MS, Math.min(1, t / RAMP_MS));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <span className={styles.shimmer} data-state={reduced ? "idle" : "active"} aria-busy="true">
      <span className={styles.stage}>
        <span ref={label} className={styles.shimmerLabel}>
          {children}
        </span>
      </span>
    </span>
  );
}

/** A count that rolls to each new value on the smooth spring, written straight into its text node. */
export function RollingCount({ value, className }: { value: number; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const cancel = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const node = el.current;
    if (!node || shown.current === value) return;
    cancel.current?.();
    if (reduced) {
      shown.current = value;
      node.textContent = String(value);
      return;
    }
    cancel.current = springTo(shown.current, value, SMOOTH, (x) => {
      shown.current = x;
      node.textContent = String(Math.round(x));
    }, () => {
      shown.current = value;
      node.textContent = String(value);
    });
  }, [value, reduced]);

  useEffect(() => () => cancel.current?.(), []);

  return (
    <span ref={el} className={className}>
      {Math.round(shown.current)}
    </span>
  );
}

type CopyState = "idle" | "copied" | "failed";
const WORDS: Record<CopyState, string> = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };

/** Copies the chunk text; the icon and label swap to "Copied" for two seconds and the result is announced. */
export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <>
      <button type="button" className={styles.copy} aria-label="Copy chunk" data-copy-state={state} onClick={copy}>
        <span className={styles.copyGlyph} data-state={state} aria-hidden="true">
          <span key={state === "copied" ? "check" : "copy"} className={styles.copyLayer}>
            {state === "copied" ? <CheckIcon /> : <CopyIcon />}
          </span>
        </span>
        <span className={styles.copyLabel} aria-hidden="true">
          {(Object.keys(WORDS) as CopyState[]).map((k) => (
            <span key={k} className={styles.copySizer}>
              {WORDS[k]}
            </span>
          ))}
          <span key={state} className={styles.copyWord}>
            {WORDS[state]}
          </span>
        </span>
      </button>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {state === "idle" ? "" : `Copy chunk: ${WORDS[state]}`}
      </span>
    </>
  );
}
