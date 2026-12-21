# observability-trace

An animated distributed trace. A playhead sweeps the trace and the waterfall builds span by span, while a small service map lights each service as a packet carries the request to it. Then the slow span is highlighted, and the loop starts over. The app passes the spans; the animation is a pure function of their timings and makes up nothing. Reduced motion, `paused`, or `speed={0}` on mount show the settled trace.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `spans` | `TraceSpan[]` | required | The trace. Times are milliseconds; the earliest start is time zero. A span whose `parent` is missing becomes a root. |
| `services` | `TraceService[]` | `[]` | Labels, icons, colours, and hover text for the services the spans name. The listed order comes first. A service left out shows its id. |
| `title` | `string` | the first root span's name | The header title. |
| `labels` | `TraceLabels` | `{ slow: "Slow", error: "Error", spans: "spans", services: "services" }` | The chip and header words, for another language. |
| `speed` | `number` | `1` | Multiplies the pace. At 1 the trace builds in about 4.6 seconds and the loop takes about 9.5. 0 holds still. Changes ease in on a spring. |
| `paused` | `boolean` | `false` | Holds the animation where it is. Mounted paused, it holds the settled trace. |
| `accent` | `string` | – | Any CSS colour for the running bars, the live dot, and the slow chip. |
| `hideMap` | `boolean` | `false` | Leaves out the service map. The waterfall takes the full width. |
| `label` | `string` | a sentence built from the trace | The accessible name of the figure. |
| `caption` | `ReactNode` | – | A caption under the figure. |
| `className` | `string` | – | Added to the root. |
| `style` | `CSSProperties` | – | Set on the root. |

Hovering a span or a service slows the loop to half speed and lights the span, its service, and the calls that reached it.

## Types

All exported from `observability-trace.tsx`.

```ts
interface TraceSpan {
  id: string;
  name: string;
  service: string;           // a TraceService id, or any name
  parent?: string;           // a span id
  start: number;             // ms from the start of the trace
  duration: number;          // ms
  error?: boolean | string;  // true, or a short badge text such as "503"
  slow?: boolean;            // the span to highlight; otherwise the one with the most time of its own
}

interface TraceService {
  id: string;
  label: string;
  icon?: ReactNode;          // SVG path data on a 24 by 24 viewBox painted in `color`, an image URL, or any ReactNode
  color?: string;
  detail?: string;           // replaces the hover tag text
}

interface TraceLabels { slow?: string; error?: string; spans?: string; services?: string }
```

## Usage

```tsx
import { ObservabilityTrace, type TraceService, type TraceSpan } from "@/components/pui/observability-trace/observability-trace";

const services: TraceService[] = [
  { id: "api", label: "API" },
  { id: "db", label: "Postgres", detail: "Primary database" },
];

function TracePreview({ trace }: { trace: { rootName: string; spans: OtelSpan[] } }) {
  const spans: TraceSpan[] = trace.spans.map((s) => ({
    id: s.spanId,
    parent: s.parentSpanId,
    name: s.name,
    service: s.resource["service.name"],
    start: s.startMs,
    duration: s.endMs - s.startMs,
    error: s.status === "error" ? s.statusCode ?? true : undefined,
  }));
  return <ObservabilityTrace spans={spans} services={services} title={trace.rootName} />;
}
```

## Breaking changes from v0.3.0

- `spans` is required. Without it the figure no longer shows the sample checkout trace, and `SAMPLE_SPANS` and `SAMPLE_SERVICES` are no longer exported; the gallery's copies live in `src/demos/data/observability-trace.ts`.
- `services` defaults to an empty list instead of the sample services.
- Mounted with `paused` or `speed={0}`, the figure shows the settled trace. It used to show an empty frame.
