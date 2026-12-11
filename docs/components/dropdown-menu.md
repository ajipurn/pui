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

## Added in v0.4.0
`items` takes `DropdownEntry[]`: a plain object is an item as before, and four new kinds carry a `type`. Every kind takes `separatorBefore`.

| Entry | Shape | Note |
| --- | --- | --- |
| Item | `{ label, onSelect?, icon?, description?, accessory?, disabled?, destructive?, current? }` | `description` and `accessory` are new. |
| Checkbox | `{ type: "checkbox", label, checked, onCheckedChange, icon?, description?, accessory?, disabled? }` | A `menuitemcheckbox` with a check at its end when on. Toggling keeps the menu open. |
| Radio group | `{ type: "radio", label?, value, onValueChange, options: [{ value, label, icon?, description?, accessory?, disabled? }] }` | `menuitemradio` rows; the option whose value matches gets the check. Picking one closes the menu, then calls `onValueChange(value)` after focus is back on the trigger, and only when the value changed. `label` is a heading over the options and names the group. |
| Label | `{ type: "label", label: ReactNode, icon?, description? }` | A heading that is not an item. With `icon` and `description` it is a header, such as the signed-in account (avatar, name, email). |
| Submenu | `{ type: "submenu", label, items: DropdownEntry[], icon?, description?, accessory?, disabled? }` | A row with a chevron that opens a panel beside it (Arrow right or hover); the panel has its own highlight. Where neither side has room for a 12rem panel (a phone), the panel opens over the menu instead, under its row and 12px from the screen edges. `accessory` can show the submenu's current choice. |

Rows:
- `description` makes a two-line row: the label over a muted second line. The row is named by its label and described by the second line (`aria-labelledby` and `aria-describedby`), and typeahead matches the label. In a two-line row `icon` may be a larger mark, such as an avatar or a logo.
- `accessory` sits at the row's end, before the check or chevron: a tag, a shortcut, a count.

Root props:

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `open` | `boolean` | | The open state (controlled); pair it with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | The state at first (uncontrolled). |
| `onOpenChange` | `(open: boolean) => void` | | Called when the menu opens or closes. |

New exported types: `DropdownEntry`, `DropdownCheckboxItem`, `DropdownRadioGroup`, `DropdownRadioOption`, `DropdownLabel`, `DropdownSubmenu`.

Arc's default rendering is unchanged: an item without `description` or `accessory` renders exactly as before.

A trigger with a tooltip: Tooltip passes its props and ref through to its child, so the Tooltip can be the trigger.

```tsx
const [open, setOpen] = useState(false);

<DropdownMenu
  open={open}
  onOpenChange={setOpen}
  trigger={
    <Tooltip content="Workspace" disabled={open}>
      <button className="switcher">{workspace.name}</button>
    </Tooltip>
  }
  items={[
    { type: "label", label: user.name, description: user.email, icon: <Avatar user={user} /> },
    {
      type: "radio",
      label: "Workspaces",
      value: workspace.id,
      onValueChange: switchWorkspace,
      options: workspaces.map((w) => ({ value: w.id, label: w.name, description: w.plan, icon: <Logo src={w.logo} /> })),
    },
    { type: "checkbox", label: "Show archived", checked: showArchived, onCheckedChange: setShowArchived, separatorBefore: true },
    { type: "submenu", label: "Theme", accessory: themeName, items: [{ type: "radio", value: theme, onValueChange: setTheme, options: themes }] },
    { label: "Sign out", onSelect: signOut, separatorBefore: true },
  ]}
/>
```

Breaking changes from v0.3.0: none. `items` widened from `DropdownItem[]` to `DropdownEntry[]`; code that reads an entry from your own array as a `DropdownItem` may need to narrow on `type`.

## For the template
- Replaces `Menu` (react-aria `MenuTrigger`): `trigger`, `side` and `align` keep their names; `PlainButton` triggers become plain `<button>`s.
- `MenuEntry` maps to `DropdownItem`: `danger` becomes `destructive`, `{ separator: true }` becomes `separatorBefore: true` on the next item, and `label` is a `string` (it is also the item's key and typeahead text).
- The menu `header` slot maps to a `{ type: "label" }` entry, and a per-item `hint` to `description`.
