// The billing overview's records and the pure rules the block applies to them: formatting, the kind of plan
// change a pick makes, meter captions, and card input. Prices and quotes come from the app.

export type BillingPeriod = "monthly" | "yearly";

export interface Plan {
  id: string;
  name: string;
  /** Price per month billed monthly, in whole units of the block's currency. */
  monthly: number;
  /** Price per month when billed yearly. */
  yearlyPerMonth: number;
  /** What the plan includes, on one line: "15 seats · 1M API calls · 100 GB". */
  limits: string;
  /** Why the plan cannot be picked right now, shown in place of its limits: "12 seats in use, Starter allows 5". */
  unavailable?: string;
}

export interface Subscription {
  planId: string;
  period: BillingPeriod;
  /** When the current period renews. Dates are read in UTC. */
  renews: Date;
}

export interface UsageMeter {
  id: string;
  label: string;
  used: number;
  limit: number;
  /** Shown after the used figure: "38.4 GB". */
  unit?: string;
  /** The figures as shown. Default: the numbers with digit grouping, and the unit after the limit. */
  usedText?: string;
  limitText?: string;
  /** What is left, after the share in the caption: "3 seats left". Default: the difference and the unit, then "left". */
  remaining?: string;
}

export interface PaymentCard {
  last4: string;
  /** "MM/YY". */
  expiry: string;
  /** A small word on the card face: "Business". */
  label?: string;
}

export type InvoiceStatus = "paid" | "failed" | "due";

export interface Invoice {
  id: string;
  date: Date;
  title: string;
  /** One line under the title: the period it covers, or why it failed. */
  detail: string;
  /** Amount in minor units (cents). */
  cents: number;
  status: InvoiceStatus;
}

export interface Recipient {
  name: string;
  /** Image URL for the avatar. */
  avatar?: string;
}

/** What a plan change costs, from the app's billing provider. */
export interface PlanQuote {
  /** Minor units. Positive is due today, negative is credited to the next invoice. */
  cents: number;
  /** One line under the amount: "Prorated for 22 days". */
  detail: string;
}

/** A confirmed pick in the plan picker. */
export interface PlanChange {
  plan: Plan;
  period: BillingPeriod;
  quote: PlanQuote;
}

/** The new card as typed, formatted: "4242 4242 4242 4242", "08/29", "123". */
export interface CardDraft {
  number: string;
  expiry: string;
  code: string;
}

export type CardErrors = Partial<Record<keyof CardDraft, string>>;

// ---- Dates and money ----

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const shortDate = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
export const longDate = (d: Date) => `${shortDate(d)}, ${d.getUTCFullYear()}`;

/** Whole units ("$199") and exact amounts from minor units ("$36.00") in one currency. */
export function moneyFormat(currency: string) {
  const whole = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const exact = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { whole: (n: number) => whole.format(n), exact: (cents: number) => exact.format(cents / 100) };
}

export type Money = ReturnType<typeof moneyFormat>;

const count = (n: number) => n.toLocaleString("en-US");

// ---- Plans ----

export const pricePerMonth = (plan: Plan, period: BillingPeriod) => (period === "monthly" ? plan.monthly : plan.yearlyPerMonth);

export const billedLabel = (plan: Plan, period: BillingPeriod, money: Money) =>
  period === "monthly" ? "Billed monthly" : `${money.whole(plan.yearlyPerMonth * 12)} a year`;

export const subscriptionNote = (plan: Plan, period: BillingPeriod, money: Money) =>
  period === "monthly" ? "Billed monthly" : `${money.whole(plan.yearlyPerMonth * 12)} billed yearly`;

/** The largest share any plan saves when billed yearly, as a whole percent. */
export const yearlySaving = (plans: readonly Plan[]) =>
  Math.max(0, ...plans.map((p) => (p.monthly > 0 ? Math.round((1 - p.yearlyPerMonth / p.monthly) * 100) : 0)));

/** The plan the picker opens on: the next one up that can be picked, or the current plan. */
export function suggestedPlan(plans: readonly Plan[], current: string) {
  const next = plans.slice(plans.findIndex((p) => p.id === current) + 1).find((p) => !p.unavailable);
  return next ? next.id : current;
}

export type Change = "none" | "upgrade" | "downgrade" | "switch";

/** Plans are ordered from smallest to largest, so a pick further down the list is an upgrade. */
export function changeOf(plans: readonly Plan[], sub: Subscription, target: string, period: BillingPeriod): Change {
  const rank = (id: string) => plans.findIndex((p) => p.id === id);
  const from = rank(sub.planId);
  const to = rank(target);
  return to > from ? "upgrade" : to < from ? "downgrade" : period !== sub.period ? "switch" : "none";
}

export function actionLabel(change: Change, plan: Plan, period: BillingPeriod) {
  switch (change) {
    case "none":
      return "Current plan";
    case "upgrade":
      return `Upgrade to ${plan.name}`;
    case "downgrade":
      return `Move to ${plan.name}`;
    case "switch":
      return `Switch to ${period}`;
  }
}

/** What the notice says once the app has made the change. */
export function confirmation(change: Change, { plan, period, quote }: PlanChange, card: PaymentCard, money: Money) {
  const verb = change === "upgrade" ? `Upgraded to ${plan.name}.` : change === "downgrade" ? `Moved to ${plan.name}.` : `Switched to ${period} billing.`;
  const amount = money.exact(Math.abs(quote.cents));
  return quote.cents >= 0 ? `${verb} ${amount} charged to card ending ${card.last4}.` : `${verb} ${amount} credited to your next invoice.`;
}

// ---- Usage ----

/** The share at and above which a meter is flagged as near its limit. */
const NEAR = 0.9;

export interface MeterView {
  usedText: string;
  limitText: string;
  unit: string | null;
  valueText: string;
  caption: string;
  near: boolean;
}

export function meterView(m: UsageMeter): MeterView {
  const unit = m.unit ?? null;
  const after = unit ? ` ${unit}` : "";
  const usedText = m.usedText ?? count(m.used);
  const limitText = m.limitText ?? `${count(m.limit)}${after}`;
  const share = m.limit > 0 ? m.used / m.limit : 1;
  const remaining = m.remaining ?? `${count(Math.max(0, Math.round((m.limit - m.used) * 100) / 100))}${after} left`;
  return {
    usedText,
    limitText,
    unit,
    valueText: `${usedText}${after} of ${limitText} used`,
    caption: `${Math.round(share * 100)}% used · ${remaining}`,
    near: share >= NEAR,
  };
}

// ---- Card input ----

export const digits = (s: string) => s.replace(/\D/g, "");
export const formatNumber = (s: string) =>
  digits(s)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
export const formatExpiry = (s: string) => {
  const d = digits(s).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
export const formatCode = (s: string) => digits(s).slice(0, 4);

/** Checks the draft's shape; the expiry is compared with `now`'s month. */
export function validateCard(draft: CardDraft, now: Date): CardErrors {
  const errors: CardErrors = {};
  if (digits(draft.number).length !== 16) errors.number = "Enter all 16 digits";
  const m = /^(\d{2})\/(\d{2})$/.exec(draft.expiry);
  const month = m ? +m[1] : 0;
  const year = m ? 2000 + +m[2] : 0;
  if (!m || month < 1 || month > 12) errors.expiry = "Use MM/YY, like 08/29";
  else if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) errors.expiry = "This card has expired";
  const code = digits(draft.code).length;
  if (code < 3 || code > 4) errors.code = "Enter 3 or 4 digits";
  return errors;
}
