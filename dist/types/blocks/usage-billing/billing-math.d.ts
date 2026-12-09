import type { BillingPeriod, Meter, MeterUnit, Plan, SpendAlert } from "./billing-data";
type Tone = "ok" | "warning" | "critical";
/** "€1,184.80" with two decimals, or "€1,500" with none. */
export declare function money(value: number, currency: string, decimals?: 0 | 2): string;
/** The currency's symbol on its own, for the alert amount fields. */
export declare function currencySymbol(currency: string): string;
/** The currency's plural name, "euros", for the amount fields' labels. */
export declare function currencyName(currency: string): string;
/** "Sep 22" for an ISO date, read in UTC so the day never shifts with the viewer's zone. */
export declare function shortDate(iso: string): string;
/** The calendar date of a 1-based day in the period; day `days + 1` is the renewal. */
export declare function periodDate(period: BillingPeriod, day: number): string;
/** A meter quantity with its unit: "8.42M", "1.84 TB", "3,120 min", "18 seats". */
export declare function quantity(n: number, unit: MeterUnit): string;
export interface SpendModel {
    /** Running total for each elapsed day. */
    cumulative: number[];
    spent: number;
    /** Average of the last seven days, carried to the end of the period. */
    perDay: number;
    projected: number;
    /** Projected running total for any day of the period (actual up to today). */
    at: (day: number) => number;
}
export declare function spendModel(daily: number[], period: BillingPeriod): SpendModel;
/** First day the running total (actual, then projected) reaches `amount`, or null within the period. */
export declare function dayReaching(model: SpendModel, period: BillingPeriod, amount: number): number | null;
/** The chart's top: 10% headroom over everything drawn, rounded up to a half power of ten. */
export declare function niceMax(values: number[]): number;
/** Day ticks: every week when the plot is wide enough, every two weeks otherwise, always the last day. */
export declare function dayTicks(days: number, plotWidth: number): number[];
interface Pace {
    tone: "ok" | "warning";
    text: string;
}
/** The next alert the projection crosses, or that the period stays under every alert. */
export declare function pace(model: SpendModel, period: BillingPeriod, alerts: SpendAlert[], currency: string): Pace;
/** What an alert row says next to its amount: when it fired, or its share of the budget. */
export declare function alertStatus(model: SpendModel, period: BillingPeriod, amount: number, budget: number): {
    sent: true;
    label: string;
} | {
    sent: false;
    label: string;
};
/** The next alert amount: the 250 step above every alert and the spend so far, capped at the budget. */
export declare function nextAlertAmount(alerts: SpendAlert[], spent: number, budget: number): number;
export interface MeterView {
    meter: Meter;
    limit: number;
    projected: number;
    tone: Tone;
    usedLabel: string;
    limitLabel: string;
    note: string;
    valueText: string;
}
/** Seats do not grow with time; every other meter is carried to the end of the period. */
export declare function meterView(meter: Meter, limit: number, period: BillingPeriod): MeterView;
/** The upgrade card's lead: the meters it rescues, named the way a sentence would. */
export declare function offerLead(views: MeterView[], upgrade: Plan): string;
/** The upgrade card's list: the first three raised limits, then the plan's first perk. */
export declare function offerPerks(meters: Meter[], current: Record<string, number>, upgrade: Plan): string[];
interface Proration {
    daysLeft: number;
    charge: number;
    credit: number;
    due: number;
}
/** Today through the last day at the new price, less the unused time on the current plan. */
export declare function prorate(current: Plan, upgrade: Plan, period: BillingPeriod): Proration;
export {};
