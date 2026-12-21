# Drawer

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerClose } from "@/components/pui/drawer/drawer";
import { Button } from "@/components/pui/button/button";

<Drawer>
  <DrawerTrigger asChild><Button>Export options</Button></DrawerTrigger>
  <DrawerContent title="Export project" description="Choose files to include." width="26rem"
    actions={<DrawerClose asChild><Button size="sm">Done</Button></DrawerClose>}>
    <ExportFields />
  </DrawerContent>
</Drawer>
```

`Drawer` uses Radix Dialog. Use `defaultOpen` for local state or pair `open` with `onOpenChange`. A modal drawer traps focus and restores focus to its opener on close. Use `modal={false}` to keep the surrounding page interactive.

| DrawerContent prop | Behavior |
| --- | --- |
| `title`, `description` | The required title names the drawer. An optional description provides context. |
| `side` | Opens at `right` by default. Other edges are `left`, `top` and `bottom`. |
| `width` | Accepts a number in pixels or a CSS length for left and right drawers. Default width is 30rem times the scale, or 22rem times the scale in a container. |
| `actions`, `closeLabel` | Place controls before the built-in close button and translate its "Close" label. |
| `container` | Pass a positioned element to contain the overlay and panel. The default portal target is the body. |
| `children` | The scrollable body. Header actions stay in view. |

Drag the title area toward the opening edge by at least a third of the panel size to dismiss. Press Escape or use the close button for keyboard dismissal. Radix content props such as `onEscapeKeyDown`, `onCloseAutoFocus`, `className` and `style` reach the panel. The [theme](../theme.md#portals) follows the portal.

`useDrawerItem(item)` remembers the latest non-null item so an exit animation can keep displaying its contents when a parent clears the current selection. Control visibility from the original selection.
