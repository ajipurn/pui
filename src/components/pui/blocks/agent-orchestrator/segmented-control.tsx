import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import styles from "./segmented-control.module.css";

interface Option {
  value: number;
  label: string;
}

/**
 * A row of toggle buttons where exactly one is pressed; the thumb glides to the pressed one.
 * Arrow keys pick the neighbour with wrap-around, Home and End the ends; one tab stop.
 */
export function SegmentedControl({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: number;
  onChange: (value: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const el = track.current;
    const pill = thumb.current;
    if (!el || !pill) return;
    const place = (animate: boolean) => {
      const on = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!on) return;
      if (!animate) pill.style.transition = "none";
      pill.style.width = `${on.offsetWidth}px`;
      pill.style.transform = `translateX(${on.offsetLeft}px)`;
      if (!animate) {
        void pill.offsetWidth;
        pill.style.transition = "";
      }
    };
    place(placed.current);
    placed.current = true;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(el);
    return () => ro.disconnect();
  }, [value]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = options.findIndex((o) => o.value === value);
    const n = options.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    track.current?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <div className={styles.root} role="group" aria-label={label}>
      <div ref={track} className={styles.track}>
        <span ref={thumb} className={styles.thumb} aria-hidden="true" />
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={styles.button}
            data-value={o.value}
            aria-pressed={o.value === value}
            tabIndex={o.value === value ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.label}>{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
