import { motion, useReducedMotion, type Transition } from "motion/react";
import { motionTokens } from "../../lib/motion-tokens";
import "../../lib/pui-foundation.css";
import styles from "./checkbox.module.css";

interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
}

/** The demo list's checkbox: an 18px box in a 40px target. Space toggles it; Enter does not, as for a native checkbox. */
export function Checkbox({ checked, onCheckedChange, label }: CheckboxProps) {
  const reduced = useReducedMotion() ?? false;
  // The fill grows from 60% and the tick draws on one spring; the fill fades in faster than it fades out.
  const transition: Transition = reduced
    ? { duration: 0 }
    : {
        ...motionTokens.spring.snappy,
        opacity: {
          duration: checked
            ? motionTokens.duration.instant
            : motionTokens.duration.fast,
          ease: motionTokens.ease.standard,
        },
      };
  return (
    <div className={styles.field}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        data-state={checked ? "checked" : "unchecked"}
        aria-label={label}
        className={styles.box}
        onClick={() => onCheckedChange(!checked)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.preventDefault();
        }}
      >
        <span className={styles.visual} aria-hidden="true">
          <motion.span
            className={styles.fill}
            initial={false}
            animate={
              checked ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
            }
            transition={transition}
          />
          <svg
            className={styles.mark}
            viewBox="0 0 18 18"
            fill="none"
            focusable="false"
          >
            <motion.path
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.25 9.25 L7.25 12.25 L13.75 5.75"
              initial={false}
              animate={
                checked
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={transition}
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
