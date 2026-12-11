import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../lib/use-reduced-motion";
import { SPRING } from "./motion";
import styles from "./import-wizard.module.css";

const STRIP = Array.from({ length: 10 }, (_, d) => d);

/** One digit window: a 0–9 strip that slides to its digit; a digit that appears opens from zero width. */
function Digit({ digit, enter }: { digit: number; enter: boolean }) {
  const el = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const node = el.current;
    if (!enter || !node || prefersReducedMotion()) return;
    const w = node.offsetWidth;
    const a = node.animate([{ width: "0px", opacity: 0 }, { width: `${w}px`, opacity: 1 }], { duration: 440, easing: SPRING });
    return () => a.cancel();
  }, []); // Only a digit that mounts as new opens.
  return (
    <span ref={el} className={styles.rollDigit} aria-hidden="true">
      <span className={styles.rollStrip} style={{ transform: `translateY(-${digit * 10}%)` }}>
        {STRIP.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * A number whose digits roll to each new value. Screen readers get the plain value; `countUp` starts from
 * zero once on mount so a summary counts up.
 */
export function Roll({ value, countUp = false }: { value: number; countUp?: boolean }) {
  const [shown, setShown] = useState(countUp ? 0 : value);
  const mounted = useRef(false);
  const places = useRef(0);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(value));
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const digits = String(Math.max(0, Math.round(shown))).split("").map(Number);
  const previous = mounted.current ? places.current : digits.length;
  useEffect(() => {
    mounted.current = true;
    places.current = digits.length;
  });
  return (
    <span className={styles.roll}>
      {digits.map((d, k) => {
        const place = digits.length - 1 - k;
        return <Digit key={place} digit={d} enter={place >= previous} />;
      })}
      <span className={styles.srOnly}>{value}</span>
    </span>
  );
}
