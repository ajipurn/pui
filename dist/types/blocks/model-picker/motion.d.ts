/** The snappy spring of the highlight and the pill width, fitted to the original: settles in about 0.25 s. */
export declare const SNAPPY: {
    omega: number;
    zeta: number;
};
/** The softer spring of the menu height between phone pages. */
export declare const SOFT: {
    omega: number;
    zeta: number;
};
/** A damped spring stepped at a fixed 240 Hz, so it moves the same at any frame rate. */
export declare class Spring {
    x: number;
    private readonly eps;
    v: number;
    target: number;
    private readonly omega;
    private readonly zeta;
    constructor(x: number, { omega, zeta }: {
        omega: number;
        zeta: number;
    }, eps?: number);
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
export declare function useMediaQuery(query: string): boolean;
export declare const useReducedMotion: () => boolean;
export declare const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
