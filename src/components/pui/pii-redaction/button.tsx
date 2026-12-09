import { useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
import { MORPH, Spring, Ticker, useReducedMotion } from "./motion";
import styles from "./button.module.css";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant: "primary" | "secondary" | "ghost";
  /** Changes when the button turns into another action (Scan into Stop): the label crossfades, focus stays. */
  labelKey?: string;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * A small button. One element carries successive actions, so keyboard focus stays put: the old label fades out in
 * 100ms, the new one in over 200ms, and the label slot springs to the new width.
 */
export function Button({ variant, labelKey = "", className, children, ref, ...rest }: ButtonProps) {
  const reduced = useReducedMotion();
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const shown = useRef(children);
  const [labels, setLabels] = useState<{ key: string; leaving: ReactNode | null; n: number }>({ key: labelKey, leaving: null, n: 0 });
  let l = labels;
  if (l.key !== labelKey) {
    l = { key: labelKey, leaving: reduced ? null : shown.current, n: l.n + 1 };
    setLabels(l);
  }
  shown.current = children;

  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(0, MORPH, 0.2);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      if (slot.current) slot.current.style.width = `${spring.x}px`;
      return !spring.resting;
    });
    width.current = { spring, ticker };
  }

  useLayoutEffect(() => {
    const el = content.current;
    const s = slot.current;
    const w = width.current!;
    if (!el || !s) return;
    const next = el.getBoundingClientRect().width;
    if (l.n === 0 || reduced) {
      w.spring.snap(next);
      w.ticker.stop();
      s.style.width = `${next}px`;
      return;
    }
    w.spring.target = next;
    w.ticker.kick();
  }, [l.n, reduced]);

  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  return (
    <button ref={ref} type="button" className={[styles.button, styles[variant], className].filter(Boolean).join(" ")} {...rest}>
      <span ref={slot} className={styles.labelSlot} data-morphing={l.leaving ? "" : undefined}>
        {l.leaving ? (
          <span
            key={`out-${l.n}`}
            className={styles.labelPhase}
            data-exit=""
            aria-hidden="true"
            onAnimationEnd={(e) => e.target === e.currentTarget && setLabels((cur) => (cur.n === l.n ? { ...cur, leaving: null } : cur))}
          >
            {l.leaving}
          </span>
        ) : null}
        <span ref={content} className={styles.labelContent}>
          <span key={l.n} className={styles.labelPhase} data-enter={l.n > 0 && !reduced ? "" : undefined}>
            {children}
          </span>
        </span>
      </span>
    </button>
  );
}
