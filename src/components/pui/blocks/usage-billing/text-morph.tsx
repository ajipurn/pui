import { useLayoutEffect, useRef } from "react";
import styles from "./text-morph.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Text whose letters morph into a new word: the old word blurs away while the new letters rise in one
 * after another, and the frame eases between the two widths. Screen readers get the plain text.
 */
export function TextMorph({ text, reduced }: { text: string; reduced: boolean }) {
  const frame = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const prev = useRef({ text, width: 0 });

  useLayoutEffect(() => {
    const el = frame.current;
    const tr = track.current;
    const old = prev.current;
    const width = tr?.offsetWidth ?? 0;
    prev.current = { text, width };
    if (!el || !tr || old.text === text || reduced) return;
    el.animate([{ width: `${old.width}px` }, { width: `${width}px` }], { duration: 380, easing: EASE });
    [...tr.children].forEach((glyph, i) =>
      glyph.animate(
        [
          { opacity: 0, filter: "blur(3px)", transform: "translateY(0.3em)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ],
        { duration: 320, delay: 60 + i * 16, easing: EASE, fill: "backwards" },
      ),
    );
    const ghost = document.createElement("span");
    ghost.className = styles.ghost;
    ghost.textContent = old.text;
    el.appendChild(ghost);
    ghost.animate(
      [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(3px)" },
      ],
      { duration: 200, easing: EASE, fill: "forwards" },
    ).onfinish = () => ghost.remove();
  }, [text, reduced]);

  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span ref={frame} className={styles.frame} aria-hidden="true">
        <span ref={track} className={styles.track}>
          {[...text].map((c, i) => (
            <span key={`${i}${c}`} className={styles.glyph}>
              {c}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}
