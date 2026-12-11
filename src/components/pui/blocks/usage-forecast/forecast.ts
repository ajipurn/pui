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
  pace: { weekday: number; weekend: number; growth: number; spread: number };
  /** Plot range with a gridline every `step`. */
  axis: { min: number; max: number; step: number; label: (value: number) => string };
  /** The range the budget line can be dragged across. The handle shows as many decimals as the step has. */
  budget: { min: number; max: number; step: number };
  /** How usage reads: digits and the unit after the number, spaces included. */
  unit: { decimals: number; suffix: string };
  /** Price per unit above the budget, in the block's currency, and the price as the customer sees it. */
  overage: { price: number; note: string };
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

const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export function calendarOf({ start, days }: ForecastPeriod): Calendar {
  const first = new Date(`${start}T00:00:00Z`);
  const date = (day: number) => new Date(first.getTime() + (day - 1) * 86_400_000);
  return {
    days,
    year: first.getUTCFullYear(),
    label: (day) => dayFormat.format(date(day)),
    weekend: (day) => {
      const weekday = date(day).getUTCDay();
      return weekday === 0 || weekday === 6;
    },
  };
}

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
export type Outlook =
  | { kind: "passed"; day: number; over: number }
  | { kind: "reach"; day: number; early: number; late: number | null }
  | { kind: "under"; share: number; early: number | null };

export type RuleStatus =
  | { kind: "since" }
  | { kind: "reached"; day: number }
  | { kind: "expected"; day: number }
  | { kind: "never" };

// The likely range grows with the square root of the days ahead plus a drift term, and
// leans upward: usage overshoots more often than it falls short.
const FAN = 2.85;
const DOWNSIDE = 0.708;

export function project(metric: Metric, cal: Calendar): Projection {
  const { readings, pace } = metric;
  const today = readings.length - 1;
  const values = readings.slice();
  const upper = readings.slice();
  const lower = readings.slice();
  for (let day = today + 1; day <= cal.days; day++) {
    const step = (cal.weekend(day) ? pace.weekend : pace.weekday) * (1 + pace.growth) ** day;
    values[day] = values[day - 1] + step;
    const ahead = day - today;
    const spread = pace.spread * (FAN * Math.sqrt(ahead) + ahead);
    upper[day] = values[day] + spread;
    lower[day] = values[day] - spread * DOWNSIDE;
  }
  return { values, upper, lower, today, days: cal.days };
}

/** Fractional day index where the series first reaches `threshold`; 0 if it starts there, null if never. */
export function crossing(series: number[], threshold: number): number | null {
  if (series[0] >= threshold) return 0;
  for (let i = 1; i < series.length; i++) {
    if (series[i] >= threshold) {
      const a = series[i - 1];
      return i - 1 + (threshold - a) / (series[i] - a);
    }
  }
  return null;
}

/** The calendar day a crossing lands on: a reading counts at the end of its day. */
export const dayOf = (at: number) => Math.max(1, Math.ceil(at));

export function outlook(p: Projection, budget: number): Outlook {
  const at = crossing(p.values, budget);
  const last = p.values[p.days];
  const early = crossing(p.upper, budget);
  if (at === null) {
    return { kind: "under", share: Math.round((last / budget) * 100), early: early === null ? null : dayOf(early) };
  }
  if (at <= p.today) {
    return { kind: "passed", day: dayOf(at), over: Math.round((p.values[p.today] / budget) * 100 - 100) };
  }
  const late = crossing(p.lower, budget);
  return { kind: "reach", day: dayOf(at), early: dayOf(early ?? at), late: late === null ? null : dayOf(late) };
}

export function ruleStatus(p: Projection, threshold: number): RuleStatus {
  const at = crossing(p.values, threshold);
  if (at === null) return { kind: "never" };
  if (at === 0) return { kind: "since" };
  return at <= p.today ? { kind: "reached", day: dayOf(at) } : { kind: "expected", day: dayOf(at) };
}

export function statusText(s: RuleStatus, cal: Calendar) {
  switch (s.kind) {
    case "since":
      return `Since ${cal.label(1)}`;
    case "reached":
      return `Reached ${cal.label(s.day)}`;
    case "expected":
      return `Expected ${cal.label(s.day)}`;
    case "never":
      return "Not expected";
  }
}

export const formatNumber = (m: Metric, v: number) => v.toFixed(m.unit.decimals);
export const formatValue = (m: Metric, v: number) => formatNumber(m, v) + m.unit.suffix;
export const formatRange = (m: Metric, lo: number, hi: number, sep: string) =>
  `${formatNumber(m, lo)}${sep}${formatValue(m, hi)}`;
/** The unit as shown beside a figure, kept on the figure's line. */
export const unitLabel = (m: Metric) => m.unit.suffix.replace(" ", "\u00a0");

const moneyFormats = new Map<string, Intl.NumberFormat>();
/** "$1,449": whole units of the currency. */
export function formatMoney(v: number, currency: string) {
  let f = moneyFormats.get(currency);
  if (!f) {
    f = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
    moneyFormats.set(currency, f);
  }
  return f.format(v);
}

export function story(m: Metric, p: Projection, o: Outlook, cal: Calendar) {
  const dateLabel = cal.label;
  const last = formatValue(m, p.values[p.days]);
  const close = dateLabel(p.days);
  switch (o.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${dateLabel(o.day)}`,
        detail: `Usage is ${o.over === 0 ? "at the budget" : `${o.over}% over`} today and heading for ${last} by ${close}.`,
      };
    case "reach": {
      const left = p.days - o.day;
      const lead =
        left === 0 ? "On the last day of the period" : `${left} day${left === 1 ? "" : "s"} before the period closes`;
      const range =
        o.late !== null
          ? o.late === o.early
            ? ""
            : `, likely between ${dateLabel(o.early)} and ${dateLabel(o.late)}`
          : o.early < o.day
            ? `, as early as ${dateLabel(o.early)}`
            : "";
      return { headline: `At this pace you reach the budget on ${dateLabel(o.day)}`, detail: `${lead}${range}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${last} by ${close}, ${o.share}% of budget.${
          o.early === null ? "" : ` A busy week could cross it on ${dateLabel(o.early)}.`
        }`,
      };
  }
}

/** Everything the block says about a metric at one budget. */
export function summarize(m: Metric, p: Projection, budget: number, cal: Calendar, currency: string) {
  const o = outlook(p, budget);
  const { headline, detail } = story(m, p, o, cal);
  const now = p.values[p.today];
  const last = p.values[p.days];
  const cost = Math.max(0, last - budget) * m.overage.price;
  return {
    outlook: o,
    headline,
    detail,
    live: `${m.label}: ${headline}. ${detail}`,
    label: `${m.label} this billing period: ${formatValue(m, now)} used through ${cal.label(p.today)}, forecast ${formatValue(m, last)} by ${cal.label(p.days)} against a ${formatValue(m, budget)} budget. ${headline}.`,
    usedShare: Math.round((now / budget) * 100),
    cost,
    costLabel: formatMoney(cost, currency),
    costNote: cost > 0 ? m.overage.note : "Within budget",
  };
}
