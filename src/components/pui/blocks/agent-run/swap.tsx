import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Spring, Ticker, useReducedMotion } from "./motion";
import styles from "./agent-run.module.css";

/**
 * Crossfades a label when `swapKey` changes: the old one fades out in 100ms while the new one fades in from 2px
 * below in 160ms, and the slot's width follows the new label on the spring.
 */
export function Swap({ swapKey, children, className }: { swapKey: string; children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const shown = useRef({ key: swapKey, node: children });
  const [swap, setSwap] = useState<{ key: string; leaving: ReactNode | null; n: number }>({ key: swapKey, leaving: null, n: 0 });
  let s = swap;
  if (s.key !== swapKey) {
    s = { key: swapKey, leaving: reduced ? null : shown.current.node, n: s.n + 1 };
    setSwap(s);
  }
  shown.current = { key: swapKey, node: children };

  const slot = useRef<HTMLSpanElement>(null);
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(0, 26);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      const el = slot.current;
      if (!el) return false;
      if (spring.resting) {
        el.style.width = "";
        return false;
      }
      el.style.width = `${spring.x}px`;
      return true;
    });
    width.current = { spring, ticker };
  }

  useLayoutEffect(() => {
    const el = slot.current;
    const w = width.current!;
    if (!el || s.n === 0) return;
    const [enter, leave] = el.children as unknown as HTMLElement[];
    if (!leave || reduced) {
      w.ticker.stop();
      el.style.width = "";
      return;
    }
    const next = enter.getBoundingClientRect().width;
    if (!w.ticker.running) w.spring.snap(leave.getBoundingClientRect().width);
    w.spring.target = next;
    el.style.width = `${w.spring.x}px`;
    w.ticker.kick();
  }, [s.n]);

  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  return (
    <span ref={slot} className={className ? `${styles.swap} ${className}` : styles.swap}>
      <span key={`in-${s.n}`} className={s.n && !reduced ? `${styles.swapItem} ${styles.swapIn}` : styles.swapItem}>
        {children}
      </span>
      {s.leaving !== null && (
        <span
          key={`out-${s.n}`}
          className={`${styles.swapItem} ${styles.swapOut}`}
          aria-hidden="true"
          onAnimationEnd={(e) => e.target === e.currentTarget && setSwap((cur) => (cur.n === s.n ? { ...cur, leaving: null } : cur))}
        >
          {s.leaving}
        </span>
      )}
    </span>
  );
}
