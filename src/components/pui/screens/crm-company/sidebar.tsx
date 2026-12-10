// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: classes from crm-company.module.css; the dark mode switch reads and pins the screen's theme (`.dark` or `.light` on <html>).

import { type ComponentType, type ReactNode, type Ref, type SVGProps, useEffect, useRef, useState } from "react";
import {
  Activity,
  Bookmark,
  Building,
  CalendarDays,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronsUpDown,
  CircleDollarSign,
  CircleQuestion,
  Gauge,
  Inbox,
  List,
  LogOut,
  Mail,
  Moon,
  MoreVertical,
  PanelLeftClose,
  Plus,
  Search,
  Settings,
  SquareCheck,
  Target,
  TrendingUp,
  User,
  Users,
  X,
} from "@keyline-icons/react";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./collapsible";
import { ME, PEOPLE, type WorkspaceId, WORKSPACES } from "./data";
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "./menu";
import { cx, Face, WorkspaceMark } from "./parts";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "./tabs";
import s from "./crm-company.module.css";

/* -------------------------------------------------------------------------- */
/*  The CRM's sidebar, on the page ground: a workspace switcher, a search that */
/*  narrows every link in it, a Workspace / Reports switch, record types that  */
/*  fold open to a hairline tree, your lists and recent records, then          */
/*  settings and you. A 248px column from 1024px (it folds away), a drawer     */
/*  below that. The page you're on is the one white, raised row.               */
/* -------------------------------------------------------------------------- */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type Link = { label: string; href: string; icon?: Icon; mark?: ReactNode; count?: number; unread?: boolean; current?: boolean; meta?: string };
type Tree = { label: string; icon: Icon; open?: boolean; children: Link[] };

const hash = (...parts: string[]) => `#${parts.join("/").toLowerCase().replace(/[^\w/]+/g, "-")}`;
const go = (href: string) => {
  window.location.hash = href;
};

/* ---------------------------------- Links --------------------------------- */

const PLACES: Link[] = [
  { label: "Inbox", icon: Inbox, count: 4, unread: true },
  { label: "My tasks", icon: SquareCheck, count: 3 },
  { label: "Meetings", icon: CalendarDays },
  { label: "Emails", icon: Mail },
].map((l) => ({ ...l, href: hash(l.label) }));

const RECORDS: Tree[] = [
  {
    label: "Companies",
    icon: Building,
    open: true,
    children: [
      { label: "All companies", count: 128 },
      { label: "Customers", count: 42, current: true },
      { label: "Prospects", count: 71 },
      { label: "Partners", count: 15 },
    ],
  },
  {
    label: "People",
    icon: Users,
    children: [
      { label: "All people", count: 412 },
      { label: "Champions", count: 38 },
      { label: "Decision makers", count: 56 },
    ],
  },
  {
    label: "Deals",
    icon: CircleDollarSign,
    children: [
      { label: "Open pipeline", count: 24 },
      { label: "Closing this month", count: 7 },
      { label: "Won", count: 9 },
    ],
  },
].map((t) => ({ ...t, children: t.children.map((c) => ({ ...c, href: hash(t.label, c.label) })) }));

const LISTS: Link[] = [
  { label: "Onboarding", count: 6 },
  { label: "Enterprise customers", count: 24 },
  { label: "Renewals Q1", count: 14 },
].map((l) => ({ ...l, icon: List, href: hash("lists", l.label) }));

const RECENT: Link[] = [
  { label: "Maria Lubin", mark: <Face id="maria" className={s.face16} />, unread: true, href: hash("people", "maria-lubin") },
  { label: "Enterprise plan", icon: CircleDollarSign, href: hash("deals", "enterprise-plan") },
  { label: "Kianna Vaccaro", mark: <Face id="kianna" className={s.face16} />, href: hash("people", "kianna-vaccaro") },
];

const REPORTS: Link[] = [
  { label: "Pipeline", icon: ChartColumn },
  { label: "Forecast", icon: TrendingUp },
  { label: "Win rate", icon: Target },
  { label: "Activity", icon: Activity },
  { label: "Team performance", icon: Gauge },
].map((l) => ({ ...l, href: hash("reports", l.label) }));

const SAVED: Link[] = [{ label: "Q4 board pack" }, { label: "Renewals at risk" }, { label: "Enterprise wins" }].map((l) => ({ ...l, icon: Bookmark, href: hash("reports", l.label) }));

/** Everything the search box can find, each with where it lives. */
const INDEX: Link[] = [
  ...PLACES,
  ...RECORDS.flatMap((t) => t.children.map((c) => ({ ...c, icon: t.icon, meta: t.label }))),
  ...LISTS.map((l) => ({ ...l, meta: "List" })),
  ...RECENT.map((l) => ({ ...l, meta: "Recent" })),
  ...REPORTS.map((l) => ({ ...l, meta: "Report" })),
  ...SAVED.map((l) => ({ ...l, meta: "Saved report" })),
];

/* ---------------------------------- Parts --------------------------------- */

function Count({ link }: { link: Link }) {
  if (link.unread && link.count !== undefined)
    return (
      <span className={s.navUnread}>
        {link.count}
        <span className={s.srOnly}> unread</span>
      </span>
    );
  if (link.unread)
    return (
      <span className={s.navDot}>
        <span className={s.srOnly}>New activity</span>
      </span>
    );
  if (link.count !== undefined) return <span className={s.navCount}>{link.count}</span>;
  if (link.meta) return <span className={s.navMeta}>{link.meta}</span>;
  return null;
}

function NavLink({ link }: { link: Link }) {
  const Glyph = link.icon;
  return (
    <a href={link.href} aria-current={link.current ? "page" : undefined} className={s.navRow}>
      {Glyph ? <Glyph aria-hidden strokeWidth={1.75} /> : link.mark}
      <span className={s.navLabel}>{link.label}</span>
      <Count link={link} />
    </a>
  );
}

function Links({ list }: { list: Link[] }) {
  return (
    <ul className={s.navLinks}>
      {list.map((l) => (
        <li key={l.href}>
          <NavLink link={l} />
        </li>
      ))}
    </ul>
  );
}

/**
 * A record type that folds open to its views. The children hang off a hairline trunk that drops from the parent's
 * icon, each on a rounded elbow. The line is a solid mix (not an alpha), so the trunk and an elbow never double up.
 */
function TreeGroup({ tree }: { tree: Tree }) {
  return (
    <Collapsible defaultOpen={tree.open}>
      <CollapsibleTrigger className={s.navRow}>
        <tree.icon aria-hidden strokeWidth={1.75} />
        <span className={s.navLabel}>{tree.label}</span>
        <span aria-hidden className={s.treeChevronBox}>
          <ChevronDown className={s.navChevron} />
        </span>
      </CollapsibleTrigger>
      <CollapsiblePanel className={s.fold}>
        <ul className={s.tree}>
          {tree.children.map((c) => (
            <li key={c.href} className={s.treeItem}>
              <NavLink link={c} />
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}

/** A titled group that folds under its label (Lists, Recent, Saved). */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Collapsible defaultOpen className={s.navSection}>
      <CollapsibleTrigger className={s.navSectionTrigger}>
        {title}
        <ChevronDown aria-hidden className={s.navChevron} />
      </CollapsibleTrigger>
      <CollapsiblePanel className={s.fold}>{children}</CollapsiblePanel>
    </Collapsible>
  );
}

/** The workspace's mark and name; opens the list to switch to another, or make one. */
function Switcher({ value, onValue }: { value: WorkspaceId; onValue: (id: WorkspaceId) => void }) {
  const ws = WORKSPACES.find((w) => w.id === value) ?? WORKSPACES[0];
  return (
    <Menu>
      <MenuTrigger aria-label={`${ws.name} workspace. Switch workspace`} className={s.switcher}>
        <WorkspaceMark tile={ws.tile} className={s.switcherMark} />
        <span className={s.switcherName}>{ws.name}</span>
        <ChevronsUpDown aria-hidden className={s.switcherChevron} />
      </MenuTrigger>
      <MenuContent align="start" sideOffset={6} className={cx(s.popup, s.switcherMenu)}>
        <p className={cx(s.menuLabel, s.truncate)}>Signed in as {PEOPLE[ME].email}</p>
        <MenuSeparator className={s.menuSeparator} />
        <MenuGroup aria-label="Workspaces">
          <p aria-hidden className={s.menuLabel}>
            Workspaces
          </p>
          <MenuRadioGroup value={value} onValueChange={(v: unknown) => onValue(v as WorkspaceId)}>
            {WORKSPACES.map((w) => (
              <MenuRadioItem key={w.id} value={w.id} closeOnSelect className={cx(s.menuItem, s.workspaceItem)}>
                <WorkspaceMark tile={w.tile} className={s.workspaceItemMark} />
                <span className={s.workspaceItemText}>
                  <span className={s.workspaceItemName}>{w.name}</span>
                  <span className={s.workspaceItemMembers}>{w.members}</span>
                </span>
                <Check aria-hidden className={s.workspaceItemCheck} />
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator className={s.menuSeparator} />
        <MenuItem onSelect={() => go("new-workspace")} className={s.menuItem}>
          <Plus aria-hidden />
          New workspace
        </MenuItem>
        <MenuItem onSelect={() => go("settings/workspace")} className={s.menuItem}>
          <Settings aria-hidden />
          Workspace settings
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

/** You: your face, name and email, and a menu with your profile, dark mode and sign out. */
function Account() {
  const me = PEOPLE[ME];
  const self = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);
  // The screen follows `.dark` / `.light` on <html> or the system setting, so the switch reads what the screen shows
  // (a pinned `color-scheme`, else the system's) and pins the other theme with a class.
  const systemDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const showsDark = (el: HTMLElement) => {
    const scheme = getComputedStyle(el).colorScheme.split(" ");
    return scheme.includes("dark") && (!scheme.includes("light") || systemDark());
  };
  const setTheme = (on: boolean) => {
    const html = document.documentElement;
    html.classList.toggle("dark", on);
    html.classList.toggle("light", !on && systemDark());
    setDark(on);
  };
  return (
    <div ref={self} className={s.account}>
      <Face id={ME} className={s.face32} />
      <span className={s.accountText}>
        <span className={s.accountName}>{me.name}</span>
        <span className={s.accountEmail}>{me.email}</span>
      </span>
      <Menu onOpenChange={(open: boolean) => open && self.current && setDark(showsDark(self.current))}>
        <MenuTrigger aria-label="Account" className={cx(s.iconButton, s.accountTrigger)}>
          <MoreVertical aria-hidden />
        </MenuTrigger>
        <MenuContent align="end" side="top" sideOffset={6} className={cx(s.popup, s.accountMenu)}>
          <MenuItem onSelect={() => go("account")} className={s.menuItem}>
            <User aria-hidden />
            Your profile
          </MenuItem>
          <MenuCheckboxItem value="dark" checked={dark} onCheckedChange={setTheme} closeOnSelect={false} className={s.menuItem}>
            <Moon aria-hidden />
            <span className={s.grow}>Dark mode</span>
            {/* A small switch: the knob slides to the end when on. */}
            <span aria-hidden className={s.switchTrack}>
              <span className={s.switchKnob} />
            </span>
          </MenuCheckboxItem>
          <MenuSeparator className={s.menuSeparator} />
          <MenuItem onSelect={() => go("sign-out")} className={s.menuItem}>
            <LogOut aria-hidden className={s.flipRtl} />
            Sign out
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}

/* --------------------------------- Sidebar -------------------------------- */

type Props = {
  workspace: WorkspaceId;
  onWorkspace: (id: WorkspaceId) => void;
  /** The desktop column: a button that folds it away (focus moves to the one that brings it back). */
  onFold?: () => void;
  foldRef?: Ref<HTMLButtonElement>;
  /** The phone drawer: a close button instead. */
  onClose?: () => void;
  className?: string;
};

export function Sidebar({ workspace, onWorkspace, onFold, foldRef, onClose, className }: Props) {
  const [view, setView] = useState("workspace");
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase();
  const hits = q ? INDEX.filter((l) => l.label.toLowerCase().includes(q)) : [];

  // ⌘K / Ctrl+K jumps to the search box, when this copy of the sidebar is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k" || !input.current?.offsetParent) return;
      input.current.focus();
      if (document.activeElement === input.current) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav aria-label="Workspace" className={cx(s.sidebar, className)}>
      <div className={s.sidebarHead}>
        <Switcher value={workspace} onValue={onWorkspace} />
        {onClose ? (
          <button type="button" aria-label="Close navigation" onClick={onClose} className={s.iconButton}>
            <X aria-hidden />
          </button>
        ) : onFold ? (
          <button ref={foldRef} type="button" aria-label="Hide sidebar" onClick={onFold} className={cx(s.iconButton, s.foldButton)}>
            <PanelLeftClose aria-hidden className={s.flipRtl} />
          </button>
        ) : null}
      </div>

      <div className={s.search}>
        <Search aria-hidden className={s.searchIcon} />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            if (query) setQuery("");
            else e.currentTarget.blur();
          }}
          placeholder="Search"
          aria-label="Search the sidebar"
          autoComplete="off"
          spellCheck={false}
          className={s.searchInput}
        />
        {query ? (
          <button type="button" aria-label="Clear search" onClick={() => (setQuery(""), input.current?.focus())} className={cx(s.iconButton, s.searchClear)}>
            <X aria-hidden />
          </button>
        ) : (
          <kbd dir="ltr" className={s.searchKbd}>
            ⌘K
          </kbd>
        )}
      </div>

      {q ? (
        // Results replace the views while you type; they update in place, without motion.
        <div className={s.results}>
          <p role="status" className={s.resultsStatus}>
            {hits.length === 0 ? `No matches for “${query.trim()}”` : hits.length === 1 ? "1 result" : `${hits.length} results`}
          </p>
          {hits.length > 0 ? (
            <Links list={hits} />
          ) : (
            <button type="button" onClick={() => (setQuery(""), input.current?.focus())} className={s.resultsClear}>
              Clear search
            </button>
          )}
        </div>
      ) : (
        <Tabs value={view} onValueChange={(v: unknown) => v && setView(v as string)} className={s.views}>
          <TabsList aria-label="Sidebar view" className={s.viewSwitch}>
            {["Workspace", "Reports"].map((label) => (
              <TabsTab key={label} value={label.toLowerCase()} className={s.viewTab}>
                {label}
              </TabsTab>
            ))}
            <TabsIndicator className={s.viewIndicator} />
          </TabsList>

          {/* Views switch instantly; the sliding pill is the cue. */}
          <div className={s.viewScroll}>
            <TabsPanel value="workspace" className={s.plainPanel}>
              <Links list={PLACES} />
              <Section title="Records">
                <div className={s.treeGroups}>
                  {RECORDS.map((t) => (
                    <TreeGroup key={t.label} tree={t} />
                  ))}
                </div>
              </Section>
              <Section title="Lists">
                <Links list={LISTS} />
              </Section>
              <Section title="Recent">
                <Links list={RECENT} />
              </Section>
            </TabsPanel>
            <TabsPanel value="reports" className={s.plainPanel}>
              <Links list={REPORTS} />
              <Section title="Saved">
                <Links list={SAVED} />
              </Section>
            </TabsPanel>
          </div>
        </Tabs>
      )}

      <div className={s.sidebarFoot}>
        <Links
          list={[
            { label: "Settings", icon: Settings, href: hash("settings") },
            { label: "Help & support", icon: CircleQuestion, href: hash("help") },
          ]}
        />
        <div className={s.sidebarAccount}>
          <Account />
        </div>
      </div>
    </nav>
  );
}
