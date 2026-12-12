# Multi Select

```tsx
import { MultiSelect } from "pui/multi-select";

const projects = [
  { value: "atlas", label: "Atlas" },
  { value: "lumen", label: "Lumen", disabled: true },
  { value: "vela", label: "Vela" },
];

<MultiSelect label="Projects" options={projects}
  defaultValue={["atlas"]} maxVisible={2} onValueChange={setProjects} />
```

Use unique string values. For controlled selection, pass `value` and `onValueChange` together. The first `maxVisible` selections appear as chips and the remaining count appears beside them. The clear button resets the selection to an empty array.

Focus stays on the trigger while the list is open. Arrow keys wrap and skip disabled options. Home and End jump to the first and last enabled options. Page Up and Page Down move by about one viewport. Enter toggles the highlighted option. Escape closes the list and keeps the selections.

Try the 5,000 projects under Examples in the gallery. Lists with more than 60 options use the same [virtualization as Combobox](combobox.md#long-lists). The active option stays mounted when you scroll away. Keep the options array stable between renders so the label lookup can be reused.
