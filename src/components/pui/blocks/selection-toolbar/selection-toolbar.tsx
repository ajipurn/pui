import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
  type Variants,
} from "motion/react";
import { X } from "lucide-react";
import { Button, IconButton } from "../../button/button";
import { motionTokens } from "../../lib/motion-tokens";
import "../../lib/pui-foundation.css";
import styles from "./selection-toolbar.module.css";

export interface SelectionAction {
  /** Button text. Also the React key, so keep labels unique. */
  label: string;
  icon?: ReactNode;
  /** Runs the action on your selection; the bar does not know which items are selected. */
  onClick: () => void;
  /** Draws the action in the danger color, for deletes and other actions that lose data. */
  destructive?: boolean;
}

export interface SelectionToolbarProps {
  /** Number of selected items. The bar mounts above 0 and leaves at 0. */
  count: number;
  /** Bulk actions rendered as buttons after the count. */
  actions: SelectionAction[];
  /** Called by the clear button. Reset your selection here. */
  onClear: () => void;
  /** Singular noun; an s is added when count is not 1. */
  noun?: string;
  className?: string;
}

const { duration, ease, spring, blur } = motionTokens;

const textIn = { duration: duration.standard, ease: ease.enter };
const textOut = { duration: duration.fast, ease: ease.standard };
// Reduced motion keeps plain 100ms fades and drops every movement.
const fade = { duration: duration.instant, ease: "easeOut" } as const;
const blurred = `blur(${blur.subtle}px)`;

const bar: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...spring.smooth,
      opacity: { duration: duration.fast, ease: ease.enter },
    },
  },
  // Leaves faster than it arrives: a short tween instead of the spring.
  gone: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: {
      ...textOut,
      opacity: { duration: duration.exit, ease: ease.standard },
    },
  },
};
const barReduced: Variants = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  shown: { opacity: 1, y: 0, scale: 1, transition: fade },
  gone: { opacity: 0, transition: fade },
};

/** `custom` is the roll direction: 1 when the count grew, -1 when it shrank. */
const digits: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    filter: blurred,
    y: `${0.6 * direction}em`,
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { y: spring.snappy, opacity: textIn, filter: textIn },
  },
  exit: (direction: number) => ({
    opacity: 0,
    filter: blurred,
    y: `${-0.6 * direction}em`,
    transition: textOut,
  }),
};
const digitsReduced: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: fade },
  exit: { opacity: 0, transition: fade },
};

const plural: Variants = {
  hidden: { opacity: 0, filter: blurred },
  shown: { opacity: 1, filter: "blur(0px)", transition: textIn },
  gone: { opacity: 0, filter: blurred, transition: textOut },
};
const pluralReduced: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, filter: "blur(0px)", transition: fade },
  gone: { opacity: 0, transition: fade },
};

/** A floating bar that appears while items are selected, showing a rolling count, bulk actions, and a clear button. */
export function SelectionToolbar({
  count,
  actions,
  onClear,
  noun = "item",
  className,
}: SelectionToolbarProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <AnimatePresence initial={false}>
      {count > 0 && (
        <motion.div
          key="bar"
          role="toolbar"
          aria-label="Selection actions"
          className={[styles.bar, className].filter(Boolean).join(" ")}
          variants={reduced ? barReduced : bar}
          initial="hidden"
          animate="shown"
          exit="gone"
        >
          <SelectionCount count={count} noun={noun} reduced={reduced} />
          <span className={styles.divider} aria-hidden="true" />
          <div className={styles.actions}>
            {actions.map((action) => (
              <Button
                key={action.label}
                variant="ghost"
                size="sm"
                className={action.destructive ? styles.destructive : undefined}
                onClick={action.onClick}
              >
                {action.icon && (
                  <span className={styles.actionIcon} aria-hidden="true">
                    {action.icon}
                  </span>
                )}
                {action.label}
              </Button>
            ))}
          </div>
          <IconButton
            variant="ghost"
            size="sm"
            className={styles.clear}
            aria-label="Clear selection"
            onClick={onClear}
          >
            <X size={15} strokeWidth={2} aria-hidden="true" />
          </IconButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SelectionCount({
  count,
  noun,
  reduced,
}: {
  count: number;
  noun: string;
  reduced: boolean;
}) {
  // The direction is derived during render, so the entering and the leaving number agree on it in the same commit.
  const [roll, setRoll] = useState({ count, direction: 1 });
  if (roll.count !== count)
    setRoll({ count, direction: count > roll.count ? 1 : -1 });

  // The slot's width follows the text's natural width on a spring, so the actions slide instead of jumping.
  const rowRef = useRef<HTMLSpanElement>(null);
  const width = useMotionValue<number | "auto">("auto");
  useLayoutEffect(() => {
    let measured = false;
    let spring: AnimationPlaybackControls | undefined;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width;
      spring?.stop();
      if (!measured || reduced) {
        measured = true;
        width.jump(next);
        return;
      }
      spring = animate(width, next, motionTokens.spring.morph);
    });
    observer.observe(rowRef.current!);
    return () => {
      observer.disconnect();
      spring?.stop();
    };
  }, [reduced, width]);

  return (
    <span className={styles.count}>
      <motion.span
        className={styles.countSlot}
        aria-hidden="true"
        style={{ width }}
      >
        <span ref={rowRef} className={styles.countRow}>
          <span className={styles.countNumber}>
            <AnimatePresence
              mode="popLayout"
              initial={false}
              custom={roll.direction}
            >
              <motion.span
                key={count}
                className={styles.digits}
                custom={roll.direction}
                variants={reduced ? digitsReduced : digits}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className={styles.words}>
            {` ${noun}`}
            <AnimatePresence mode="popLayout" initial={false}>
              {count !== 1 && (
                <motion.span
                  key="plural"
                  className={styles.plural}
                  variants={reduced ? pluralReduced : plural}
                  initial="hidden"
                  animate="shown"
                  exit="gone"
                >
                  s
                </motion.span>
              )}
            </AnimatePresence>
            <span className={styles.selected}> selected</span>
          </span>
        </span>
      </motion.span>
      <span className={styles.srOnly} aria-live="polite">
        {`${count} ${noun}${count === 1 ? "" : "s"} selected`}
      </span>
    </span>
  );
}
