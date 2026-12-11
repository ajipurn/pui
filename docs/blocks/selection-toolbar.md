# selection-toolbar

A floating bar that appears while items are selected. It shows a rolling count, your bulk actions, and a clear button. The app owns the selection: pass its size as `count`, and reset it in `onClear` or after an action runs.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `count` | `number` | required | Number of selected items. The bar enters above 0 and leaves at 0. |
| `actions` | `SelectionAction[]` | required | Bulk actions, drawn as pui ghost Buttons after the count. |
| `onClear` | `() => void` | required | Called by the clear button. Reset your selection here. |
| `noun` | `string` | `"item"` | Singular noun. The bar adds an `s` when `count` is not 1. |
| `className` | `string` | – | Added to the bar, for positioning. |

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
import { SelectionToolbar } from "pui/selection-toolbar";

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

- `blocks/selection-toolbar/checkbox.tsx` is gone. Use pui's `Checkbox` (`pui/checkbox`) for the rows.
- `blocks/selection-toolbar/demo.module.css` moved to the gallery (`src/demos/selection-toolbar-demo.module.css`). It was never part of the block.
- The action and clear buttons are pui `Button` / `IconButton` (ghost, `sm`), so they take pui's size, radius, and secondary text color. A destructive action is pui's `ghost-danger` Button (v0.4.0): the danger color with a danger tint on hover and press.
