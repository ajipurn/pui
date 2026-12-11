# select (v0.3.0)

Import: `@/components/pui/select/select`.

## Added or changed
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `label` | `ReactNode` (required) | | Was `string`. A `<label for>` on the trigger. |
| `hideLabel` | `boolean` | `false` | New. Hides the label from view; it still names the trigger. |
| `description` | `string` | | Unchanged from Arc: hint under the trigger, in `aria-describedby`. |
| `error` | `string` | | New. Copy under the trigger in the danger colour with `role="alert"`; sets `aria-invalid="true"` on the trigger and joins `aria-describedby`. The border stays danger on hover, press and open. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | New. Trigger height from `--pui-control-height-<size>`. Radius from the same size's `--pui-radius-<size>` (7/10/12/14px). xs takes 12px type and 8px padding and gap; lg takes 16px padding. The chevron is 12px at xs and 14px at sm. The menu is the same at every size: `--pui-radius-menu` around a 4px inset, rows `--pui-control-height-sm` with `--pui-radius-sm`. md is Arc's trigger. |
| `options` | `SelectOption[]` | | Was `{ value, label: string, disabled? }[]`; each option may now carry a `description`. |

New export `SelectOption`:

| Field | Type | Note |
| --- | --- | --- |
| `value` | `string` | |
| `label` | `string` | The option's accessible name, its typeahead text, and what the trigger shows. |
| `description` | `ReactNode` | New. A muted 12px second line under the label in the list; that row grows from 32px to the lg height (48px) for one line. The option reads it as its accessible description (`aria-describedby`), not as part of its name. The trigger, typeahead and the hidden form `<option>` use the label only. Options without it keep Arc's single-line markup. |
| `disabled` | `boolean` | |

Unchanged and still forwarded to Radix `Select.Root`: `value`, `defaultValue`, `onValueChange`, `name`, `required` (also `aria-required` on the trigger), `disabled`, `autoComplete`, `form`, `open`, `defaultOpen`, `onOpenChange`, `dir`. `ref`, `id` and `className` go on the trigger. Inside a `<form>` with a `name`, Radix renders a hidden native `<select>`, so the value is in the form data. `value=""` shows the placeholder unless an option has the value `""` (v0.4.0).

## Added in v0.4.0
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `variant` | `"default" \| "quiet"` | `"default"` | pui. `quiet` drops the trigger's border and fill until hover, press or open, for a select inside a table row or a toolbar. Focus still draws the keyboard outline. |
| `rootClassName` | `string` | | pui. Lands on the field around the label, trigger and messages, for layout (grid placement, width, margins). `className` stays on the trigger, as in Arc. |
| `placeholder` | `string` | `"Select an option"` | Now shows only while no option's value matches `value`, so an option may use the value `""` (a "None" or "Do not import" choice). Radix reserves `""`, so pui maps that option to a stand-in internally; `onValueChange` still receives `""`. With `name`, a form gets the real value from a hidden input. |

```tsx
<Select label={`Role for ${member.name}`} hideLabel size="sm" variant="quiet" value={role} onValueChange={setRole} options={roles} />
<Select label="Map to" rootClassName={styles.cell} value={target ?? ""} onValueChange={(v) => setTarget(v || null)}
  options={[{ value: "", label: "Do not import" }, ...fields]} />
```

Breaking changes from v0.3.0: a `value` that matches no option now shows the placeholder instead of an empty trigger. A value of `""` selects an option whose value is `""` when there is one.

## Usage
```tsx
<Select
  label="Provider"
  hideLabel
  size="sm"
  placeholder="Choose a provider"
  options={providers.map((p) => ({ value: p.id, label: p.name }))}
  value={providerId}
  onValueChange={setProviderId}
  error={missing ? "Choose a provider." : undefined}
/>

<Select
  label="Start from a prompt"
  options={[
    { value: "none", label: "None" },
    ...published.map((p) => ({ value: p.key, label: p.name, description: `v${p.active_version}` })),
  ]}
  value={promptKey}
  onValueChange={setPromptKey}
/>
```

## For the template
- `onChange(value)` becomes `onValueChange(value)`; `isDisabled`/`disabled` stays `disabled`; `aria-label` becomes `label="…" hideLabel`; `size="sm"` keeps its name.
- The kit's option `description` maps one to one: the Playground provider and prompt pickers, the Models catalog picker and the Agent provider picker pass their options unchanged.
- The kit's ReactNode option `label` and its typeahead `text` have no pui equivalent. No template `<Select>` uses either (every option label is a string), so pui keeps `label: string`, which is also the typeahead text. Drop `text` from the kit's `Option` type when moving.

The field root keeps its rows at their own height (`align-content: start`), so a form grid that stretches the field, for example next to a field with a `description`, does not stretch the control.
