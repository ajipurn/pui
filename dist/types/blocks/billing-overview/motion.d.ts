import { type RefObject } from "react";
export declare class Spring {
    x: number;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, eps?: number);
    snap(to?: number): void;
    /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    private last;
    constructor(frame: (dt: number) => boolean);
    get running(): boolean;
    kick(): void;
    stop(): void;
    private run;
}
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare function useReducedMotion(): boolean;
/** Latest value in a ref, for callbacks that outlive the render that made them. */
export declare function useLatest<T>(value: T): RefObject<T>;
/**
 * Glides an absolutely positioned highlight to the selected child of a track, along x (segmented control) or
 * y (plan list). The first placement and every resize snap; a change of selection springs position and size.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number, reduced: boolean, axis?: "x" | "y"): void;
