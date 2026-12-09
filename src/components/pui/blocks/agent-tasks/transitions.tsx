import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { MORPH, SNAPPY, springTo } from "./motion";
import styles from "./agent-tasks.module.css";

interface Leaving {
  key: string;
  node: ReactNode;
}

/**
 * Remembers what was shown under the previous key so it can play out while the new one plays in.
 * `n` counts key changes; zero means nothing changed since mount, so nothing animates in.
 */
function useCrossfade(key: string, children: ReactNode, reduced: boolean) {
  const last = useRef(children);
  const [state, setState] = useState({ key, n: 0, leaving: [] as Leaving[] });
  if (state.key !== key) {
    const leaving = reduced ? [] : [...state.leaving.filter((l) => l.key !== key), { key: state.key, node: last.current }];
    setState({ key, n: state.n + 1, leaving });
  }
  useLayoutEffect(() => {
    last.current = children;
  });
  const drop = (gone: string) => setState((s) => ({ ...s, leaving: s.leaving.filter((l) => l.key !== gone) }));
  return { n: state.n, leaving: state.key === key ? state.leaving : [], drop };
}

interface FadeProps {
  /** Changing the key crossfades the old content out and the new content in. */
  k: string;
  reduced: boolean;
  /** The live step rises 3px; state lines rise 2px. */
  rise?: "live" | "state";
  className?: string;
  itemClassName?: string;
  /** A title on the current item, for a line that may be cut off. */
  title?: string;
  children: ReactNode;
}

/** Old and new content stacked in one grid cell while they crossfade. */
export function Fade({ k, reduced, rise = "state", className, itemClassName, title, children }: FadeProps) {
  const { n, leaving, drop } = useCrossfade(k, children, reduced);
  const item = itemClassName ? `${styles.fadeItem} ${itemClassName}` : styles.fadeItem;
  return (
    <span className={className ? `${styles.fade} ${className}` : styles.fade} data-rise={rise}>
      {leaving.map((l) => (
        <span key={`out-${l.key}`} className={item} data-phase="exit" aria-hidden="true" inert onAnimationEnd={(e) => e.target === e.currentTarget && drop(l.key)}>
          {l.node}
        </span>
      ))}
      <span key={k} className={item} title={title} data-phase={n && !reduced ? "enter" : undefined}>
        {children}
      </span>
    </span>
  );
}

interface SwapProps {
  k: string;
  reduced: boolean;
  align?: "start" | "end";
  className?: string;
  children: ReactNode;
}

/** Crossfades keyed content while the slot's width follows the new content on the morph spring. */
export function Swap({ k, reduced, align = "start", className, children }: SwapProps) {
  const { n, leaving, drop } = useCrossfade(k, children, reduced);
  const slot = useRef<HTMLSpanElement>(null);
  const width = useRef(0);
  const cancel = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const el = slot.current;
    if (!el || !n) return;
    const from = width.current;
    cancel.current?.();
    el.style.width = "";
    const to = el.getBoundingClientRect().width;
    if (reduced || !from || Math.abs(to - from) < 0.5) return;
    cancel.current = springTo(
      from,
      to,
      MORPH,
      (w) => {
        el.style.width = `${w}px`;
        width.current = w;
      },
      () => {
        el.style.width = "";
        cancel.current = null;
      },
    );
  }, [k]);

  useLayoutEffect(() => {
    if (!cancel.current && slot.current) width.current = slot.current.getBoundingClientRect().width;
  });

  useLayoutEffect(() => () => cancel.current?.(), []);

  return (
    <span ref={slot} className={className ? `${styles.swap} ${className}` : styles.swap} data-align={align}>
      <span className={styles.swapContent}>
        {leaving.map((l) => (
          <span key={`out-${l.key}`} className={styles.swapItem} data-phase="exit" aria-hidden="true" inert onAnimationEnd={(e) => e.target === e.currentTarget && drop(l.key)}>
            {l.node}
          </span>
        ))}
        <span key={k} className={styles.swapItem} data-phase={n && !reduced ? "enter" : undefined}>
          {children}
        </span>
      </span>
    </span>
  );
}

/** A count whose digits roll up when it grows and down when it shrinks, on the snappy spring. */
export function RollingCount({ value, reduced }: { value: number; reduced: boolean }) {
  const [state, setState] = useState({ value, prev: null as number | null });
  if (state.value !== value) setState({ value, prev: reduced ? null : state.value });
  const now = useRef<HTMLSpanElement>(null);
  const before = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const { prev } = state;
    if (prev === null) return;
    const dir = state.value > prev ? 1 : -1;
    return springTo(
      0,
      1,
      SNAPPY,
      (p) => {
        if (now.current) {
          now.current.style.transform = `translateY(${(1 - p) * 0.7 * dir}em)`;
          now.current.style.opacity = String(p);
        }
        if (before.current) {
          before.current.style.transform = `translateY(${-p * 0.7 * dir}em)`;
          before.current.style.opacity = String(1 - p);
        }
      },
      () => setState((s) => (s.prev === prev ? { ...s, prev: null } : s)),
    );
  }, [state]);

  return (
    <span className={styles.count}>
      <span className={styles.srOnly}>{value}</span>
      <span className={styles.countClip} aria-hidden="true">
        {state.prev !== null && (
          <span key={`was-${state.prev}`} ref={before}>
            {state.prev}
          </span>
        )}
        <span key={state.value} ref={now}>
          {state.value}
        </span>
      </span>
    </span>
  );
}
