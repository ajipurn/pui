# Number field

```tsx
import { NumberField } from "@/components/pui/number-field/number-field";

<NumberField label="Seats" value={seats} onValueChange={setSeats} min={1} max={10}
  suffix={(n) => (n === 1 ? " seat" : " seats")} scrub description="$12 per seat each month" />
```

A number with a minus and a plus button on either side. People type it, press the buttons, hold them to repeat, use the arrow keys, or drag the label sideways when `scrub` is on. The digits roll to each new value. A press at a limit makes the value strain toward it and shows a short note such as "Max 10" beside the label.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `label` | `string` | required | Names the field and its buttons ("Increase Seats"). |
| `hideLabel` | `boolean` | `false` | Hides the label row from view. The label still names the field for assistive tech. Use it when the layout shows the name elsewhere, such as a settings row. Scrubbing needs the label shown. |
| `value` | `number` | – | Controlled value. Pair it with `onValueChange`. |
| `defaultValue` | `number` | `0` | Uncontrolled starting value. |
| `onValueChange` | `(value: number) => void` | – | Called on every change: a step, a key, a scrub, or a valid draft as it is typed. |
| `min` | `number` | `0` | Lowest value. Steps count from `min` when it is finite. |
| `max` | `number` | `Number.MAX_SAFE_INTEGER` | Highest value. |
| `step` | `number` | `1` | Distance of one step. Fraction digits follow its precision. |
| `largeStep` | `number` | ten steps | Distance for PageUp, PageDown and Shift with an arrow. |
| `description` | `string` | – | Text under the control, linked with `aria-describedby`. |
| `disabled` | `boolean` | `false` | Disables the input and both buttons. |
| `id` | `string` | generated | Id of the input. |
| `prefix`, `suffix` | `string \| (value: number) => string` | – | Text before or after the number, such as `"$"` or a unit that follows the value. |
| `scrub` | `boolean` | `false` | Drag the label sideways to change the value, one step every few pixels. |
| `locale` | `string` | `"en-US"` | Formatting locale. Fixed by default, so server and client render the same digits. |
| `formatOptions` | `{ minimumFractionDigits?, maximumFractionDigits?, useGrouping? }` | – | Overrides the fraction digits and grouping. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Control height, type size and default width. |
| `limitHint` | `boolean \| (edge, limit) => string` | `true` | The note beside the label when a press meets a limit or a typed value passes one. `false` hides it; a function writes the copy. |

### Empty values

Pass `allowEmpty` for a number that may be unset, such as a model setting left to the provider's default. The value is then `number | null`, and these props apply:

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `allowEmpty` | `true` | – | The field may be empty. Without it, the value is always a number and `onValueChange` never gets `null`. |
| `value` | `number \| null` | – | `null` is an empty field, not an uncontrolled one. |
| `defaultValue` | `number \| null` | `null` | Uncontrolled starting value. |
| `onValueChange` | `(value: number \| null) => void` | – | Gets `null` when the text is cleared. |
| `placeholder` | `string` | – | Shown in place of the number while the value is `null`, such as `"Default"`. Screen readers hear it as the value. |
| `emptyStart` | `number` | `min`, or `0` | The value the first press of a button, an arrow key or a scrub sets on an empty field. Later presses step from it. |

```tsx
const [temperature, setTemperature] = useState<number | null>(null);

<NumberField label="Temperature" hideLabel size="sm" allowEmpty value={temperature} onValueChange={setTemperature}
  placeholder="Default" emptyStart={1} min={0} max={2} step={0.1} />
```

Leave a `null` setting out of the request, so the model uses its own default.

## Size

The control is `--number-field-width` wide, capped at its container: by default 164px at `sm`, 196px at `md` and 228px at `lg` at scale 1. In a flex row it keeps that width; set `--number-field-width` on the field or a parent to change it.

## Behavior

- **Typing.** A draft that parses, sits within the limits and lands on a step applies as it is typed. Others apply on Enter or blur: they snap to the nearest step and clamp to the limits. Escape restores the value from before the draft.
- **Keys.** ArrowUp and ArrowDown step, PageUp, PageDown and Shift with an arrow take a large step, and Home and End reach the limits. Holding a key or a button repeats, speeding up gently.
- **Limits.** At a limit the button dims but stays in the tab order. Pressing it strains the value toward the limit and shakes the button. A typed value past the maximum warns at once; one under the minimum waits a moment, since "1" is often the start of "12".
- **Accessibility.** The input has the `spinbutton` role with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and an `aria-valuetext` that includes the prefix and suffix. An empty field has no `aria-valuenow`, and its `aria-valuetext` is the placeholder (or "Empty"). Button presses and limits are announced in a polite live region.
- **Motion.** Digits roll in the direction of change. Under reduced motion they change at once, and a press at a limit tints the value instead of straining it.

## Changed in v0.5.4

- `allowEmpty` lets the value be `null`, with `placeholder` and `emptyStart`.
- `hideLabel` hides the label row from view and keeps the label for assistive tech.
- The control keeps its width in a flex row. It used `min(100%, …)`, which let a field in a row shrink to its digits.
