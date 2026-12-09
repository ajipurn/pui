import { type RefObject } from "react";
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, omega?: number, eps?: number);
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
 * Opens and closes an element's height on the spring while it fades. At rest an open element is `height: auto`
 * and a closed one `height: 0px`, so content can change freely. `appear` animates the first open from zero.
 */
export declare function useCollapse<T extends HTMLElement>(open: boolean, opts?: {
    appear?: boolean;
    onClosed?: () => void;
}): RefObject<T | null>;
/** Keeps `outer` as tall as `inner`, following changes on the spring. */
export declare function useAutoHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>): void;
