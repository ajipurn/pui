# Progress (`pui/progress`)

Vendored from Arc UI's free `progress` registry item. Exports: `Progress`, `ProgressProps`, default `Progress`.

## API

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | `number \| null` | `0` | Clamped to 0…`max`. pui: `null` is indeterminate: no `aria-valuenow`/`aria-valuetext`, the value text hides, and a stripe slides along the track (reduced motion: a faint full track). |
| `max` | `number` | `100` | Values ≤ 0 fall back to 100. |
| `label` | `string` | – | Shown above the bar (crossfades when it changes) and used as `aria-label`. |
| `showValue` | `boolean` | `false` | Shows the counted percentage, and a check at 100%. Hidden while indeterminate. |
| `valueLabel` | `string` | – | pui: shown instead of the percentage and read as `aria-valuetext` (`"21 of 50"`). |
| `aria-label` | `string` | – | pui: used when there is no `label` (Arc always overrode it with "Progress"). |
| `...props` | `Omit<HTMLAttributes<HTMLDivElement>, "children">` | – | On the `role="progressbar"` element (`className`, `id`). |

ARIA: `role="progressbar"`, `aria-valuemin=0`, `aria-valuemax=max`, `aria-valuenow` (the clamped value) and `aria-valuetext` (`valueLabel` or `"<n>%"`) when determinate. Not a live region. At 100% the fill turns `--pui-success` and `data-complete` is set; `data-indeterminate` is set while `value` is null.

## Usage

```tsx
import { Progress } from "pui/progress";

<Progress label="Importing" value={done} max={total} valueLabel={`${done} of ${total}`} showValue />
<Progress aria-label="Waiting" value={null} />
```

## For the template

- The kit showed the value by default; pui needs `showValue`. The kit's `valueLabel` keeps its meaning.
- The label names the bar with `aria-label` (the kit used `aria-labelledby` to a `<Label>`); the accessible name is the same text.
- `label` is a string here (the kit took a ReactNode); every current call site passes a string.
- No `tone` prop: the fill is `--pui-accent`, then `--pui-success` at 100%.
- `RecordingDrawer`'s `value={total ? done : null}` works unchanged.
