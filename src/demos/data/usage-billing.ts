import type { BillingPeriod, Invoice, Meter, PaymentMethod, Plan, SpendAlert } from "../../components/pui/blocks/usage-billing/usage-billing";

export const billingPeriod: BillingPeriod = { label: "Sep", start: "2026-09-01", days: 30, today: 24 };

/** Usage charges for Sep 1 to Sep 24, read off the original's chart cursor one day at a time. */
export const dailySpend: number[] = [
  38.2, 41.6, 36.9, 44.1, 52.8, 29.4, 27.1, 47.3, 49.9, 51.2, 55.6, 58.3, 33.8, 31.2, 54.7, 57.9, 62.4, 60.1, 64.8,
  38.6, 35.1, 66.2, 69.4, 78.2,
];

export const meters: Meter[] = [
  { id: "requests", name: "API requests", unit: "requests", used: 8_420_000, limit: 10_000_000, overage: "€2 per extra million" },
  { id: "bandwidth", name: "Bandwidth", unit: "gigabytes", used: 1840, limit: 2000, overage: "€0.08 per extra GB" },
  { id: "build", name: "Build minutes", unit: "minutes", used: 3120, limit: 6000, overage: "€0.01 per extra minute" },
  { id: "functions", name: "Function invocations", unit: "invocations", used: 21_400_000, limit: 50_000_000, overage: "€0.60 per extra million" },
  { id: "seats", name: "Seats", unit: "seats", used: 18, limit: 20, overage: "€19 per extra seat" },
];

export const currentPlan: Plan = {
  id: "pro",
  name: "Pro",
  price: 249,
  limits: { requests: 10_000_000, bandwidth: 2000, build: 6000, functions: 50_000_000, seats: 20 },
  perks: ["Email support", "7 day log retention"],
};

export const upgradePlan: Plan = {
  id: "scale",
  name: "Scale",
  price: 699,
  limits: { requests: 25_000_000, bandwidth: 5000, build: 12_000, functions: 100_000_000, seats: 50 },
  perks: ["Priority support", "30 day log retention", "SAML single sign-on"],
};

export const spendAlerts: SpendAlert[] = [
  { id: "alert-1000", amount: 1000, email: true, slack: false },
  { id: "alert-1500", amount: 1500, email: true, slack: true },
];

export const invoices: Invoice[] = [
  { id: "inv-008", number: "NW-2026-008", period: "August 2026", issued: "2026-09-01", amount: 1742.18, status: "paid" },
  { id: "inv-007", number: "NW-2026-007", period: "July 2026", issued: "2026-08-01", amount: 1618.4, status: "paid" },
  { id: "inv-006", number: "NW-2026-006", period: "June 2026", issued: "2026-07-01", amount: 1480.07, status: "paid" },
  { id: "inv-005", number: "NW-2026-005", period: "May 2026", issued: "2026-06-01", amount: 1302.55, status: "refunded" },
  { id: "inv-004", number: "NW-2026-004", period: "April 2026", issued: "2026-05-01", amount: 1211.9, status: "paid" },
];

export const paymentMethod: PaymentMethod = { brand: "Visa", last4: "4242", expires: "08/28" };

/** A second account for the examples: three days into October, no invoices yet, long names. */
export const exampleBillingPeriod: BillingPeriod = { label: "Oct", start: "2026-10-01", days: 31, today: 3 };

export const exampleDailySpend: number[] = [4.1, 6.8, 5.2];

export const exampleMeters: Meter[] = [
  { id: "requests", name: "Inference API requests across every regional deployment", unit: "requests", used: 182_000, limit: 1_000_000, overage: "$4 per extra million" },
  { id: "seats", name: "Seats", unit: "seats", used: 3, limit: 3, overage: "$12 per extra seat" },
];

export const exampleCurrentPlan: Plan = {
  id: "hobby",
  name: "Hobby",
  price: 20,
  limits: { requests: 1_000_000, seats: 3 },
  perks: ["Community support"],
};

export const exampleUpgradePlan: Plan = {
  id: "team-annual",
  name: "Team (annual commitment, invoiced)",
  price: 180,
  limits: { requests: 20_000_000, seats: 25 },
  perks: ["Shared workspaces with role-based access for every project"],
};

export const examplePaymentMethod: PaymentMethod = { brand: "Mastercard", last4: "0057", expires: "11/29" };
