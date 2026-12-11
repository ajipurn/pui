/**
 * One critically damped spring drives every glide: the re-sort, the row height and the breakdown bars. ω = 17.5 rad/s settles in about 0.6 s without overshoot,
 * which is what the original's springs measure.
 */
export const OMEGA = 17.5;

/** The ring count's curve: fast start, long settle, done at x = 1. */
export const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));

