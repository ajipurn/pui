import { useState, type CSSProperties } from "react";
import { MetricExplorer, type Metric, type Range } from "@/components/pui/blocks/metric-explorer/metric-explorer";
import { SUPPORT_END_DATE, SUPPORT_METRICS } from "./data/metric-explorer";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(520px, 100%)" };
const stack: CSSProperties = { display: "grid", gap: 48, width: "min(520px, 100%)" };

// An API workspace that opened 30 days ago: 61 days of usage, the first 31 of them empty.
const USAGE_END = new Date(Date.UTC(2026, 11, 12));
const OPENED = 31;
const wave = (i: number, period: number, size: number) => Math.sin((i / period) * Math.PI * 2) * size;
const requests = Array.from({ length: 61 }, (_, i) => (i < OPENED ? 0 : Math.round(1200 + (i - OPENED) * 40 + wave(i, 7, 260))));
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const count = new Intl.NumberFormat("en-US");

/** Short windows keep the series to 61 days: twice the longest range, plus today. */
const USAGE_RANGES: Range[] = [
  { id: "7d", label: "7D", days: 7, step: 1, span: "7 days" },
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
];

/** Daily totals add up over a window; rates and latency average over it, weighted by the day's requests. */
const USAGE_METRICS: Metric[] = [
  {
    id: "spend",
    label: "Spend",
    tab: "Spend",
    definition: "What the workspace's requests cost, added up over the window.",
    change: "relative",
    better: "down",
    aggregate: "sum",
    tickUnit: 1,
    format: (v) => usd.format(v),
    formatTick: (v) => `$${v.toFixed(0)}`,
    series: requests.map((r, i) => (r ? +(r * 0.0042 + wave(i, 5, 0.8)).toFixed(2) : 0)),
  },
  {
    id: "requests",
    label: "Requests",
    tab: "Requests",
    definition: "Requests the API answered, added up over the window.",
    change: "relative",
    aggregate: "sum",
    tickUnit: 1,
    format: (v) => count.format(Math.round(v)),
    formatTick: (v) => count.format(v),
    series: requests,
  },
  {
    id: "errors",
    label: "Error rate",
    tab: "Errors",
    definition: "Failed requests out of all requests in the window.",
    change: "points",
    better: "down",
    aggregate: "mean",
    weights: requests,
    tickUnit: 0.1,
    format: (v) => `${v.toFixed(2)}%`,
    formatTick: (v) => `${v.toFixed(1)}%`,
    series: requests.map((r, i) => (r ? +(1.2 + wave(i, 9, 0.5) + (i > 52 ? 0.9 : 0)).toFixed(2) : 0)),
  },
  {
    id: "latency",
    label: "Latency",
    tab: "Latency",
    definition: "Mean time to the first token, weighted by each day's requests.",
    change: "relative",
    better: "down",
    aggregate: "mean",
    weights: requests,
    tickUnit: 1,
    format: (v) => `${Math.round(v)} ms`,
    formatTick: (v) => `${v} ms`,
    series: requests.map((r, i) => (r ? Math.round(420 + wave(i, 6, 40) + (i > 55 ? 60 : 0)) : 0)),
  },
];
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", lineHeight: "var(--pui-leading-compact)" };

/** Two support metrics, one with a very long name and value, and the range held by the app (controlled). */
function SupportExplorer() {
  const [range, setRange] = useState("90d");
  return (
    <div style={root}>
      <MetricExplorer
        title="Support health"
        metrics={SUPPORT_METRICS}
        endDate={SUPPORT_END_DATE}
        range={range}
        onRangeChange={setRange}
      />
      <p style={caption} role="status">
        The app holds the range: {range}
      </p>
    </div>
  );
}

/** Support metrics held by the app, then a new API workspace: totals, weighted rates, lower-is-better colours and an empty previous month. */
export function Examples() {
  return (
    <div style={stack}>
      <SupportExplorer />
      <MetricExplorer title="API usage" subtitle="Opened 30 days ago" metrics={USAGE_METRICS} endDate={USAGE_END} ranges={USAGE_RANGES} />
    </div>
  );
}
