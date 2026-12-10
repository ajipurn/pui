/**
 * A number whose digits roll like an odometer to the new value: each column turns through the
 * digits in between, upward when the value grows and downward when it shrinks, on a spring.
 */
export declare function AnimatedCounter({ value: text, initial, reduced }: {
    value: string;
    initial?: string;
    reduced: boolean;
}): import("react").JSX.Element;
