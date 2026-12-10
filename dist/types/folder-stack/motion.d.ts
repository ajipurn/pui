/** A spring's natural frequency (rad/s) and damping ratio. */
export interface SpringConfig {
    omega: number;
    zeta: number;
}
/**
 * Springs fitted to per-frame traces of the original. FAN raises the files into the hand and moves them on hover;
 * TUCK puts them back into the folder; MORPH flies a file to and from the preview; FLAP and BACK open the folder.
 * All are critically damped: the traces show no overshoot.
 */
export declare const FAN: SpringConfig;
export declare const TUCK: SpringConfig;
export declare const MORPH: SpringConfig;
export declare const FLAP: SpringConfig;
export declare const BACK: SpringConfig;
export declare class Spring {
    x: number;
    config: SpringConfig;
    v: number;
    target: number;
    private rest;
    constructor(x: number, config: SpringConfig);
    set(target: number, config: SpringConfig): void;
    snap(to?: number): void;
    /** The closed-form solution, so the motion is exact at any frame rate. A long frame is capped at 64 ms. */
    step(dt: number): void;
    get resting(): boolean;
}
/** A requestAnimationFrame loop that runs while `frame` returns true. */
export declare class Ticker {
    private readonly frame;
    private raf;
    private last;
    constructor(frame: (dt: number, now: number) => boolean);
    kick(): void;
    stop(): void;
    private run;
}
/** The scrim and preview fades: the site's quint ease-out in, an expo ease-in out. */
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare const EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";
export declare function useReducedMotion(): boolean;
