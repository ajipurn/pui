// The gallery's stand-in for a billing provider: prorated quotes, plan changes that bill the difference,
// card updates and invoice payments, each answering after the delay a real call might take.
import type { BillingPeriod, Invoice, PaymentCard, Plan, PlanChange, PlanQuote, Subscription } from "../components/pui/blocks/billing-overview/billing-overview";
import { TODAY } from "./data/billing-overview";

const DAY_MS = 86_400_000;
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY_MS);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY_MS);
const addPeriod = (d: Date, period: BillingPeriod) =>
  period === "monthly"
    ? new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()))
    : new Date(Date.UTC(d.getUTCFullYear() + 1, d.getUTCMonth(), d.getUTCDate()));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const shortDate = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
const longDate = (d: Date) => `${shortDate(d)}, ${d.getUTCFullYear()}`;
const range = (a: Date, b: Date) => `${shortDate(a)} – ${a.getUTCFullYear() === b.getUTCFullYear() ? shortDate(b) : longDate(b)}`;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
export const LATENCY = { confirm: 850, save: 900, pay: 900, download: 650 };

/** The subscription as the provider keeps it: the block only needs `renews`, proration also needs the start. */
export interface Account {
  sub: Subscription;
  start: Date;
}

const periodCents = (plan: Plan, period: BillingPeriod) => (period === "monthly" ? plan.monthly : plan.yearlyPerMonth * 12) * 100;

/**
 * A change within the same billing period is prorated for the days left. Switching period starts a new period
 * today and credits the unused part of the current one.
 */
export function quote(plans: Plan[], account: Account, planId: string, period: BillingPeriod): PlanQuote {
  const from = plans.find((p) => p.id === account.sub.planId)!;
  const to = plans.find((p) => p.id === planId)!;
  const left = daysBetween(TODAY, account.sub.renews);
  const length = daysBetween(account.start, account.sub.renews);
  if (period === account.sub.period) {
    return { cents: Math.round(((periodCents(to, period) - periodCents(from, period)) * left) / length), detail: `Prorated for ${left} days` };
  }
  const credit = Math.round((periodCents(from, account.sub.period) * left) / length);
  return { cents: periodCents(to, period) - credit, detail: `Renews ${longDate(addPeriod(TODAY, period))} · ${usd.format(credit / 100)} credited` };
}

let serial = 0;

/** Makes the change once the provider answers: the new subscription, and an invoice when something was charged. */
export async function changePlan(account: Account, { plan, period, quote }: PlanChange): Promise<{ account: Account; invoice: Invoice | null }> {
  await wait(LATENCY.confirm);
  const restarts = period !== account.sub.period;
  const next: Account = restarts
    ? { sub: { planId: plan.id, period, renews: addPeriod(TODAY, period) }, start: TODAY }
    : { sub: { ...account.sub, planId: plan.id }, start: account.start };
  const kind = restarts ? (period === "yearly" ? "Yearly" : "Monthly") : "Prorated";
  const invoice: Invoice | null =
    quote.cents > 0
      ? {
          id: `inv-new-${++serial}`,
          date: TODAY,
          title: `${plan.name} plan`,
          detail: `${kind}, ${range(TODAY, addDays(next.sub.renews, -1))}`,
          cents: quote.cents,
          status: "paid",
        }
      : null;
  return { account: next, invoice };
}

/** Saves the new card; the provider keeps only its last four digits and expiry. */
export async function saveCard(draft: { number: string; expiry: string }, label?: string): Promise<PaymentCard> {
  await wait(LATENCY.save);
  return { last4: draft.number.replace(/\D/g, "").slice(-4), expiry: draft.expiry, label };
}

/** Retries a failed invoice on the card on file. */
export async function payInvoice(invoice: Invoice, card: PaymentCard): Promise<Invoice> {
  await wait(LATENCY.pay);
  return { ...invoice, status: "paid", detail: `Paid ${shortDate(TODAY)} with card ending ${card.last4}` };
}

/** Fetches the invoice PDF. */
export const downloadInvoice = () => wait(LATENCY.download);
