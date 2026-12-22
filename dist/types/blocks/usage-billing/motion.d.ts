/**
 * Critically damped springs drive every glide: the sheet flight, the alert rules, the chart domain,
 * the meter bars and the button width. ω = 15 rad/s settles in about 0.6 s without overshoot, which
 * is what the original's flights and bars measure frame by frame.
 */
export declare const OMEGA = 15;
export declare const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
