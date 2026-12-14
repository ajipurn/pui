import { useState } from "react";
import {
  IconBell, IconBellRinging, IconCalendarEvent, IconClipboardCheck, IconClipboardList, IconFileText, IconFolder,
  IconHome, IconInbox, IconLayoutGrid, IconMessageCircle, IconNote, IconNotebook, IconPuzzle, IconReceipt, IconSearch,
  IconSitemap, IconStack2, IconUsers, IconWallet,
} from "@tabler/icons-react";
import {
  AppSidebar,
  type AppSidebarLayout,
  type AppSidebarPage,
  type AppSidebarProject,
  type AppSidebarSpace,
} from "@/components/pui/blocks/app-sidebar/app-sidebar";
import styles from "@/components/pui/blocks/app-sidebar/demo.module.css";
import theme from "@/components/pui/blocks/app-sidebar/theme.module.css";

const WORKSPACES = ["Lumen™ AI", "Personal"] as const;

const SPACES: AppSidebarSpace[] = [
  { id: "home", label: "Home", icon: IconHome },
  { id: "search", label: "Search", icon: IconSearch, command: true },
  { id: "notifications", label: "Notifications", icon: IconBell },
  { id: "files", label: "Files", icon: IconFolder },
  { id: "messages", label: "Messages", icon: IconMessageCircle },
  { id: "docs", label: "Docs", icon: IconNotebook },
  { id: "people", label: "People", icon: IconUsers },
  { id: "integrations", label: "Integrations", icon: IconPuzzle },
];

const PAGES: AppSidebarPage[] = [
  { id: "home", label: "Home", icon: IconHome },
  { id: "updates", label: "Updates", icon: IconBellRinging, count: 44 },
  { id: "inbox", label: "Inbox", icon: IconInbox, count: 20 },
  { id: "my-tasks", label: "My tasks", icon: IconClipboardList, add: true },
];

const WORKSPACE_PAGES: AppSidebarPage[] = [
  {
    id: "projects",
    label: "Projects",
    icon: IconStack2,
    children: [
      { id: "projects-active", label: "Active" },
      { id: "projects-archived", label: "Archived" },
      { id: "projects-templates", label: "Templates" },
    ],
  },
  { id: "tasks", label: "Tasks", icon: IconClipboardCheck, add: true },
  {
    id: "views",
    label: "Views",
    icon: IconLayoutGrid,
    children: [
      { id: "views-board", label: "Board" },
      { id: "views-timeline", label: "Timeline" },
      { id: "views-calendar", label: "Calendar" },
    ],
  },
  { id: "teams", label: "Teams", icon: IconUsers, count: 48 },
  { id: "reports", label: "Reports", icon: IconFileText },
];

const month = (project: string, label: string, count: number) => ({ id: `${project}-${label.toLowerCase()}`, label, count });

const PROJECTS: AppSidebarProject[] = [
  { id: "orbit", label: "Orbit™", icon: IconCalendarEvent, tone: "blue", children: [month("orbit", "March", 23), month("orbit", "April", 99)] },
  { id: "notely", label: "Notely™", icon: IconNote, tone: "purple", children: [month("notely", "March", 12), month("notely", "April", 31)] },
  { id: "gridline", label: "Gridline™ AI", icon: IconLayoutGrid, tone: "green", children: [month("gridline", "March", 99), month("gridline", "April", 99)] },
  {
    id: "tidewell",
    label: "Tidewell™",
    icon: IconWallet,
    tone: "cyan",
    children: [month("tidewell", "January", 12), month("tidewell", "February", 23), month("tidewell", "March", 23), month("tidewell", "April", 23)],
  },
  { id: "flowstate", label: "Flowstate™", icon: IconSitemap, tone: "orange", children: [month("flowstate", "April", 8)] },
  { id: "ledgerly", label: "Ledgerly™", icon: IconReceipt, tone: "pink", children: [month("ledgerly", "April", 5)] },
];

type Scheme = "light" | "dark";

const pageScheme = (): Scheme => {
  const root = document.documentElement.classList;
  if (root.contains("dark")) return "dark";
  if (root.contains("light")) return "light";
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

/** One sidebar on the preview page. Like the original, its theme toggle flips the whole page and keeps its own label. */
function Sidebar(props: { layout: AppSidebarLayout; footer?: boolean; openProjects?: string[]; shortcuts?: boolean }) {
  const [scheme, setScheme] = useState(pageScheme);
  return (
    <AppSidebar
      workspaces={WORKSPACES}
      spaces={SPACES}
      pages={PAGES}
      workspacePages={WORKSPACE_PAGES}
      projects={PROJECTS}
      defaultLayout={props.layout}
      defaultSpace="home"
      defaultPage="tasks"
      defaultOpenProjects={props.openProjects ?? ["orbit", "gridline"]}
      footer={props.footer}
      shortcuts={props.shortcuts ?? false}
      colorScheme={scheme}
      onColorSchemeChange={(next) => {
        setScheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        document.documentElement.classList.toggle("light", next === "light");
      }}
    />
  );
}

/** The docs preview: all five layouts side by side. The first one owns the `/`, ⌘K and `[` shortcuts. */
export function AppSidebarDemo() {
  return (
    <div className={`${theme.theme} ${styles.page}`}>
      <div className={styles.row}>
        <Sidebar layout="rail-panel" shortcuts />
        <Sidebar layout="panel" footer={false} openProjects={["gridline", "tidewell"]} />
        <Sidebar layout="rail-icons" />
        <Sidebar layout="rail" />
        <Sidebar layout="icons" />
      </div>
    </div>
  );
}
