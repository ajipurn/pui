import type { SpringConfig } from "../lib/spring";
/**
 * Springs fitted to per-frame traces of the original. FAN raises the files into the hand and moves them on hover;
 * TUCK puts them back into the folder; MORPH flies a file to and from the preview; FLAP and BACK open the folder.
 * All are critically damped: the traces show no overshoot.
 */
export declare const FAN: SpringConfig;
export declare const TUCK: SpringConfig;
export declare const MORPH: SpringConfig;
export declare const FLAP: SpringConfig;
export declare const BACK: SpringConfig;
/** The scrim and preview fades: the site's quint ease-out in, an expo ease-in out. */
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export declare const EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";
