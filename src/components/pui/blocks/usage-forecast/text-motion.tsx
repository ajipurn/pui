import type { CSSProperties } from "react";
import { useCrossfade } from "../../lib/swap";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import styles from "./usage-forecast.module.css";

/** Text that rises out as its replacement rises in. */
export function Rise({ text, className }: { text: string; className?: string }) {
  const { layers, drop } = useCrossfade(text, text, useReducedMotion());
  const current = layers[layers.length - 1];
  return (
    <span className={className ? `${styles.rise} ${className}` : styles.rise}>
      <span key={current.id} className={current.phase === "enter" ? styles.riseIn : undefined}>
        {current.value}
      </span>
      {layers.slice(0, -1).map((l) => (
        <span key={l.id} className={styles.riseOut} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && drop(l.id)}>
          {l.value}
        </span>
      ))}
    </span>
  );
}

/** A sentence whose words lift in one after another when it changes. Screen readers get it elsewhere. */
export function Words({ text }: { text: string }) {
  const { layers, drop } = useCrossfade(text, text, useReducedMotion());
  const current = layers[layers.length - 1];
  return (
    <span className={styles.words} aria-hidden="true">
      {current.value.split(" ").map((w, i) => (
        <span
          key={`${current.id}-${i}`}
          className={current.phase === "enter" ? `${styles.word} ${styles.wordIn}` : styles.word}
          style={{ "--i": i } as CSSProperties}
        >
          {w}
        </span>
      ))}
      {layers.slice(0, -1).map((l) => (
        <span key={`out-${l.id}`} className={styles.wordsOut} onAnimationEnd={(e) => e.target === e.currentTarget && drop(l.id)}>
          {l.value.split(" ").map((w, i) => (
            <span key={i} className={styles.word}>
              {w}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ d }: { d: number }) {
  return (
    <span className={styles.column}>
      <span className={styles.sizer}>{d}</span>
      {DIGITS.map((g) => {
        const off = ((g - d + 15) % 10) - 5;
        return (
          <span
            key={g}
            className={styles.glyph}
            data-on={g === d || undefined}
            style={{ transform: off ? `translateY(${off}em)` : "none" }}
          >
            {g}
          </span>
        );
      })}
    </span>
  );
}

/** A number whose digits roll to their new value. Columns are keyed from the right so units stay put. */
export function Counter({ value }: { value: string }) {
  const chars = [...value];
  return (
    <span className={styles.counter}>
      <span className={styles.srOnly}>{value}</span>
      <span className={styles.counterValue} aria-hidden="true">
        {chars.map((c, i) => {
          const pos = chars.length - i;
          return c >= "0" && c <= "9" ? (
            <Digit key={`d${pos}`} d={Number(c)} />
          ) : (
            <span key={`s${pos}-${c}`} className={styles.symbol}>
              {c}
            </span>
          );
        })}
      </span>
    </span>
  );
}
