# Segmented control

```tsx
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";

const options = [
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
] as const;

<SegmentedControl label="Issue status" size="sm" options={options}
  value={status} onValueChange={setStatus} />
```

The control is a named group of buttons with `aria-pressed`. A readonly array lets TypeScript infer the string union for `value`, `onValueChange` and `onOptionIntent`. Each option supports an optional `accessory` and `disabled` flag.

The selected enabled option is the tab stop, with the first enabled option as a fallback. Arrow keys wrap and skip disabled choices. Home and End jump to the ends. Horizontal arrows respect text direction. `onOptionIntent` runs on pointer entry or focus.

`fullWidth` divides the available width among choices. Overflow scrolls inside the group to reveal focus. `size` uses the [control ramp](../theme.md#geometry), defaulting to `md`. Style the root with `className`, `--pui-segments-background` and `--pui-segment-selected`. For panels associated with a selection, use [Tabs](tabs.md).
