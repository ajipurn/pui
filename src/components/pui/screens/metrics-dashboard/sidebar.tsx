import { useEffect, useId, useRef, useState } from "react";
import { StatCard } from "../../stat-card/stat-card";
import { Icon, SourceLogo, WedgeMark, type IconName } from "./icons";
import { menuKeys, useDismiss } from "./menus";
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
  const [menu, setMenu] = useState<"workspace" | "account" | null>(null);
  const [viewsOpen, setViewsOpen] = useState(true);
  const [query, setQuery] = useState("");
  const wsRef = useRef<HTMLButtonElement>(null);
  const accRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const sectionId = useId();
  const refs = useRef([wsRef, accRef, menuRef]).current;
  useDismiss(menu !== null, (restore) => {
    const from = menu === "workspace" ? wsRef : accRef;
    setMenu(null);
    if (restore) from.current?.focus();
  }, refs);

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

  useEffect(() => {
    if (menu) menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"], [role^="menuitem"]')?.focus();
  }, [menu]);

  const q = query.trim().toLowerCase();
  const navShown = NAV.filter((n) => !q || n.label.toLowerCase().includes(q));
  const viewsShown = views.filter((v) => !q || v.label.toLowerCase().includes(q));

  return (
    <aside className={styles.sidebar} aria-label="Analytics">
      <div className={styles.top}>
        <button
          ref={wsRef}
          type="button"
          className={styles.workspace}
          aria-haspopup="menu"
          aria-expanded={menu === "workspace"}
          data-open={menu === "workspace" ? "" : undefined}
          onClick={() => (collapsed ? onCollapse(false) : setMenu((m) => (m === "workspace" ? null : "workspace")))}
          aria-label={collapsed ? "Expand sidebar" : undefined}
        >
          <span className={styles.workspaceMark}>
            <span className={styles.mark} aria-hidden="true">
              {site.logo ?? <WedgeMark />}
            </span>
            <Icon name="panelLeft" size={16} className={styles.railExpand} />
          </span>
          <span className={styles.workspaceName}>{site.name}</span>
          <Icon name="chevronDown" size={14} className={styles.workspaceChevron} />
        </button>
        <button type="button" className={`${styles.iconButton} ${styles.topToggle}`} aria-label="Collapse sidebar" onClick={() => onCollapse(true)}>
          <Icon name="panelLeft" size={16} />
        </button>
        {menu === "workspace" && (
          <div ref={menuRef} className={`${styles.shellMenu} ${styles.workspaceMenu}`} role="menu" aria-label="Workspace" onKeyDown={(e) => menuKeys(e, '[role="menuitemradio"]')}>
            <div className={styles.menuGroup} role="group" aria-label="Switch workspace">
              {sites.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={s.id === site.id}
                  className={styles.menuItem}
                  data-tall=""
                  tabIndex={-1}
                  onClick={() => {
                    setMenu(null);
                    onSite(s.id);
                    wsRef.current?.focus();
                  }}
                >
                  <span className={styles.mark} aria-hidden="true">
                    {s.logo ?? <WedgeMark />}
                  </span>
                  <span className={styles.menuText}>
                    <span className={styles.menuLabel}>{s.name}</span>
                    {s.detail && <span className={styles.menuDetail}>{s.detail}</span>}
                  </span>
                  {s.id === site.id && <Icon name="check" size={14} stroke={2} className={styles.menuCheck} />}
                </button>
              ))}
            </div>
          </div>
        )}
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
        <button
          ref={accRef}
          type="button"
          className={styles.account}
          aria-haspopup="menu"
          aria-expanded={menu === "account"}
          data-open={menu === "account" ? "" : undefined}
          onClick={() => setMenu((m) => (m === "account" ? null : "account"))}
        >
          <Avatar user={user} />
          <span className={styles.accountText}>
            <span className={styles.accountName}>{user.name}</span>
            <span className={styles.accountDetail}>{user.email}</span>
          </span>
          <Icon name="chevronsUpDown" size={14} className={styles.accountChevron} />
        </button>
        {menu === "account" && (
          <div ref={menuRef} className={`${styles.shellMenu} ${styles.accountMenu}`} role="menu" aria-label="Account" onKeyDown={(e) => menuKeys(e, '[role="menuitemcheckbox"]')}>
            <div className={styles.menuHead}>
              <Avatar user={user} />
              <span className={styles.menuText}>
                <span className={styles.menuLabel}>{user.name}</span>
                <span className={styles.menuDetail}>{user.email}</span>
              </span>
            </div>
            {accountOptions.map((o) => (
              <div key={o.id} className={styles.menuGroup}>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={o.checked}
                  className={styles.menuItem}
                  tabIndex={-1}
                  onClick={() => onAccountOption?.(o.id, !o.checked)}
                >
                  {o.icon && <span className={styles.menuIcon}>{o.icon}</span>}
                  <span className={styles.menuLabel}>{o.label}</span>
                  {o.checked && <Icon name="check" size={14} stroke={2} className={styles.menuCheck} />}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

/** The person's picture, or their initials on a tint. */
function Avatar({ user }: { user: MetricsUser }) {
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <span className={styles.avatar} aria-hidden="true">
      {user.avatar ? <img src={user.avatar} alt="" /> : <span className={styles.initials}>{initials}</span>}
    </span>
  );
}
