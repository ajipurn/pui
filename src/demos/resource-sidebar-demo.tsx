// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the sidebars-3 preview sheet with its Tailwind classes in resource-sidebar-demo.module.css; the page no longer fills the viewport's height;
// the first two states take the sample lists from ./data/resource-sidebar.
import type { ReactNode } from "react";
import { Bell, Clock, Folder, Inbox, LibraryBig, Search, Star, Users } from "@keyline-icons/react";
import { ResourceSidebar } from "@/components/pui/blocks/resource-sidebar/resource-sidebar";
import * as sample from "./data/resource-sidebar";
import d from "./resource-sidebar-demo.module.css";

/** Panelo's preview: its rail, the Resources space's pages and More flyout, its Collections and the import action. */
const PREVIEW = {
  rail: sample.railGroups,
  railFooter: sample.railFooter,
  nav: sample.nav,
  more: sample.more,
  sections: sample.sections,
  footer: sample.footer,
  defaultSpace: "resources",
};

/* Every state of the resource sidebar side by side, like a design sheet. Each one is live; the first listens for "[". */

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className={d.state}>
      <figcaption className={d.caption}>{label}</figcaption>
      <div className={d.frame}>{children}</div>
    </figure>
  );
}

export function ResourceSidebarDemo() {
  return (
    <div className={d.page}>
      <div className={d.sheet}>
        <State label="Rail and panel">
          <ResourceSidebar {...PREVIEW} shortcuts resizable layout="docked" />
        </State>

        <State label="Panel hidden">
          <ResourceSidebar {...PREVIEW} layout="docked" defaultPanel="hidden" defaultSpace="inbox" />
        </State>

        <State label="Customised">
          <ResourceSidebar
            layout="docked"
            title="Workspace"
            headerActions={
              <button type="button" aria-label="Search" className={d.search}>
                <Search className={d.searchIcon} aria-hidden />
              </button>
            }
            rail={[
              [
                { id: "home", label: "Library", icon: LibraryBig },
                { id: "inbox", label: "Inbox", icon: Inbox, dot: true },
                { id: "alerts", label: "Alerts", icon: Bell },
              ],
            ]}
            defaultSpace="home"
            nav={[
              { id: "recent", label: "Recent", icon: Clock },
              { id: "starred", label: "Starred", icon: Star, count: 12 },
              { id: "shared", label: "Shared with me", icon: Users, count: 4 },
            ]}
            sections={[
              {
                id: "teams",
                label: "Teams",
                addLabel: "New team",
                items: [
                  { id: "design", label: "Design", icon: Folder, count: 38 },
                  { id: "growth", label: "Growth", icon: Folder, count: 21 },
                  { id: "platform", label: "Platform", icon: Folder, count: 57 },
                ],
              },
              {
                id: "projects",
                label: "Projects",
                addLabel: "New project",
                items: [
                  { id: "atlas", label: "Atlas redesign", emoji: "🧭" },
                  { id: "pulse", label: "Pulse analytics", emoji: "📈" },
                  { id: "harbor", label: "Harbor billing", emoji: "⚓️" },
                  { id: "lumen", label: "Lumen mobile app", emoji: "📱" },
                ],
              },
            ]}
            footer={false}
            defaultActive="starred"
          />
        </State>
      </div>
    </div>
  );
}
