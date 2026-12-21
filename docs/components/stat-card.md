# Stat card

A label and a value in one row under a hairline rule, with an optional bar history below the row. The component is the Metrics dashboard screen's "Online now" card. Exports: `StatCard` and the `StatCardProps` type.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | – | Drawn before the label, in a slot that is at least 16px wide and centres its content. The slot colour is `--pui-text-secondary`, so an icon that draws in `currentColor` matches the label. Pass any node, such as a Tabler icon or a status dot. |
| `label` | `ReactNode` | required | Drawn in `--pui-text-secondary`. A label that is too long for the row ends in an ellipsis. |
| `value` | `ReactNode \| number` | required | Drawn at the right in weight 500. The value moves below the label if there is too little room for both. A number rolls digit by digit to each new value, and changes at once with reduced motion. Any other node renders as is. |
| `bars` | `readonly number[]` | – | Bar heights, oldest first and newest last. Each height is clamped to 0…1. The bars are `--pui-accent` at 30%, and the newest bar is solid `--pui-accent`. An empty array draws no bars. |
| `axis` | `readonly [ReactNode, ReactNode]` | – | Two labels under the bars, the start at the left and the end at the right, in `--pui-text-muted`. The axis renders with or without `bars`. |
| `role` | `AriaRole` | `"group"` | Pass `aria-label` with it to name the group. |
| `...props` | `Omit<HTMLAttributes<HTMLDivElement>, "children">` | – | On the root `div`, for example `aria-label`, `title`, `className`, `style`, `id`, and `data-*` attributes. `className` is added after the card's own class. |

Without `bars` and `axis`, the card is the single row.

## Behaviour

- The value element has `aria-live="polite"`, so a screen reader announces each new value. The rolling digits are hidden from screen readers, and visually hidden text holds the full number.
- The bars and the axis are `aria-hidden`. If the history matters to a screen reader user, describe it in `aria-label` or `title`.
- A number shows as `String(value)`. For example, `1234` shows as `1234`, not `1,234`. To show a formatted number, pass a string. A string does not roll.
- The card has no width and no margin, so it fills its container. The type is `--pui-font-body` at `--pui-text-sm` (13px) with tabular numbers. The axis is `--pui-text-xs` (12px).
- The top rule is `1px solid var(--pui-border)`. To remove it, pass a `className` that sets `border-top: 0`.
- With reduced motion, the number changes at once and the bars change height without a transition.

## Usage

```tsx
import { IconActivity } from "@tabler/icons-react";
import { StatCard } from "@/components/pui/stat-card/stat-card";

function Realtime({ online, perMinute }: { online: number; perMinute: number[] }) {
  const peak = Math.max(1, ...perMinute);
  return (
    <StatCard
      aria-label="Realtime"
      icon={<IconActivity size={16} aria-hidden="true" style={{ color: "var(--pui-success)" }} />}
      label="Online now"
      value={online}
      bars={perMinute.map((n) => n / peak)}
      axis={["30 min ago", "Now"]}
    />
  );
}
```

## For the template

The fstack sidebar footer shows the API and worker status as one `StatCard` row in `NavSidebar`'s `footer` slot. pui does not ship a status dot. Draw an 8px dot in `--pui-success`, `--pui-warning`, or `--pui-danger`, and pass it as `icon`.

```tsx
import { NavSidebar } from "@/components/pui/nav-sidebar/nav-sidebar";
import { StatCard } from "@/components/pui/stat-card/stat-card";

type Tone = "success" | "warning" | "danger";

function StatusDot({ tone }: { tone: Tone }) {
  return <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: `var(--pui-${tone})` }} />;
}

function WorkerStatus({ running, starting }: { running: number; starting: boolean }) {
  const tone: Tone = running > 0 ? "success" : starting ? "warning" : "danger";
  return (
    <StatCard
      aria-label="API and workers"
      icon={<StatusDot tone={tone} />}
      label="Development"
      value={running > 0 ? `${running} running` : starting ? "starting" : "offline"}
    />
  );
}

<NavSidebar groups={groups} secondary={secondary} footer={<WorkerStatus running={workers} starting={booting} />} />;
```

- The value `"2 running"` is a string, so it changes at once. To roll the count, pass the number as `value` and move the word into the label, for example `label="Workers running"`.
- The colour of the dot is not the only signal, because the value text says the same thing.
- `NavSidebar` draws a rule above its footer. When the footer has `secondary` links, the card's own rule separates them from the status row. Without `secondary` links, the two rules sit 8px apart. In that case, pass a `className` that sets `border-top: 0`.

## Breaking changes from v0.3.0

None. `stat-card` is new.
