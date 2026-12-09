import { useLayoutEffect, useRef, useState } from "react";
import { SandText } from "@/components/pui/sand-text/sand-text";
import styles from "@/components/pui/sand-text/demo.module.css";

const WORDS = ["Dunes", "Hourglass", "Shore"] as const;
type Word = (typeof WORDS)[number];

/** Critically damped, ω = 17.5 rad/s: the thumb settles in about half a second without overshoot. */
const OMEGA = 17.5;

/** Slides the thumb under the chosen word; the first placement and reduced motion snap. */
function useThumb(words: React.RefObject<HTMLDivElement | null>, thumb: React.RefObject<HTMLSpanElement | null>, index: number) {
  const m = useRef({ x: 0, w: 0, vx: 0, vw: 0, raf: 0, placed: false });
  useLayoutEffect(() => {
    const s = m.current;
    const item = words.current?.querySelectorAll<HTMLElement>("button")[index];
    const el = thumb.current;
    if (!item || !el) return;
    const box = item.getBoundingClientRect();
    const tx = box.left - words.current!.getBoundingClientRect().left, tw = box.width;
    const write = () => {
      el.style.width = `${s.w}px`;
      el.style.transform = `translateX(${s.x}px)`;
    };
    if (!s.placed || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Object.assign(s, { x: tx, w: tw, vx: 0, vw: 0, placed: true });
      write();
      return;
    }
    let last = 0;
    const step = (now: number) => {
      const dt = last ? Math.min(0.064, (now - last) / 1000) : 0;
      last = now;
      const e = Math.exp(-OMEGA * dt);
      for (const [p, v, t] of [["x", "vx", tx], ["w", "vw", tw]] as const) {
        const x0 = s[p] - t;
        const k = s[v] + OMEGA * x0;
        s[p] = t + (x0 + k * dt) * e;
        s[v] = (s[v] - OMEGA * k * dt) * e;
      }
      write();
      s.raf = Math.abs(s.x - tx) + Math.abs(s.w - tw) < 0.05 ? 0 : requestAnimationFrame(step);
    };
    cancelAnimationFrame(s.raf);
    s.raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(s.raf);
  }, [words, thumb, index]);
}

/** The docs preview: one sand headline and a picker that swaps the word. */
export function SandTextDemo() {
  const [word, setWord] = useState<Word>("Dunes");
  const words = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  useThumb(words, thumb, WORDS.indexOf(word));

  return (
    <div style={{ display: "grid", width: "min(521.625px, 100%)" }}>
      <div className={styles.demo} data-demo="sand-text">
        <div className={styles.stage}>
          <SandText text={word} className={styles.text} />
        </div>
        <div ref={words} className={styles.words} role="radiogroup" aria-label="Word">
          <span ref={thumb} className={styles.thumb} aria-hidden="true" />
          {WORDS.map((w) => (
            <button key={w} type="button" role="radio" aria-checked={w === word} className={styles.word} onClick={() => setWord(w)}>
              <span className={styles.label}>{w}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
