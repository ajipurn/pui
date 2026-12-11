# dropdown-menu (v0.3.0)

Import: `@/components/pui/dropdown-menu/dropdown-menu`.

## Added or changed
`DropdownMenuProps` is now a union: either Arc's labelled trigger or your own.

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `items` | `DropdownItem[]` | | Unchanged. |
| `label`, `icon` | `string`, `ReactNode` | | Arc's trigger, unchanged. Not allowed together with `trigger`. |
| `trigger` | `ReactElement` | | New. Rendered through Radix `Trigger asChild`: the element itself becomes the trigger (it gets `aria-haspopup="menu"`, `aria-expanded`, `data-state` and the open handlers). Use a pui `Button` or `IconButton`, a plain `<button>`, or any component that forwards its ref and props to a focusable DOM element. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | New. Radix flips it when there is no room. |
| `align` | `"start" \| "center" \| "end"` | `"end"` | New. Arc's default is kept. |
| `modal` | `boolean` | `true` | New. With `false`, the rest of the page stays live while the menu is open: hover, tooltips and scrolling keep working, and a click outside closes the menu and still reaches what it hits. Use it for a flyout inside navigation, like the resource sidebar's More menu. |
| `DropdownItem.current` | `boolean` | | New. Marks the item in effect, such as the page you are on. The item gets `aria-current="true"` and a check at the end of its row. |

An item's `onSelect` runs once the menu has closed and focus is back on the trigger (the menu's 100ms exit). So a `Dialog` opened from an item takes focus from the trigger and returns it there when it closes, and Chrome no longer warns "Blocked aria-hidden on an element because its descendant retained focus".

A `Button` used as a trigger sees `aria-haspopup` and skips its press scale, so the menu never measures a shrunken anchor; it keeps the colour press feedback.

## Usage
```tsx
<DropdownMenu
  trigger={<IconButton variant="ghost" size="sm" aria-label="Provider actions"><Ellipsis /></IconButton>}
  items={[{ label: "Edit", onSelect: edit }, { label: "Delete", destructive: true, separatorBefore: true, onSelect: remove }]}
/>
<DropdownMenu side="top" align="start" trigger={<button className="account-card">{avatar}</button>} items={accountItems} />
<DropdownMenu
  side="right"
  align="start"
  modal={false}
  trigger={<button>More</button>}
  items={pages.map((page) => ({ label: page.label, current: page.id === active, onSelect: () => setActive(page.id) }))}
/>
```

## For the template
- Replaces `Menu` (react-aria `MenuTrigger`): `trigger`, `side` and `align` keep their names; `PlainButton` triggers become plain `<button>`s.
- `MenuEntry` maps to `DropdownItem`: `danger` becomes `destructive`, `{ separator: true }` becomes `separatorBefore: true` on the next item, and `label` is a `string` (it is also the item's key and typeahead text).
- Not covered: the menu `header` slot and per-item `hint`. Say if the template still needs them.
