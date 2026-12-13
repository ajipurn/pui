/**
 * A critically damped spring: it settles without overshoot. ω = 25 rad/s settles a transcript or
 * a plan row in roughly 0.3 s.
 */
export declare const OMEGA = 25;
export declare const ReducedMotion: import("react").Context<boolean>;
export declare const useReduced: () => boolean;
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";
export declare function onClock(fn: (now: number) => void): () => void;
