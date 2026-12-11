import { useEffect, useId, useRef, useState } from "react";
import { DropdownMenu, type DropdownEntry } from "../../dropdown-menu/dropdown-menu";
import { StatCard } from "../../stat-card/stat-card";
import { Icon, SourceLogo, WedgeMark, type IconName } from "./icons";
import { dayLabel, rangeLabel, rangeShort, type AccountOption, type MetricsUser, type Realtime, type SavedView, type Section, type Site } from "./model";
import styles from "./metrics-dashboard.module.css";

export const NAV: { section: Section; label: string; icon: IconName }[] = [
  { section: "overview", label: "Overview", icon: "layoutDashboard" },
  { section: "pages", label: "Pages", icon: "fileText" },
  { section: "sources", label: "Sources", icon: "signpost" },
  { section: "locations", label: "Locations", icon: "mapPin" },
  { section: "devices", label: "Devices", icon: "monitorSmartphone" },
  { section: "goals", label: "Goals", icon: "target" },
];

/** A saved view's glyph comes from its first filter: a referrer's logo, a pin for places, a page otherwise; a calendar with none. */
function ViewGlyph({ view }: { view: SavedView }) {
  const first = view.filters[0];
  if (!first) return <Icon name="calendarRange" size={16} />;
  if (first.dim === "source") return <SourceLogo id={first.id} logoClass={styles.logo} mutedClass={styles.logoMuted} />;
  if (first.dim === "country" || first.dim === "city") return <Icon name="mapPin" size={16} />;
  return <Icon name="fileText" size={16} />;
}

function viewMeta(view: SavedView) {
  const count = view.filters.length ? `${view.filters.length} filter${view.filters.length === 1 ? "" : "s"}` : "No filters";
  return {
    short: typeof view.range === "string" ? rangeShort(view.range) : dayLabel(view.range.from),
    aria: `${view.label}, ${count}, ${rangeLabel(view.range)}`,
  };
}

interface Props {
  sites: Site[];
  site: Site;
  onSite: (id: string) => void;
  section: Section;
  onSection: (s: Section) => void;
  goalCount: number;
  views: SavedView[];
  currentView: string | undefined;
  onOpenView: (view: SavedView) => void;
  onSaveView?: () => void;
  collapsed: boolean;
  onCollapse: (c: boolean) => void;
  realtime?: Realtime;
  user: MetricsUser;
  accountOptions: AccountOption[];
  onAccountOption?: (id: string, checked: boolean) => void;
}

export function Sidebar({ sites, site, onSite, section, onSection, goalCount, views, currentView, onOpenView, onSaveView, collapsed, onCollapse, realtime, user, accountOptions, onAccountOption }: Props) {
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [viewsOpen, setViewsOpen] = useState(true);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const sectionId = useId();

  // ⌘K / Ctrl+K focuses the sidebar search, as the screen shell does.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (collapsed) onCollapse(false);
        requestAnimationFrame(() => searchRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [collapsed, onCollapse]);

  const q = query.trim().toLowerCase();
  const navShown = NAV.filter((n) => !q || n.label.toLowerCase().includes(q));
  const viewsShown = views.filter((v) => !q || v.label.toLowerCase().includes(q));

  const workspaceItems: DropdownEntry[] = [
    {
      type: "radio",
      label: "Switch workspace",
      value: site.id,
      onValueChange: onSite,
      options: sites.map((s) => ({ value: s.id, label: s.name, description: s.detail || undefined, icon: <SiteMark site={s} /> })),
    },
  ];
  const accountItems: DropdownEntry[] = [
    { type: "label", label: user.name, description: user.email, icon: <Avatar user={user} inMenu /> },
    ...accountOptions.map(
      (o, i): DropdownEntry => ({
        type: "checkbox",
        label: o.label,
        icon: o.icon,
        checked: o.checked,
        onCheckedChange: (checked) => onAccountOption?.(o.id, checked),
        separatorBefore: i === 0,
      }),
    ),
  ];

  return (
    <aside className={styles.sidebar} aria-label="Analytics">
      <div className={styles.top}>
        <DropdownMenu
          align="start"
          items={workspaceItems}
          open={workspaceOpen}
          onOpenChange={(open) => {
            // On the collapsed rail the button expands the sidebar instead of opening the menu.
            if (open && collapsed) onCollapse(false);
            else setWorkspaceOpen(open);
          }}
          trigger={
            <button type="button" className={styles.workspace} aria-label={collapsed ? "Expand sidebar" : undefined}>
              <span className={styles.workspaceMark}>
                <span className={styles.mark} aria-hidden="true">
                  {site.logo ?? <WedgeMark />}
                </span>
                <Icon name="panelLeft" size={16} className={styles.railExpand} />
              </span>
              <span className={styles.workspaceName}>{site.name}</span>
              <Icon name="chevronDown" size={14} className={styles.workspaceChevron} />
            </button>
          }
        />
        <button type="button" className={`${styles.iconButton} ${styles.topToggle}`} aria-label="Collapse sidebar" onClick={() => onCollapse(true)}>
          <Icon name="panelLeft" size={16} />
        </button>
      </div>
      <div className={styles.searchRow}>
        <label className={styles.search} onClick={() => collapsed && onCollapse(false)}>
          <Icon name="search" size={16} className={styles.searchIcon} />
          <input
            ref={searchRef}
            className={styles.searchInput}
            type="search"
            placeholder="Search"
            aria-label="Search"
            aria-keyshortcuts="Meta+K Control+K"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className={styles.kbd} aria-hidden="true">
            <kbd className={styles.kbdKey}>⌘K</kbd>
          </kbd>
        </label>
      </div>
      <div className={styles.sidebarScroll}>
        <div className={styles.sidebarScrollInner}>
          <nav className={styles.nav} aria-label="Primary">
            {navShown.map((n) => (
              <button
                key={n.section}
                type="button"
                className={styles.item}
                data-ss-item=""
                data-kind="nav"
                aria-current={section === n.section ? "page" : undefined}
                aria-label={collapsed ? n.label : undefined}
                onClick={() => onSection(n.section)}
              >
                {section === n.section && <span className={styles.itemActive} aria-hidden="true" />}
                <span className={styles.itemMarker}>
                  <Icon name={n.icon} size={16} className={styles.itemIcon} />
                </span>
                <span className={styles.itemLabel}>{n.label}</span>
                {n.section === "goals" && goalCount > 0 && <span className={styles.itemCount}>{goalCount}</span>}
              </button>
            ))}
          </nav>
          <div className={styles.section}>
            <div className={styles.sectionHead}>
              <button type="button" className={styles.sectionToggle} aria-expanded={viewsOpen} aria-controls={sectionId} onClick={() => (collapsed ? onCollapse(false) : setViewsOpen((o) => !o))}>
                <Icon name="bookmark" size={16} className={styles.sectionIcon} />
                <span className={styles.sectionText}>Saved views</span>
                <Icon name="chevronRight" size={12} stroke={2} className={styles.sectionChevron} />
              </button>
              {onSaveView && (
                <button type="button" className={styles.sectionAction} aria-label="Save current view" title="Save current view" onClick={onSaveView}>
                  <Icon name="plus" size={14} />
                </button>
              )}
            </div>
            <div className={styles.sectionBody} id={sectionId} role="group" aria-label="Saved views" data-open={viewsOpen ? "" : undefined}>
              <div className={styles.sectionContent}>
                <ul className={styles.views}>
                  {viewsShown.map((v) => {
                    const meta = viewMeta(v);
                    return (
                      <li key={v.id}>
                        <button type="button" className={styles.viewRow} aria-label={meta.aria} aria-current={currentView === v.id ? "page" : undefined} onClick={() => onOpenView(v)}>
                          <span className={styles.viewGlyph}>
                            <ViewGlyph view={v} />
                          </span>
                          <span className={styles.viewLabel}>{v.label}</span>
                          <span className={styles.viewMeta}>{meta.short}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        {realtime && (
          <div className={styles.fold}>
            <StatCard
              aria-label="Realtime"
              className={styles.onlineNow}
              icon={<Icon name="activity" size={16} className={styles.onlineIcon} />}
              label="Online now"
              value={realtime.online}
              bars={realtime.perMinute}
              axis={["30 min ago", "Now"]}
            />
          </div>
        )}
        <DropdownMenu
          side="top"
          align="start"
          items={accountItems}
          trigger={
            <button type="button" className={styles.account}>
              <Avatar user={user} />
              <span className={styles.accountText}>
                <span className={styles.accountName}>{user.name}</span>
                <span className={styles.accountDetail}>{user.email}</span>
              </span>
              <Icon name="chevronsUpDown" size={14} className={styles.accountChevron} />
            </button>
          }
        />
      </div>
    </aside>
  );
}

/** A site's mark in the workspace menu: 22px beside a detail line, icon-sized on a one-line row. */
function SiteMark({ site }: { site: Site }) {
  return (
    <span className={`${styles.mark} ${styles.inMenu}`} data-compact={site.detail ? undefined : ""}>
      {site.logo ?? <WedgeMark />}
    </span>
  );
}

/** The person's picture, or their initials on a tint. */
function Avatar({ user, inMenu }: { user: MetricsUser; inMenu?: boolean }) {
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <span className={inMenu ? `${styles.avatar} ${styles.inMenu}` : styles.avatar} aria-hidden="true">
      {user.avatar ? <img src={user.avatar} alt="" /> : <span className={styles.initials}>{initials}</span>}
    </span>
  );
}
