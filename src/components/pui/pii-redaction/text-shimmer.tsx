import { useEffect, useRef } from "react";
import { useReducedMotion } from "./motion";
import styles from "./text-shimmer.module.css";

const SWEEP_MS = 1800;
const PAUSE_MS = 600;
/** The band waits until the label has risen in before its first pass. */
const DELAY_MS = 160;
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

function gradient(p: number) {
  const pct = (p * 100).toFixed(2);
  const lead = p * 4.4;
  const mix = (share: number) => `color-mix(in oklab, var(--ts-highlight) ${share.toFixed(1)}%, var(--ts-base))`;
  const stops = BAND.map(([em, share]) => `${mix(share)} calc(${pct}% + ${(lead + em).toFixed(3)}em)`);
  return `linear-gradient(90deg, var(--ts-base), ${stops.join(", ")}, var(--ts-base))`;
}

/**
 * A light band in the text's own color sweeps across a muted copy of it, 1.8s a pass with a short rest between
 * passes. It only runs while on screen and while the page is visible, and resumes where it stopped.
 */
export function TextShimmer({ children, active = true, className, truncate }: { children: string; active?: boolean; className?: string; truncate?: boolean }) {
  const label = useRef<HTMLSpanElement>(null);
  const sweeping = !useReducedMotion() && active;

  useEffect(() => {
    const el = label.current;
    if (!el || !sweeping) return;
    let raf = 0;
    let t = -DELAY_MS;
    let last = 0;
    let onScreen = true;
    const frame = (now: number) => {
      raf = 0;
      if (last) t += Math.min(now - last, 64);
      last = now;
      const phase = ((t % (SWEEP_MS + PAUSE_MS)) + SWEEP_MS + PAUSE_MS) % (SWEEP_MS + PAUSE_MS);
      el.style.backgroundImage = gradient(t < 0 || phase > SWEEP_MS ? 0 : phase / SWEEP_MS);
      schedule();
    };
    const schedule = () => {
      if (!raf && onScreen && document.visibilityState === "visible") raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) schedule();
        else pause();
      },
      { rootMargin: "64px" },
    );
    io.observe(el);
    const onVisibility = () => (document.visibilityState === "visible" ? schedule() : pause());
    document.addEventListener("visibilitychange", onVisibility);
    el.style.backgroundImage = gradient(0);
    schedule();
    return () => {
      pause();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.style.backgroundImage = "";
    };
  }, [sweeping]);

  return (
    <span className={className ? `${styles.shimmer} ${className}` : styles.shimmer} data-state={sweeping ? "active" : "idle"} data-truncate={truncate || undefined} aria-busy={sweeping || undefined}>
      <span className={styles.stage}>
        <span ref={label} className={styles.label}>
          {children}
        </span>
      </span>
    </span>
  );
}
