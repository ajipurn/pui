import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import styles from "./metrics-dashboard.module.css";

interface Option<T extends string> {
  value: T;
  label: string;
}

/**
 * A row of toggle buttons where exactly one is pressed, the selection gliding between them. Arrow keys move and
 * select with wrap-around, Home and End jump to the ends; one tab stop for the whole group.
 */
export function SegmentedControl<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
  className,
}: {
  id: string;
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const track = trackRef.current!;
    const pill = pillRef.current!;
    const place = (animate: boolean) => {
      const on = track.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!on) return;
      if (!animate) pill.style.transition = "none";
      pill.style.width = `${on.offsetWidth}px`;
      pill.style.transform = `translateX(${on.offsetLeft - 3}px)`;
      if (!animate) {
        void pill.offsetWidth;
        pill.style.transition = "";
      }
    };
    place(placed.current);
    placed.current = true;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(track);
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
    trackRef.current?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <div className={`${styles.seg} ${className ?? ""}`} role="group" aria-label={label}>
      <div ref={trackRef} className={styles.segTrack}>
        <span ref={pillRef} className={styles.segSelection} aria-hidden="true" />
        {options.map((o) => (
          <button
            key={o.value}
            id={`${id}-${o.value}`}
            type="button"
            className={styles.segButton}
            data-value={o.value}
            aria-pressed={o.value === value}
            tabIndex={o.value === value ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.segLabel}>{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
