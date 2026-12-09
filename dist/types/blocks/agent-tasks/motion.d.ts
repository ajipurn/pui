/**
 * Critically damped springs, named as the docs name them. ω in rad/s: the smooth spring moves heights
 * and the details, the morph spring moves widths and the filter highlight, the snappy spring rolls counts.
 */
export declare const SMOOTH = 16;
export declare const MORPH = 24;
export declare const SNAPPY = 25;
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, omega: number, eps?: number);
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
    kick(): void;
    stop(): void;
    private run;
}
/** Springs `from` to `to`, calling `frame` with each value; returns a cancel function. */
export declare function springTo(from: number, to: number, omega: number, frame: (x: number) => void, done?: () => void): () => void;
/** cubic-bezier(0.22, 1, 0.36, 1), the block's ease-out, solved for x. */
export declare function easeOut(x: number): number;
interface HeightOptions {
    reduced: boolean;
    /** Fade over this many ms instead of following the spring. */
    fadeMs?: number;
    onDone?: () => void;
}
/**
 * Opens or closes an element's height (and opacity) on the smooth spring, starting from wherever it is
 * now, so a reversal mid-way never jumps. Open ends at height auto, closed at 0.
 */
export declare function slideHeight(el: HTMLElement, open: boolean, { reduced, fadeMs, onDone }: HeightOptions): void;
export declare function stopSlide(el: HTMLElement | null): void;
export declare function useReducedMotion(): boolean;
export interface PresenceEntry<T> {
    key: string;
    item: T;
    exiting: boolean;
}
/**
 * Keeps removed items rendered, in place, until their exit animation reports done. `items` must be
 * referentially stable between renders that do not change it.
 */
export declare function usePresence<T>(items: T[], keyOf: (item: T) => string): readonly [{
    key: string;
    item: T;
    exiting: boolean;
}[], (key: string) => void];
export {};
