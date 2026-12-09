import type { BillingPeriod, Meter, MeterUnit, Plan, SpendAlert } from "./billing-data";

type Tone = "ok" | "warning" | "critical";

/* ---------- Formatting ---------- */

const moneyFormats = new Map<string, Intl.NumberFormat>();

/** "€1,184.80" with two decimals, or "€1,500" with none. */
export function money(value: number, currency: string, decimals: 0 | 2 = 2) {
  const key = `${currency}:${decimals}`;
  let f = moneyFormats.get(key);
  if (!f) {
    f = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    moneyFormats.set(key, f);
  }
  return f.format(value);
}

/** The currency's symbol on its own, for the alert amount fields. */
export function currencySymbol(currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).formatToParts(0).find((p) => p.type === "currency")?.value ?? currency;
}

/** The currency's plural name, "euros", for the amount fields' labels. */
export function currencyName(currency: string) {
  const parts = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "name" }).formatToParts(2);
  return parts.find((p) => p.type === "currency")?.value ?? currency;
}

const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** "Sep 22" for an ISO date, read in UTC so the day never shifts with the viewer's zone. */
export function shortDate(iso: string) {
  return dayFormat.format(new Date(`${iso}T00:00:00Z`));
}

/** The calendar date of a 1-based day in the period; day `days + 1` is the renewal. */
export function periodDate(period: BillingPeriod, day: number) {
  const d = new Date(`${period.start}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + day - 1);
  return dayFormat.format(d);
}

const trim = (n: number, digits: number) => String(+n.toFixed(digits));

/** "8.42M", "10.53M", "950K": counts of requests and invocations. */
function compact(n: number) {
  if (n >= 1e6) return `${trim(n / 1e6, 2)}M`;
  if (n >= 1e3) return `${trim(n / 1e3, 1)}K`;
  return String(Math.round(n));
}

const grouped = (n: number) => Math.round(n).toLocaleString("en-US");

/** A meter quantity with its unit: "8.42M", "1.84 TB", "3,120 min", "18 seats". */
export function quantity(n: number, unit: MeterUnit) {
  switch (unit) {
    case "requests":
    case "invocations":
      return compact(n);
    case "gigabytes":
      return n >= 1000 ? `${trim(n / 1000, 2)} TB` : `${trim(n, 1)} GB`;
    case "minutes":
      return `${grouped(n)} min`;
    case "seats":
      return `${grouped(n)} ${Math.round(n) === 1 ? "seat" : "seats"}`;
  }
}

/** "API requests" keeps its acronym, "Build minutes" becomes "build minutes". */
function inSentence(name: string) {
  const first = name.split(" ")[0];
  return first === first.toUpperCase() ? name : name[0].toLowerCase() + name.slice(1);
}

/** A plan limit as a perk line: "25M API requests", "5 TB bandwidth", "12,000 build minutes". */
function limitPerk(meter: Meter, limit: number) {
  switch (meter.unit) {
    case "requests":
    case "invocations":
      return `${compact(limit)} ${inSentence(meter.name)}`;
    case "gigabytes":
      return `${quantity(limit, "gigabytes")} ${inSentence(meter.name)}`;
    case "minutes":
      return `${grouped(limit)} ${inSentence(meter.name)}`;
    case "seats":
      return quantity(limit, "seats");
  }
}

const list = new Intl.ListFormat("en", { type: "conjunction" });

/* ---------- Spend ---------- */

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

export function spendModel(daily: number[], period: BillingPeriod): SpendModel {
  const cumulative: number[] = [];
  daily.reduce((sum, v, i) => (cumulative[i] = Math.round((sum + v) * 100) / 100), 0);
  const today = daily.length;
  const spent = cumulative[today - 1] ?? 0;
  const recent = daily.slice(-7);
  const perDay = recent.length ? recent.reduce((a, b) => a + b, 0) / recent.length : 0;
  const at = (day: number) => (day <= today ? (cumulative[day - 1] ?? 0) : spent + perDay * (day - today));
  return { cumulative, spent, perDay, projected: at(period.days), at };
}

/** First day the running total (actual, then projected) reaches `amount`, or null within the period. */
export function dayReaching(model: SpendModel, period: BillingPeriod, amount: number) {
  for (let day = 1; day <= period.days; day++) if (model.at(day) >= amount) return day;
  return null;
}

/** The chart's top: 10% headroom over everything drawn, rounded up to a half power of ten. */
export function niceMax(values: number[]) {
  const top = Math.max(1, ...values) * 1.1;
  const step = 10 ** Math.floor(Math.log10(top)) / 2;
  return Math.ceil(top / step) * step;
}

/** Day ticks: every week when the plot is wide enough, every two weeks otherwise, always the last day. */
export function dayTicks(days: number, plotWidth: number) {
  const step = plotWidth >= 360 ? 7 : 14;
  const ticks: number[] = [];
  for (let d = 1; d <= days - step / 2; d += step) ticks.push(d);
  ticks.push(days);
  return ticks;
}

interface Pace {
  tone: "ok" | "warning";
  text: string;
}

/** The next alert the projection crosses, or that the period stays under every alert. */
export function pace(model: SpendModel, period: BillingPeriod, alerts: SpendAlert[], currency: string): Pace {
  const next = alerts
    .filter((a) => a.amount > model.spent)
    .sort((a, b) => a.amount - b.amount)
    .map((a) => ({ a, day: dayReaching(model, period, a.amount) }))
    .find((x) => x.day !== null);
  if (!next) return { tone: "ok", text: "On pace to stay under every alert" };
  return { tone: "warning", text: `On pace to reach your ${money(next.a.amount, currency, 0)} alert around ${periodDate(period, next.day!)}` };
}

/** What an alert row says next to its amount: when it fired, or its share of the budget. */
export function alertStatus(model: SpendModel, period: BillingPeriod, amount: number, budget: number) {
  if (amount <= model.spent) {
    const day = dayReaching(model, period, amount);
    return { sent: true as const, label: day ? periodDate(period, day) : "" };
  }
  return { sent: false as const, label: `${Math.round((amount / budget) * 100)}%` };
}

/** The next alert amount: the 250 step above every alert and the spend so far, capped at the budget. */
export function nextAlertAmount(alerts: SpendAlert[], spent: number, budget: number) {
  const floor = Math.max(spent, ...alerts.map((a) => a.amount));
  return Math.min(budget, (Math.floor(floor / 250) + 1) * 250);
}

/* ---------- Meters ---------- */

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
export function meterView(meter: Meter, limit: number, period: BillingPeriod): MeterView {
  const linear = meter.unit !== "seats";
  const projected = linear ? (meter.used * period.days) / period.today : meter.used;
  const tone: Tone = meter.used >= limit * 0.9 ? "critical" : projected > limit ? "warning" : "ok";
  const usedLabel = quantity(meter.used, meter.unit);
  const limitLabel = quantity(limit, meter.unit);
  let note: string;
  if (linear) {
    const over = projected > limit ? `, ${Math.round((projected / limit - 1) * 100)}% over` : "";
    note = `Projected ${quantity(projected, meter.unit)}${over}`;
  } else {
    const left = `${quantity(Math.max(0, limit - meter.used), meter.unit)} left`;
    note = tone === "critical" ? `Near limit. ${left}` : left;
  }
  const suffix = tone === "critical" ? ", near the limit" : tone === "warning" ? ", projected over" : "";
  return { meter, limit, projected, tone, usedLabel, limitLabel, note, valueText: `${usedLabel} of ${limitLabel}${suffix}` };
}

/** The upgrade card's lead: the meters it rescues, named the way a sentence would. */
export function offerLead(views: MeterView[], upgrade: Plan) {
  const rescued = views.filter((v) => v.projected > v.limit && (upgrade.limits[v.meter.id] ?? 0) > v.limit);
  if (!rescued.length) return `${upgrade.name} raises every limit.`;
  return `${upgrade.name} gives you room on ${list.format(rescued.map((v) => v.meter.name.toLowerCase()))}.`;
}

/** The upgrade card's list: the first three raised limits, then the plan's first perk. */
export function offerPerks(meters: Meter[], current: Record<string, number>, upgrade: Plan) {
  const raised = meters.filter((m) => (upgrade.limits[m.id] ?? 0) > (current[m.id] ?? m.limit)).slice(0, 3);
  return [...raised.map((m) => limitPerk(m, upgrade.limits[m.id])), ...upgrade.perks.slice(0, 1)];
}

/* ---------- Proration ---------- */

interface Proration {
  daysLeft: number;
  charge: number;
  credit: number;
  due: number;
}

const cents = (n: number) => Math.round(n * 100) / 100;

/** Today through the last day at the new price, less the unused time on the current plan. */
export function prorate(current: Plan, upgrade: Plan, period: BillingPeriod): Proration {
  const daysLeft = period.days - period.today + 1;
  const charge = cents((upgrade.price * daysLeft) / period.days);
  const credit = cents((current.price * daysLeft) / period.days);
  return { daysLeft, charge, credit, due: cents(charge - credit) };
}
