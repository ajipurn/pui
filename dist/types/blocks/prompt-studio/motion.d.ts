import { type RefObject } from "react";
/** Critically damped, by angular frequency: the smooth spring (heights, the Production marker), the
 * highlight spring (tabs and segmented controls) and the fast one (label widths). */
export declare const SMOOTH = 17.5;
export declare const HIGHLIGHT = 22;
export declare const FAST = 25;
/** A critically damped spring stepped at a fixed 240 Hz, so it moves the same at any frame rate. */
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, omega?: number, eps?: number);
    snap(to?: number): void;
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    private last;
    constructor(frame: (dt: number) => boolean);
    kick(): void;
    stop(): void;
    private run;
}
export declare function useReducedMotion(): boolean;
/** One spring per value, written to the DOM on every frame by `write`. */
export declare function useSprings(count: number, omega: number, write: (x: number[]) => void): {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(to: number[], animate: boolean): void;
    readonly value: number[];
    readonly target: number[];
};
/**
 * Slides an absolutely positioned highlight under the selected child of a track. The first placement
 * and every resize snap; a change of selection springs x and width together.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number, reduced: boolean): void;
