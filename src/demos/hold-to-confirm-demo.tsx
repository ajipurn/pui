import { useRef, useState, type CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
} from "motion/react";
import { IconRotate } from "@tabler/icons-react";
import { HoldToConfirm } from "@/components/pui/hold-to-confirm/hold-to-confirm";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./hold-to-confirm-demo.module.css";

// The body type the preview inherits.
const type: CSSProperties = {
  fontSize: "var(--pui-text-base)",
  letterSpacing: "var(--pui-tracking-body)",
  lineHeight: "var(--pui-leading-body)",
};

// The line under the button swaps the way the button's own label does: it rises in from 0.3em with a soft blur and leaves upward.
const enter = [...motionTokens.ease.enter] as [number, number, number, number];
const standard = [...motionTokens.ease.standard] as [
  number,
  number,
  number,
  number,
];
const rest: TargetAndTransition = { opacity: 1, y: 0, filter: "blur(0px)" };
const lineIn: TargetAndTransition = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${motionTokens.blur.soft}px)`,
};
const lineOut: TargetAndTransition = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${motionTokens.blur.subtle}px)`,
  transition: { duration: motionTokens.duration.fast, ease: standard },
};
// Reduced motion keeps a plain crossfade.
const fadeIn: TargetAndTransition = { opacity: 0 };
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};

/** The Hold to confirm preview from uiarc.dev: hold to delete, a hint that coaches the hold, and Restore once it is done. */
export function HoldToConfirmDemo() {
  const reduced = useReducedMotion() ?? false;
  const [deleted, setDeleted] = useState(false);
  const [holding, setHolding] = useState(false);
  const hold = useRef<HTMLDivElement>(null);
  const line = {
    initial: reduced ? fadeIn : lineIn,
    animate: rest,
    exit: reduced ? fadeOut : lineOut,
  };
  // Restore unmounts as it is pressed, so focus goes back to the button it reset.
  const restore = () => {
    setDeleted(false);
    hold.current?.querySelector("button")?.focus();
  };

  return (
    <div className={styles.stage} style={type}>
      <div ref={hold} className={styles.hold}>
        <HoldToConfirm
          tone="danger"
          label="Hold to delete"
          confirmedLabel="Deleted"
          confirmed={deleted}
          onConfirm={() => setDeleted(true)}
          onHoldChange={setHolding}
        />
      </div>
      <div className={styles.below} aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {deleted ? (
            <motion.button
              key="restore"
              type="button"
              className={styles.restore}
              onClick={restore}
              {...line}
              transition={{
                duration: reduced
                  ? motionTokens.duration.fast
                  : motionTokens.duration.standard,
                ease: enter,
                delay: reduced ? 0 : motionTokens.duration.standard,
              }}
            >
              <IconRotate size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />
              Restore
            </motion.button>
          ) : (
            <motion.p
              key={holding ? "holding" : "idle"}
              className={styles.hint}
              {...line}
              transition={{
                duration: reduced
                  ? motionTokens.duration.fast
                  : motionTokens.duration.standard,
                ease: enter,
              }}
            >
              {holding
                ? "Keep holding to delete"
                : "Hold for 1.2 seconds, or hold Space"}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
