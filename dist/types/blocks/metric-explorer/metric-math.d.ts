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
/** The colour: whether the move is good or bad for this metric, or neither. */
export type Tone = "good" | "bad" | "flat";
/** The arrow: the way the number moved. "none" has no arrow, for a comparison that can't be made. */
export type Direction = "up" | "down" | "flat" | "none";
export interface Comparison {
    /** "+1.2%", "−1.1 pts", "0.0 pts", "New" when the base is zero, "—" when either side has no figure */
    text: string;
    /** "up 1.2%", "down 1.1 points", "unchanged", "up from $0.00", "no comparison" */
    words: string;
    tone: Tone;
    direction: Direction;
}
/** Compares a figure with its base. A relative change from zero is "New", not an infinite percentage. */
export declare function compare(metric: Metric, value: number | null, base: number | null): Comparison;
/** The figure of the window that ends on day `end`: its last day, or the sum or (weighted) mean of its days. */
export declare function windowValue(metric: Metric, range: Range, end: number): number | null;
/** A figure as a screen reader hears it: "no data" when the window has none. */
export declare const spoken: (metric: Metric, value: number | null) => string;
/** The current window's figure. */
export declare const currentValue: (t: Timeline, metric: Metric, range: Range) => number | null;
/** The window's comparison: today against the same day one window earlier, or the window against the one before it. */
export declare const windowChange: (t: Timeline, metric: Metric, range: Range) => Comparison;
/** What the window is compared with: "30 days ago" for a day's level, "the previous 30 days" for a window's total or mean. */
export declare const agoLabel: (range: Range, metric: Metric) => string;
export interface Domain {
    lo: number;
    hi: number;
    step: number;
}
/**
 * A y domain of five evenly spaced ticks on a readable step that covers the window and its
 * comparison line with a little air. Steps the tick format would have to round are skipped.
 * A window that never goes below zero gets no air below zero, so no tick is negative.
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
