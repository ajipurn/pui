export declare class Spring {
    x: number;
    private readonly eps;
    v: number;
    target: number;
    constructor(x: number, eps?: number);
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
export declare function useReducedMotion(): boolean;
export declare const ReducedMotion: import("react").Context<boolean>;
export declare const useReduced: () => boolean;
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";
export declare function onClock(fn: (now: number) => void): () => void;
