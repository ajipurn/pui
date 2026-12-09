// Sample billing data and the pure rules behind it: plans, usage, invoices, quotes and card input.
// Every charge is simulated; replace these with your billing provider's preview invoice and records.

export type PlanId = "starter" | "growth" | "scale";
export type Period = "monthly" | "yearly";

export interface Plan {
  id: PlanId;
  name: string;
  /** Price per month, billed monthly and billed yearly. */
  monthly: number;
  yearlyPerMonth: number;
  seats: number;
  apiCalls: number;
  storageGb: number;
}

export const PLANS: readonly Plan[] = [
  { id: "starter", name: "Starter", monthly: 49, yearlyPerMonth: 39, seats: 5, apiCalls: 100_000, storageGb: 10 },
  { id: "growth", name: "Growth", monthly: 199, yearlyPerMonth: 159, seats: 15, apiCalls: 1_000_000, storageGb: 100 },
  { id: "scale", name: "Scale", monthly: 499, yearlyPerMonth: 399, seats: 50, apiCalls: 5_000_000, storageGb: 500 },
];

export const planOf = (id: PlanId) => PLANS.find((p) => p.id === id)!;
const rank = (id: PlanId) => PLANS.findIndex((p) => p.id === id);

export const WORKSPACE = "Fieldnote Labs";
export const RECIPIENT = "Emma Collins";
export const USAGE = { seats: 12, apiCalls: 912_480, storageGb: 38.4 };
/** The demo's "today": every quote and invoice is dated from here. */
export const TODAY = day(2026, 9, 22);
export const USAGE_PERIOD = { start: day(2026, 9, 14), end: day(2026, 10, 13) };

export interface Subscription {
  plan: PlanId;
  period: Period;
  start: Date;
  renews: Date;
}

export const INITIAL_SUBSCRIPTION: Subscription = { plan: "growth", period: "monthly", start: day(2026, 9, 14), renews: day(2026, 10, 14) };

export interface Card {
  last4: string;
  expiry: string;
}

export const INITIAL_CARD: Card = { last4: "7719", expiry: "04/28" };

export type InvoiceStatus = "paid" | "failed" | "due";

export interface Invoice {
  id: string;
  date: Date;
  title: string;
  detail: string;
  cents: number;
  status: InvoiceStatus;
}

export const INITIAL_INVOICES: readonly Invoice[] = [
  { id: "inv-0914", date: day(2026, 9, 14), title: "Growth plan", detail: "Sep 14 – Oct 13", cents: 19_900, status: "paid" },
  { id: "inv-0903", date: day(2026, 9, 3), title: "Log retention add-on", detail: "Card declined by the bank", cents: 3_600, status: "failed" },
  { id: "inv-0828", date: day(2026, 8, 28), title: "Onboarding workshop", detail: "Bank transfer, due Sep 27", cents: 60_000, status: "due" },
  { id: "inv-0814", date: day(2026, 8, 14), title: "Growth plan", detail: "Aug 14 – Sep 13", cents: 19_900, status: "paid" },
];

// ---- Dates and money ----

function day(y: number, m: number, d: number) {
  return new Date(Date.UTC(y, m - 1, d));
}

const DAY_MS = 86_400_000;
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY_MS);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY_MS);
const addPeriod = (d: Date, period: Period) =>
  period === "monthly"
    ? new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()))
    : new Date(Date.UTC(d.getUTCFullYear() + 1, d.getUTCMonth(), d.getUTCDate()));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const shortDate = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
export const longDate = (d: Date) => `${shortDate(d)}, ${d.getUTCFullYear()}`;
/** "Sep 22 – Oct 13", with the end's year when the range crosses into another year. */
const range = (a: Date, b: Date) => `${shortDate(a)} – ${a.getUTCFullYear() === b.getUTCFullYear() ? shortDate(b) : longDate(b)}`;
export const usagePeriodLabel = range(USAGE_PERIOD.start, USAGE_PERIOD.end);

const whole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
export const dollars = (n: number) => whole.format(n);
export const money = (cents: number) => exact.format(cents / 100);
export const count = (n: number) => n.toLocaleString("en-US");

// ---- Plans ----

export const pricePerMonth = (plan: Plan, period: Period) => (period === "monthly" ? plan.monthly : plan.yearlyPerMonth);
const periodCents = (plan: Plan, period: Period) => (period === "monthly" ? plan.monthly : plan.yearlyPerMonth * 12) * 100;

export const limitsLabel = (plan: Plan) => `${plan.seats} seats · ${compact(plan.apiCalls)} API calls · ${plan.storageGb} GB`;
export const compact = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000}M` : n >= 1000 ? `${n / 1000}K` : String(n));
export const billedLabel = (plan: Plan, period: Period) =>
  period === "monthly" ? "Billed monthly" : `${dollars(plan.yearlyPerMonth * 12)} a year`;
export const subscriptionNote = (sub: Subscription) =>
  sub.period === "monthly" ? "Billed monthly" : `${dollars(planOf(sub.plan).yearlyPerMonth * 12)} billed yearly`;

/** A plan is unavailable when the workspace already uses more seats than it allows. */
export const unavailableReason = (plan: Plan) =>
  USAGE.seats > plan.seats ? `${USAGE.seats} seats in use, ${plan.name} allows ${plan.seats}` : null;

/** The plan the picker suggests: the next one up, or the current plan at the top. */
export function suggestedPlan(current: PlanId): PlanId {
  const next = PLANS[rank(current) + 1];
  return next ? next.id : current;
}

export const topPlan = (id: PlanId) => rank(id) === PLANS.length - 1;

// ---- Quotes ----

export type Change = "none" | "upgrade" | "downgrade" | "switch";

export interface Quote {
  change: Change;
  /** Positive is due today, negative is credited to the next invoice. */
  cents: number;
  label: string;
  detail: string;
  action: string;
  /** Set when the change starts a new billing period today. */
  renews: Date | null;
  credit: number;
}

/**
 * A change within the same billing period is prorated for the days left. Switching period starts a new period
 * today and credits the unused part of the current one.
 */
export function quote(sub: Subscription, target: PlanId, period: Period): Quote {
  const from = planOf(sub.plan);
  const to = planOf(target);
  const change: Change =
    rank(target) > rank(sub.plan) ? "upgrade" : rank(target) < rank(sub.plan) ? "downgrade" : period !== sub.period ? "switch" : "none";
  const action =
    change === "none" ? "Current plan" : change === "upgrade" ? `Upgrade to ${to.name}` : change === "downgrade" ? `Move to ${to.name}` : `Switch to ${period}`;
  if (change === "none") return { change, cents: 0, label: "Due today", detail: "This is your current plan", action, renews: null, credit: 0 };
  const left = daysBetween(TODAY, sub.renews);
  const length = daysBetween(sub.start, sub.renews);
  let cents: number;
  let detail: string;
  let renews: Date | null = null;
  let credit = 0;
  if (period === sub.period) {
    cents = Math.round(((periodCents(to, period) - periodCents(from, period)) * left) / length);
    detail = `Prorated for ${left} days`;
  } else {
    credit = Math.round((periodCents(from, sub.period) * left) / length);
    cents = periodCents(to, period) - credit;
    renews = addPeriod(TODAY, period);
    detail = `Renews ${longDate(renews)} · ${money(credit)} credited`;
  }
  return { change, cents, label: cents < 0 ? "Credit to next invoice" : "Due today", detail, action, renews, credit };
}

export interface Confirmation {
  sub: Subscription;
  invoice: Invoice | null;
  message: string;
}

export function confirm(sub: Subscription, target: PlanId, period: Period, q: Quote, card: Card, serial: number): Confirmation {
  const to = planOf(target);
  const next: Subscription = q.renews ? { plan: target, period, start: TODAY, renews: q.renews } : { ...sub, plan: target };
  const verb = q.change === "upgrade" ? `Upgraded to ${to.name}.` : q.change === "downgrade" ? `Moved to ${to.name}.` : `Switched to ${period} billing.`;
  const amount = money(Math.abs(q.cents));
  const message = q.cents >= 0 ? `${verb} ${amount} charged to card ending ${card.last4}.` : `${verb} ${amount} credited to your next invoice.`;
  const kind = q.renews ? (period === "yearly" ? "Yearly" : "Monthly") : "Prorated";
  const invoice: Invoice | null =
    q.cents > 0
      ? {
          id: `inv-new-${serial}`,
          date: TODAY,
          title: `${to.name} plan`,
          detail: `${kind}, ${range(TODAY, addDays(next.renews, -1))}`,
          cents: q.cents,
          status: "paid",
        }
      : null;
  return { sub: next, invoice, message };
}

// ---- Usage ----

export interface Meter {
  id: "seats" | "apiCalls" | "storage";
  label: string;
  used: number;
  limit: number;
  /** The counters: what is used, its unit, and the allowance. */
  usedText: string;
  unit: string | null;
  limitText: string;
  valueText: string;
  caption: string;
  near: boolean;
}

/** The share at and above which a meter is flagged as near its limit. */
const NEAR = 0.9;

export function meters(plan: Plan): Meter[] {
  const m = (id: Meter["id"], label: string, used: number, limit: number, parts: Omit<Meter, "id" | "label" | "used" | "limit" | "caption" | "near">, left: string): Meter => ({
    id,
    label,
    used,
    limit,
    ...parts,
    caption: `${Math.round((used / limit) * 100)}% used · ${left}`,
    near: used / limit >= NEAR,
  });
  const gbLeft = Math.round((plan.storageGb - USAGE.storageGb) * 10) / 10;
  return [
    m("seats", "Seats", USAGE.seats, plan.seats, { usedText: String(USAGE.seats), unit: null, limitText: String(plan.seats), valueText: `${USAGE.seats} of ${plan.seats} seats used` }, `${plan.seats - USAGE.seats} seats left`),
    m(
      "apiCalls",
      "API calls",
      USAGE.apiCalls,
      plan.apiCalls,
      { usedText: count(USAGE.apiCalls), unit: null, limitText: compact(plan.apiCalls), valueText: `${count(USAGE.apiCalls)} of ${count(plan.apiCalls)} API calls used` },
      `${count(plan.apiCalls - USAGE.apiCalls)} calls left`,
    ),
    m(
      "storage",
      "Storage",
      USAGE.storageGb,
      plan.storageGb,
      { usedText: String(USAGE.storageGb), unit: "GB", limitText: `${plan.storageGb} GB`, valueText: `${USAGE.storageGb} of ${plan.storageGb} GB used` },
      `${gbLeft} GB left`,
    ),
  ];
}

// ---- Card input ----

const digits = (s: string) => s.replace(/\D/g, "");
export const formatNumber = (s: string) => digits(s).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
export const formatExpiry = (s: string) => {
  const d = digits(s).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
export const formatCode = (s: string) => digits(s).slice(0, 4);

export interface CardDraft {
  number: string;
  expiry: string;
  code: string;
}

export type CardErrors = Partial<Record<keyof CardDraft, string>>;

export function validateCard(draft: CardDraft): CardErrors {
  const errors: CardErrors = {};
  if (digits(draft.number).length !== 16) errors.number = "Enter all 16 digits";
  const m = /^(\d{2})\/(\d{2})$/.exec(draft.expiry);
  const month = m ? +m[1] : 0;
  if (!m || month < 1 || month > 12) errors.expiry = "Use MM/YY, like 08/29";
  else if (2000 + +m[2] < TODAY.getUTCFullYear() || (2000 + +m[2] === TODAY.getUTCFullYear() && month < TODAY.getUTCMonth() + 1))
    errors.expiry = "This card has expired";
  const code = digits(draft.code).length;
  if (code < 3 || code > 4) errors.code = "Enter 3 or 4 digits";
  return errors;
}
