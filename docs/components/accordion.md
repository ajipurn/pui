# Accordion and Disclosure (`pui/accordion`)

Vendored from Arc UI's free `accordion` registry item (Radix Accordion). Exports: `Accordion`, `AccordionProps`, `AccordionItem`, default `Accordion`, and pui's `Disclosure`, `DisclosureProps`.

## Accordion (Arc's API, unchanged)

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` (required) | `{ title: string; content: ReactNode }[]` | – | Rows in order. |
| `defaultOpen` | `number` | `0` | Index open first; `-1` starts all closed. |
| `size` | `"md" \| "lg"` | `"md"` | Typographic, not a control height: `lg` is the page-level FAQ (76px rows, 62ch answers). |

Single mode: opening a row closes the other.

## Disclosure (pui addition)

One collapsible section, drawn as a one-row Accordion: the same 44px trigger row (`--pui-control-height-lg`), chevron, hairlines above and below, height spring, answer slide, and reduced-motion jump. Built on the same Radix primitive (`type="single" collapsible`), so `aria-expanded`, `aria-controls` and the labelled `region` come from Radix; closed panels turn `visibility: hidden` and leave the accessibility tree.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` | – | The trigger label. It fills the row and may shrink, so a child row with a truncating part (`min-width: 0; text-overflow: ellipsis`) truncates. |
| `children` (required) | `ReactNode` | – | The panel. |
| `open` | `boolean` | – | Controlled state; pair with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled start state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called on every toggle, controlled or not. |
| `className` | `string` | – | On the root (`width: 100%`). |

Keyboard: Enter or Space toggles; the trigger is a `button` inside an `h3`.

## Usage

```tsx
import { Disclosure } from "pui/accordion";

<Disclosure title={<>Advanced {tuned && <Badge size="sm">custom</Badge>}</>}>
  <AdvancedFields />
</Disclosure>

const [open, setOpen] = useState(false);
<Disclosure title="Arguments" open={open} onOpenChange={setOpen}>…</Disclosure>
```

## For the template

- Replaces the kit's react-aria `Disclosure` (same `title`, `defaultOpen`, `className`; adds `open`/`onOpenChange`). The kit drew a filled card with a leading chevron; pui draws Arc's accordion row: text left, chevron right, hairlines above and below, no fill.
- Stacked Disclosures (the agent run steps) each draw both hairlines; with `space-y-2` they read as separate rows. Rows are 44px; there is no compact size yet.
- The trigger takes Arc's heading type (display face, display tracking, 13px, weight 500) and sits in an `h3`, so each Disclosure adds a heading to the outline.
- In an intrinsically sized parent (an `auto` grid track, a flex item without `min-width: 0`), a nowrap title still sets the minimum width; give that parent `min-width: 0` or a `minmax(0, 1fr)` column, as the kit's `className="min-w-0 flex-1"` call site already does.
