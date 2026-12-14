import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface NavSidebarSwitcherItem {
    id: string;
    label: string;
    /** A second line in the menu, such as the member count. */
    description?: string;
    /** The workspace's logo; it fills a rounded square (20px on the trigger, 24px in the menu). */
    mark?: ReactNode;
}
/** An item under the workspaces, such as "Workspace settings". */
export interface NavSidebarSwitcherAction {
    label: string;
    /** A 16px glyph before the label. */
    icon?: ReactNode;
    onSelect: () => void;
}
export interface NavSidebarSwitcherProps {
    items: NavSidebarSwitcherItem[];
    /** The id of the current workspace. */
    value: string;
    onValueChange: (id: string) => void;
    /** Adds a "New workspace" item below the list. */
    onCreate?: () => void;
    /** A muted line at the top of the menu, over a rule, such as "Signed in as ada@example.com". Long text truncates. */
    menuHeader?: ReactNode;
    /** Items below the list (after "New workspace"), such as "Workspace settings". */
    actions?: NavSidebarSwitcherAction[];
}
/** The current workspace's mark and name, for the sidebar's `header`; opens the list to switch to another, or make one. */
export declare function NavSidebarSwitcher({ items, value, onValueChange, onCreate, menuHeader, actions }: NavSidebarSwitcherProps): import("react").JSX.Element | null;
