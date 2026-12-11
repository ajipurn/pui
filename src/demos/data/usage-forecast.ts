import type { ForecastPeriod, Metric } from "../../components/pui/blocks/usage-forecast/usage-forecast";

/** The billing period: September 2026, read on the 22nd (each metric has 23 readings). */
export const period: ForecastPeriod = { start: "2026-09-01", days: 30 };

export const subtitle = "Northwind Labs · Scale plan · Renews Oct 1";

export const budgets: Record<string, number> = { calls: 38, storage: 4, seats: 200 };

export const metrics: Metric[] = [
  {
    id: "calls",
    label: "API calls",
    readings: [
      0, 1.689, 3.32, 5.041, 6.651, 7.381, 8.119, 9.82, 11.451, 13.111, 14.759, 16.491, 17.25,
      18.05, 19.85, 21.581, 23.439, 25.131, 27, 27.741, 28.529, 30.401, 32.299,
    ],
    pace: { weekday: 1.642495, weekend: 0.718874, growth: 0.00516, spread: 0.168262 },
    axis: { min: 0, max: 50, step: 10, label: (v) => (v === 0 ? "0" : `${v}M`) },
    budget: { min: 10, max: 50, step: 1 },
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
    budget: { min: 2.5, max: 4.5, step: 0.1 },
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
    budget: { min: 160, max: 240, step: 5 },
    unit: { decimals: 0, suffix: " seats" },
    overage: { price: 24, note: "At $24 per seat" },
  },
];

/**
 * A second, different data set for the examples: a 31-day period read early, one metric that
 * stays well under budget, and one whose label and unit run long.
 */
export const examplePeriod: ForecastPeriod = { start: "2026-03-01", days: 31 };

export const exampleMetrics: Metric[] = [
  {
    id: "minutes",
    label: "Build minutes",
    readings: [0, 410, 790, 1240, 1610, 1702, 1790, 2230, 2610, 3080],
    pace: { weekday: 420, weekend: 90, growth: 0.002, spread: 60 },
    axis: { min: 0, max: 16000, step: 4000, label: (v) => (v === 0 ? "0" : `${v / 1000}k`) },
    budget: { min: 4000, max: 16000, step: 500 },
    unit: { decimals: 0, suffix: " min" },
    overage: { price: 0.008, note: "At €0.008 per minute" },
  },
  {
    id: "transcription",
    label: "Speech-to-text transcription hours across every workspace",
    readings: [12, 12.6, 13.1, 13.9, 14.4, 14.5, 14.6, 15.4, 16.1, 16.9],
    pace: { weekday: 0.8, weekend: 0.1, growth: 0.01, spread: 0.2 },
    axis: { min: 10, max: 40, step: 10, label: (v) => `${v} h` },
    budget: { min: 15, max: 40, step: 1 },
    unit: { decimals: 1, suffix: " transcription hours" },
    overage: { price: 1.4, note: "At €1.40 per extra hour, billed with the next invoice" },
  },
];

export const exampleBudgets: Record<string, number> = { minutes: 14000, transcription: 22 };
