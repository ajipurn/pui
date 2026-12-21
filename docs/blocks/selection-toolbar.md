# selection-toolbar

A bar that appears while items are selected. It shows a rolling count, your bulk actions, and a clear button. The app owns the selection: pass its size as `count`, and reset it in `onClear` or after an action runs.

It renders inline, where you place it, or floats: `placement="floating"` portals it to the foot of the window, above the safe area, centred over `anchor` (the table's panel, say) and following that box as it resizes or the page scrolls, so a bar beside a sidebar sits under the table rather than the window. On a screen 520px wide or narrower the floating bar spans the window. The dock stacks at `--pui-selection-toolbar-z-index` (40, under drawers and dialogs) and sits `--pui-selection-toolbar-offset` (16px) above the foot.

The count reads "7 selected": the number in the foreground, the word muted. Screen readers hear the noun too, "7 projects selected", in a polite live region. Escape clears the selection while focus is in the bar (a first Escape closes the clear button's tooltip), and the clear button carries a "Clear selection" tooltip as well as its name.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `count` | `number` | required | Number of selected items. The bar enters above 0 and leaves at 0. |
| `actions` | `SelectionAction[]` | required | Bulk actions, drawn as pui ghost Buttons after the count. |
| `onClear` | `() => void` | required | Called by the clear button. Reset your selection here. |
| `noun` | `string` | `"item"` | Singular noun for screen readers, which hear "7 projects selected". An `s` is added when `count` is not 1. The bar shows "7 selected". |
| `placement` | `"inline" \| "floating"` | `"inline"` | `floating` portals the bar to the foot of the window. |
| `anchor` | `HTMLElement \| RefObject<HTMLElement \| null> \| null` | – | With `floating`: the element the bar centres over. Without it, the window. |
| `size` | `"sm" \| "md"` | `"sm"` | The buttons and the text on the control ramp; the bar keeps its corner concentric with theirs. |
| `appearance` | `"raised" \| "inverted"` | `"raised"` | `raised` is a raised surface with a firm border; `inverted` is a dark bar for busy content, with light ghost buttons and a softened danger colour. |
| `className` | `string` | – | Added to the bar. |

## Types

```ts
export interface SelectionAction {
  label: string;          // button text, also the React key, so keep labels unique
  icon?: ReactNode;
  onClick: () => void;    // runs the action on your selection
  destructive?: boolean;  // danger color
}
```

## Usage

```tsx
import { SelectionToolbar } from "@/components/pui/blocks/selection-toolbar/selection-toolbar";

const [selected, setSelected] = useState<Set<string>>(new Set());

<SelectionToolbar
  count={selected.size}
  noun="invoice"
  onClear={() => setSelected(new Set())}
  actions={[
    { label: "Export", icon: <Download size={16} />, onClick: () => exportInvoices([...selected]) },
    {
      label: "Delete",
      icon: <Trash2 size={16} />,
      destructive: true,
      onClick: async () => {
        await deleteInvoices([...selected]);
        setSelected(new Set());
      },
    },
  ]}
/>;
```

## Breaking changes from v0.3.0

- `blocks/selection-toolbar/checkbox.tsx` is gone. Use pui's `Checkbox` (`checkbox/checkbox.tsx`) for the rows.
- `blocks/selection-toolbar/demo.module.css` moved to the gallery (`src/demos/selection-toolbar-demo.module.css`). It was never part of the block.
- The action and clear buttons are pui `Button` / `IconButton` (ghost, `sm`), so they take pui's size, radius, and secondary text color. A destructive action is pui's `ghost-danger` Button (v0.4.0): the danger color with a danger tint on hover and press.
