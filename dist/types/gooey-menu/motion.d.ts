/** A spring's natural frequency (rad/s) and damping ratio. */
export interface SpringConfig {
    omega: number;
    zeta: number;
}
/**
 * Springs fitted to per-frame traces of the original. OPEN (bounce 0.32) carries bubbles out and lets them settle back
 * to rest size; CLOSE (critically damped) pulls them home; PRESS swells and dips a bubble and REST lets it go; TURN
 * rotates the trigger icon.
 */
export declare const OPEN: SpringConfig;
export declare const CLOSE: SpringConfig;
export declare const PRESS: SpringConfig;
export declare const REST: SpringConfig;
export declare const TURN: SpringConfig;
/** The morph spring (ω 17.45 rad/s, critically damped) as a 550 ms CSS easing, for WAAPI enters. */
export declare const MORPH_EASING: string;
export declare const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
