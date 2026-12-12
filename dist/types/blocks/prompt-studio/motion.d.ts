/** Critically damped, by angular frequency: the smooth spring (heights, the Production marker), the
 * highlight spring (tabs and segmented controls) and the fast one (label widths). */
export declare const SMOOTH = 17.5;
export declare const FAST = 25;
/** One spring per value, written to the DOM on every frame by `write`. */
export declare function useSprings(count: number, omega: number, write: (x: number[]) => void): {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(to: number[], animate: boolean): void;
    readonly value: number[];
    readonly target: number[];
};
