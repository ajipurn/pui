/**
 * Sidebar: four app and docs sidebars that share avatars, counters, tooltips and motion helpers.
 * Each variant is a complete, self-contained block with sample data.
 */
export { SidebarRail } from "./sidebar-rail";
export { WorkspaceSidebar, type WorkspaceSidebarProps } from "./workspace-sidebar";
export { InboxSidebar, type InboxSidebarProps } from "./inbox-sidebar";
export { DocsSidebar, type DocsSidebarProps } from "./docs-sidebar";

export const SIDEBAR_VARIANTS = [
  { id: "sidebar-rail", label: "App rail" },
  { id: "workspace-sidebar", label: "Workspace" },
  { id: "inbox-sidebar", label: "Inbox" },
  { id: "docs-sidebar", label: "Docs" },
] as const;
