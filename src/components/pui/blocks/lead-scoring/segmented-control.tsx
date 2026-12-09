import { useId, useRef, type KeyboardEvent } from "react";
import { useIndicator } from "./motion";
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

/** A row of toggle buttons with one pressed; the thumb slides to the selection and arrows move it. */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced }: SegmentedControlProps<T>) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  useIndicator(track, thumb, "button", selected, reduced);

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
        <span ref={thumb} className={styles.thumb} aria-hidden="true" />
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
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
