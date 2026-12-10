/** The morph spring (ω 26.5 rad/s, critically damped) carries the span card between spans and to its new height. */
export declare const MORPH = 26.5;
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
export declare const prefersReducedMotion: () => boolean;
export declare function useReducedMotion(): boolean;
