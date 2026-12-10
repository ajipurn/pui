# textarea (v0.3.0)

Import: `@/components/pui/textarea/textarea`.

## Added or changed
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `label` | `ReactNode` (required) | | Was `string`. Always rendered as a `<label for>`. |
| `hideLabel` | `boolean` | `false` | New. Hides the label from view; screen readers still read it. |
| `description` | `string` | | Unchanged from Arc: helper copy under the field, joined into `aria-describedby`. |
| `error` | `string` | | Unchanged from Arc: copy in the danger colour with `role="alert"`; sets `aria-invalid="true"` and joins `aria-describedby`. |
| `...props` | `TextareaHTMLAttributes<HTMLTextAreaElement>` | | Every textarea attribute reaches the `<textarea>`, `ref` included: `value`, `defaultValue`, `onChange`, `name`, `rows`, `maxLength`, `required`, `disabled`, `placeholder`. Your `aria-describedby` and `aria-invalid` are merged. |

No `size`: a textarea's height is its `rows` (minimum 110px, as in Arc).

## Usage
```tsx
<Textarea
  label="System message"
  rows={6}
  placeholder="How the model should behave: tone, tools, answer format."
  value={system}
  onChange={(event) => setSystem(event.target.value)}
  description={`${system.length} of 4000 characters`}
/>
<Textarea label="Message" hideLabel rows={3} placeholder="Write a message" />
```

## For the template
- Replaces `<Field label hint error><Textarea … /></Field>`: pass `label`, `description` (was `hint`) and `error` to the Textarea.
- `aria-label` becomes `label="…" hideLabel`; `invalid` becomes `aria-invalid` or `error`.

The field root keeps its rows at their own height (`align-content: start`), so a form grid that stretches the field, for example next to a field with a `description`, does not stretch the control.
