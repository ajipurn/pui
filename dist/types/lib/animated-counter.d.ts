import { type SpringConfig } from "./spring";
export interface AnimatedCounterProps {
    /** The number as shown, such as "$4,642.07", "12%" or "3 pts". */
    value: string;
    /** Shown on first paint, rolling to `value` on mount. */
    initial?: string;
    /** Swap at once instead of rolling. Defaults to the viewer's reduced-motion preference. */
    reduced?: boolean;
    /** The spring the digits roll on. */
    spring?: SpringConfig;
    /** Blur, in px, of a digit halfway through its turn. */
    blur?: number;
    /**
     * "keep" shows every space ("3 pts" never wraps away from its number); "collapse" drops a symbol's leading space
     * from view, so "100 GB" shows as "100GB" while the screen-reader copy still reads the space.
     */
    spaces?: "keep" | "collapse";
}
/**
 * A number whose digits roll like an odometer to the new value: each column turns through the digits in between,
 * upward when the value grows and downward when it shrinks, on a spring.
 */
export declare function AnimatedCounter({ value: text, initial, reduced: reducedProp, spring, blur, spaces }: AnimatedCounterProps): import("react").JSX.Element;
