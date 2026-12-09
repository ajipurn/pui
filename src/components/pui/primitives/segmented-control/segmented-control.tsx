import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { Spring, Ticker } from "../internal/spring";
import { useReducedMotion } from "../internal/use-reduced-motion";
import "../internal/tokens.css";
import styles from "./segmented-control.module.css";

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  /** The group's accessible name. */
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
}

const FADE = 20;

/**
 * A row of toggle buttons with one pressed. The highlight glides to the selection on the morph spring,
 * arrows, Home and End move it, and the track scrolls with edge fades when the options do not fit.
 */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, className }: SegmentedControlProps<T>) {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  const motion = useRef<{ x: Spring; w: Spring; ticker: Ticker; placed: boolean } | null>(null);
  const latest = useRef({ selected, reduced });
  latest.current = { selected, reduced };

  if (!motion.current) {
    const x = new Spring(0);
    const w = new Spring(0);
    const ticker = new Ticker((dt) => {
      x.step(dt);
      w.step(dt);
      draw();
      return !(x.resting && w.resting);
    });
    motion.current = { x, w, ticker, placed: false };
  }

  const draw = () => {
    const el = thumb.current;
    const m = motion.current!;
    if (!el) return;
    el.style.width = `${m.w.x}px`;
    el.style.transform = `translateX(${m.x.x}px)`;
  };

  const measure = (animate: boolean) => {
    const button = track.current?.querySelectorAll<HTMLElement>("button")[latest.current.selected];
    const m = motion.current!;
    if (!button) return;
    if (!animate || latest.current.reduced || !m.placed) {
      m.x.snap(button.offsetLeft);
      m.w.snap(button.offsetWidth);
      m.placed = true;
      m.ticker.stop();
      draw();
      return;
    }
    m.x.target = button.offsetLeft;
    m.w.target = button.offsetWidth;
    m.ticker.kick();
  };

  const fades = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.style.setProperty("--fade-start", `${el.scrollLeft > 1 ? FADE : 0}px`);
    el.style.setProperty("--fade-end", `${el.scrollLeft < max - 1 ? FADE : 0}px`);
  };

  useLayoutEffect(() => {
    measure(true);
  });

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      measure(false);
      fades();
    });
    ro.observe(el);
    for (const b of el.querySelectorAll("button")) ro.observe(b);
    fades();
    return () => {
      ro.disconnect();
      motion.current?.ticker.stop();
    };
  }, []);

  const select = (k: number, focus: boolean) => {
    onValueChange(options[k].value);
    const button = track.current?.querySelectorAll<HTMLElement>("button")[k];
    if (!button) return;
    // preventScroll leaves the scrolling to scrollIntoView, which can glide.
    if (focus) button.focus({ preventScroll: true });
    button.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduced ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = options.length;
    const next =
      e.key === "ArrowRight" ? (selected + 1) % n : e.key === "ArrowLeft" ? (selected - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <div className={className ? `${styles.root} ${className}` : styles.root} role="group" aria-label={label}>
      <div ref={track} className={styles.track} onScroll={fades}>
        <span ref={thumb} className={styles.thumb} aria-hidden="true" />
        {options.map((o, k) => (
          <button
            key={o.value}
            type="button"
            className={styles.button}
            data-value={o.value}
            aria-pressed={k === selected}
            tabIndex={k === selected ? 0 : -1}
            onClick={() => select(k, false)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.label}>{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
