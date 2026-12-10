/**
 * Motion helpers fitted to per-frame traces of the original: a critically damped spring for widths and layout
 * shifts, the same spring as a CSS `linear()` easing for WAAPI enters, and the curves of the short exits.
 */
/** A critically damped spring sampled into a CSS easing; returns the easing and its settle duration in ms. */
export declare function springEasing(omega: number): {
    easing: string;
    duration: number;
};
/** An exponential settle with time constant tau (ms) over duration (ms), as a CSS easing. */
export declare function settleEasing(tau: number, duration: number): string;
/** Line and status enters: the spring the original settles with (ω ≈ 16 rad/s). */
export declare const ENTER: {
    easing: string;
    duration: number;
};
/** Controls width and transcript layout shifts (ω ≈ 15 to 17.5 rad/s). */
export declare const WIDTH_OMEGA = 15;
export declare const LAYOUT: {
    easing: string;
    duration: number;
};
/** Words settle from blur over about 300 ms with a 40 ms time constant. */
export declare const WORD: {
    easing: string;
    duration: number;
};
/** Short exits. */
export declare const EXIT: {
    easing: string;
    duration: number;
};
export declare const reducedMotion: () => boolean;
/** A critically damped spring stepped by frame time, for values written straight to the DOM. */
export declare class Spring {
    x: number;
    omega: number;
    v: number;
    constructor(x: number, omega: number);
    step(target: number, dt: number): boolean;
}
