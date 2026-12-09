import { useId, useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { Spring, Ticker } from "./motion";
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

/**
 * A row of toggle buttons with one pressed. The thumb springs to the selection, the track scrolls the
 * selection into view when it does not fit, and the overflowing edge fades out.
 */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced }: SegmentedControlProps<T>) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  // Arrow keys only scroll the track forward; pointer picks and outside changes scroll both ways.
  const keyed = useRef(false);
  useThumb(track, thumb, selected, reduced, keyed);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const count = options.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (selected + 1) % count
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (selected - 1 + count) % count
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? count - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    keyed.current = true;
    onValueChange(options[next].value);
    track.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  };

  return (
    <div className={styles.root} role="group" aria-label={label}>
      <div ref={track} className={styles.track} onScroll={() => syncFades(track.current)}>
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
            <span className={styles.label}>{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function syncFades(el: HTMLElement | null) {
  if (!el) return;
  const max = el.scrollWidth - el.clientWidth;
  el.toggleAttribute("data-fade-start", el.scrollLeft > 0.5);
  el.toggleAttribute("data-fade-end", el.scrollLeft < max - 1);
}

/** Springs the thumb to the selected button and scrolls that button into view; resizes snap. */
function useThumb(
  track: React.RefObject<HTMLDivElement | null>,
  thumb: React.RefObject<HTMLSpanElement | null>,
  selected: number,
  reduced: boolean,
  keyed: React.RefObject<boolean>,
) {
  const state = useRef<{ x: Spring; w: Spring; ticker: Ticker; placed: boolean } | null>(null);
  const latest = useRef({ selected, reduced });
  latest.current = { selected, reduced };
  if (!state.current) {
    const x = new Spring(0, 15.5);
    const w = new Spring(0, 15.5);
    const ticker = new Ticker((dt) => {
      x.step(dt);
      w.step(dt);
      write();
      return !(x.resting && w.resting);
    });
    state.current = { x, w, ticker, placed: false };
  }
  const write = () => {
    const el = thumb.current;
    const s = state.current!;
    if (!el) return;
    el.style.width = `${s.w.x}px`;
    el.style.transform = `translateX(${s.x.x}px)`;
  };
  const measure = (animate: boolean) => {
    const { selected, reduced } = latest.current;
    const el = track.current;
    const item = el?.querySelectorAll<HTMLElement>("button")[selected];
    const s = state.current!;
    if (!el || !item) return;
    const x = item.offsetLeft;
    const w = item.offsetWidth;
    const forward = x > s.x.target;
    if (s.x.target !== x && s.placed && (forward || !keyed.current)) {
      // Bring the selection into view, scrolling the track only (never the page). Moving right also
      // reveals the next option so the row reads ahead; arrow keys never scroll back.
      const buttons = el.querySelectorAll<HTMLElement>("button");
      const next = forward ? buttons[selected + 1] : undefined;
      const right = next ? next.offsetLeft + next.offsetWidth + 2 : selected === buttons.length - 1 ? el.scrollWidth : x + w;
      const left = x < el.scrollLeft ? x : right > el.scrollLeft + el.clientWidth ? right - el.clientWidth : el.scrollLeft;
      if (left !== el.scrollLeft) el.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    }
    keyed.current = false;
    syncFades(el);
    if (!animate || reduced || !s.placed) {
      s.x.snap(x);
      s.w.snap(w);
      s.placed = true;
      s.ticker.stop();
      write();
      return;
    }
    if (s.x.target === x && s.w.target === w) return;
    s.x.target = x;
    s.w.target = w;
    s.ticker.kick();
  };

  useLayoutEffect(() => {
    measure(true);
  });

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure(false));
    ro.observe(el);
    for (const child of el.querySelectorAll("button")) ro.observe(child);
    return () => {
      ro.disconnect();
      state.current?.ticker.stop();
    };
  }, [track]);
}
