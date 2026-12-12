import { useLayoutEffect, useRef } from "react";
import { CheckIcon } from "./icons";
import { EASE, enter } from "./motion";
import { Roll } from "./roll";
import styles from "./import-wizard.module.css";

const STEP_LABELS = ["Upload", "Map columns", "Review", "Import"] as const;

const TRAVEL = { duration: 450, easing: EASE };

interface StepperProps {
  /** Index of the current step; 4 once every step is done. */
  current: number;
  /** Done steps can be revisited unless the import has started. */
  locked: boolean;
  onGo: (index: number) => void;
}

/**
 * Four marks joined by connectors. The filled mark travels to the current step while the connector behind
 * it fills; a finished step swaps its number for a check.
 */
export function Stepper({ current, locked, onGo }: StepperProps) {
  const fill = useRef<HTMLSpanElement>(null);
  const lastX = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = fill.current;
    if (!el) {
      lastX.current = null;
      return;
    }
    const x = el.getBoundingClientRect().left;
    if (lastX.current !== null && Math.abs(lastX.current - x) > 0.5) enter(el, { transform: `translateX(${lastX.current - x}px)` }, TRAVEL);
    lastX.current = x;
  }, [current]);

  return (
    <div className={styles.progress}>
      <p className={styles.stepCount} aria-hidden="true">
        Step <Roll value={Math.min(current, 3) + 1} /> of 4
      </p>
      <ol className={styles.stepper} aria-label="Import steps">
        {STEP_LABELS.map((label, i) => {
          const state = i < current ? "done" : i === current ? "current" : "todo";
          return (
            <li key={label} className={styles.stepItem} data-state={state}>
              {i > 0 && (
                <span className={styles.connector} aria-hidden="true">
                  <span style={{ transform: `scaleX(${i <= current ? 1 : 0})` }} />
                </span>
              )}
              <button
                type="button"
                className={styles.stepButton}
                disabled={state !== "done" || locked}
                aria-current={state === "current" ? "step" : undefined}
                aria-label={`${label}, step ${i + 1} of 4${state === "done" ? ", done" : ""}`}
                onClick={() => onGo(i)}
              >
                <span className={styles.stepMark} aria-hidden="true">
                  {state === "current" && <span ref={fill} className={styles.stepFill} />}
                  <Glyph done={state === "done"} n={i + 1} />
                </span>
                <span className={styles.stepLabel} aria-hidden="true">
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The mark's number, or a check that pops in when the step is finished. */
function Glyph({ done, n }: { done: boolean; n: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const was = useRef(done);
  useLayoutEffect(() => {
    if (done && !was.current) enter(el.current, { opacity: 0, transform: "scale(0.5)" });
    was.current = done;
  }, [done]);
  return (
    <span ref={el} key={done ? "check" : "n"} className={styles.stepGlyph}>
      {done ? <CheckIcon size={13} stroke={2.4} /> : n}
    </span>
  );
}
