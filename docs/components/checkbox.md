# Checkbox

```tsx
import { Checkbox } from "@/components/pui/checkbox/checkbox";

<Checkbox label="Select all files" description={summary} checked={all}
  indeterminate={!all && some} onCheckedChange={selectAll} />
```

The button forwards its ref, `id`, `name`, `value`, `disabled`, `required`, ARIA attributes and events to the Radix root. Provide a `label`, an external label, or an accessible name. Both `label` and `description` accept React content.

Use `checked` or `defaultChecked`. `onCheckedChange` receives a boolean. The `indeterminate` flag draws a dash and exposes a mixed state while preserving the underlying boolean for the next click. A Radix `checked="indeterminate"` value goes to true on the first click. Checking grows the fill from the centre and draws the check. The check folds into the dash and back, and reduced motion from the OS or theme shows each state at once.

Choose `sm`, `md` (default) or `lg` for 16, 18 or 20px at scale 1. Style the button via `className` and the `checkbox` slot. With a label or hint, the wrapper has the `checkbox-row` slot.
