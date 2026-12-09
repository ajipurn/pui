/**
 * Sample metering data for the usage forecast. Replace the readings with your own daily
 * usage and the pace with your forecasting model's output; budgets and alert rules are
 * local state in the block, so persist them to your billing settings.
 */
export type MetricId = "calls" | "storage" | "seats";
export interface Metric {
    id: MetricId;
    label: string;
    /** Usage at the end of each day. Index 0 is the start of the period, the last entry is today. */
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
    /** The handle shows as many decimals as the step has. */
    budget: {
        initial: number;
        min: number;
        max: number;
        step: number;
    };
    /** How usage reads: digits and the unit after the number, spaces included. */
    unit: {
        decimals: number;
        suffix: string;
    };
    /** Dollars per unit above the budget, and the price as the customer sees it. */
    overage: {
        price: number;
        note: string;
    };
}
/** The billing period: September 2026, read on the 22nd. */
export declare const PERIOD: {
    year: number;
    month: number;
    monthLabel: string;
    days: number;
    today: number;
};
export declare const ACCOUNT = "Northwind Labs \u00B7 Scale plan \u00B7 Renews Oct 1";
/** Alert thresholds as a share of the budget, and which start switched on. */
export declare const RULES: {
    share: number;
    on: boolean;
}[];
export declare const METRICS: Metric[];
