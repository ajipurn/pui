# Textarea

```tsx
import { Textarea } from "@/components/pui/textarea/textarea";

<Textarea label="Release notes" rows={5} maxLength={240} size="sm"
  description={notes.length + " / 240 characters"}
  error={notes.trim() ? undefined : "Add a summary."}
  value={notes} onChange={(event) => setNotes(event.target.value)} />
```

`Textarea` accepts native textarea attributes and forwards the ref to the textarea. Use `value` and `onChange` or an uncontrolled `defaultValue`. `rows` defaults to 4. `resize` accepts `vertical` (default), `none` or `both`.

The required `label`, optional `hideLabel`, `description`, `error` and `rootClassName` work like [Input](input.md). The `size` options are `xs`, `sm`, `md` (default) and `lg`. Size adjusts the font, padding, corners and minimum height. `className` styles the textarea itself.
