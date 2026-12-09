import { useLayoutEffect, useRef } from "react";
import { EASE_OUT, SPRING } from "./motion";
import styles from "./text-morph.module.css";

/** Keys each letter by itself and its occurrence, so letters both words share can slide instead of swapping. */
function glyphs(text: string) {
  const seen = new Map<string, number>();
  return [...text].map((char) => {
    const n = seen.get(char) ?? 0;
    seen.set(char, n + 1);
    return { char, key: `${char}${n}` };
  });
}

/**
 * Text that morphs letter by letter into a new word: letters the two words share slide to their new place, the
 * old word's other letters blur away where they stood, and the new ones rise in one after another while the
 * frame eases between the two widths. Screen readers get the plain text.
 */
export function TextMorph({ text, reduced }: { text: string; reduced: boolean }) {
  const frame = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const last = useRef<{ text: string; width: number; lefts: Map<string, number> } | null>(null);

  useLayoutEffect(() => {
    const fr = frame.current;
    const tr = track.current;
    if (!fr || !tr) return;
    const els = [...tr.querySelectorAll<HTMLElement>("[data-glyph]")];
    const lefts = new Map(els.map((el) => [el.dataset.glyph!, el.offsetLeft]));
    const prev = last.current;
    last.current = { text, width: tr.offsetWidth, lefts };
    if (!prev || prev.text === text || reduced) return;

    fr.animate([{ width: `${prev.width}px` }, { width: `${tr.offsetWidth}px` }], SPRING);
    let entering = 0;
    for (const el of els) {
      const from = prev.lefts.get(el.dataset.glyph!);
      if (from !== undefined) {
        const dx = from - el.offsetLeft;
        if (Math.abs(dx) > 0.5) el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], SPRING);
        continue;
      }
      el.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.14em) scale(0.8)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ],
        { duration: 240, delay: 30 + entering * 33, easing: EASE_OUT, fill: "backwards" },
      );
      entering++;
    }
    const kept = new Set(els.map((el) => el.dataset.glyph));
    for (const { char, key } of glyphs(prev.text)) {
      if (kept.has(key)) continue;
      const ghost = document.createElement("span");
      ghost.className = `${styles.glyph} ${styles.leaving}`;
      ghost.textContent = char;
      ghost.style.left = `${prev.lefts.get(key) ?? 0}px`;
      tr.appendChild(ghost);
      ghost.animate(
        [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-0.1em) scale(0.86)" },
        ],
        { duration: 150, easing: EASE_OUT, fill: "forwards" },
      ).onfinish = () => ghost.remove();
    }
  }, [text, reduced]);

  return (
    <span>
      <span className={styles.srOnly}>{text}</span>
      <span ref={frame} className={styles.frame} aria-hidden="true">
        <span ref={track} className={styles.track}>
          {glyphs(text).map((g) => (
            <span key={g.key} data-glyph={g.key} className={styles.glyph}>
              {g.char}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
