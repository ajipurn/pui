import { type ComponentType, type ReactNode, type SVGProps } from "react";
import "../../lib/pui-foundation.css";
export type Icon = ComponentType<SVGProps<SVGSVGElement>>;
/** An icon on the rail: a space of the app, or an action like "New". */
export type RailItem = {
    id: string;
    label: string;
    icon: Icon;
    /** Shows a small unread dot. */
    dot?: boolean;
    /** Draws the icon on a round chip, for actions rather than spaces. */
    action?: boolean;
};
/** A page in the panel's main navigation. */
export type NavItem = {
    id: string;
    label: string;
    icon: Icon;
    count?: number;
};
/** An entry in a section: a name with an emoji (or any short text) or an icon, and an optional count. */
export type ListItem = {
    id: string;
    label: string;
    emoji?: string;
    icon?: Icon;
    count?: number;
};
/** A titled, scrolling group of entries under the pages. `onAdd` replaces the default "add an untitled entry". */
export type Section = {
    id: string;
    label: string;
    items: ListItem[];
    addLabel?: string;
    onAdd?: () => void;
};
type PanelState = "open" | "hidden";
export type ResourceSidebarProps = {
    /** Panel heading. */
    title?: string;
    /** Extra buttons in the panel header, before the hide button. */
    headerActions?: ReactNode;
    /** Rail icons in groups (a gap goes between groups). Left out or `false`, there is no rail and the panel always shows. */
    rail?: RailItem[][] | false;
    /** Rail icons pinned to the bottom, above the account. */
    railFooter?: RailItem[];
    /** Runs for rail items marked `action` (like "New"). */
    onRailAction?: (id: string) => void;
    /** The mark at the top of the rail. While the panel is hidden, a "Show panel" button takes its place. */
    brand?: ReactNode;
    /** The account button at the foot of the rail. */
    account?: ReactNode;
    /** The panel's main pages. */
    nav?: NavItem[];
    /** Pages behind "More", in groups split by a rule. An empty array hides "More". */
    more?: NavItem[][];
    moreLabel?: string;
    /** Scrolling sections under the pages, or `false` for none. */
    sections?: Section[] | false;
    /** A pinned action under the sections, or `false`. */
    footer?: NavItem | false;
    onFooter?: () => void;
    /** Panel visibility, uncontrolled or controlled. */
    defaultPanel?: PanelState;
    panel?: PanelState;
    onPanelChange?: (panel: PanelState) => void;
    /** Show the header's hide button. With a rail it defaults to on. */
    collapsible?: boolean;
    /** The selected rail space. Defaults to the first rail item that isn't an action. */
    defaultSpace?: string;
    space?: string;
    onSpaceChange?: (id: string) => void;
    /** The selected page or entry. Defaults to the first page. */
    defaultActive?: string;
    active?: string;
    onActiveChange?: (id: string) => void;
    /** Panel width in px, uncontrolled or controlled. */
    defaultWidth?: number;
    width?: number;
    onWidthChange?: (width: number) => void;
    /** Let people drag the panel's edge to resize it, between `minWidth` and `maxWidth`. */
    resizable?: boolean;
    minWidth?: number;
    maxWidth?: number;
    /** `auto` docks the panel and floats it over the page below `overlayBelow`; `docked` and `overlay` force one. */
    layout?: "auto" | "docked" | "overlay";
    /** With `layout="auto"`, the viewport width (px) below which the panel floats over the page. */
    overlayBelow?: number;
    /** Row height: pui's sm control height (32px), or xs (24px) when compact. */
    density?: "default" | "compact";
    /** Listen for "[" to show and hide the panel. Give it to one sidebar per page. */
    shortcuts?: boolean;
    className?: string;
    railClassName?: string;
    panelClassName?: string;
};
export declare function ResourceSidebar({ title, headerActions, rail, railFooter, onRailAction, brand, account, nav, more, moreLabel, sections, footer, onFooter, defaultPanel, panel: panelProp, onPanelChange, collapsible, defaultSpace, space: spaceProp, onSpaceChange, defaultActive, active: activeProp, onActiveChange, defaultWidth, width: widthProp, onWidthChange, resizable, minWidth, maxWidth, layout, overlayBelow, density, shortcuts, className, railClassName, panelClassName, }: ResourceSidebarProps): import("react").JSX.Element;
export {};
