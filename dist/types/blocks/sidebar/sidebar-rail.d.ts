import { type ReactNode } from "react";
import type { SidebarPerson, SidebarUser } from "./model";
/** A destination in the nav. */
export interface SidebarRailItem {
    id: string;
    label: string;
    icon?: ReactNode;
    /** Unread count: a number in the full sidebar, a dot on the rail. */
    count?: number;
}
/** A row that folds open to its items; it carries the highlight while folded over the active one. */
export interface SidebarRailGroup {
    id: string;
    label: string;
    icon?: ReactNode;
    items: SidebarRailItem[];
}
export type SidebarRailEntry = SidebarRailItem | SidebarRailGroup;
export interface SidebarRailSection {
    id: string;
    /** Without a heading the section is a plain list. A heading is also the breadcrumb above its items. */
    heading?: string;
    entries: SidebarRailEntry[];
}
export interface SidebarRailBrand {
    name: string;
    /** The line under the name, such as the team or plan. */
    description?: string;
    /** The mark in the dark tile. Defaults to the name's first letter. */
    logo?: ReactNode;
}
export interface SidebarRailProps {
    brand: SidebarRailBrand;
    /** The signed-in person in the footer; `detail` is the line under the name. */
    user: SidebarUser;
    sections: SidebarRailSection[];
    /** Items pinned to the bottom of the nav, such as Settings. */
    footer?: SidebarRailItem[];
    /** The open item. Connect `onActiveIdChange` to your router: it is how the nav navigates. */
    activeId?: string;
    defaultActiveId?: string;
    onActiveIdChange?: (id: string, item: SidebarRailItem) => void;
    /** Faces in the topbar, such as the people on the open page. */
    people?: SidebarPerson[];
    /** People beyond `people`, drawn as "+N". */
    morePeople?: number;
    /** The open page, in the main area beside the sidebar. */
    children?: ReactNode;
    className?: string;
}
/**
 * An app shell whose sidebar folds into an icon rail and slides in as a sheet on phones.
 * The app passes the nav, the brand, the signed-in user, and the open page as children.
 */
export declare function SidebarRail({ brand, user, sections, footer, activeId: activeIdProp, defaultActiveId, onActiveIdChange, people, morePeople, children, className, }: SidebarRailProps): import("react").JSX.Element;
