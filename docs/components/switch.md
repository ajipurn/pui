# Switch

```tsx
import { Switch } from "@/components/pui/switch/switch";

<Switch label="Email updates" checked={updates} onCheckedChange={setUpdates} />
<label htmlFor="sync">Sync changes</label>
<Switch id="sync" size="sm" defaultChecked />
```

`Switch` accepts the Radix root props, including `name`, `value`, `disabled`, `required`, `className` and a button ref. Supply a React `label`, an associated external label or an accessible name. The label wrapper only renders when a label is present.

Use `checked` with `onCheckedChange` or `defaultChecked`. Press Space to toggle. The thumb follows the writing direction and respects reduced motion.

The track uses `sm` (34 × 20), `md` (42 × 24, default) or `lg` (48 × 28) at scale 1. Its slots are `switch-row`, `switch` and `thumb`.
