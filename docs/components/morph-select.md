# Morph Select

The trigger expands into a list. A highlight follows the pointer, and the selected label moves into the trigger when the list closes.

```tsx
import { MorphSelect, type MorphSelectItem } from "@/components/pui/morph-select/morph-select";

const destinations: MorphSelectItem[] = [
  { value: "auto", label: "Automatic" },
  { label: "Asia Pacific", options: [
    { value: "sin", label: "Singapore", meta: "SIN", keywords: "Southeast Asia" },
    { value: "nrt", label: "Tokyo", meta: "NRT", disabled: true },
  ] },
];

<MorphSelect label="Deployment target" items={destinations}
  defaultValue="auto" name="region" searchable />
```

Use a unique string value for every option across all groups. Pass `value` and `onValueChange(value, option)` for a controlled field. Use `null` to show the placeholder. With `name`, a hidden form field holds the chosen value.

- Search turns on automatically above eight options. Pass `searchable` or `searchable={false}` to override it. Search checks each option’s label, meta and keywords. Add the group name to the keywords to make it searchable.
- Arrow keys skip disabled options. Page Up and Page Down move by eight enabled options. Home and End jump to the first or last option when the search field is empty. With search disabled, type a label prefix to move the highlight.
- Enter chooses the active option. Escape dismisses the list and restores focus. Tab leaves the control without changing the choice.

## Long lists

Try the 5,000 nodes under Examples. Type `Tokyo` for a group, `4098` for a single node, or clear the search and press End to reach the final group.

The list shares [virtualization](../../src/components/pui/lib/use-option-window.ts) with Combobox and Multi Select. More than 60 rows including group headings activate windowing. The keyboard target stays mounted when scrolled out of view. The list releases its rows after the closing animation. Keep the items array stable so the component can reuse its search and navigation data.
