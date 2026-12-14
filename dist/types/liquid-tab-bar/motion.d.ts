/**
 * Critically damped springs, fitted to per-frame traces of the original. MORPH (ω 17.45 rad/s) moves the lens,
 * opens labels and glides the segmented control; SNAP (ω 26.2 rad/s) leans the lens and presses it. While the lens
 * is dragged its leading edge follows the pointer on DRAG_LEAD and its trailing edge on DRAG_TRAIL; once thrown, the
 * trailing edge settles on THROWN_TRAIL.
 */
export declare const MORPH = 17.45;
export declare const SNAP = 26.2;
export declare const DRAG_LEAD = 58;
export declare const DRAG_TRAIL = 23;
export declare const THROWN_TRAIL = 14;
/** The morph spring as a CSS easing over 550 ms, for WAAPI fades. */
export declare const MORPH_EASING: string;
