import type { SpringConfig } from "../lib/spring";

/**
 * Springs fitted to per-frame traces of the original. FAN raises the files into the hand and moves them on hover;
 * TUCK puts them back into the folder; MORPH flies a file to and from the preview; FLAP and BACK open the folder.
 * All are critically damped: the traces show no overshoot.
 */
export const FAN: SpringConfig = { omega: 14.6, zeta: 1 };
export const TUCK: SpringConfig = { omega: 17.8, zeta: 1 };
export const MORPH: SpringConfig = { omega: 17.3, zeta: 1 };
export const FLAP: SpringConfig = { omega: 17.6, zeta: 1 };
export const BACK: SpringConfig = { omega: 25.3, zeta: 1 };

/** The scrim and preview fades: the site's quint ease-out in, an expo ease-in out. */
export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";

