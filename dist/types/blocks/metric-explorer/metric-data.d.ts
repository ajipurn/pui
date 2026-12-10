/**
 * Sample data for the metric explorer: two years of daily values per metric, index 0 = Sep 23, 2024
 * and the last index = Sep 22, 2026 ("today"). Replace the series with daily values from your
 * warehouse or metrics API; the range and comparison math in metric-math.ts stays the same.
 */
export type MetricId = "mrr" | "accounts" | "activation" | "nrr";
export type RangeId = "30d" | "90d" | "12m";
export interface Metric {
    id: MetricId;
    /** Full name on cards, the readout and in announcements. */
    label: string;
    /** Short name on the metric tabs. */
    tab: string;
    definition: string;
    /** "relative" compares as a percentage, "points" as a difference in percentage points. */
    change: "relative" | "points";
    /** Smallest axis step the tick format can show without rounding. */
    tickUnit: number;
    format: (value: number) => string;
    formatTick: (value: number, step: number) => string;
    series: readonly number[];
}
export interface Range {
    id: RangeId;
    label: string;
    /** Days in the window; the comparison looks this many days back. */
    days: number;
    /** Days between scrub points: daily, or weekly for the 12-month view. */
    step: 1 | 7;
    /** "30 days", "12 months" */
    span: string;
}
export declare const TITLE = "Growth metrics";
export declare const SUBTITLE = "Parcelwise \u00B7 updated Sep 22, 2026 at 09:00 UTC";
/** The date of index 0, in UTC. */
export declare const FIRST_DAY: number;
export declare const METRICS: readonly Metric[];
export declare const RANGES: readonly Range[];
