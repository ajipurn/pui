import { type Dim, type Goal, type Row, type Site } from "./metrics-dashboard-data";
/** Day 0 is Sat 16 May 2026; the last day, 179, is Wed 11 Nov 2026. */
export declare const LAST_DAY = 179;
/** A local-time date for a day index, the same calendar the labels and the CSV use. */
export declare const dateOf: (i: number) => Date;
export declare const dayLabel: (i: number) => string;
export declare const weekdayLabel: (i: number) => string;
export type RangeKey = "7d" | "30d" | "90d" | "mtd" | "lastMonth";
export type Metric = "visitors" | "pageviews" | "signups" | "bounce" | "duration";
/** Inclusive day indexes. */
export interface Span {
    a: number;
    b: number;
}
export type Period = {
    kind: "preset";
    key: RangeKey;
} | {
    kind: "custom";
    a: number;
    b: number;
};
export declare const RANGES: {
    key: RangeKey;
    label: string;
    short: string;
}[];
export declare function spanOf(period: Period): Span;
export declare const spanText: (s: Span) => string;
export declare const periodLabel: (p: Period) => string;
export declare const periodShort: (p: Period) => string;
export interface Filter {
    dim: Dim;
    id: string;
}
export declare const DIMS: Record<Dim, {
    name: string;
    column: string;
    one: string;
    many: string;
    filter: string;
}>;
/** The dimension each row's detail panel breaks down by. */
export declare const RELATED: Record<Dim, {
    dim: Dim;
    title: string;
}>;
/** Filter popover order. */
export declare const FILTER_DIMS: Dim[];
export declare const findRow: (site: Site, dim: Dim, id: string) => Row | undefined;
export interface Totals {
    visitors: number;
    pageviews: number;
    signups: number;
    bounce: number;
    duration: number;
}
export interface Slice {
    span: Span;
    /** Per metric, one value per day of the span, current and previous period. */
    cur: number[][];
    prev: number[][];
    now: Totals;
    before: Totals;
}
export declare function slice(site: Site, span: Span, filters: Filter[]): Slice;
export interface RowFigures {
    dim: Dim;
    row: Row;
    key: string;
    visitors: number;
    change: number;
    pageviews: number;
    bounce: number;
    duration: number;
    signups: number;
    share: number;
}
export declare function rowsFor(site: Site, dim: Dim, sl: Slice, filters: Filter[]): RowFigures[];
export interface GoalFigures {
    goal: Goal;
    key: string;
    uniques: number;
    total: number;
    conversion: number;
    change: number;
}
export declare function goalsFor(sl: Slice): GoalFigures[];
export declare const fmtInt: (v: number) => string;
export declare const fmtPct1: (v: number) => string;
export declare const fmtDuration: (s: number) => string;
/** A row's share: whole percent from 10%, one decimal below. */
export declare const fmtShare: (share: number) => string;
export declare function fmtMetric(metric: Metric, v: number): string;
export declare const METRICS: {
    key: Metric;
    label: string;
}[];
export declare const metricIndex: (m: Metric) => number;
export interface Delta {
    /** Rounded magnitude as shown, e.g. "21.6%" or "1.0 pts". */
    text: string;
    up: boolean;
    good: boolean;
}
export declare function deltaOf(metric: Metric, now: number, before: number): Delta;
export declare const changeDelta: (d: number) => Delta;
/**
 * Four gridlines. Counts start at zero with the top just above the busiest day. Rates and durations take a step
 * from their spread and start well below the lowest day, so a high day can run past the top line.
 */
export declare function yTicks(metric: Metric, values: number[]): number[];
export declare function fmtTick(metric: Metric, v: number): string;
/** Day labels: about seven (fewer on a narrow chart), always the first and last day. */
export declare function xTicks(n: number, most?: number): number[];
/** Monotone cubic interpolation (Fritsch–Carlson), the same curve as d3's curveMonotoneX. */
export declare function monotonePath(xs: number[], ys: number[]): string;
export declare function overviewCsv(sl: Slice): {
    name: string;
    text: string;
};
export declare function rowsCsv(rows: RowFigures[], sl: Slice): {
    name: string;
    text: string;
};
