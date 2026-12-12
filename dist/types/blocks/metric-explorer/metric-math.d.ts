import type { Metric, Range } from "./model";
/** The days every series covers: index 0 falls on `first` (UTC ms), and `last` is the index of today. */
export interface Timeline {
    first: number;
    last: number;
}
/** The timeline of `length` daily values whose last one falls on `endDate`'s UTC day. */
export declare function timelineOf(endDate: Date, length: number): Timeline;
export declare const dateOf: (t: Timeline, i: number) => Date;
export declare function dayLabel(t: Timeline, i: number, withYear?: boolean): string;
export declare const windowStart: (t: Timeline, range: Range) => number;
/** The points a scrubber stops at and the table lists: every day, or every week back from today. */
export declare function scrubPoints(t: Timeline, range: Range): number[];
/** Card sparklines: the window's points, with the comparison day in front for the weekly view. */
export declare const sparkPoints: (t: Timeline, range: Range) => number[];
export declare function windowLabel(t: Timeline, range: Range): string;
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
export declare const windowChange: (t: Timeline, metric: Metric, range: Range) => Comparison;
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
export declare function niceDomain(t: Timeline, metric: Metric, range: Range): Domain;
export interface Tick {
    index: number;
    label: string;
}
/**
 * The finest tick level whose labels have room at this plot width: Mondays every week or two,
 * the 1st and 15th, month starts, then quarters. The coarsest level is the fallback.
 */
export declare function xTicks(t: Timeline, range: Range, plotWidth: number, measure: (label: string) => number): Tick[];
