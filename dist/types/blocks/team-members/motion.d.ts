export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
/**
 * A critically damped spring of angular frequency ω, written out as a CSS `linear()` easing so WAAPI can run it
 * off the main thread. Each ω below was fitted to the original's per-frame curves.
 */
export declare function springEase(omega: number): {
    easing: string;
    duration: number;
};
/** Rows folding shut, the seat fill, slides and height morphs. */
export declare const SPRING: {
    easing: string;
    duration: number;
};
/** Rows opening and a view rising into place: a touch softer. */
export declare const ENTER: {
    easing: string;
    duration: number;
};
/** A sent address flying from its chip into the pending list. */
export declare const FLIGHT: {
    easing: string;
    duration: number;
};
/**
 * One critically damped spring for the counters: ω = 17.5 rad/s settles in about 0.6 s without overshoot.
 */
export declare const OMEGA = 17.5;
/** Latest value in a ref, for callbacks that outlive the render that made them. */
export declare function useLatest<T>(value: T): import("react").RefObject<T>;
/**
 * Plays a swap entrance: opacity and blur ease out quickly. Text rises just as fast; a whole view (the confirm
 * row) rises on the softer spring instead, so it settles a beat after it appears.
 */
export declare function swapIn(el: Element, rise?: number, settle?: "ease" | "spring"): void;
/** Plays a swap exit and resolves when it is done. */
export declare function swapOut(el: Element, fall?: number, blur?: number): Promise<Animation>;
