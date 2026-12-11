# usage-forecast

A billing-period usage chart. It projects each metric's readings to the end of the period from the pace you give it, draws the likely range as a cone, and dates when usage crosses a budget line the reader can drag. Alert chips at shares of the budget say when each is reached. The app owns the data: pass the metrics and the period, and keep budgets and alert rules through the change callbacks.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `metrics` | `Metric[]` | required | At least one. Their labels fill the metric switch, in order. |
| `period` | `ForecastPeriod` | required | First day and length of the billing period. Today is the last reading of the metric on show. |
| `subtitle` | `string` | – | One line under the title, such as account, plan and renewal. Hidden when left out. |
| `metricId` | `string` | – | The metric on show. Controlled: pair it with `onMetricIdChange`. |
| `defaultMetricId` | `string` | first metric | The metric shown first when `metricId` is not set. |
| `onMetricIdChange` | `(metricId: string) => void` | – | The reader picked a metric in the switch. |
| `budgets` | `Record<string, number>` | – | Budget per metric id, in the metric's unit. Controlled: pair it with `onBudgetsChange`. |
| `defaultBudgets` | `Record<string, number>` | `{}` | Starting budgets when `budgets` is not set. A metric without one starts at its `budget.max`. |
| `onBudgetsChange` | `(budgets: Record<string, number>) => void` | – | Called while the budget line is dragged or stepped with the arrow keys, with every metric's budget. |
| `rules` | `ForecastRule[]` | – | Alert thresholds and which are on. Controlled: pair it with `onRulesChange`. |
| `defaultRules` | `ForecastRule[]` | 50% off, 80% on, 100% on | Starting rules when `rules` is not set. |
| `onRulesChange` | `(rules: ForecastRule[]) => void` | – | The reader switched an alert on or off. Receives every rule. |
| `currency` | `string` | `"USD"` | ISO code for the cost above budget. |
| `className` | `string` | – | Added to the root `<section>`. |

## Types

```ts
import type { ForecastPeriod, ForecastRule, Metric } from "@/components/pui/blocks/usage-forecast/usage-forecast";

interface ForecastPeriod {
  start: string; // first day, ISO date read in UTC: "2026-09-01"
  days: number;  // length of the period
}

interface Metric {
  id: string;
  label: string;
  readings: number[]; // usage at the end of each day; index 0 is the period start, the last entry is today
  pace: { weekday: number; weekend: number; growth: number; spread: number }; // expected daily increase, compounding growth, likely-range width one day out
  axis: { min: number; max: number; step: number; label: (value: number) => string };
  budget: { min: number; max: number; step: number }; // drag range of the budget line
  unit: { decimals: number; suffix: string };          // "32.3" + "M", "3.57" + " TB"
  overage: { price: number; note: string };            // price per unit above budget, and how it reads
}

interface ForecastRule {
  share: number; // of the budget: 0.8 is 80%
  on: boolean;
}
```

## Usage

```tsx
import { UsageForecast } from "@/components/pui/blocks/usage-forecast/usage-forecast";

<UsageForecast
  metrics={metrics}
  period={{ start: "2026-09-01", days: 30 }}
  subtitle={`${account.name} · ${account.plan} plan · Renews ${account.renews}`}
  budgets={settings.budgets}
  onBudgetsChange={(budgets) => saveSettings({ budgets })}
  rules={settings.alerts}
  onRulesChange={(alerts) => saveSettings({ alerts })}
/>
```

`onBudgetsChange` fires on every step of a drag. Debounce the save if it goes to a server.

## Breaking changes from v0.3.0

- `UsageForecast` took no props and rendered sample data. `metrics` and `period` are now required; the sample moved to `src/demos/data/usage-forecast.ts`.
- `Metric.id` is a `string` (was the union `"calls" | "storage" | "seats"`).
- `Metric.budget.initial` is gone. Pass starting budgets in `defaultBudgets` (or control them with `budgets`).
- The period is a prop (`{ start, days }`), not the `PERIOD` constant; today comes from the number of readings.
- The account line is the `subtitle` prop.
- The metric switch is pui's `SegmentedControl` and the alert status text is pui's `TextMorph`, so both take pui's look.
