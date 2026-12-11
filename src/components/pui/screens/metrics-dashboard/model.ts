import type { ReactNode } from "react";

/* ---------- The data an app supplies ---------- */

/** The five KPIs along the top of the overview. Bounce rate is a percentage (41.9), visit duration is in seconds. */
export type Metric = "visitors" | "pageviews" | "signups" | "bounce" | "duration";

/** A breakdown dimension. Entry pages, campaigns, cities, browsers and systems are tabs beside pages, sources, countries and devices. */
export type Dim = "page" | "entry" | "source" | "campaign" | "country" | "city" | "device" | "browser" | "os";

/** The date menu's presets. */
export type RangeKey = "7d" | "30d" | "90d" | "mtd" | "lastMonth";

/** A preset, or inclusive ISO dates (`2026-11-03`) from a zoom on the chart or a saved view. */
export type Range = RangeKey | { from: string; to: string };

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
  rows: { id: string; label: string; value: number }[];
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

/* ---------- Calendar ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** An ISO date as a local-time date, so labels never shift a day across time zones. */
const dateOf = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const pad = (n: number) => String(n).padStart(2, "0");
export const addDays = (iso: string, n: number) => {
  const d = dateOf(iso);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
export const dayLabel = (iso: string) => {
  const d = dateOf(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
};
export const weekdayLabel = (iso: string) => `${WEEKDAYS[dateOf(iso).getDay()]}, ${dayLabel(iso)}`;
export const spanText = (from: string, to: string) => `${dayLabel(from)} to ${dayLabel(to)}`;

/* ---------- Ranges ---------- */

export const RANGES: { key: RangeKey; label: string; short: string }[] = [
  { key: "7d", label: "Last 7 days", short: "7d" },
  { key: "30d", label: "Last 30 days", short: "30d" },
  { key: "90d", label: "Last 90 days", short: "90d" },
  { key: "mtd", label: "Month to date", short: "MTD" },
  { key: "lastMonth", label: "Last month", short: "Last mo" },
];

const preset = (key: RangeKey) => RANGES.find((r) => r.key === key)!;
export const rangeLabel = (r: Range) => (typeof r === "string" ? preset(r).label : spanText(r.from, r.to));
export const rangeShort = (r: Range) => (typeof r === "string" ? preset(r).short : spanText(r.from, r.to));
/** One string per range, for equality and keys. */
export const rangeKey = (r: Range) => (typeof r === "string" ? r : `${r.from}/${r.to}`);

/* ---------- Dimensions and filters ---------- */

export const DIMS: Record<Dim, { name: string; column: string; one: string; many: string; filter: string; top: string }> = {
  page: { name: "Page", column: "Page", one: "page", many: "pages", filter: "Page", top: "Top pages" },
  entry: { name: "Entry page", column: "Entry page", one: "entry page", many: "entry pages", filter: "Entry page", top: "Top entry pages" },
  source: { name: "Source", column: "Source", one: "referrer", many: "referrers", filter: "Source", top: "Top sources" },
  campaign: { name: "Campaign", column: "Campaign", one: "campaign", many: "campaigns", filter: "Campaign", top: "Top campaigns" },
  country: { name: "Country", column: "Country", one: "country", many: "countries", filter: "Country", top: "Top countries" },
  city: { name: "City", column: "City", one: "city", many: "cities", filter: "City", top: "Top cities" },
  device: { name: "Device", column: "Device", one: "device type", many: "device types", filter: "Device", top: "Top devices" },
  browser: { name: "Browser", column: "Browser", one: "browser", many: "browsers", filter: "Browser", top: "Top browsers" },
  os: { name: "OS", column: "OS", one: "system", many: "systems", filter: "OS", top: "Top systems" },
};

/** Filter popover order. */
export const FILTER_DIMS: Dim[] = ["page", "source", "campaign", "country", "device", "browser", "os"];

export const filterKey = (f: Pick<Filter, "dim" | "id">) => `${f.dim}:${f.id}`;
const filtersKey = (fs: Filter[]) => fs.map(filterKey).sort().join(",");
export const sameView = (v: SavedView, range: Range, filters: Filter[]) => rangeKey(v.range) === rangeKey(range) && filtersKey(v.filters) === filtersKey(filters);

/* ---------- Formatting ---------- */

const intFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
export const fmtInt = (v: number) => intFmt.format(Math.round(v));
export const fmtPct1 = (v: number) => `${(Math.round(v * 10) / 10).toFixed(1)}%`;
export const fmtDuration = (s: number) => {
  const t = Math.round(s);
  return t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${String(t % 60).padStart(2, "0")}s`;
};
/** A row's share: whole percent from 10%, one decimal below. */
export const fmtShare = (share: number) => {
  const pct = share * 100;
  return pct >= 9.95 ? `${Math.round(pct)}` : (Math.round(pct * 10) / 10).toFixed(1);
};

export function fmtMetric(metric: Metric, v: number) {
  if (metric === "bounce") return fmtPct1(v);
  if (metric === "duration") return fmtDuration(v);
  return fmtInt(v);
}

export const METRICS: { key: Metric; label: string }[] = [
  { key: "visitors", label: "Visitors" },
  { key: "pageviews", label: "Page views" },
  { key: "signups", label: "Signups" },
  { key: "bounce", label: "Bounce rate" },
  { key: "duration", label: "Visit duration" },
];

/** Counts compare as a ratio; rates and durations do not. */
export const isCount = (m: Metric) => m !== "bounce" && m !== "duration";

export interface Delta {
  /** Rounded magnitude as shown, e.g. "21.6%" or "1.0 pts". */
  text: string;
  up: boolean;
  good: boolean;
}

export function deltaOf(metric: Metric, now: number, before: number): Delta {
  if (metric === "bounce") {
    const d = now - before;
    return { text: `${Math.abs(Math.round(d * 10) / 10).toFixed(1)} pts`, up: d >= 0, good: d < 0 };
  }
  const d = before ? now / before - 1 : 0;
  return { text: fmtPct1(Math.abs(d * 100)), up: d >= 0, good: d >= 0 };
}

export const changeDelta = (d: number): Delta => ({ text: fmtPct1(Math.abs(d * 100)), up: d >= 0, good: d >= 0 });

/* ---------- Chart scales ---------- */

const NICE = [1, 2, 2.5, 5, 10];
function niceUp(v: number, steps = NICE, slack = 0) {
  if (v <= 0) return 1;
  const e = 10 ** Math.floor(Math.log10(v));
  for (const n of steps) if (n * e >= v * (1 - slack)) return n * e;
  return 10 * e;
}

/**
 * Four gridlines. Counts start at zero with the top just above the busiest day. Rates and durations take a step
 * from their spread and start well below the lowest day, so a high day can run past the top line.
 */
export function yTicks(metric: Metric, values: number[]): number[] {
  const hi = Math.max(...values, 0);
  if (isCount(metric)) {
    const step = niceUp(hi / 3);
    return [0, step, 2 * step, 3 * step];
  }
  const lo = values.length ? Math.min(...values) : 0;
  const spread = Math.max(hi - lo, metric === "duration" ? 1 : 0.1);
  const step = niceUp(spread / 1.5, [1, 2, 5, 10], 0.02);
  const base = Math.max(0, Math.floor((lo - 0.85 * spread) / step) * step);
  return [0, 1, 2, 3].map((k) => base + k * step);
}

export function fmtTick(metric: Metric, v: number) {
  if (metric === "bounce") return `${Number(v.toFixed(1))}%`;
  if (metric === "duration") return fmtDuration(v);
  if (v >= 1000) return `${Number((v / 1000).toFixed(1))}K`;
  return `${Number(v.toFixed(1))}`;
}

/** Day labels: about seven (fewer on a narrow chart), always the first and last day. */
export function xTicks(n: number, most = 7): number[] {
  if (n <= 1) return n ? [0] : [];
  const step = Math.max(1, Math.ceil(n / Math.max(2, most)));
  const out: number[] = [];
  for (let i = 0; i < n - 1; i += step) if (n - 1 - i >= step / 2 || i === 0) out.push(i);
  out.push(n - 1);
  return out;
}

/** Monotone cubic interpolation (Fritsch–Carlson), the same curve as d3's curveMonotoneX. */
export function monotonePath(xs: number[], ys: number[]): string {
  const n = xs.length;
  if (!n) return "";
  const f = (v: number) => v.toFixed(1);
  if (n === 1) return `M${f(xs[0])} ${f(ys[0])}`;
  const sign = (v: number) => (v < 0 ? -1 : 1);
  const slope2 = (i: number, t: number) => {
    const h = xs[i + 1] - xs[i];
    return h ? ((3 * (ys[i + 1] - ys[i])) / h - t) / 2 : t;
  };
  const slope3 = (i: number) => {
    const h0 = xs[i] - xs[i - 1];
    const h1 = xs[i + 1] - xs[i];
    const s0 = (ys[i] - ys[i - 1]) / (h0 || (h1 < 0 ? -0 : 0));
    const s1 = (ys[i + 1] - ys[i]) / (h1 || (h0 < 0 ? -0 : 0));
    const p = (s0 * h1 + s1 * h0) / (h0 + h1);
    return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  };
  const t: number[] = new Array(n);
  if (n === 2) {
    t[0] = t[1] = (ys[1] - ys[0]) / (xs[1] - xs[0]);
  } else {
    for (let i = 1; i < n - 1; i++) t[i] = slope3(i);
    t[0] = slope2(0, t[1]);
    t[n - 1] = (() => {
      const h = xs[n - 1] - xs[n - 2];
      return h ? ((3 * (ys[n - 1] - ys[n - 2])) / h - t[n - 2]) / 2 : t[n - 2];
    })();
  }
  let d = `M${f(xs[0])} ${f(ys[0])}`;
  for (let i = 0; i < n - 1; i++) {
    const dx = (xs[i + 1] - xs[i]) / 3;
    d += ` C${f(xs[i] + dx)} ${f(ys[i] + dx * t[i])} ${f(xs[i + 1] - dx)} ${f(ys[i + 1] - dx * t[i + 1])} ${f(xs[i + 1])} ${f(ys[i + 1])}`;
  }
  return d;
}

/* ---------- CSV ---------- */

export function overviewCsv(data: MetricsData) {
  const m = data.metrics;
  const lines = ["date,visitors,pageviews,signups,bounce,duration"];
  m.visitors.daily.forEach((v, i) => {
    lines.push(
      [addDays(data.from, i), Math.round(v), Math.round(m.pageviews.daily[i]), Math.round(m.signups.daily[i]), (Math.round(m.bounce.daily[i] * 10) / 10).toFixed(1), Math.round(m.duration.daily[i])].join(","),
    );
  });
  return lines.join("\n");
}

export function rowsCsv(rows: BreakdownRow[]) {
  const esc = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const lines = ["name,visitors,change,pageviews,bounce,duration,signups"];
  for (const r of rows)
    lines.push([esc(r.label), Math.round(r.visitors), (r.change * 100).toFixed(1), Math.round(r.pageviews), r.bounce.toFixed(1), Math.round(r.duration), Math.round(r.signups)].join(","));
  return lines.join("\n");
}
