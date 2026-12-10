/** A critically damped spring stepped at a fixed 240 Hz, so it moves the same at any frame rate. */
export declare class Spring {
    x: number;
    private readonly omega;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, omega: number, eps?: number);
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
