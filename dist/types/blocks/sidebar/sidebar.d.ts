/**
 * Sidebar: four app and docs sidebars that share avatars, counters, tooltips and motion helpers.
 * Each variant is a complete, self-contained block with sample data.
 */
export { SidebarRail } from "./sidebar-rail";
export { WorkspaceSidebar, type WorkspaceSidebarProps } from "./workspace-sidebar";
export { InboxSidebar, type InboxSidebarProps } from "./inbox-sidebar";
export { DocsSidebar, type DocsSidebarProps } from "./docs-sidebar";
export declare const SIDEBAR_VARIANTS: readonly [{
    readonly id: "sidebar-rail";
    readonly label: "App rail";
}, {
    readonly id: "workspace-sidebar";
    readonly label: "Workspace";
}, {
    readonly id: "inbox-sidebar";
    readonly label: "Inbox";
}, {
    readonly id: "docs-sidebar";
    readonly label: "Docs";
}];
