import { PERIOD, type Metric } from "./usage-data";

/** One value per day of the period. Index 0 is the start, `PERIOD.days` the close. */
export interface Projection {
  values: number[];
  /** The likely range. Equal to `values` up to today, then fanning out. */
  upper: number[];
  lower: number[];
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

const isWeekend = (day: number) => {
  const d = new Date(PERIOD.year, PERIOD.month, day).getDay();
  return d === 0 || d === 6;
};

export function project(metric: Metric): Projection {
  const { readings, pace } = metric;
  const today = readings.length - 1;
  const values = readings.slice();
  const upper = readings.slice();
  const lower = readings.slice();
  for (let day = today + 1; day <= PERIOD.days; day++) {
    const step = (isWeekend(day) ? pace.weekend : pace.weekday) * (1 + pace.growth) ** day;
    values[day] = values[day - 1] + step;
    const ahead = day - today;
    const spread = pace.spread * (FAN * Math.sqrt(ahead) + ahead);
    upper[day] = values[day] + spread;
    lower[day] = values[day] - spread * DOWNSIDE;
  }
  return { values, upper, lower };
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

export const dateLabel = (day: number) => `${PERIOD.monthLabel} ${day}`;

export function outlook(p: Projection, budget: number): Outlook {
  const at = crossing(p.values, budget);
  const last = p.values[PERIOD.days];
  const early = crossing(p.upper, budget);
  if (at === null) {
    return { kind: "under", share: Math.round((last / budget) * 100), early: early === null ? null : dayOf(early) };
  }
  if (at <= PERIOD.today) {
    return { kind: "passed", day: dayOf(at), over: Math.round((p.values[PERIOD.today] / budget) * 100 - 100) };
  }
  const late = crossing(p.lower, budget);
  return { kind: "reach", day: dayOf(at), early: dayOf(early ?? at), late: late === null ? null : dayOf(late) };
}

export function ruleStatus(p: Projection, threshold: number): RuleStatus {
  const at = crossing(p.values, threshold);
  if (at === null) return { kind: "never" };
  if (at === 0) return { kind: "since" };
  return at <= PERIOD.today ? { kind: "reached", day: dayOf(at) } : { kind: "expected", day: dayOf(at) };
}

export function statusText(s: RuleStatus) {
  switch (s.kind) {
    case "since":
      return `Since ${dateLabel(1)}`;
    case "reached":
      return `Reached ${dateLabel(s.day)}`;
    case "expected":
      return `Expected ${dateLabel(s.day)}`;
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
export const formatMoney = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

export function story(m: Metric, p: Projection, o: Outlook) {
  const last = formatValue(m, p.values[PERIOD.days]);
  const close = dateLabel(PERIOD.days);
  switch (o.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${dateLabel(o.day)}`,
        detail: `Usage is ${o.over === 0 ? "at the budget" : `${o.over}% over`} today and heading for ${last} by ${close}.`,
      };
    case "reach": {
      const left = PERIOD.days - o.day;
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
export function summarize(m: Metric, p: Projection, budget: number) {
  const o = outlook(p, budget);
  const { headline, detail } = story(m, p, o);
  const now = p.values[PERIOD.today];
  const last = p.values[PERIOD.days];
  const cost = Math.max(0, last - budget) * m.overage.price;
  return {
    outlook: o,
    headline,
    detail,
    live: `${m.label}: ${headline}. ${detail}`,
    label: `${m.label} this billing period: ${formatValue(m, now)} used through ${dateLabel(PERIOD.today)}, forecast ${formatValue(m, last)} by ${dateLabel(PERIOD.days)} against a ${formatValue(m, budget)} budget. ${headline}.`,
    usedShare: Math.round((now / budget) * 100),
    cost,
    costLabel: formatMoney(cost),
    costNote: cost > 0 ? m.overage.note : "Within budget",
  };
}
