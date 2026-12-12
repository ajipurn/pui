import { type ReactNode, type Ref } from "react";
import "../lib/pui-foundation.css";
export { NavSidebarSheet, type NavSidebarSheetProps } from "./sheet";
export { NavSidebarSwitcher, type NavSidebarSwitcherAction, type NavSidebarSwitcherItem, type NavSidebarSwitcherProps } from "./switcher";
/** A row that navigates. */
export interface NavSidebarLink {
    label: string;
    href: string;
    icon?: ReactNode;
    /** A number draws as a muted count; any other node draws as is (a pui Badge, a shortcut). */
    badge?: ReactNode;
    /** Draws the count as an accent pill, or a dot when there is no count; announces "unread". */
    unread?: boolean;
}
/** A row that folds open to its links, on a hairline trunk. One level deep. */
export interface NavSidebarFolder {
    label: string;
    icon?: ReactNode;
    children: NavSidebarLink[];
    /** Starts open. A folder that holds the current link opens whatever this says. */
    defaultOpen?: boolean;
}
export type NavSidebarItem = NavSidebarLink | NavSidebarFolder;
export interface NavSidebarGroup {
    /** With a title the group folds under it; without one it is a plain list. */
    title?: string;
    items: NavSidebarItem[];
    /** Starts open (default). A titled group that holds the current link opens whatever this says. */
    defaultOpen?: boolean;
}
export interface NavSidebarView {
    id: string;
    label: string;
    groups: NavSidebarGroup[];
}
export interface NavSidebarSearch {
    placeholder?: string;
    /** ⌘K / Ctrl+K focuses the field. Off by default, so an app's own command palette keeps the key. */
    hotkey?: boolean;
}
interface NavSidebarCommonProps {
    /** Accessible name of the `<nav>`. */
    label?: string;
    /** The href of the current page; that row gets aria-current="page". The app decides what matches. */
    current?: string;
    /** Adds a search field that filters every link in every view by label. */
    search?: NavSidebarSearch;
    /** Logo and app name, or a NavSidebarSwitcher. */
    header?: ReactNode;
    /** Links pinned above the footer, such as Settings and Help. */
    secondary?: NavSidebarLink[];
    /** The app's status widget, account menu. */
    footer?: ReactNode;
    /** Shows a "Hide sidebar" button in the header (the desktop column). */
    onHide?: () => void;
    hideButtonRef?: Ref<HTMLButtonElement>;
    /** Shows a "Close navigation" button instead (inside NavSidebarSheet). */
    onClose?: () => void;
    className?: string;
}
/** One list of groups, or several views of them behind a switch. */
type NavSidebarContent = {
    groups: NavSidebarGroup[];
    views?: never;
    defaultView?: never;
    onViewChange?: never;
} | {
    views: NavSidebarView[];
    groups?: never;
    /** The view shown first. Defaults to the view that holds the current link, else the first. */
    defaultView?: string;
    /** Called when the user picks a view. */
    onViewChange?: (id: string) => void;
};
export type NavSidebarProps = NavSidebarCommonProps & NavSidebarContent;
export declare function NavSidebar(props: NavSidebarProps): import("react").JSX.Element;
