# Dropdown menu

```tsx
import { DropdownMenu, type DropdownEntry } from "@/components/pui/dropdown-menu/dropdown-menu";
import { IconButton } from "@/components/pui/button/button";

const items: DropdownEntry[] = [
  { label: "Rename", onSelect: startRename },
  { type: "checkbox", label: "Pin", checked: pinned, onCheckedChange: setPinned },
  { type: "submenu", label: "Move to", items: [
    { type: "radio", value: folder, onValueChange: setFolder, options: folders },
  ] },
  { label: "Delete", separatorBefore: true, destructive: true, onSelect: confirmDelete },
];

<DropdownMenu label="Manage" items={items} />
<DropdownMenu trigger={<IconButton aria-label="Actions"><MoreIcon /></IconButton>} items={items} />
```

Supply `label` with an optional `icon`, or supply a custom `trigger`. A custom trigger must forward its ref and DOM props to a focusable element. A [Tooltip](tooltip.md) around the trigger can receive `disabled={open}` to stay out of the way while the menu is open.

Use `defaultOpen` for local state or `open` and `onOpenChange` together. `modal` defaults to true. Pass `false` for interaction outside the menu. `disabled` keeps the trigger from being focused or opening the menu. `side` defaults to `bottom` and `align` to `end`. The popup can flip to stay on screen. `dir` sets reading direction. `contentClassName` targets the main popup. A menu taller than the screen scrolls under an OverlayScrollbars overlay scrollbar. Set padding on the popup, which passes it to the scrolling area. Both menu and submenu inherit the [PUI theme](../theme.md#portals).

## Entry types

| Type | Use |
| --- | --- |
| `item` or omitted | Set `onSelect` for an action. Optional `current` adds a check and `aria-current`. `destructive` applies the danger color. |
| `checkbox` | Pass `checked` and `onCheckedChange`. Toggling leaves the menu open. |
| `radio` | A group with optional `label`, `value`, `onValueChange` and a readonly `options` array. Each option has a unique value and label. Selecting an option closes the menu. |
| `label` | A noninteractive heading with React content and optional icon and description. |
| `submenu` | A nested array of `items`. Open it by pointer or with the arrow toward the submenu. |

## Search

Pass `search` (`label`, optional `placeholder`, `value` and `onValueChange`) to put a field above the rows. The app filters `items` by its value; the menu does not filter. The menu opens into the field on a pointer device and leaves it alone on a touch screen, where the keyboard would cover the rows. Typing on a row goes to the field instead of the rows' type-ahead, Arrow Down moves from the field to the first row and Arrow Up from the first row back, Enter picks the first row, and Escape clears the field before it closes the menu. With a field, the panel is a dialog that holds the field and a menu of the rows, because a menu may contain only rows.

Every entry can have `separatorBefore`. Interactive rows support `icon`, `description`, `accessory` and `disabled`. Actions and radio changes run after the menu closes and restores focus. This lets a [Dialog](dialog.md) or [Drawer](drawer.md) opened by the action return focus to the original trigger. For controlled menus, apply the close request in `onOpenChange`.
