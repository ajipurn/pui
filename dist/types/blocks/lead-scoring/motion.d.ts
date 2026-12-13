/**
 * One critically damped spring drives every glide: the re-sort, the row height and the breakdown bars. ω = 17.5 rad/s settles in about 0.6 s without overshoot,
 * which is what the original's springs measure.
 */
export declare const OMEGA = 17.5;
/** The ring count's curve: fast start, long settle, done at x = 1. */
export declare const easeOutExpo: (x: number) => number;
