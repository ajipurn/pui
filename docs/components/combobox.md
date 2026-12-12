# Combobox

```tsx
import { Combobox, type ComboboxOption } from "pui/combobox";

const options = [
  { value: "jkt", label: "Jakarta", keywords: ["Indonesia"] },
  { value: "kul", label: "Kuala Lumpur", disabled: true },
] satisfies ComboboxOption[];

<Combobox label="Office" name="office" options={options}
  value={office} onValueChange={setOffice} placeholder="Find an office" />
```

Supply options with unique string values. Use `value` and `onValueChange` or an uncontrolled `defaultValue`. The clear action emits the empty string. The visible input displays the chosen label when closed. With `name`, the submitted value is the **option value**, including when a search is in progress.

- Focus opens the list. Search matches the label and optional `keywords` without case sensitivity. Include the value in `keywords` to make an ID searchable.
- Arrows skip disabled options and wrap. Page Up and Page Down jump through long lists. Enter chooses the active row. Escape and blur discard the query.
- `renderOption(option, { active, selected })` can use additional fields from your option type. Keep custom rows at the same height. Above 60 matches, the list measures one row and mounts only the visible window and nearby options. Keep the options array stable for large lists.
- `label`, `hideLabel`, `description`, `error`, `rootClassName` and `size` follow [Input](input.md). The ref and `className` target the input. `contentClassName` styles the popup, which carries the current theme into a portal. The options scroll inside `[data-slot="combobox-viewport"]` under an OverlayScrollbars overlay scrollbar. Set padding on the popup, which passes it to the viewport. While the list is open, the field shows its accent border and focus ring without the outline, like an open Select. Use `clearLabel` and `emptyMessage` for localized copy.

The gallery includes a 5,000-option example. `bun run check:ui` verifies search, disabled options, form submission, focus inside a dialog and the mounted window.
