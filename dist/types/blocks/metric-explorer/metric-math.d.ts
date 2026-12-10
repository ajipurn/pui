import { type Metric, type Range } from "./metric-data";
/** Index of "today", the last day of every series. */
export declare const LAST: number;
export declare const dateOf: (i: number) => Date;
export declare function dayLabel(i: number, withYear?: boolean): string;
export declare const windowStart: (range: Range) => number;
/** The points a scrubber stops at and the table lists: every day, or every week back from today. */
export declare function scrubPoints(range: Range): number[];
/** Card sparklines: the window's points, with the comparison day in front for the weekly view. */
export declare const sparkPoints: (range: Range) => number[];
export declare function windowLabel(range: Range): string;
export type Tone = "good" | "bad" | "flat";
export interface Comparison {
    /** "+1.2%", "−1.1 pts", "0.0 pts" */
    text: string;
    /** "up 1.2%", "down 1.1 points" */
    words: string;
    tone: Tone;
}
export declare function compare(metric: Metric, value: number, base: number): Comparison;
/** The window's comparison: today against the same day one window earlier. */
export declare const windowChange: (metric: Metric, range: Range) => Comparison;
export declare const agoLabel: (range: Range) => string;
export interface Domain {
    lo: number;
    hi: number;
    step: number;
}
/**
 * A y domain of five evenly spaced ticks on a readable step that covers the window and its
 * comparison line with a little air. Steps the tick format would have to round are skipped.
 */
export declare function niceDomain(metric: Metric, range: Range): Domain;
export interface Tick {
    index: number;
    label: string;
}
/**
 * The finest tick level whose labels have room at this plot width: Mondays every week or two,
 * the 1st and 15th, month starts, then quarters. The coarsest level is the fallback.
 */
export declare function xTicks(range: Range, plotWidth: number, measure: (label: string) => number): Tick[];
