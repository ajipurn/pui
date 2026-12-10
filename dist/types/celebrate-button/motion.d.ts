export type Ease = (t: number) => number;
/** A CSS cubic-bezier as a function of progress, solved by bisection. */
export declare function bezier(x1: number, y1: number, x2: number, y2: number): Ease;
/** Fitted to the original's per-frame traces. */
export declare const EASE_OUT: Ease;
export declare const EASE_KICK: Ease;
export declare const EASE_FADE: Ease;
export declare const EASE_PRESS: Ease;
/** Critically damped spring from `from` to 0 with no initial velocity, sampled at t seconds. */
export declare function settle(from: number, omega: number, t: number): number;
/**
 * A mass-1 spring solved in closed form, so it can be retargeted mid-flight without losing velocity. Like Motion,
 * small moves (under 5px) settle to a finer threshold than large ones.
 */
export declare class Spring {
    x: number;
    private readonly k;
    private readonly c;
    v: number;
    target: number;
    private restDelta;
    private restSpeed;
    constructor(x: number, k: number, c: number);
    snap(to?: number): void;
    retarget(to: number): void;
    step(dt: number): void;
}
/** A requestAnimationFrame loop, fed the frame time, that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    constructor(frame: (now: number) => boolean);
    kick(): void;
    stop(): void;
    private run;
}
export declare function useReducedMotion(): boolean;
