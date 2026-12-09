/**
 * Sample metering data for the usage forecast. Replace the readings with your own daily
 * usage and the pace with your forecasting model's output; budgets and alert rules are
 * local state in the block, so persist them to your billing settings.
 */

export type MetricId = "calls" | "storage" | "seats";

export interface Metric {
  id: MetricId;
  label: string;
  /** Usage at the end of each day. Index 0 is the start of the period, the last entry is today. */
  readings: number[];
  /**
   * Expected growth for the rest of the period: the weekday and weekend increase per day at
   * day 0, compounding `growth` per day, and the width of the likely range one day out.
   */
  pace: { weekday: number; weekend: number; growth: number; spread: number };
  /** Plot range with a gridline every `step`. */
  axis: { min: number; max: number; step: number; label: (value: number) => string };
  /** The handle shows as many decimals as the step has. */
  budget: { initial: number; min: number; max: number; step: number };
  /** How usage reads: digits and the unit after the number, spaces included. */
  unit: { decimals: number; suffix: string };
  /** Dollars per unit above the budget, and the price as the customer sees it. */
  overage: { price: number; note: string };
}

/** The billing period: September 2026, read on the 22nd. */
export const PERIOD = {
  year: 2026,
  month: 8,
  monthLabel: "Sep",
  days: 30,
  today: 22,
};

export const ACCOUNT = "Northwind Labs · Scale plan · Renews Oct 1";

/** Alert thresholds as a share of the budget, and which start switched on. */
export const RULES = [
  { share: 0.5, on: false },
  { share: 0.8, on: true },
  { share: 1, on: true },
];

export const METRICS: Metric[] = [
  {
    id: "calls",
    label: "API calls",
    readings: [
      0, 1.689, 3.32, 5.041, 6.651, 7.381, 8.119, 9.82, 11.451, 13.111, 14.759, 16.491, 17.25,
      18.05, 19.85, 21.581, 23.439, 25.131, 27, 27.741, 28.529, 30.401, 32.299,
    ],
    pace: { weekday: 1.642495, weekend: 0.718874, growth: 0.00516, spread: 0.168262 },
    axis: { min: 0, max: 50, step: 10, label: (v) => (v === 0 ? "0" : `${v}M`) },
    budget: { initial: 38, min: 10, max: 50, step: 1 },
    unit: { decimals: 1, suffix: "M" },
    overage: { price: 200, note: "At $0.20 per 1k calls" },
  },
  {
    id: "storage",
    label: "Storage",
    readings: [
      3.12, 3.151, 3.18, 3.215, 3.247, 3.259, 3.27, 3.308, 3.34, 3.371, 3.254, 3.282, 3.296, 3.307,
      3.343, 3.373, 3.398, 3.438, 3.477, 3.488, 3.503, 3.539, 3.574,
    ],
    pace: { weekday: 0.031402, weekend: 0.012145, growth: 0.00372, spread: 0.014302 },
    axis: { min: 2, max: 4.5, step: 0.5, label: (v) => `${v} TB` },
    budget: { initial: 4, min: 2.5, max: 4.5, step: 0.1 },
    unit: { decimals: 2, suffix: " TB" },
    overage: { price: 120, note: "At $0.12 per GB" },
  },
  {
    id: "seats",
    label: "Seats",
    readings: [
      186, 186, 187, 189, 190, 190, 190, 191, 193, 194, 195, 195, 195, 196, 197, 198, 199, 201,
      202, 202, 202, 203, 205,
    ],
    pace: { weekday: 1.145768, weekend: 0.126719, growth: 0.00012, spread: 0.378525 },
    axis: { min: 140, max: 240, step: 20, label: (v) => `${v}` },
    budget: { initial: 200, min: 160, max: 240, step: 5 },
    unit: { decimals: 0, suffix: " seats" },
    overage: { price: 24, note: "At $24 per seat" },
  },
];
