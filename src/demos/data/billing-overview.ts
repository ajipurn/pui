import type { Invoice, PaymentCard, Plan, Subscription, UsageMeter } from "../../components/pui/blocks/billing-overview/billing-overview";

// A workspace on the Growth plan, read on Sep 22, 2026.

function day(y: number, m: number, d: number) {
  return new Date(Date.UTC(y, m - 1, d));
}

/** The demo's "today": every quote and invoice is dated from here. */
export const TODAY = day(2026, 9, 22);

export const workspace = "Fieldnote Labs";

export const recipientName = "Emma Collins";

/** What each plan allows; the plan list and the usage meters both read it. */
export const allowances: Record<string, { seats: number; apiCalls: number; storageGb: number }> = {
  starter: { seats: 5, apiCalls: 100_000, storageGb: 10 },
  growth: { seats: 15, apiCalls: 1_000_000, storageGb: 100 },
  scale: { seats: 50, apiCalls: 5_000_000, storageGb: 500 },
};

export const usage = { seats: 12, apiCalls: 912_480, storageGb: 38.4 };

const compact = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000}M` : n >= 1000 ? `${n / 1000}K` : String(n));
const count = (n: number) => n.toLocaleString("en-US");

const plan = (id: string, name: string, monthly: number, yearlyPerMonth: number): Plan => {
  const a = allowances[id];
  return {
    id,
    name,
    monthly,
    yearlyPerMonth,
    limits: `${a.seats} seats · ${compact(a.apiCalls)} API calls · ${a.storageGb} GB`,
    unavailable: usage.seats > a.seats ? `${usage.seats} seats in use, ${name} allows ${a.seats}` : undefined,
  };
};

export const plans: Plan[] = [plan("starter", "Starter", 49, 39), plan("growth", "Growth", 199, 159), plan("scale", "Scale", 499, 399)];

export const subscription: Subscription = { planId: "growth", period: "monthly", renews: day(2026, 10, 14) };

/** When the current subscription period started; proration counts the days from here to `renews`. */
export const subscriptionStart = day(2026, 9, 14);

export const usagePeriod = "Sep 14 – Oct 13";

/** The usage meters against a plan's allowance. */
export function metersFor(planId: string): UsageMeter[] {
  const a = allowances[planId];
  const gbLeft = Math.round((a.storageGb - usage.storageGb) * 10) / 10;
  return [
    { id: "seats", label: "Seats", used: usage.seats, limit: a.seats, remaining: `${a.seats - usage.seats} seats left` },
    {
      id: "apiCalls",
      label: "API calls",
      used: usage.apiCalls,
      limit: a.apiCalls,
      limitText: compact(a.apiCalls),
      remaining: `${count(a.apiCalls - usage.apiCalls)} calls left`,
    },
    { id: "storage", label: "Storage", used: usage.storageGb, limit: a.storageGb, unit: "GB", remaining: `${gbLeft} GB left` },
  ];
}

export const card: PaymentCard = { last4: "7719", expiry: "04/28", label: "Business" };

export const invoices: Invoice[] = [
  { id: "inv-0914", date: day(2026, 9, 14), title: "Growth plan", detail: "Sep 14 – Oct 13", cents: 19_900, status: "paid" },
  { id: "inv-0903", date: day(2026, 9, 3), title: "Log retention add-on", detail: "Card declined by the bank", cents: 3_600, status: "failed" },
  { id: "inv-0828", date: day(2026, 8, 28), title: "Onboarding workshop", detail: "Bank transfer, due Sep 27", cents: 60_000, status: "due" },
  { id: "inv-0814", date: day(2026, 8, 14), title: "Growth plan", detail: "Aug 14 – Sep 13", cents: 19_900, status: "paid" },
];

// ---- A second, different account for the examples: two plans, no invoices yet, long names. ----

export const exampleWorkspace = "Österreichische Gesellschaft für Klimaforschung und Datenverarbeitung";

export const examplePlans: Plan[] = [
  { id: "solo", name: "Solo", monthly: 12, yearlyPerMonth: 10, limits: "1 seat · 10K API calls · 5 GB" },
  {
    id: "research",
    name: "Research institution (multi-site, invoiced annually)",
    monthly: 1290,
    yearlyPerMonth: 990,
    limits: "Unlimited seats · 50M API calls · 2 TB · dedicated support engineer",
  },
];

export const exampleSubscription: Subscription = { planId: "solo", period: "yearly", renews: day(2027, 2, 1) };

export const exampleMeters: UsageMeter[] = [
  { id: "seats", label: "Seats", used: 1, limit: 1 },
  { id: "calls", label: "API calls", used: 2_140, limit: 10_000 },
];

export const exampleCard: PaymentCard = { last4: "0005", expiry: "12/30" };
