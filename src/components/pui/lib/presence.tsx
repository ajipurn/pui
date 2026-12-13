// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
import { useLayoutEffect } from "react";
import { useReducedMotion } from "./use-reduced-motion";
import { AnimatePresence, motion, useIsPresent, useMotionValue, type HTMLMotionProps, type MotionValue } from "motion/react";
import { motionTokens } from "./motion-tokens";

/**
 * A `motion.span` for `AnimatePresence` crossfades: while it plays its exit it is hidden from assistive tech, so only
 * the current copy is read. `follow` drives its x; a leaving copy holds the offset it had when it left, so the next
 * copy's movement never drags it along.
 */
export function PresenceSpan({ follow, style, ...props }: HTMLMotionProps<"span"> & { follow?: MotionValue<number> }) {
  const present = useIsPresent();
  const held = useMotionValue(0);
  // Runs before a parent re-measures in the same commit, so this reads the offset from before the change.
  useLayoutEffect(() => {
    if (!present && follow) held.jump(follow.get());
  }, [present, follow, held]);
  return <motion.span {...props} style={follow ? { ...style, x: present ? follow : held } : style} aria-hidden={present ? props["aria-hidden"] : true} />;
}

/**
 * Text that crossfades through `AnimatePresence` when it changes: the new copy rises 0.3em out of a soft blur while
 * the old one leaves upward. Under reduced motion the new copy appears at once.
 */
export function PresenceText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={text}
        className={className}
        initial={reduced ? false : { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${motionTokens.blur.subtle}px)`, transition: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } }}
        transition={{ duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] }}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}
