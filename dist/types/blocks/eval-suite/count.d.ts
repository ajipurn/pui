interface CountProps {
    value: number;
    format: (n: number) => string;
    /** Changes when a new run starts; the number then jumps to its value instead of counting. */
    run: string;
    /** The smallest step worth drawing, so the spring rests once the text stops changing. */
    step?: number;
}
/**
 * A number that counts to its value on a critically damped spring. The visible digits are written straight into
 * the DOM each frame; screen readers get the final value from hidden text, never a number mid count.
 */
export declare function Count({ value, format, run, step }: CountProps): import("react").JSX.Element;
export {};
