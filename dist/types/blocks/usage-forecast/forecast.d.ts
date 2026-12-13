/** The billing period the readings cover. */
export interface ForecastPeriod {
    /** The period's first day, an ISO date such as "2026-09-01". Read in UTC. */
    start: string;
    /** How many days the period has. */
    days: number;
}
/** A metered resource: its readings so far, how it is expected to grow, and how it reads. */
export interface Metric {
    id: string;
    /** Shown in the metric switch, the summary and the data table. */
    label: string;
    /**
     * Usage at the end of each day. Index 0 is the start of the period and the last entry is today,
     * so a metric read on day 22 has 23 readings.
     */
    readings: number[];
    /**
     * Expected growth for the rest of the period: the weekday and weekend increase per day at
     * day 0, compounding `growth` per day, and the width of the likely range one day out.
     */
    pace: {
        weekday: number;
        weekend: number;
        growth: number;
        spread: number;
    };
    /** Plot range with a gridline every `step`. */
    axis: {
        min: number;
        max: number;
        step: number;
        label: (value: number) => string;
    };
    /** The range the budget line can be dragged across. The handle shows as many decimals as the step has. */
    budget: {
        min: number;
        max: number;
        step: number;
    };
    /** How usage reads: digits and the unit after the number, spaces included. */
    unit: {
        decimals: number;
        suffix: string;
    };
    /** Price per unit above the budget, in the block's currency, and the price as the customer sees it. */
    overage: {
        price: number;
        note: string;
    };
}
/** An alert threshold as a share of the budget, and whether it is switched on. */
export interface ForecastRule {
    share: number;
    on: boolean;
}
/** Days of the period as dates: day 1 is the period's first day. */
export interface Calendar {
    days: number;
    year: number;
    /** "Sep 26". */
    label: (day: number) => string;
    weekend: (day: number) => boolean;
}
export declare function calendarOf({ start, days }: ForecastPeriod): Calendar;
/** One value per day of the period. Index 0 is the start, `days` the close, `today` the last reading. */
export interface Projection {
    values: number[];
    /** The likely range. Equal to `values` up to today, then fanning out. */
    upper: number[];
    lower: number[];
    today: number;
    days: number;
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
export declare function project(metric: Metric, cal: Calendar): Projection;
/** Fractional day index where the series first reaches `threshold`; 0 if it starts there, null if never. */
export declare function crossing(series: number[], threshold: number): number | null;
/** The calendar day a crossing lands on: a reading counts at the end of its day. */
export declare const dayOf: (at: number) => number;
export declare function outlook(p: Projection, budget: number): Outlook;
export declare function ruleStatus(p: Projection, threshold: number): RuleStatus;
export declare function statusText(s: RuleStatus, cal: Calendar): string;
export declare const formatNumber: (m: Metric, v: number) => string;
export declare const formatValue: (m: Metric, v: number) => string;
export declare const formatRange: (m: Metric, lo: number, hi: number, sep: string) => string;
/** The unit as shown beside a figure, kept on the figure's line. */
export declare const unitLabel: (m: Metric) => string;
export declare function story(m: Metric, p: Projection, o: Outlook, cal: Calendar): {
    headline: string;
    detail: string;
};
/** Everything the block says about a metric at one budget. */
export declare function summarize(m: Metric, p: Projection, budget: number, cal: Calendar, currency: string): {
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
