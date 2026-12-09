/**
 * Two critically damped springs, fitted to the original: the morph spring (ω 26.5 rad/s) carries the pill's width
 * between activities, the smooth spring (ω 17.4 rad/s) opens and closes the panel.
 */
export declare const MORPH = 26.5;
export declare const SMOOTH = 17.4;
export declare class Spring {
    x: number;
    omega: number;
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
    get running(): boolean;
    kick(): void;
    stop(): void;
    private run;
}
export declare function useReducedMotion(): boolean;
export interface SwapItem<T> {
    id: number;
    key: string;
    value: T;
    phase: "rest" | "enter" | "exit";
}
/**
 * Keeps the outgoing value mounted while it leaves. A new key enters while the previous one exits; the same key
 * with a new value updates in place. Exiting items keep the value they showed when they left and call `drop` when
 * their animation ends. Reduced motion swaps at once.
 */
export declare function useSwap<T>(key: string, value: T, reduced: boolean): {
    items: SwapItem<T>[];
    drop: (id: number) => void;
};
