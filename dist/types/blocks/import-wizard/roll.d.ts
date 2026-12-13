/**
 * A number whose digits roll to each new value. Screen readers get the plain value; `countUp` starts from
 * zero once on mount so a summary counts up.
 */
export declare function Roll({ value, countUp }: {
    value: number;
    countUp?: boolean;
}): import("react").JSX.Element;
