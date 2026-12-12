import { type RefObject } from "react";
import type { SpringConfig } from "../../lib/spring";
/**
 * One spring drives every glide: the regions' heights, the plan and period highlights, the usage fills and the
 * counters. Stiffness 350 and damping 38 (just over critical) were fitted to the original's height and highlight
 * curves; it settles in about 0.6 s without overshoot.
 */
export declare const GLIDE: SpringConfig;
export declare const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
/**
 * Glides an absolutely positioned highlight to the selected child of a track, along x (segmented control) or
 * y (plan list). The first placement and every resize snap; a change of selection springs position and size.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number, reduced: boolean, axis?: "x" | "y"): void;
