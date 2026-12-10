import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Transition } from "motion/react";
import { Progress } from "@/components/pui/progress/progress";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./progress-demo.module.css";

const START = 68;
const STEP = 16;

/** The new text rises in out of a blur while the old one drifts up and fades; timing fitted to frames sampled from the uiarc preview. */
function SwapText({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const transition: Transition = reduce
    ? { duration: motionTokens.duration.instant }
    : { duration: 0.3, ease: [...motionTokens.ease.enter], y: motionTokens.spring.snappy };
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={text}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-0.3em", filter: `blur(${motionTokens.blur.subtle}px)` }}
        transition={transition}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

/** The uiarc.dev preview: workspace setup at 68%; Advance adds 16 points until it completes, then Restart starts over. */
export function ProgressDemo() {
  const [value, setValue] = useState(START);
  const done = value >= 100;
  return (
    <div className={styles.preview}>
      <div className={styles.wrap}>
        <Progress label="Preparing your workspace" value={value} showValue />
        <div className={styles.row}>
          <button type="button" className={styles.action} onClick={() => setValue(done ? 0 : Math.min(100, value + STEP))}>
            <span className={styles.swap}>
              <span className={styles.reserve} aria-hidden="true">Advance</span>
              <span className={styles.reserve} aria-hidden="true">Restart</span>
              <SwapText text={done ? "Restart" : "Advance"} />
            </span>
          </button>
          <span className={styles.result} aria-live="polite">
            <span className={styles.swap}>
              <SwapText text={done ? "Ready to publish" : "Processing securely"} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
