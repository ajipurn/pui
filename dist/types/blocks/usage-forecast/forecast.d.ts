import { type Metric } from "./usage-data";
/** One value per day of the period. Index 0 is the start, `PERIOD.days` the close. */
export interface Projection {
    values: number[];
    /** The likely range. Equal to `values` up to today, then fanning out. */
    upper: number[];
    lower: number[];
}
/** How the period ends against the budget. */
export type Outlook = {
    kind: "passed";
    day: number;
    over: number;
} | {
    kind: "reach";
    day: number;
    early: number;
    late: number | null;
} | {
    kind: "under";
    share: number;
    early: number | null;
};
export type RuleStatus = {
    kind: "since";
} | {
    kind: "reached";
    day: number;
} | {
    kind: "expected";
    day: number;
} | {
    kind: "never";
};
export declare function project(metric: Metric): Projection;
/** Fractional day index where the series first reaches `threshold`; 0 if it starts there, null if never. */
export declare function crossing(series: number[], threshold: number): number | null;
/** The calendar day a crossing lands on: a reading counts at the end of its day. */
export declare const dayOf: (at: number) => number;
export declare const dateLabel: (day: number) => string;
export declare function outlook(p: Projection, budget: number): Outlook;
export declare function ruleStatus(p: Projection, threshold: number): RuleStatus;
export declare function statusText(s: RuleStatus): string;
export declare const formatNumber: (m: Metric, v: number) => string;
export declare const formatValue: (m: Metric, v: number) => string;
export declare const formatRange: (m: Metric, lo: number, hi: number, sep: string) => string;
/** The unit as shown beside a figure, kept on the figure's line. */
export declare const unitLabel: (m: Metric) => string;
export declare const formatMoney: (v: number) => string;
export declare function story(m: Metric, p: Projection, o: Outlook): {
    headline: string;
    detail: string;
};
/** Everything the block says about a metric at one budget. */
export declare function summarize(m: Metric, p: Projection, budget: number): {
    outlook: Outlook;
    headline: string;
    detail: string;
    live: string;
    label: string;
    usedShare: number;
    cost: number;
    costLabel: string;
    costNote: string;
};
