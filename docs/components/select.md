# Select

```tsx
import { Select } from "@/components/pui/select/select";

<Select label="Access" name="access" defaultValue="team" options={[
  { value: "team", label: "Team", description: "Everyone in the workspace" },
  { value: "", label: "No access" },
  { value: "admin", label: "Admin", disabled: true },
]} />
```

`SelectOption` has a unique string `value`, string `label`, optional React `description` and optional `disabled`. The accessible option name includes both visible lines. Typeahead and trigger text use the label alone. An empty string is a valid choice and reaches both `onValueChange` and the submitted form. A missing selection shows `placeholder`, which defaults to “Select an option”.

Use `value` with `onValueChange`, or `defaultValue`. The Radix root also accepts `name`, `form`, `required`, `disabled`, `autoComplete`, `dir`, `open`, `defaultOpen` and `onOpenChange`.

The field uses the same `label`, `hideLabel`, `error`, `description` and `size` contract as [Input](input.md). Choose `variant="quiet"` for a toolbar. The default is `default`.

Use `rootClassName` for the field, `className` for the trigger and `contentClassName` for the portalled list. The ref and `id` target the trigger. Slots include `trigger`, `select-popup` and `option`. The list carries the nearest PUI theme and uses `--pui-select-z-index`. A long list scrolls under an OverlayScrollbars overlay scrollbar. The popup's padding becomes the scrolling list's padding.
