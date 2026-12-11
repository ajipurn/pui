# input (v0.3.0)

Import: `@/components/pui/input/input`.

## Added or changed
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `label` | `ReactNode` (required) | | Was `string`. Always rendered as a `<label for>`, so the input always has a name. |
| `hideLabel` | `boolean` | `false` | New. Hides the label from view; screen readers still read it. |
| `description` | `string` | | Unchanged from Arc: helper copy under the field, joined into `aria-describedby`. |
| `error` | `string` | | Unchanged from Arc: copy under the field in the danger colour with `role="alert"`; sets `aria-invalid="true"` and joins `aria-describedby`. The border stays danger on hover and focus. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | New. Height from `--pui-control-height-<size>`. Radius from the same size's `--pui-radius-<size>` (7/10/12/14px). xs and sm also take smaller type (12/13px, never under the 16px phone floor); xs has 8px inline padding and lg 16px. md is Arc's field. |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "size">` | | Every other input attribute reaches the `<input>`, `ref` included: `value`, `defaultValue`, `onChange`, `name`, `type` (`number` too), `min`, `max`, `step`, `autoComplete`, `required`, `disabled`, `readOnly`, `placeholder`. Your `aria-describedby` and `aria-invalid` are merged with pui's. `className` goes on the `<input>`. |

The native `size` attribute (a width in characters) is not available: `size` is the control height.

## Added in v0.4.0
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `rootClassName` | `string` | | pui. Lands on the field around the label, input and messages, for layout (grid placement, `flex: 1`, width, margins), so you no longer wrap the Input in a div. `className` stays on the `<input>`, as in Arc. |

## Usage
```tsx
<Input
  label="Temperature"
  type="number"
  min={0}
  max={2}
  step={0.1}
  size="sm"
  value={temperature}
  onChange={(event) => setTemperature(event.target.value)}
  error={outOfRange ? "Use a value from 0 to 2." : undefined}
/>
<Input label="Search models" hideLabel placeholder="model id" value={id} onChange={(event) => setId(event.target.value)} />
```

## For the template
- Replaces `<Field label hint error><Input … /></Field>`: pass `label`, `description` (was `hint`) and `error` to the Input itself. pui wires the ids; there is no Field context.
- `aria-label` on a kit Input becomes `label="…" hideLabel`.
- `invalid` becomes `aria-invalid` (no copy) or `error="…"` (with copy).
- `description` and `error` are strings: they animate word by word and numbers roll, so a ReactNode hint needs rewording as text.

The field root keeps its rows at their own height (`align-content: start`), so a form grid that stretches the field, for example next to a field with a `description`, does not stretch the control.
