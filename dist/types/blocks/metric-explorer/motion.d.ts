import { type RefObject } from "react";
/**
 * One critically damped spring drives every moving part: the card-to-panel morph, the sliding
 * highlights, the chart's domain and line morphs, and the counter. ω = 17.5 rad/s settles in about
 * 0.6 s without overshoot.
 */
export declare const OMEGA = 17.5;
/**
 * Slides an absolutely positioned indicator under the selected child of a track. The first placement
 * and every resize snap; a change of selection springs x and width together.
 */
export declare function useIndicator(track: RefObject<HTMLElement | null>, indicator: RefObject<HTMLElement | null>, selector: string, selected: number, reduced: boolean): void;
