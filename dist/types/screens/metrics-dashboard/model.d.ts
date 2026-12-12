import type { ReactNode } from "react";
/** The five KPIs along the top of the overview. Bounce rate is a percentage (41.9), visit duration is in seconds. */
export type Metric = "visitors" | "pageviews" | "signups" | "bounce" | "duration";
/** A breakdown dimension. Entry pages, campaigns, cities, browsers and systems are tabs beside pages, sources, countries and devices. */
export type Dim = "page" | "entry" | "source" | "campaign" | "country" | "city" | "device" | "browser" | "os";
/** The date menu's presets. */
export type RangeKey = "7d" | "30d" | "90d" | "mtd" | "lastMonth";
/** A preset, or inclusive ISO dates (`2026-11-03`) from a zoom on the chart or a saved view. */
export type Range = RangeKey | {
    from: string;
    to: string;
};
/** The page the sidebar's navigation shows. */
export type Section = "overview" | "pages" | "sources" | "locations" | "devices" | "goals";
/** A site in the workspace menu. */
export interface Site {
    id: string;
    /** Shown in the sidebar, the breadcrumb and export file names, for example `halden.io`. */
    name: string;
    /** A second line in the workspace menu, for example `Marketing site`. */
    detail?: string;
    /** The site's mark, 22px square. Defaults to a pie mark. */
    logo?: ReactNode;
}
/** The signed-in person at the foot of the sidebar. */
export interface MetricsUser {
    name: string;
    email: string;
    /** Image URL. */
    avatar?: string;
}
/** Filters OR within a dimension and AND across dimensions; the app applies them to the data it passes. */
export interface Filter {
    dim: Dim;
    id: string;
    /** What the filter chip shows, for example `Germany`. */
    label: string;
}
/** One KPI for the selected range and the period of the same length just before it. */
export interface MetricSeries {
    total: number;
    previousTotal: number;
    /** One value per day of the range, from `MetricsData.from`. */
    daily: number[];
    /** One value per day of the previous period, for Compare. */
    previousDaily: number[];
}
/** The detail panel's breakdown of a row by another dimension, for example a page's top sources. */
export interface Related {
    dim: Dim;
    rows: {
        id: string;
        label: string;
        value: number;
    }[];
}
/** One row of a breakdown: a page, a source, a country. */
export interface BreakdownRow {
    id: string;
    label: string;
    /** A country code shown before the label, for countries and cities. */
    code?: string;
    /** When set, the detail panel offers Copy URL. */
    url?: string;
    visitors: number;
    /** Change in visitors on the previous period, as a fraction: 0.12 is up 12%. */
    change: number;
    pageviews: number;
    /** Percent. */
    bounce: number;
    /** Seconds per visit. */
    duration: number;
    signups: number;
    /** Visitors per day across the range, for the detail panel's sparkline. */
    daily?: number[];
    related?: Related;
}
/** A conversion goal. */
export interface Goal {
    id: string;
    name: string;
    /** A lower-case phrase: the card shows it capitalised, the detail panel after "Goal, ". */
    detail: string;
    /** The event name Copy event name copies. */
    event: string;
    /** Visitors who completed the goal. */
    uniques: number;
    /** Completions, counting repeats. */
    total: number;
    /** Change in uniques on the previous period, as a fraction. */
    change: number;
    daily?: number[];
    related?: Related;
}
/** A value the Filter popover offers. */
export type FilterOption = Pick<BreakdownRow, "id" | "label" | "code">;
/** Everything the screen shows for the selected site, range and filters. */
export interface MetricsData {
    /** The first day of the range as an ISO date. Every daily series starts here. */
    from: string;
    metrics: Record<Metric, MetricSeries>;
    /** Every row the tables list, per dimension, with the filters applied. */
    breakdowns: Record<Dim, BreakdownRow[]>;
    goals: Goal[];
    /** What the Filter popover offers per dimension. Defaults to the rows of `breakdowns`. */
    filterOptions?: Partial<Record<Dim, FilterOption[]>>;
}
/** A saved range and set of filters in the sidebar. */
export interface SavedView {
    id: string;
    label: string;
    range: Range;
    filters: Filter[];
}
/** The sidebar's Online now card. */
export interface Realtime {
    online: number;
    /** The last 30 minutes, oldest first, each from 0 to 1 of the card's height. */
    perMinute: number[];
}
/** A checkbox in the account menu. */
export interface AccountOption {
    id: string;
    label: string;
    icon?: ReactNode;
    checked: boolean;
}
/** What Export hands the app: the page as CSV, ready to download or to send elsewhere. */
export interface MetricsExport {
    section: Section;
    site: Site;
    range: Range;
    filters: Filter[];
    filename: string;
    csv: string;
}
export declare const addDays: (iso: string, n: number) => string;
export declare const dayLabel: (iso: string) => string;
export declare const weekdayLabel: (iso: string) => string;
export declare const spanText: (from: string, to: string) => string;
export declare const RANGES: {
    key: RangeKey;
    label: string;
    short: string;
}[];
export declare const rangeLabel: (r: Range) => string;
export declare const rangeShort: (r: Range) => string;
/** One string per range, for equality and keys. */
export declare const rangeKey: (r: Range) => string;
export declare const DIMS: Record<Dim, {
    name: string;
    column: string;
    one: string;
    many: string;
    filter: string;
    top: string;
}>;
/** Filter popover order. */
export declare const FILTER_DIMS: Dim[];
export declare const filterKey: (f: Pick<Filter, "dim" | "id">) => string;
export declare const sameView: (v: SavedView, range: Range, filters: Filter[]) => boolean;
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
/** Counts compare as a ratio; rates and durations do not. */
export declare const isCount: (m: Metric) => m is "visitors" | "pageviews" | "signups";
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
export declare function overviewCsv(data: MetricsData): string;
export declare function rowsCsv(rows: BreakdownRow[]): string;
