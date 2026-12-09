import { useEffect, useState, type CSSProperties } from "react";
import styles from "./usage-forecast.module.css";

/**
 * Remembers the text it replaced so the old copy can play out while the new one plays in.
 * `n` counts changes; zero means nothing has changed since mount, so nothing animates.
 */
function useSwap(text: string, linger: number) {
  const [s, setS] = useState({ text, prev: null as string | null, n: 0 });
  if (s.text !== text) setS({ text, prev: s.text, n: s.n + 1 });
  useEffect(() => {
    if (s.prev === null) return;
    const id = setTimeout(() => setS((cur) => (cur.n === s.n ? { ...cur, prev: null } : cur)), linger);
    return () => clearTimeout(id);
  }, [s.n, s.prev, linger]);
  return s;
}

/** Text that rises out as its replacement rises in. */
export function Rise({ text, className }: { text: string; className?: string }) {
  const s = useSwap(text, 340);
  return (
    <span className={className ? `${styles.rise} ${className}` : styles.rise}>
      <span key={s.n} className={s.n ? styles.riseIn : undefined}>
        {s.text}
      </span>
      {s.prev !== null && (
        <span key={`out-${s.n}`} className={styles.riseOut} aria-hidden="true">
          {s.prev}
        </span>
      )}
    </span>
  );
}

/** A sentence whose words lift in one after another when it changes. Screen readers get it elsewhere. */
export function Words({ text }: { text: string }) {
  const s = useSwap(text, 260);
  return (
    <span className={styles.words} aria-hidden="true">
      {s.text.split(" ").map((w, i) => (
        <span
          key={`${s.n}-${i}`}
          className={s.n ? `${styles.word} ${styles.wordIn}` : styles.word}
          style={{ "--i": i } as CSSProperties}
        >
          {w}
        </span>
      ))}
      {s.prev !== null && (
        <span key={`out-${s.n}`} className={styles.wordsOut}>
          {s.prev.split(" ").map((w, i) => (
            <span key={i} className={styles.word}>
              {w}
            </span>
          ))}
        </span>
      )}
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

/** Text whose changed letters blur in place; letters that stay the same do not move. */
export function TextMorph({ text }: { text: string }) {
  const [s, setS] = useState({ text, changed: [] as boolean[] });
  if (s.text !== text) setS({ text, changed: [...text].map((c, i) => s.text[i] !== c) });
  return (
    <span className={styles.morph}>
      <span className={styles.srOnly}>{s.text}</span>
      <span aria-hidden="true">
        {[...s.text].map((c, i) => (
          <span key={`${i}:${c}`} className={s.changed[i] ? styles.morphIn : undefined}>
            {c === " " ? "\u00a0" : c}
          </span>
        ))}
      </span>
    </span>
  );
}
