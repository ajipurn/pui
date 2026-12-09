import { type RefObject } from "react";
/** A critically damped spring: it reaches its target without overshoot. ω is in rad/s. */
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    private readonly restSpeed;
    v: number;
    target: number;
    constructor(x: number, omega: number, eps: number, restSpeed?: number);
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
export declare function useReducedMotion(): boolean;
/**
 * Opens and closes an element's height on the spring while it fades over 160ms. At rest an open element is
 * `height: auto` and a closed one `height: 0px`. The first open animates from zero.
 */
export declare function useCollapse<T extends HTMLElement>(open: boolean, onClosed: () => void): RefObject<T | null>;
/** True while the element is on screen (or before the observer has reported). */
export declare function useOnScreen(ref: RefObject<HTMLElement | null>): boolean;
