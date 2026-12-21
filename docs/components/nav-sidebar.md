# Nav sidebar

An app's navigation sidebar, drawn from data: links, folders that fold open on a hairline trunk, titled groups that fold, counts and unread marks, an optional search and view switch, and slots for a header and a footer. It is the sidebar of the CRM company screen (from Panelo UI), made reusable. Links render through `PuiProvider`'s link, so a router link set once reaches every row. Colours come from the `--pui-*` tokens, so the sidebar follows pui's light and dark rules and any `:root` override.

## Exports

`NavSidebar`, `NavSidebarSwitcher`, `NavSidebarSheet`, and the types `NavSidebarProps`, `NavSidebarLink`, `NavSidebarFolder`, `NavSidebarItem`, `NavSidebarGroup`, `NavSidebarView`, `NavSidebarSearch`, `NavSidebarSwitcherProps`, `NavSidebarSwitcherItem`, `NavSidebarSwitcherAction`, `NavSidebarSheetProps`.

## `NavSidebar`

Pass either `groups` or `views`, never both. TypeScript rejects a sidebar with both or with neither.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `groups` | `NavSidebarGroup[]` | – | One list of groups. |
| `views` | `NavSidebarView[]` | – | Several lists of groups. With two or more, pui's `SegmentedControl` switches between them. |
| `defaultView` | `string` | the view that holds `current`, else the first | Only with `views`. |
| `onViewChange` | `(id: string) => void` | – | Only with `views`. Called when the user picks a view. |
| `current` | `string` | – | The href of the current page. The row with that href gets `aria-current="page"` and draws raised. The app decides which href matches the route. |
| `label` | `string` | `"Main"` | Accessible name of the `<nav>`. |
| `search` | `{ placeholder?: string; hotkey?: boolean }` | – | Adds a search field that filters every link in every view by label. `hotkey` makes ⌘K or Ctrl+K focus the field. It is off by default, so an app's own command palette keeps the key. |
| `header` | `ReactNode` | – | The top row: a logo and app name, or a `NavSidebarSwitcher`. |
| `secondary` | `NavSidebarLink[]` | – | Links pinned above the footer, such as Settings and Help. |
| `footer` | `ReactNode` | – | The bottom slot: the app's status widget, its account menu. |
| `onHide` | `() => void` | – | Shows a **Hide sidebar** button in the header row. Use it for the desktop column. |
| `hideButtonRef` | `Ref<HTMLButtonElement>` | – | The **Hide sidebar** button, so the app can move focus back to it. |
| `onClose` | `() => void` | – | Shows a **Close navigation** button instead of **Hide sidebar**. Use it inside `NavSidebarSheet`. |
| `className` | `string` | – | Class on the `<nav>`. |

The sidebar is 248px wide and fills its parent's height, so give the parent a height, for example `height: 100dvh`. Inside `NavSidebarSheet` it fills the sheet. Set `--nav-sidebar-width` on the sidebar or an ancestor for another width.

### Data

| Type | Field | Type | Notes |
| --- | --- | --- | --- |
| `NavSidebarLink` | `label` | `string` | |
| | `href` | `string` | Passed to the provider's link. Also the key and the value that `current` matches. |
| | `icon` | `ReactNode` | Any icon element. The sidebar sizes it to 16px and colours it. |
| | `badge` | `ReactNode` | A number draws as a muted count. Any other node draws as it is, for example a pui `Badge` or a shortcut. |
| | `unread` | `boolean` | Draws a numeric `badge` as an accent pill (pui's `Badge`), or a dot when there is no number. Screen readers hear "unread". |
| `NavSidebarFolder` | `label`, `icon` | `string`, `ReactNode` | A row that folds open to its links. Folders nest one level deep. |
| | `children` | `NavSidebarLink[]` | The links on the trunk. |
| | `defaultOpen` | `boolean` | Default `false`. A folder that holds the current link opens whatever this says. |
| `NavSidebarItem` | | `NavSidebarLink \| NavSidebarFolder` | A folder is an item with `children`. |
| `NavSidebarGroup` | `title` | `string` | With a title, the group folds under it. Without one, the group is a plain list. |
| | `items` | `NavSidebarItem[]` | |
| | `defaultOpen` | `boolean` | Default `true`. A titled group that holds the current link opens whatever this says. |
| `NavSidebarView` | `id`, `label`, `groups` | `string`, `string`, `NavSidebarGroup[]` | One view behind the switch. |

When `current` moves to a link inside a closed folder or group, that folder or group opens. When it moves to a link in another view, that view shows.

Search results list each link once, by href, with where it lives: its folder, else its group's title, else its view's label when there are several views. A link with a badge shows the badge instead.

## `NavSidebarSwitcher`

The workspace switcher, for the `header` slot. It shows the current workspace's mark and name and opens a menu of workspaces.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | `{ id: string; label: string; description?: string; mark?: ReactNode }[]` | required | `description` is a second line in the menu, such as a member count. `mark` fills a rounded square: 20px on the trigger, 24px in the menu. |
| `value` | `string` | required | The current workspace's `id`. |
| `onValueChange` | `(id: string) => void` | required | Called with the chosen `id`. |
| `onCreate` | `() => void` | – | Adds a **New workspace** item below the list. |
| `menuHeader` | `ReactNode` | – | A muted line at the top of the menu, above a rule, such as "Signed in as ada@example.com". Long text is cut short with an ellipsis. |
| `actions` | `{ label: string; icon?: ReactNode; onSelect: () => void }[]` | `[]` | More items below the list, after **New workspace**, such as **Workspace settings**. `icon` is a 16px glyph. |

The menu renders inside the sidebar, so it takes the sidebar's tokens and font. It is 16rem wide, with `--pui-radius-menu` corners and 4px padding. Its items are `--pui-control-height-sm` tall, and a workspace with a `description` is `--pui-control-height-md`.

```tsx
<NavSidebarSwitcher
	items={workspaces}
	value={workspace}
	onValueChange={setWorkspace}
	onCreate={() => navigate("/workspaces/new")}
	menuHeader={<>Signed in as {user.email}</>}
	actions={[{ label: "Workspace settings", icon: <IconSettings size={16} aria-hidden="true" />, onSelect: () => navigate("/settings/workspace") }]}
/>
```

## `NavSidebarSheet`

The sidebar as a sheet for small screens, on Base UI's drawer. It slides in on the CRM screen's sampled spring, and under reduced motion it fades in where it rests. Escape, a click on the backdrop, and a swipe toward its edge close it. Opening focuses its first control. Closing returns focus to the element that opened it.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | `boolean` | required | The app owns the open state. |
| `onOpenChange` | `(open: boolean) => void` | required | Called on every open and close. |
| `side` | `"left" \| "right"` | `"left"` | The edge it slides in from. |
| `container` | `HTMLElement \| null` | – | Covers this element instead of the viewport. The element needs `position: relative`. |
| `label` | `string` | `"Navigation"` | The sheet's accessible name. |
| `children` | `ReactNode` | required | The sidebar, with `onClose`. |

The sheet is 280px wide, at most 85% of what it covers, on the sidebar's ground with `--pui-shadow-floating`.

## Keyboard and accessibility

- The sidebar is a `<nav>` named by `label`. Tab moves through the rows in order. Rows are links. The current row has `aria-current="page"`.
- Folders and titled groups are buttons with `aria-expanded`. Enter or Space folds them.
- The view switch is pui's `SegmentedControl`: one tab stop, and the arrow, Home, and End keys move the selection.
- In the search field, Escape clears the query. A second Escape leaves the field. While there is a query, Escape does not reach a sheet around the sidebar.
- A live region announces the result count ("3 results", or "No matches for …"). With no matches, a **Clear search** button follows.
- With `search.hotkey`, ⌘K or Ctrl+K focuses the field of the sidebar that is on screen. A hidden column or a closed sheet never takes the key.
- Unread counts read as "4 unread", and an unread dot reads as "Unread".

## Responsive recipe

The app owns the breakpoint and both open states. At wide widths, render the sidebar as a column with `onHide`. Below the breakpoint, render a menu button that opens `NavSidebarSheet` with the sidebar and `onClose`.

```tsx
import { useEffect, useRef, useState } from "react";
import { NavSidebar, NavSidebarSheet } from "@/components/pui/nav-sidebar/nav-sidebar";

const wideQuery = "(min-width: 1024px)";

function useWide() {
	const [wide, setWide] = useState(() => matchMedia(wideQuery).matches);
	useEffect(() => {
		const query = matchMedia(wideQuery);
		const onChange = () => setWide(query.matches);
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, []);
	return wide;
}

export function Shell({ pathname, children }: { pathname: string; children: React.ReactNode }) {
	const wide = useWide();
	const [column, setColumn] = useState(true);
	const [sheet, setSheet] = useState(false);
	const hideRef = useRef<HTMLButtonElement>(null);
	const showRef = useRef<HTMLButtonElement>(null);

	// Close the sheet when the layout grows wide, and when a link in it navigates.
	useEffect(() => setSheet(false), [wide, pathname]);

	// The button that was pressed disappears, so move focus to the one that replaces it.
	const fold = (open: boolean) => {
		setColumn(open);
		requestAnimationFrame(() => (open ? hideRef : showRef).current?.focus());
	};

	const nav = { current: pathname, header: <Logo />, groups: GROUPS, secondary: SECONDARY, footer: <Account /> };

	return (
		<div className="shell">
			{wide && column ? <NavSidebar {...nav} onHide={() => fold(false)} hideButtonRef={hideRef} /> : null}
			<main>
				{!wide ? <IconButton aria-label="Open navigation" aria-haspopup="dialog" onClick={() => setSheet(true)}>…</IconButton> : null}
				{wide && !column ? <IconButton ref={showRef} aria-label="Show sidebar" onClick={() => fold(true)}>…</IconButton> : null}
				{children}
			</main>
			<NavSidebarSheet open={sheet} onOpenChange={setSheet}>
				<NavSidebar {...nav} onClose={() => setSheet(false)} />
			</NavSidebarSheet>
		</div>
	);
}
```

To animate the column away instead of unmounting it, keep it mounted in a wrapper that transitions its width to 0, with `overflow: hidden` and `inert` while hidden. The CRM company screen and the gallery's Examples section do this.

## What an app installs

Nothing beyond pui. The sidebar uses `@base-ui/react` and `@tabler/icons-react`, which install with pui, and `motion`, which pui already needs as a peer dependency. Its own icons (chevrons, search, close, hide) come from `@tabler/icons-react`. Pass any icon set for the rows.

## Usage

```tsx
import { IconHome, IconRocket, IconServer, IconSettings, IconStack2 } from "@tabler/icons-react";
import { Badge } from "@/components/pui/badge/badge";
import { NavSidebar, type NavSidebarGroup } from "@/components/pui/nav-sidebar/nav-sidebar";

const GROUPS: NavSidebarGroup[] = [
	{
		items: [
			{ label: "Overview", href: "/", icon: <IconHome size={16} aria-hidden="true" /> },
			{ label: "Projects", icon: <IconStack2 size={16} aria-hidden="true" />, children: [
				{ label: "All projects", href: "/projects", badge: 14 },
				{ label: "Archived", href: "/projects/archived" },
			] },
			{ label: "Deployments", href: "/deployments", icon: <IconRocket size={16} aria-hidden="true" />, badge: 3, unread: true },
		],
	},
	{
		title: "Infrastructure",
		items: [{ label: "Workers", href: "/workers", icon: <IconServer size={16} aria-hidden="true" />, badge: <Badge size="sm" tone="success">Live</Badge> }],
	},
];

<NavSidebar
	current={pathname}
	header={<Logo />}
	groups={GROUPS}
	secondary={[{ label: "Settings", href: "/settings", icon: <IconSettings size={16} aria-hidden="true" /> }]}
	footer={<><WorkerStatus /><AccountMenu /></>}
/>;
```

## For the template

- Sidebar mode only: pass `header`, `groups`, `secondary`, and `footer`. Leave out `search` and `views` for now. Without them, the list starts right under the header row.
- Icons are `@gravity-ui/icons` elements passed as `icon`. The sidebar sizes them to 16px and sets their colour, so drop any size props.
- Links already go through the template's `PuiProvider link={RouterLink}`. Pass the route's pathname, or the matched nav href, as `current`. The sidebar compares hrefs with `===`.
- The worker-status widget and the account menu go in `footer`, in that order. The footer has an 8px gap between its parts and a hairline above them.
- The sidebar paints `--pui-surface-muted` as its ground and the current row in `--pui-surface` with `--pui-border` and `--pui-shadow-resting`, the same pairing as `SegmentedControl`. The template's `:root` overrides of those tokens reach it. Accent pills and dots use `--pui-accent` and `--pui-accent-foreground`. The switcher's check mark uses `--pui-detail` and the **Clear search** link uses `--pui-accent-strong`. Focus draws `--pui-focus-outline`.
- Text is `--pui-font-body` at `--pui-text-sm` (13px), and group titles at `--pui-text-xs` (12px). Rows, the search field, and the header buttons are `--pui-control-height-sm` (32px); rows use `--pui-radius-md`, the same row as the sidebar blocks. Group titles are `--pui-control-height-xs`. A different width is `--nav-sidebar-width` on the column.
- Use the responsive recipe above: the column with `onHide` from the template's desktop breakpoint, and `NavSidebarSheet` with `onClose` below it. Close the sheet in an effect on the pathname.
