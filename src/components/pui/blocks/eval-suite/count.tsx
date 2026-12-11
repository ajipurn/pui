import { useEffect, useLayoutEffect, useRef } from "react";
import { Spring, Ticker } from "../../lib/spring";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import styles from "./eval-suite.module.css";

interface CountProps {
  value: number;
  format: (n: number) => string;
  /** Changes when a new run starts; the number then jumps to its value instead of counting. */
  run: string;
  /** The smallest step worth drawing, so the spring rests once the text stops changing. */
  step?: number;
}

/**
 * A number that counts to its value on a critically damped spring. The visible digits are written straight into
 * the DOM each frame; screen readers get the final value from hidden text, never a number mid count.
 */
export function Count({ value, format, run, step = 0.01 }: CountProps) {
  const text = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const state = useRef<{ spring: Spring; ticker: Ticker; run: string } | null>(null);
  if (!state.current) {
    const spring = new Spring(value, { omega: 14, eps: step / 2 });
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      if (text.current) text.current.textContent = format(spring.x);
      return !spring.resting;
    });
    state.current = { spring, ticker, run };
  }

  useLayoutEffect(() => {
    const s = state.current!;
    if (reduced || s.run !== run) {
      s.run = run;
      s.ticker.stop();
      s.spring.snap(value);
      if (text.current) text.current.textContent = format(value);
      return;
    }
    s.spring.target = value;
    s.ticker.kick();
  }, [value, run, reduced]);

  useEffect(() => () => state.current?.ticker.stop(), []);

  return (
    <span className={styles.count}>
      <span className={styles.srOnly}>{format(value)}</span>
      <span ref={text} aria-hidden="true">
        {format(state.current.spring.x)}
      </span>
    </span>
  );
}
