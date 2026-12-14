import { type ComponentType } from "react";
import "../../lib/pui-foundation.css";
/** An icon component, such as a Tabler icon. The sidebar draws it beside a visible label and hides it from assistive tech. */
type Icon = ComponentType<{
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
}>;
/**
 * The five arrangements: the icon rail with the full panel, the panel alone, the rail with the panel folded to icons,
 * the rail alone, and the icon panel alone.
 */
export type AppSidebarLayout = "rail-panel" | "panel" | "rail-icons" | "rail" | "icons";
export type AppSidebarTone = "blue" | "purple" | "green" | "cyan" | "orange" | "pink";
/** A destination in the icon rail. */
export interface AppSidebarSpace {
    id: string;
    label: string;
    icon: Icon;
    /** Opens the command menu instead of becoming the current space, and shows ⌘K in its tooltip. */
    command?: boolean;
}
/** A page nested under a panel row or a project. */
export interface AppSidebarSubpage {
    id: string;
    label: string;
    count?: number;
}
/** A row in the panel's top list or its Workspace section. Give it at most one of `count`, `add` and `children`. */
export interface AppSidebarPage {
    id: string;
    label: string;
    icon: Icon;
    count?: number;
    /** Shows a "New in …" button that opens the command menu. */
    add?: boolean;
    /** Folded under the row until the row or its chevron is pressed. */
    children?: readonly AppSidebarSubpage[];
}
export interface AppSidebarProject {
    id: string;
    label: string;
    icon: Icon;
    tone: AppSidebarTone;
    children?: readonly AppSidebarSubpage[];
}
export interface AppSidebarProps {
    /** Names in the workspace switcher; the first is the current workspace. */
    workspaces: readonly [string, ...string[]];
    spaces: readonly AppSidebarSpace[];
    pages: readonly AppSidebarPage[];
    workspacePages: readonly AppSidebarPage[];
    /** The starting project list. The sidebar keeps its own copy, since users sort it and create projects. */
    projects: readonly AppSidebarProject[];
    layout?: AppSidebarLayout;
    /** @default "rail-panel" */
    defaultLayout?: AppSidebarLayout;
    onLayoutChange?: (layout: AppSidebarLayout) => void;
    /** The rail's current space. */
    defaultSpace?: string;
    onSpaceChange?: (id: string) => void;
    /** The panel's current page, subpage or project. */
    defaultPage?: string;
    onPageChange?: (id: string) => void;
    /** Projects whose subpages start unfolded. */
    defaultOpenProjects?: readonly string[];
    onProjectCreate?: (name: string) => void;
    /** Picks the theme toggle's icon and label. @default "light" */
    colorScheme?: "light" | "dark";
    onColorSchemeChange?: (scheme: "light" | "dark") => void;
    /** Shows the product tour card and the Upgrade Plan link under the full panel. @default true */
    footer?: boolean;
    /** Listens on the window for `/` and ⌘K (command menu) and `[` (collapse). Turn off for all but one sidebar on a page. @default true */
    shortcuts?: boolean;
}
/**
 * An icon rail and navigation panel in five layouts, with a command menu, collapsible sections and a project list.
 * The panel folds to icons with its toggle or `[`; the rail alone reopens it from its top button.
 */
export declare function AppSidebar({ workspaces, spaces, pages, workspacePages, projects, layout: layoutProp, defaultLayout, onLayoutChange, defaultSpace, onSpaceChange, defaultPage, onPageChange, defaultOpenProjects, onProjectCreate, colorScheme, onColorSchemeChange, footer, shortcuts, }: AppSidebarProps): import("react").JSX.Element;
export {};
