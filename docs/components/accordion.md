# Accordion and Disclosure

```tsx
import { Accordion, Disclosure } from "@/components/pui/accordion/accordion";

<Accordion defaultOpen={-1} items={[
  { title: "Who has access?", content: "Invited members." },
  { title: "Where are files stored?", content: <StorageDetails /> },
]} />

<Disclosure title="Advanced settings" size="sm" open={open} onOpenChange={setOpen}>
  <AdvancedFields />
</Disclosure>
```

Both controls use Radix Accordion. Press Enter or Space on a heading to toggle its panel. Arrow keys, Home and End move between enabled headings. Panels stay mounted to retain input state. Closed panels are hidden from assistive technology.

| Prop | Accordion | Disclosure |
| --- | --- | --- |
| Content | `items` with a string `title`, React `content` and optional `disabled` flag | React `title` and `children`, optional `disabled` |
| `defaultOpen` | Zero-based index, initially 0 | Boolean, initially `false` |
| `open`, `onOpenChange` | Index of one open row or −1 for all closed | Boolean |
| `size` | `sm`, `md` (default) or `lg` | Same |
| `className` | Root element | Root element |

Use `defaultOpen` for local state or supply `open` and `onOpenChange` together. The root contains `section`, `trigger` and `panel` slots. `Accordion` is also the default export.
