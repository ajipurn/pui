import { useId, useLayoutEffect, useRef, type KeyboardEvent } from "react";
import styles from "./segmented-control.module.css";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  reduced: boolean;
}

/** Critically damped, ω = 17.5 rad/s: the selection settles in about 0.6 s without overshoot. */
const OMEGA = 17.5;

/** A row of toggle buttons with one pressed; the selection slides to it and the arrow keys move it. */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced }: SegmentedControlProps<T>) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const motion = useRef({ x: 0, w: 0, vx: 0, vw: 0, tx: 0, tw: 0, raf: 0, placed: false });
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  useLayoutEffect(() => {
    const m = motion.current;
    const write = () => {
      const el = thumb.current!;
      el.style.width = `${m.w}px`;
      el.style.transform = `translateX(${m.x}px)`;
    };
    const place = (animate: boolean) => {
      const item = track.current?.querySelectorAll<HTMLElement>("button")[selected];
      if (!item) return;
      const box = item.getBoundingClientRect();
      m.tx = box.left - track.current!.getBoundingClientRect().left;
      m.tw = box.width;
      if (animate && !reduced && m.placed) {
        if (!m.raf) step(performance.now());
        return;
      }
      cancelAnimationFrame(m.raf);
      Object.assign(m, { x: m.tx, w: m.tw, vx: 0, vw: 0, raf: 0, placed: true });
      write();
    };
    let last = 0;
    const step = (now: number) => {
      const dt = last ? Math.min(0.064, (now - last) / 1000) : 0;
      last = now;
      const e = Math.exp(-OMEGA * dt);
      for (const [p, v, t] of [["x", "vx", "tx"], ["w", "vw", "tw"]] as const) {
        const x0 = m[p] - m[t];
        const k = m[v] + OMEGA * x0;
        m[p] = m[t] + (x0 + k * dt) * e;
        m[v] = (m[v] - OMEGA * k * dt) * e;
      }
      write();
      const rest = Math.abs(m.x - m.tx) < 0.05 && Math.abs(m.w - m.tw) < 0.05 && Math.abs(m.vx) < 0.5;
      m.raf = rest ? 0 : requestAnimationFrame(step);
      if (rest) place(false);
    };
    place(true);
    const ro = new ResizeObserver(() => place(false));
    ro.observe(track.current!);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(m.raf);
      m.raf = 0;
    };
  }, [selected, reduced]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = options.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (selected + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (selected - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    onValueChange(options[next].value);
    track.current?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <div className={styles.root} role="group" aria-label={label}>
      <div ref={track} className={styles.track}>
        <span ref={thumb} className={styles.selection} aria-hidden="true" />
        {options.map((o, i) => (
          <button
            key={o.value}
            id={`${id}-${o.value}`}
            type="button"
            className={styles.button}
            data-value={o.value}
            aria-pressed={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => onValueChange(o.value)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.label}>{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
