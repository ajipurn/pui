import { useState } from "react";
import {
  Bell,
  BellDot,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Folder,
  Grid2x2,
  House,
  Inbox,
  Layers,
  LayoutGrid,
  MessageCircleMore,
  NotebookText,
  Puzzle,
  ReceiptText,
  Search,
  StickyNote,
  UsersRound,
  WalletCards,
  Workflow,
} from "lucide-react";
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
  { id: "home", label: "Home", icon: House },
  { id: "search", label: "Search", icon: Search, command: true },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "files", label: "Files", icon: Folder },
  { id: "messages", label: "Messages", icon: MessageCircleMore },
  { id: "docs", label: "Docs", icon: NotebookText },
  { id: "people", label: "People", icon: UsersRound },
  { id: "integrations", label: "Integrations", icon: Puzzle },
];

const PAGES: AppSidebarPage[] = [
  { id: "home", label: "Home", icon: House },
  { id: "updates", label: "Updates", icon: BellDot, count: 44 },
  { id: "inbox", label: "Inbox", icon: Inbox, count: 20 },
  { id: "my-tasks", label: "My tasks", icon: ClipboardList, add: true },
];

const WORKSPACE_PAGES: AppSidebarPage[] = [
  {
    id: "projects",
    label: "Projects",
    icon: Layers,
    children: [
      { id: "projects-active", label: "Active" },
      { id: "projects-archived", label: "Archived" },
      { id: "projects-templates", label: "Templates" },
    ],
  },
  { id: "tasks", label: "Tasks", icon: ClipboardCheck, add: true },
  {
    id: "views",
    label: "Views",
    icon: Grid2x2,
    children: [
      { id: "views-board", label: "Board" },
      { id: "views-timeline", label: "Timeline" },
      { id: "views-calendar", label: "Calendar" },
    ],
  },
  { id: "teams", label: "Teams", icon: UsersRound, count: 48 },
  { id: "reports", label: "Reports", icon: FileText },
];

const month = (project: string, label: string, count: number) => ({ id: `${project}-${label.toLowerCase()}`, label, count });

const PROJECTS: AppSidebarProject[] = [
  { id: "orbit", label: "Orbit™", icon: CalendarDays, tone: "blue", children: [month("orbit", "March", 23), month("orbit", "April", 99)] },
  { id: "notely", label: "Notely™", icon: StickyNote, tone: "purple", children: [month("notely", "March", 12), month("notely", "April", 31)] },
  { id: "gridline", label: "Gridline™ AI", icon: LayoutGrid, tone: "green", children: [month("gridline", "March", 99), month("gridline", "April", 99)] },
  {
    id: "tidewell",
    label: "Tidewell™",
    icon: WalletCards,
    tone: "cyan",
    children: [month("tidewell", "January", 12), month("tidewell", "February", 23), month("tidewell", "March", 23), month("tidewell", "April", 23)],
  },
  { id: "flowstate", label: "Flowstate™", icon: Workflow, tone: "orange", children: [month("flowstate", "April", 8)] },
  { id: "ledgerly", label: "Ledgerly™", icon: ReceiptText, tone: "pink", children: [month("ledgerly", "April", 5)] },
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
