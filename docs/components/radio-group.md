# Radio group

```tsx
import { RadioGroup } from "@/components/pui/radio-group/radio-group";

<RadioGroup label="Notifications" name="updates" value={updates} onValueChange={setUpdates}
  options={[
    { label: "Daily", value: "daily", description: "One email each morning" },
    { label: "Never", value: "off" },
  ]} />
```

Pass a controlled `value` and `onValueChange`. Each option needs a unique string `value` and a text `label`. An optional `description` is linked to its radio. Set `disabled` on one option or the entire fieldset.

The group renders a native fieldset, legend and radios. Give each group a unique `name` for form submission. PUI generates one when omitted. Use `required` for browser validation. Arrow keys follow the browser's native radio behavior. `className` is applied to the fieldset.
