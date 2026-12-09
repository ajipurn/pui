import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import styles from "./segmented-control.module.css";

/** A pressed-button group with roving focus; the selection pill slides to the pressed option. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-value="${value}"]`);
    const p = pill.current;
    if (!el || !p) return;
    if (!placed.current) p.style.transition = "none";
    p.style.width = `${el.offsetWidth}px`;
    p.style.height = `${el.offsetHeight}px`;
    p.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    if (!placed.current) {
      void p.offsetWidth;
      p.style.transition = "";
      placed.current = true;
    }
  });

  const onKeyDown = (e: KeyboardEvent) => {
    const i = options.findIndex((o) => o.value === value);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: options.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const o = options[(next + options.length) % options.length];
    onChange(o.value);
    track.current?.querySelector<HTMLElement>(`[data-value="${o.value}"]`)?.focus();
  };

  return (
    <div className={styles.root} role="group" aria-label={label}>
      <div ref={track} className={styles.track} onKeyDown={onKeyDown}>
        <span ref={pill} className={styles.selection} aria-hidden="true" />
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={styles.button}
            data-value={o.value}
            aria-pressed={o.value === value}
            tabIndex={o.value === value ? 0 : -1}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
