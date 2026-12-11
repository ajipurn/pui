# Drawer (`pui/drawer`)

Vendored from Arc UI's free `drawer` registry item. Arc's rendering, motion and drag-to-dismiss are unchanged. pui adds `aria-modal`, focus return for drawers opened from state, and `width` and `actions` on `DrawerContent`.

## Exports

`Drawer` (also the default export), `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerContentProps`, `useDrawerItem`.

## `Drawer` (root)

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called on every open and close, including a drag past a third of the panel. |
| `modal` | `boolean` | `true` | Radix root prop. Modal sets `aria-modal="true"` on the panel. |

## `DrawerContent`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` | required | The panel is labelled by it. A new title crossfades in while open. |
| `description` | `string` | – | The panel is described by it. |
| `children` | `ReactNode` | required | The body; it scrolls on its own. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` | `"right"` | Edge the panel slides from. |
| `width` | `number \| string` | `30rem` (`22rem` in a container) | pui: width of a left or right panel, any CSS length; a number is px. It always leaves a gutter, and below 40rem the panel is near full width as in Arc. |
| `actions` | `ReactNode` | – | pui: controls in the header before the close button, centred on its row. Pressing them never starts a drag. |
| `container` | `HTMLElement \| null` | – | Render inside this element instead of `<body>`; it needs `position: relative; overflow: hidden`. |
| `...props` | Radix `Dialog.Content` props | – | `className`, `style`, `onEscapeKeyDown`, `onInteractOutside`, and so on. |

`useDrawerItem(item)` returns the last non-null item, so the content stays on screen while the panel slides out after you clear the selection.

## Usage

```tsx
import { Button } from "pui/button";
import { Drawer, DrawerContent, useDrawerItem } from "pui/drawer";

const shown = useDrawerItem(recording);
<Drawer open={!!recording} onOpenChange={(open) => !open && onClose()}>
  <DrawerContent
    title={shown?.name ?? "Recording"}
    description={shown ? `${shown.source} · ${shown.length}` : undefined}
    width="40rem"
    actions={<>
      <Button size="sm" variant="ghost" onClick={download}><Download size={15} />Download</Button>
      <Button size="sm" variant="ghost" onClick={() => setDeleting(true)}><Trash2 size={15} />Delete</Button>
    </>}
  >
    <RecordingBody recording={shown} />
  </DrawerContent>
</Drawer>
```

## For the template

- `Drawer` is now a root plus `DrawerContent`. Move `title`, `description`, `actions` and `width` onto `DrawerContent`; `open` and `onOpenChange` stay on `Drawer`.
- The look is Arc's: flush to the right edge with a `--pui-radius-surface` (20px) inner radius on every screen, not the kit's inset card. Same 30rem default width.
- The header is a drag handle (drag right past a third of the panel, or flick, to close). It is off under reduced motion.
- Use `useDrawerItem` for drawers driven by a selection (`open={!!id}`), so the panel does not empty out while it slides away.
- Focus returns to the `DrawerTrigger`, or, for a drawer opened from state such as a table row, to the element that had focus before it opened, if it is still on the page.
- Layers and body type are the same as Dialog: overlay 50, panel 51, portalled to `<body>`, with pui's body type set on the panel. A `ConfirmDialog` opened from inside the drawer stacks above it.
