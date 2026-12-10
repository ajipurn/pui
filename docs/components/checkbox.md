# checkbox (v0.3.0)

Import: `@/components/pui/checkbox/checkbox`.

## Added or changed
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `indeterminate` | `boolean` | `false` | New. Shows the dash and sets `aria-checked="mixed"` whatever `checked` is. Like a native checkbox, it only changes the look: a click toggles `checked` (false becomes true, true becomes false). |
| `checked` | `boolean \| "indeterminate"` | | Unchanged (Radix). Controlled when set. `checked="indeterminate"` still works; a click on it reports `true`. |
| `defaultChecked` | `boolean \| "indeterminate"` | `false` | Unchanged. |
| `onCheckedChange` | `(checked: boolean) => void` | | Was `(checked: boolean \| "indeterminate") => void`. A click never produced `"indeterminate"`, so handlers typed for the old signature still compile and see the same values. The one exception: a form reset back to an initial `"indeterminate"` now reports `false`. |
| `label`, `description` | `ReactNode` | | Were `string`. Rich content now renders inside the `<label>` and the description. |

Everything else (`disabled`, `name`, `value`, `required`, `id`, `aria-*`) passes through to Radix's checkbox as before.

## Usage
```tsx
<Checkbox
  label="Select all"
  checked={allSelected}
  indeterminate={someSelected && !allSelected}
  onCheckedChange={(on) => setSelection(on ? allIds : [])}
/>
```

## For the template
- The template's `Checkbox checked onChange indeterminate children` maps to `checked`, `onCheckedChange`, `indeterminate`, and `label` (rich content allowed). Without a label, pass `aria-label`.
- Radix renders a `button role="checkbox"`, not an `<input>`: the template test that reads `input.indeterminate` must check `aria-checked="mixed"` instead.
- The hit area is pui's 40px (`--pui-control-height-md`) box around an 18px square, not the template's 16px box.
