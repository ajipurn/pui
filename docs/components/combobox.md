# combobox (v0.3.0)

Import: `@/components/pui/combobox/combobox`.

## Added
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `renderOption` | `(option: T, state: { active: boolean; selected: boolean }) => ReactNode` | – | Draws a row's content in place of its label (the selected check stays at the end). Filtering still matches `label` and `keywords`, so put an id or alias in `keywords`. In a long list every row must render at the same height: the first rendered row sets it. |
| `hideLabel` | `boolean` | `false` | Hides the label from view; it still labels the input and names the listbox (`"<label> options"`). |
| `error` | `string` | – | Copy under the field in the danger colour, `role="alert"`; sets `aria-invalid` and joins `aria-describedby`. The border stays danger on hover and focus. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | Control height from `--pui-control-height-<size>`, radius from the same size's `--pui-radius-<size>` (7/10/12/14px). xs and sm also take smaller type (12/13px, never under the 16px phone floor), 12/14px icons and a 16/20px clear button; md and lg have a 24px clear button, and lg 16px inline padding. md is Arc's field. |
| `description` | `string` | – | Unchanged from Arc: helper copy under the field, in `aria-describedby`. |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "value" \| "defaultValue" \| "onChange" \| "placeholder" \| "size">` | – | Still forwarded to the input. New: your `onClick` and `onKeyDown` now run before the combobox's own (Arc dropped them), and your `aria-describedby` / `aria-invalid` are merged instead of replaced. |

New exports: `ComboboxOptionState`, `ComboboxSize`. `Combobox` and `ComboboxProps` are generic over the option type (`T extends ComboboxOption`), so `renderOption` sees the fields you add.

## Behaviour added
- Long lists render only the rows in view plus 6 on each side; spacers keep the scrollbar the length of the whole list. A list that fits renders whole with Arc's markup, so short lists (and the uiarc preview) are unchanged.
- When rows are left out, each row carries `aria-setsize` (the filtered count) and `aria-posinset`. `aria-activedescendant` always points at a row in the page: the arrow keys scroll their highlight into the window, and a highlight scrolled away by the wheel is dropped from the input until it returns.
- Opening centres the selected option in the list; each new query starts at the top of its matches.
- With nothing highlighted and no query, ArrowDown / ArrowUp start on the selected option (the list opened centred there); otherwise ArrowDown takes the first option and ArrowUp the last (Arc's ArrowUp landed on the one before the last). PageDown / PageUp move the highlight a list's height. Hover no longer scrolls the list.
- Each option's search text is lowercased once per `options` array, not per keystroke. Pass a stable array (`useMemo`) for thousands of options.

## Performance
Measured on a production build of the gallery, 5,000 options with two-line `renderOption` rows, Chromium, median of 5 runs, alternating with a temporary copy of Arc's combobox (`/tmp/scripts/combobox-perf.mjs`, outputs in `.re/combobox/v030/`). Opening: 27 ms to the next frame (Arc 95 ms). Each keystroke: one frame, 13 to 15 ms (Arc 30 ms for the first letter, which matches 2,600 rows). At 4x CPU throttle: opening 71 ms (Arc 389 ms), keystrokes 14 to 18 ms (Arc 89 ms). A profile of opening puts most of the time in page layout and style (forced by the row measurement and the gallery's scroll area) rather than in rendering, which draws 19 rows.

## Usage
```tsx
interface Model extends ComboboxOption { price: string }
const options: Model[] = models.map((m) => ({ value: m.id, label: m.name, keywords: [m.id], price: m.price }));

<Combobox
  label="Model"
  hideLabel
  size="md"
  options={options}
  value={model}
  onValueChange={setModel}
  placeholder="Search models…"
  emptyMessage="No matching model"
  renderOption={(m) => (
    <span style={{ display: "grid" }}>
      {m.label}
      <small>{m.value} · {m.price}</small>
    </span>
  )}
/>
```

## For the template
- Replaces `ModelPicker` (react-aria `ComboBox` + `Virtualizer`/`ListLayout`): `onChange` becomes `onValueChange`, `aria-label` becomes `label` (+ `hideLabel` inside a `Field` that draws its own label), `disabled` stays. No `Virtualizer` is needed; rows are windowed inside the combobox.
- Options are `{ value, label }`; for a list of ids use `{ value: id, label: id }`. `value` becomes part of each row's DOM id (as in Arc), so it must not contain spaces. Keep the bound model listed when the provider dropped it (prepend it, as ModelPicker does), and keep the plain `Input` fallback when the provider listed nothing.
- The value must be one of the options, as in ModelPicker (no `allowsCustomValue`): Escape or a click outside closes the list and puts the chosen label back. Unlike react-aria, Tab leaves the list open (Arc's behaviour).
- react-aria announced "N options available." in a live region; pui does not. Screen readers get the count from `aria-setsize` on each row of a long list. `ModelPicker.test.tsx` should assert the rendered `[role=option]` rows and `aria-setsize` instead of the `[aria-live]` text.
- Selection fires on Enter or click, as `onValueChange(value)`; clearing fires `onValueChange("")`.

The field root keeps its rows at their own height (`align-content: start`), so a form grid that stretches the field, for example next to a field with a `description`, does not stretch the control.
