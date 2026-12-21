"use client";

/**
 * Sidebar: four app and docs sidebars that share avatars, counters, tooltips and motion helpers.
 * Each variant takes its records through props and reports what the reader does through callbacks.
 */
import "../../lib/pui-foundation.css";
export type { SidebarPerson, SidebarTone, SidebarUser } from "./model";
export {
  SidebarRail,
  type SidebarRailBrand,
  type SidebarRailEntry,
  type SidebarRailGroup,
  type SidebarRailItem,
  type SidebarRailProps,
  type SidebarRailSection,
} from "./sidebar-rail";
export {
  WorkspaceSidebar,
  type Workspace,
  type WorkspaceFavorite,
  type WorkspaceLogo,
  type WorkspacePresence,
  type WorkspaceProject,
  type WorkspaceSidebarProps,
} from "./workspace-sidebar";
export {
  InboxSidebar,
  type InboxDraft,
  type InboxEmptyState,
  type InboxFolderId,
  type InboxLabel,
  type InboxMessage,
  type InboxMessageChanges,
  type InboxSidebarProps,
  type InboxViewId,
} from "./inbox-sidebar";
export {
  DocsSidebar,
  type DocsBlock,
  type DocsBrand,
  type DocsGroup,
  type DocsInline,
  type DocsPage,
  type DocsSidebarProps,
  type DocsToken,
} from "./docs-sidebar";
