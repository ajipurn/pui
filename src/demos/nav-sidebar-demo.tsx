import { createContext, useContext, useState } from "react";
import {
  AtSign,
  Bookmark,
  CalendarClock,
  ChartColumn,
  CircleQuestionMark,
  CreditCard,
  Ellipsis,
  FilePen,
  Flame,
  Gauge,
  Inbox,
  LifeBuoy,
  LogOut,
  Settings,
  ThumbsUp,
  Ticket,
  Timer,
  UserRound,
  Users,
} from "lucide-react";
import { Badge } from "@/components/pui/badge/badge";
import { IconButton } from "@/components/pui/button/button";
import { DropdownMenu } from "@/components/pui/dropdown-menu/dropdown-menu";
import { PuiProvider, type PuiLinkProps } from "@/components/pui/lib/pui-provider";
import { NavSidebar, NavSidebarSwitcher, type NavSidebarLink, type NavSidebarView } from "@/components/pui/nav-sidebar/nav-sidebar";
import styles from "./nav-sidebar-demo.module.css";

const icon = { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" } as const;

const WORKSPACES = [
  { id: "relay", label: "Relay Support", description: "18 agents", mark: <span className={styles.tile} style={{ background: "oklch(0.55 0.17 262)" }}>R</span> },
  { id: "relay-eu", label: "Relay EU", description: "6 agents", mark: <span className={styles.tile} style={{ background: "oklch(0.6 0.15 160)" }}>E</span> },
  { id: "sandbox", label: "Sandbox", description: "Just you", mark: <span className={styles.tile} style={{ background: "oklch(0.55 0.01 260)" }}>S</span> },
];

const VIEWS: NavSidebarView[] = [
  {
    id: "workspace",
    label: "Workspace",
    groups: [
      {
        items: [
          { label: "Inbox", href: "/inbox", icon: <Inbox {...icon} />, badge: 12, unread: true },
          { label: "My tickets", href: "/my-tickets", icon: <Ticket {...icon} />, badge: 5 },
          { label: "Mentions", href: "/mentions", icon: <AtSign {...icon} />, unread: true },
          { label: "Drafts", href: "/drafts", icon: <FilePen {...icon} /> },
        ],
      },
      {
        title: "Queues",
        items: [
          {
            label: "Support",
            icon: <LifeBuoy {...icon} />,
            children: [
              { label: "Open", href: "/queues/support/open", badge: 48 },
              { label: "Pending", href: "/queues/support/pending", badge: 17 },
              { label: "Solved", href: "/queues/support/solved", badge: 230 },
            ],
          },
          {
            label: "Billing",
            icon: <CreditCard {...icon} />,
            children: [
              { label: "Open", href: "/queues/billing/open", badge: 9 },
              { label: "Refunds", href: "/queues/billing/refunds", badge: 3, unread: true },
            ],
          },
          { label: "Escalations", href: "/queues/escalations", icon: <Flame {...icon} />, badge: <Badge size="sm" tone="danger">2 at risk</Badge> },
        ],
      },
      {
        title: "Teams",
        items: [
          { label: "Tier 1", href: "/teams/tier-1", icon: <Users {...icon} /> },
          { label: "Tier 2", href: "/teams/tier-2", icon: <Users {...icon} /> },
        ],
      },
      {
        title: "Saved views",
        defaultOpen: false,
        items: [
          { label: "Waiting on customer", href: "/views/waiting", icon: <Bookmark {...icon} /> },
          { label: "VIP accounts", href: "/views/vip", icon: <Bookmark {...icon} /> },
          { label: "Breaching SLA", href: "/views/breaching", icon: <Bookmark {...icon} /> },
        ],
      },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    groups: [
      {
        items: [
          { label: "Overview", href: "/reports/overview", icon: <ChartColumn {...icon} /> },
          { label: "Response times", href: "/reports/response-times", icon: <Timer {...icon} /> },
          { label: "Satisfaction", href: "/reports/satisfaction", icon: <ThumbsUp {...icon} /> },
          { label: "Agent performance", href: "/reports/agents", icon: <Gauge {...icon} /> },
        ],
      },
      {
        title: "Scheduled",
        items: [
          { label: "Weekly digest", href: "/reports/weekly-digest", icon: <CalendarClock {...icon} /> },
          { label: "Monthly SLA", href: "/reports/monthly-sla", icon: <CalendarClock {...icon} /> },
        ],
      },
    ],
  },
];

const SECONDARY: NavSidebarLink[] = [
  { label: "Settings", href: "/settings", icon: <Settings {...icon} /> },
  { label: "Help & docs", href: "/help", icon: <CircleQuestionMark {...icon} /> },
];

const LABELS = new Map([...VIEWS.flatMap((v) => v.groups.flatMap((g) => g.items.flatMap((i) => ("children" in i ? i.children.map((c) => [c.href, `${i.label} · ${c.label}`] as const) : [[i.href, i.label] as const])))), ...SECONDARY.map((l) => [l.href, l.label] as const)]);

/** A stand-in for the app's router: links navigate inside the demo instead of leaving the page. */
const Navigate = createContext<(href: string) => void>(() => {});

function DemoLink({ href, onClick, ...props }: PuiLinkProps) {
  const navigate = useContext(Navigate);
  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}

/** The account in the footer: who you are, and pui's DropdownMenu for the rest. */
export function Account({ name, email }: { name: string; email: string }) {
  return (
    <div className={styles.account}>
      <span aria-hidden className={styles.avatar}>
        {name
          .split(" ")
          .map((w) => w[0])
          .join("")}
      </span>
      <span className={styles.who}>
        <span className={styles.name}>{name}</span>
        <span className={styles.email}>{email}</span>
      </span>
      <DropdownMenu
        side="top"
        align="end"
        trigger={
          <IconButton variant="ghost" size="sm" aria-label="Account">
            <Ellipsis size={16} aria-hidden />
          </IconButton>
        }
        items={[
          { label: "Your profile", icon: <UserRound size={16} /> },
          { label: "Sign out", icon: <LogOut size={16} />, separatorBefore: true },
        ]}
      />
    </div>
  );
}

/** Every part at once: the switcher, search with ⌘K, two views, folders, titled groups, counts and unread, secondary links and the account. */
export function NavSidebarDemo() {
  const [current, setCurrent] = useState("/queues/support/open");
  const [workspace, setWorkspace] = useState("relay");
  return (
    <Navigate.Provider value={setCurrent}>
      <PuiProvider link={DemoLink}>
        <div className={`${styles.frame} ${styles.solo}`}>
          <NavSidebar
            current={current}
            header={
              <NavSidebarSwitcher
                items={WORKSPACES}
                value={workspace}
                onValueChange={setWorkspace}
                onCreate={() => {}}
                menuHeader={<>Signed in as livia@relay.app</>}
                actions={[{ label: "Workspace settings", icon: <Settings {...icon} />, onSelect: () => setCurrent("/settings") }]}
              />
            }
            search={{ hotkey: true }}
            views={VIEWS}
            secondary={SECONDARY}
            footer={<Account name="Livia Saris" email="livia@relay.app" />}
          />
          <div className={styles.page}>
            <div className={styles.bar}>{WORKSPACES.find((w) => w.id === workspace)?.label}</div>
            <main className={styles.body}>
              <h2 className={styles.title}>{LABELS.get(current)}</h2>
              <p className={styles.text}>{current}</p>
            </main>
          </div>
        </div>
      </PuiProvider>
    </Navigate.Provider>
  );
}
