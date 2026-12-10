export declare class Spring {
    x: number;
    private readonly eps;
    private readonly omega;
    v: number;
    target: number;
    constructor(x: number, eps?: number, omega?: number);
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
export declare const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare function useReducedMotion(): boolean;
