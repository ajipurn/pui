# liquid-tab-bar

Horizontal navigation for a few peer sections. The selection is a lens that redraws the tab under it filled in. The lens slides on a spring, leans toward a hovered tab, and can be dragged and thrown. The app passes the tabs and owns the selected value. Arrow keys, Home, and End move the selection.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `tabs` | `LiquidTab[]` | required | The sections, in order. |
| `value` | `string` | required | The selected tab's `value`. |
| `onValueChange` | `(value: string) => void` | required | Called when the user picks a tab by click, drag, or keyboard. |
| `labels` | `LabelMode` | `"active"` | Which tabs show their label: the selected tab, every tab, or none. |
| `label` | `string` | `"Sections"` | Accessible name of the tab list. |
| `id` | `string` | a generated id | Base for the tab and panel ids. Pass it when you render the panels. |
| `className` | `string` | – | Added to the root. |

Each tab has `role="tab"` and `aria-controls` set to `liquidPanelId(id, value)`. Give your panel that id, `role="tabpanel"`, and `aria-labelledby={liquidTabId(id, value)}`.

## Types

Exported from `liquid-tab-bar.tsx`, with the `liquidTabId` and `liquidPanelId` helpers.

```ts
type LabelMode = "active" | "always" | "none";

interface LiquidTab {
	value: string;
	label: string;
	icon: ReactNode;
	activeIcon?: ReactNode; // drawn inside the lens; defaults to `icon` filled in
	badge?: number;         // a rolling count on the icon
	badgeLabel?: string;    // what screen readers hear with the badge
}
```

## Usage

```tsx
import { useId } from "react";
import { LiquidTabBar, liquidPanelId, liquidTabId, type LiquidTab } from "pui/liquid-tab-bar";

function AppNav({ unread, section, onNavigate }: { unread: number; section: string; onNavigate: (section: string) => void }) {
	const id = useId();
	const tabs: LiquidTab[] = [
		{ value: "home", label: "Home", icon: <HomeIcon /> },
		{ value: "inbox", label: "Inbox", icon: <InboxIcon />, badge: unread, badgeLabel: `${unread} unread` },
	];
	return (
		<>
			<LiquidTabBar id={id} tabs={tabs} value={section} onValueChange={onNavigate} label="Main" />
			<section id={liquidPanelId(id, section)} role="tabpanel" aria-labelledby={liquidTabId(id, section)}>
				{section === "home" ? <Home /> : <Inbox />}
			</section>
		</>
	);
}
```

## Breaking changes from v0.3.0

None. `LabelMode` is now exported, so an app can type the `labels` value. The gallery's label picker moved out of the component folder into `src/demos` and uses pui's `SegmentedControl`.

## Changed in v0.4.0
- A badge above 99 shows `99+` with tighter padding; the tab's accessible name keeps the full count (or `badgeLabel`).
- A badge wider than the room left in a collapsed tab (two digits and up) slides left over its icon instead of running into the next tab. A one-digit badge, Arc's case, is where it was.
