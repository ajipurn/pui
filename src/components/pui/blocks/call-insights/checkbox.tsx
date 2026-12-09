import { useEffect, useRef } from "react";
import styles from "./checkbox.module.css";
import { springTo } from "./motion";

interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  reduced: boolean;
}

/** An 18px checkbox inside a 40px target. Space toggles it; Enter does not, as for a native checkbox. */
export function Checkbox({ checked, onCheckedChange, label, reduced }: CheckboxProps) {
  const fillRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<SVGPathElement>(null);
  const progress = useRef(checked ? 1 : 0);

  useEffect(() => {
    // The fill grows from 60% and the tick draws on one spring; the fill only shows once it covers the box.
    const draw = (p: number) => {
      progress.current = p;
      const shown = checked ? p > 0.8 : p > 0.12;
      fillRef.current!.style.opacity = shown ? "1" : "0";
      fillRef.current!.style.transform = p >= 1 ? "none" : `scale(${0.6 + 0.4 * p})`;
      markRef.current!.setAttribute("stroke-dasharray", `${p} 1`);
      markRef.current!.style.opacity = checked || shown ? "1" : "0";
    };
    const to = checked ? 1 : 0;
    if (reduced || progress.current === to) {
      draw(to);
      return;
    }
    return springTo(progress.current, to, draw);
  }, [checked, reduced]);

  return (
    <div className={styles.field}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={label}
        className={styles.box}
        onClick={() => onCheckedChange(!checked)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.preventDefault();
        }}
      >
        <span className={styles.visual} aria-hidden="true">
          <span ref={fillRef} className={styles.fill} style={{ opacity: 0, transform: "scale(0.6)" }} />
          <svg className={styles.mark} viewBox="0 0 18 18" fill="none" focusable="false">
            <path
              ref={markRef}
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.25 9.25 L7.25 12.25 L13.75 5.75"
              pathLength="1"
              strokeDashoffset="0"
              strokeDasharray="0 1"
              style={{ opacity: 0 }}
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
