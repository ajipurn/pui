# metric-explorer

Metric cards, each with its value, the change over the chosen window, and a sparkline. A card opens a chart of its metric with the previous period dashed behind it, a scrubber, a data table for screen readers, and tabs to the other metrics. The card's surface morphs into the chart panel. Your app passes the daily series; the explorer does the window, comparison, and axis math.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `title` | `string` | required | The heading over the cards. |
| `subtitle` | `string` | – | A line beside the title, such as the source and when it was updated. |
| `metrics` | `readonly Metric[]` | required | One card each. Every series holds one value per day, oldest first, ends on `endDate`, and has the same length. To compare a window with the one before it, a series needs at least twice the longest range's days plus one (729 values for the default 12M). |
| `endDate` | `Date` | required | The UTC day of every series' last value: "today" on the cards and the chart. |
| `ranges` | `readonly Range[]` | `DEFAULT_RANGES` (30D, 90D, 12M) | The windows the range control offers. |
| `range` | `string` | – | The selected range's `id` (controlled). |
| `defaultRange` | `string` | the first range | The range to start on (uncontrolled). |
| `onRangeChange` | `(range: string) => void` | – | Called with the new range's `id`. |
| `className` | `string` | – | Added to the section. |

## Types

`Metric`, `Range`, and `DEFAULT_RANGES` are exported from `metric-explorer.tsx`.

```ts
interface Metric {
  id: string;
  label: string;                 // full name on cards, the readout, announcements
  tab: string;                   // short name on the chart's tabs
  definition: string;            // one line under the chart
  change: "relative" | "points"; // compare as a percentage, or as percentage points
  tickUnit: number;              // smallest axis step the tick format shows without rounding
  format: (value: number) => string;
  formatTick: (value: number, step: number) => string;
  series: readonly number[];     // one value per day, oldest first, last = endDate
}
interface Range {
  id: string;
  label: string;   // "30D"
  days: number;    // window length; the comparison looks this many days back
  step: 1 | 7;     // daily or weekly scrub points
  span: string;    // "30 days"
}
```

## Usage

```tsx
import { MetricExplorer, type Metric } from "pui/metric-explorer";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" });
const metrics: Metric[] = [
  {
    id: "mrr",
    label: "MRR",
    tab: "MRR",
    definition: "Monthly recurring revenue from active subscriptions.",
    change: "relative",
    tickUnit: 1000,
    format: (v) => usd.format(v),
    formatTick: (v) => usd.format(v),
    series: warehouse.daily("mrr", { days: 730 }),
  },
];

const [range, setRange] = useSearchParam("range", "30d");

<MetricExplorer
  title="Growth metrics"
  subtitle={`Updated ${formatDate(warehouse.updatedAt)}`}
  metrics={metrics}
  endDate={warehouse.lastDay}
  range={range}
  onRangeChange={setRange}
/>;
```

## Breaking changes from v0.3.0

- `MetricExplorer` took no props and rendered the Parcelwise sample. `title`, `metrics`, and `endDate` are now required, and the sample moved to the gallery. `metric-data.ts` is gone; the types live in `model.ts` and are exported from `metric-explorer.tsx`.
- `Metric.id` and `Range.id` are plain strings instead of the sample's unions (`MetricId`, `RangeId`).
- The range can be controlled with `range` / `defaultRange` / `onRangeChange`. It used to be internal only.
- The math helpers in `metric-math.ts` take a `Timeline` (from `timelineOf(endDate, length)`) as their first argument instead of reading the sample's dates.
- The range control is pui's `SegmentedControl` (md), so it takes pui's track, pill, and focus ring. The private `segmented-control.tsx` is gone.
