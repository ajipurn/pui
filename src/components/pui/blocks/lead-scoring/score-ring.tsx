import { useLayoutEffect, useRef } from "react";
import type { Band } from "./lead-data";
import { easeOutExpo } from "./motion";
import styles from "./lead-scoring.module.css";

const COUNT_MS = 640;

interface ScoreRingProps {
  value: number;
  band: Band;
  scoring: boolean;
  reduced: boolean;
}

/**
 * The fit score as a ring and a number driven by one value, so they count up together. While the lead
 * is scoring the arc and number hide behind a spinner. Decorative: the row label carries the score.
 */
export function ScoreRing({ value, band, scoring, reduced }: ScoreRingProps) {
  const arc = useRef<SVGCircleElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const shown = useRef(scoring ? 0 : value);
  const raf = useRef(0);

  useLayoutEffect(() => {
    const write = (v: number) => {
      shown.current = v;
      arc.current?.setAttribute("stroke-dasharray", `${+(v / 100).toFixed(4)} 1`);
      if (num.current) num.current.textContent = String(Math.round(v));
    };
    cancelAnimationFrame(raf.current);
    const target = scoring ? 0 : value;
    const from = shown.current;
    if (scoring || reduced || from === target) {
      write(target);
      return;
    }
    // React committed the end value; put the start back before the first frame paints.
    write(from);
    // Count from this frame's start, as a motion value would, not from this effect's moment within it.
    const start = Number(document.timeline?.currentTime ?? performance.now());
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / COUNT_MS);
      write(from + (target - from) * easeOutExpo(p));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, scoring, reduced]);

  const initial = scoring ? 0 : value;
  return (
    <span className={styles.ring} data-band={band} data-scoring={scoring || undefined} aria-hidden="true">
      <svg viewBox="0 0 36 36" className={styles.ringSvg}>
        <circle cx="18" cy="18" r="15" className={styles.ringTrack} />
        <circle cx="18" cy="18" r="15" className={styles.ringArc} pathLength={1} strokeDashoffset={0} strokeDasharray={`${initial / 100} 1`} />
        <g className={styles.ringSpin}>
          <circle cx="18" cy="18" r="15" className={styles.ringSpinner} />
        </g>
      </svg>
      <span ref={num} className={styles.ringValue}>
        {Math.round(initial)}
      </span>
    </span>
  );
}
