import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Swap as Crossfade } from "../../lib/swap";
import { MORPH, SNAPPY, springTo } from "./motion";
import styles from "./agent-tasks.module.css";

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
  return (
    <Crossfade
      swapKey={k}
      reduced={reduced}
      className={className ? `${styles.fade} ${className}` : styles.fade}
      data-rise={rise}
      itemClassName={itemClassName ? `${styles.fadeItem} ${itemClassName}` : styles.fadeItem}
      itemProps={{ title }}
    >
      {children}
    </Crossfade>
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
  return (
    <Crossfade
      swapKey={k}
      reduced={reduced}
      className={className ? `${styles.swap} ${className}` : styles.swap}
      data-align={align}
      itemClassName={styles.swapItem}
      width={{ omega: MORPH, eps: 0.01 }}
    >
      {children}
    </Crossfade>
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
