# search-field (v0.3.0)

Import: `@/components/pui/search-field/search-field`.

## Added or changed
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `label` | `ReactNode` (required) | | Was `string`. A `<label for>` on the input. |
| `hideLabel` | `boolean` | `false` | New. Hides the label from view; screen readers still read it. |
| `description` | `string` | | New. Hint under the field, in `aria-describedby`. |
| `error` | `string` | | New. Copy under the field in the danger colour with `role="alert"`; sets `aria-invalid="true"` and joins `aria-describedby`. The border stays danger on hover and focus. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | New. Height from `--pui-control-height-<size>`. Radius from the same size's `--pui-radius-<size>` (7/10/12/14px). xs and sm also take smaller type (12/13px, never under the 16px phone floor), 12/14px icons and a 16/20px clear button; md and lg have a 24px clear button, and lg 16px inline padding. md is Arc's field. |
| `value` | `string` | | Was required. Leave it out for an uncontrolled field. |
| `defaultValue` | `string` | `""` | New. Starting text of an uncontrolled field. |
| `onValueChange` | `(value: string) => void` | | Was required. Every change as the new text: typing, Escape and the clear button. |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | | Was dropped; now reaches the input. The clear button empties the input through its own input event, so `onChange` hears a clear too. |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "type" \| "size" \| "value" \| "defaultValue">` | | `name`, `placeholder`, `autoComplete`, `disabled`, `ref` and the rest reach the `<input type="search">`. `className` goes on the input. |

## Usage
```tsx
<SearchField label="Search runs" hideLabel size="sm" placeholder="Search runs" value={query} onValueChange={setQuery} />
<SearchField label="Search" name="q" defaultValue="nightly" />
```

## For the template
- `onChange(value)` becomes `onValueChange(value)`; the kit's `aria-label ?? placeholder` becomes `label="…" hideLabel`; `size="sm"` keeps its name.
- Escape clears the field (the browser's search-input behaviour), like the kit's react-aria `SearchField`.

The field root keeps its rows at their own height (`align-content: start`), so a form grid that stretches the field, for example next to a field with a `description`, does not stretch the control.

## Added in v0.4.0
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `rootClassName` | `string` | | pui. Lands on the field around the label, search box and messages, for layout (`flex: 1` in a row, width, grid placement), so you no longer wrap the SearchField in a div. `className` stays on the `<input>`, as in Arc. |

```tsx
<form className={styles.query} role="search" onSubmit={search}>
  <SearchField rootClassName={styles.queryField} label="Query" hideLabel size="sm" value={query} onValueChange={setQuery} />
  <Button type="submit" size="sm">Search</Button>
</form>
```
