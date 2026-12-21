# Combobox

```tsx
import { Combobox, type ComboboxOption } from "pui-kit/combobox";

const options = [
  { value: "jkt", label: "Jakarta", keywords: ["Indonesia"] },
  { value: "kul", label: "Kuala Lumpur", disabled: true },
] satisfies ComboboxOption[];

<Combobox label="Office" name="office" options={options}
  value={office} onValueChange={setOffice} placeholder="Find an office" />
```

Supply options with unique string values. Use `value` and `onValueChange` or an uncontrolled `defaultValue`. The clear action emits the empty string. The visible input displays the chosen label when closed. With `name`, the submitted value is the **option value**, including when a search is in progress.

- Focus opens the list. Search matches the label and optional `keywords` without case sensitivity. Include the value in `keywords` to make an ID searchable.
- Arrows skip disabled options and wrap. Page Up and Page Down jump through long lists. Enter chooses the active row. If a search returns exactly one result and it is enabled, Enter selects it directly. Escape and blur discard the query.
- `renderOption(option, { active, selected })` can use additional fields from your option type. Keep custom rows at the same height and keep the options array stable for large lists.
- `label`, `hideLabel`, `description`, `error`, `rootClassName` and `size` follow [Input](input.md). The ref and `className` target the input. `contentClassName` styles the popup, which carries the current theme into a portal. The options scroll inside `[data-slot="combobox-viewport"]` under an OverlayScrollbars overlay scrollbar. Set padding on the popup, which passes it to the viewport. While the list is open, the field shows its accent border and focus ring without the outline, like an open Select. Use `clearLabel` and `emptyMessage` for localized copy.

## Long lists

Up to 60 matches render directly. Above that threshold, the Combobox uses [UI SDK’s virtualizer](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer) to render the visible rows plus five extra rows on either side. The active option stays mounted when you scroll away so the input’s `aria-activedescendant` still points to a real option. The next arrow key brings keyboard navigation back into view.

The SDK is an internal dependency pinned to a beta release. Combobox, [Multi Select](multi-select.md) and [Morph Select](morph-select.md) share [option layout](../../src/components/pui/lib/use-option-window.ts). The [virtual row hook](../../src/components/pui/lib/use-virtual-rows.ts) manages the SDK subscription and cleanup for these menus and [Data Grid](data-grid.md). Search, selection, focus and popup motion remain in PUI. Consumers keep importing from `pui-kit/combobox`.

Try the Model field under Examples in the gallery. It contains 5,000 options. `bun run check:ui` checks filtering across the virtualization threshold, keyboard wrapping, offscreen focus, disabled options, form submission and focus inside a dialog.
