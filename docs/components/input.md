# Input

```tsx
import { Input } from "@/components/pui/input/input";

<Input label="Workspace" name="workspace" size="sm" required
  description="Use the name shown to teammates." error={error} />
```

- `label` accepts React content. `hideLabel` visually hides the associated label.
- `description` and `error` are strings and join any supplied `aria-describedby`. An error marks the input invalid and renders an alert.
- `size` selects `xs`, `sm`, `md` (default) or `lg` in the [control ramp](../theme.md#geometry). Use `htmlSize` for the native character count.
- `startAdornment` and `endAdornment` accept icons or actions. Each adornment has a slot inside `input-group`. Give icon buttons an accessible name.
- Native attributes and the ref go to the input. Use `value` and `onChange` for controlled state or `defaultValue` for uncontrolled state.
- `rootClassName` controls the field wrapper. `className` styles the input. Slots are `field`, `label`, `input`, `description` and `error`. Override `--pui-field-background` and `--pui-field-border` for the resting state.
