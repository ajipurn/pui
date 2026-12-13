interface CounterProps {
    /** The value to glide to; null shows a dash. */
    value: number | null;
    /** Epoch ms. While set, the value counts up live as the time since then and `value` is ignored. */
    clock?: number | null;
    format: (n: number) => string;
    /** The smallest step the format shows, so the glide knows when it has arrived. */
    step?: number;
    className?: string;
}
/**
 * A number that glides toward each new value in tabular numerals and writes its own text, so counting re-renders
 * nothing else. A drop (a new request) cuts straight to the new value, and so does reduced motion.
 */
export declare function Counter({ value, clock, format, step, className }: CounterProps): import("react").JSX.Element;
export {};
