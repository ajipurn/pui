import { type HTMLMotionProps, type MotionValue } from "motion/react";
/**
 * A `motion.span` for `AnimatePresence` crossfades: while it plays its exit it is hidden from assistive tech, so only
 * the current copy is read. `follow` drives its x; a leaving copy holds the offset it had when it left, so the next
 * copy's movement never drags it along.
 */
export declare function PresenceSpan({ follow, style, ...props }: HTMLMotionProps<"span"> & {
    follow?: MotionValue<number>;
}): import("react").JSX.Element;
/**
 * Text that crossfades through `AnimatePresence` when it changes: the new copy rises 0.3em out of a soft blur while
 * the old one leaves upward. Under reduced motion the new copy appears at once.
 */
export declare function PresenceText({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;
