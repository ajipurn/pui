import { useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "./motion";
import styles from "./pii-redaction.module.css";

/**
 * Crossfades content in place when `swapKey` changes: the old item fades out in 100ms on top while the new one
 * fades in over 150ms in the flow, so the slot takes the new size at once and nothing slides.
 */
export function Swap({ swapKey, children, className }: { swapKey: string; children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const shown = useRef(children);
  const [state, setState] = useState<{ key: string; leaving: { n: number; node: ReactNode } | null; n: number }>({ key: swapKey, leaving: null, n: 0 });
  let s = state;
  if (s.key !== swapKey) {
    s = { key: swapKey, leaving: reduced ? null : { n: s.n, node: shown.current }, n: s.n + 1 };
    setState(s);
  }
  shown.current = children;
  return (
    <span className={className ? `${styles.swap} ${className}` : styles.swap}>
      <span key={s.n} className={styles.swapItem} data-enter={s.n > 0 && !reduced ? "" : undefined}>
        {children}
      </span>
      {s.leaving ? (
        <span
          key={`out-${s.leaving.n}`}
          className={styles.swapItem}
          data-exit=""
          aria-hidden="true"
          onAnimationEnd={(e) => e.target === e.currentTarget && setState((cur) => (cur.n === s.n ? { ...cur, leaving: null } : cur))}
        >
          {s.leaving.node}
        </span>
      ) : null}
    </span>
  );
}
