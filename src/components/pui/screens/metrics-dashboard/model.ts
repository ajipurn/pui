import { GOALS, type Dim, type Goal, type Row, type Site } from "./metrics-dashboard-data";

/* ---------- Calendar ---------- */

/** Day 0 is Sat 16 May 2026; the last day, 179, is Wed 11 Nov 2026. */
export const LAST_DAY = 179;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A local-time date for a day index, the same calendar the labels and the CSV use. */
export const dateOf = (i: number) => new Date(2026, 4, 16 + i);
export const dayLabel = (i: number) => {
  const d = dateOf(i);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
};
export const weekdayLabel = (i: number) => `${WEEKDAYS[dateOf(i).getDay()]}, ${dayLabel(i)}`;
const indexOf = (y: number, m: number, d: number) => Math.round((new Date(y, m, d).getTime() - dateOf(0).getTime()) / 86400000);

/* ---------- Ranges ---------- */

export type RangeKey = "7d" | "30d" | "90d" | "mtd" | "lastMonth";
export type Metric = "visitors" | "pageviews" | "signups" | "bounce" | "duration";

/** Inclusive day indexes. */
export interface Span {
  a: number;
  b: number;
}

export type Period = { kind: "preset"; key: RangeKey } | { kind: "custom"; a: number; b: number };

export const RANGES: { key: RangeKey; label: string; short: string }[] = [
  { key: "7d", label: "Last 7 days", short: "7d" },
  { key: "30d", label: "Last 30 days", short: "30d" },
  { key: "90d", label: "Last 90 days", short: "90d" },
  { key: "mtd", label: "Month to date", short: "MTD" },
  { key: "lastMonth", label: "Last month", short: "Last mo" },
];

export function spanOf(period: Period): Span {
  if (period.kind === "custom") return { a: period.a, b: period.b };
  switch (period.key) {
    case "7d":
      return { a: LAST_DAY - 6, b: LAST_DAY };
    case "30d":
      return { a: LAST_DAY - 29, b: LAST_DAY };
    case "90d":
      return { a: LAST_DAY - 89, b: LAST_DAY };
    case "mtd":
      return { a: indexOf(2026, 10, 1), b: LAST_DAY };
    case "lastMonth":
      return { a: indexOf(2026, 9, 1), b: indexOf(2026, 9, 31) };
  }
}

export const spanText = (s: Span) => `${dayLabel(s.a)} to ${dayLabel(s.b)}`;
export const periodLabel = (p: Period) => (p.kind === "preset" ? RANGES.find((r) => r.key === p.key)!.label : spanText(p));
export const periodShort = (p: Period) => (p.kind === "preset" ? RANGES.find((r) => r.key === p.key)!.short : spanText(p));

/* ---------- Dimensions ---------- */

export interface Filter {
  dim: Dim;
  id: string;
}

export const DIMS: Record<Dim, { name: string; column: string; one: string; many: string; filter: string }> = {
  page: { name: "Page", column: "Page", one: "page", many: "pages", filter: "Page" },
  entry: { name: "Entry page", column: "Entry page", one: "entry page", many: "entry pages", filter: "Entry page" },
  source: { name: "Source", column: "Source", one: "referrer", many: "referrers", filter: "Source" },
  campaign: { name: "Campaign", column: "Campaign", one: "campaign", many: "campaigns", filter: "Campaign" },
  country: { name: "Country", column: "Country", one: "country", many: "countries", filter: "Country" },
  city: { name: "City", column: "City", one: "city", many: "cities", filter: "City" },
  device: { name: "Device", column: "Device", one: "device type", many: "device types", filter: "Device" },
  browser: { name: "Browser", column: "Browser", one: "browser", many: "browsers", filter: "Browser" },
  os: { name: "OS", column: "OS", one: "system", many: "systems", filter: "OS" },
};

/** The dimension each row's detail panel breaks down by. */
export const RELATED: Record<Dim, { dim: Dim; title: string }> = {
  page: { dim: "source", title: "Top sources" },
  entry: { dim: "source", title: "Top sources" },
  source: { dim: "page", title: "Top pages" },
  campaign: { dim: "page", title: "Top pages" },
  country: { dim: "city", title: "Top cities" },
  city: { dim: "source", title: "Top sources" },
  device: { dim: "source", title: "Top sources" },
  browser: { dim: "source", title: "Top sources" },
  os: { dim: "source", title: "Top sources" },
};

/** Filter popover order. */
export const FILTER_DIMS: Dim[] = ["page", "source", "campaign", "country", "device", "browser", "os"];

export const findRow = (site: Site, dim: Dim, id: string) => site.rows[dim].find((r) => r.id === id);

/* ---------- Aggregation ---------- */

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

interface Factors {
  visitors: number;
  signups: number;
  bounce: number;
}

/**
 * Filters OR within a dimension and AND across dimensions. A selection scales visitors by its rows' share and
 * shifts conversion and bounce by their rows; visit duration and the period-on-period trend stay the site's.
 */
function factorsFor(site: Site, filters: Filter[]): Factors {
  const f: Factors = { visitors: 1, signups: 1, bounce: 1 };
  const byDim = new Map<Dim, Row[]>();
  for (const flt of filters) {
    const row = findRow(site, flt.dim, flt.id);
    if (row) byDim.set(flt.dim, [...(byDim.get(flt.dim) ?? []), row]);
  }
  for (const [dim, rows] of byDim) {
    const sp = rows.reduce((s, r) => s + r.p, 0);
    const w = (pick: (r: Row) => number) => rows.reduce((s, r) => s + r.p * pick(r), 0) / sp;
    f.visitors *= dim === "page" || dim === "entry" ? Math.min(1, sp) : sp;
    f.signups *= w((r) => r.sf);
    f.bounce *= w((r) => r.bf);
  }
  return f;
}

function totalsOf(days: number[][]): Totals {
  const [v, pv, s, b, d] = days;
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const V = sum(v);
  const weighted = (a: number[]) => (V ? a.reduce((x, y, i) => x + y * v[i], 0) / V : 0);
  return { visitors: V, pageviews: sum(pv), signups: sum(s), bounce: weighted(b), duration: weighted(d) };
}

export function slice(site: Site, span: Span, filters: Filter[]): Slice {
  const f = factorsFor(site, filters);
  const n = span.b - span.a + 1;
  const take = (from: number) => {
    const scale = [f.visitors, f.visitors, f.visitors * f.signups, f.bounce, 1];
    return site.series.map((s, m) => {
      const out: number[] = [];
      for (let i = 0; i < n; i++) out.push((s[from + i] ?? s[0]) * scale[m]);
      return out;
    });
  };
  const cur = take(span.a);
  const prev = take(Math.max(0, span.a - n));
  return { span, cur, prev, now: totalsOf(cur), before: totalsOf(prev) };
}

/* ---------- Breakdown rows ---------- */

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

const PAGES_PER_VIEW = 1.34;

export function rowsFor(site: Site, dim: Dim, sl: Slice, filters: Filter[]): RowFigures[] {
  const T = sl.now;
  const P = sl.before;
  let rows = site.rows[dim];
  let norm = 1;
  const own = filters.filter((f) => f.dim === dim).map((f) => f.id);
  const countries = filters.filter((f) => f.dim === "country").map((f) => findRow(site, "country", f.id)?.code);
  if (own.length) rows = rows.filter((r) => own.includes(r.id));
  else if (dim === "city" && countries.length) rows = rows.filter((r) => countries.includes(r.code));
  if (own.length || (dim === "city" && countries.length)) norm = rows.reduce((s, r) => s + r.p, 0) || 1;
  const ratio = P.visitors ? T.visitors / P.visitors : 1;
  return rows
    .map((row) => {
      const visitors = (T.visitors * row.p) / norm;
      return {
        dim,
        row,
        key: `${dim}:${row.id}`,
        visitors,
        change: ratio * row.c - 1,
        pageviews: visitors * (dim === "page" ? PAGES_PER_VIEW : T.visitors ? T.pageviews / T.visitors : 0),
        bounce: T.bounce * row.bf + (row.bo ?? 0),
        duration: T.duration * row.df,
        signups: T.visitors ? ((visitors * T.signups) / T.visitors) * row.sf : 0,
        share: T.visitors ? visitors / T.visitors : 0,
      };
    })
    .sort((x, y) => y.visitors - x.visitors);
}

export interface GoalFigures {
  goal: Goal;
  key: string;
  uniques: number;
  total: number;
  conversion: number;
  change: number;
}

export function goalsFor(sl: Slice): GoalFigures[] {
  const T = sl.now;
  const P = sl.before;
  return GOALS.map((goal) => {
    const base = goal.basis === "signups" ? T.signups : T.visitors;
    const before = goal.basis === "signups" ? P.signups : P.visitors;
    const uniques = base * goal.factor;
    return {
      goal,
      key: `goal:${goal.id}`,
      uniques,
      total: uniques * goal.perVisitor,
      conversion: T.visitors ? uniques / T.visitors : 0,
      change: before ? base / before - 1 : 0,
    };
  });
}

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
export const metricIndex = (m: Metric) => METRICS.findIndex((x) => x.key === m);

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
  if (metric !== "bounce" && metric !== "duration") {
    const step = niceUp(hi / 3);
    return [0, step, 2 * step, 3 * step];
  }
  const lo = Math.min(...values);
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
  if (n <= 1) return [0];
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

const isoDay = (i: number) => dateOf(i).toISOString().slice(0, 10);

export function overviewCsv(sl: Slice) {
  const lines = ["date,visitors,pageviews,signups,bounce,duration"];
  sl.cur[0].forEach((_, i) => {
    const [v, pv, s, b, d] = sl.cur.map((m) => m[i]);
    lines.push([isoDay(sl.span.a + i), Math.round(v), Math.round(pv), Math.round(s), (Math.round(b * 10) / 10).toFixed(1), Math.round(d)].join(","));
  });
  return { name: isoDay(sl.span.a), text: lines.join("\n") };
}

export function rowsCsv(rows: RowFigures[], sl: Slice) {
  const esc = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const lines = ["name,visitors,change,pageviews,bounce,duration,signups"];
  for (const r of rows)
    lines.push([esc(r.row.label), Math.round(r.visitors), (r.change * 100).toFixed(1), Math.round(r.pageviews), r.bounce.toFixed(1), Math.round(r.duration), Math.round(r.signups)].join(","));
  return { name: isoDay(sl.span.a), text: lines.join("\n") };
}
