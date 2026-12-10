/**
 * A number whose digits roll like an odometer to the new value: each column turns through the
 * digits in between, upward when the value grows and downward when it shrinks, on the shared spring.
 */
export declare function AnimatedCounter({ value: text, reduced }: {
    value: string;
    reduced: boolean;
}): import("react").JSX.Element;
