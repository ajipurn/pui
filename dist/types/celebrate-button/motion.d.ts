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
