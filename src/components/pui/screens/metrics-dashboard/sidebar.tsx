import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import avatarUrl from "./chloe-nguyen.svg";
import { AnimatedCounter } from "./animated-counter";
import { Icon, SourceLogo, WedgeMark, type IconName } from "./icons";
import { SITES, type SiteId } from "./metrics-dashboard-data";
import { menuKeys, useDismiss } from "./menus";
import styles from "./metrics-dashboard.module.css";

export type View = "overview" | "pages" | "sources" | "locations" | "devices" | "goals";

export const NAV: { view: View; label: string; icon: IconName; count?: string }[] = [
  { view: "overview", label: "Overview", icon: "layoutDashboard" },
  { view: "pages", label: "Pages", icon: "fileText" },
  { view: "sources", label: "Sources", icon: "signpost" },
  { view: "locations", label: "Locations", icon: "mapPin" },
  { view: "devices", label: "Devices", icon: "monitorSmartphone" },
  { view: "goals", label: "Goals", icon: "target", count: "6" },
];

export interface SavedView {
  id: string;
  label: string;
  glyph: "calendar" | "page" | "google" | "pin";
  meta: string;
  aria: string;
}

const GLYPHS: Record<SavedView["glyph"], ReactNode> = {
  calendar: <Icon name="calendarRange" size={16} />,
  page: <Icon name="fileText" size={16} />,
  google: <SourceLogo id="google" logoClass={styles.logo} mutedClass={styles.logoMuted} />,
  pin: <Icon name="mapPin" size={16} />,
};

const START_BARS = [0.836, 0.705, 0.765, 0.764, 0.535, 0.493, 0.597, 0.509, 0.511, 0.75, 0.809, 0.75, 0.892, 0.922, 0.711, 0.675, 0.719, 0.552, 0.51, 0.706, 0.733, 0.715, 0.924, 1, 0.85, 0.869, 0.899, 0.684, 0.604, 0.673];

/** Online now: a count that drifts every 4 seconds and the last 30 minutes by minute. */
function Realtime({ reduced }: { reduced: boolean }) {
  const [online, setOnline] = useState(138);
  const [bars, setBars] = useState(START_BARS);
  useEffect(() => {
    const t = window.setInterval(() => {
      setOnline((v) => Math.max(96, Math.min(184, v + Math.round((Math.random() - 0.45) * 9))));
      setBars((b) => [...b.slice(1), 0.5 + Math.random() * 0.5]);
    }, 4000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className={styles.realtime} role="group" aria-label="Realtime">
      <div className={styles.realtimeHead}>
        <Icon name="activity" size={16} className={styles.realtimeIcon} />
        <span className={styles.realtimeLabel}>Online now</span>
        <span className={styles.realtimeValue} aria-live="polite">
          <AnimatedCounter value={String(online)} reduced={reduced} />
        </span>
      </div>
      <div className={styles.realtimeBars} aria-hidden="true">
        {bars.map((v, i) => (
          <span key={i} style={{ transform: `scaleY(${v.toFixed(3)})` }} />
        ))}
      </div>
      <div className={styles.realtimeAxis} aria-hidden="true">
        <span>30 min ago</span>
        <span>Now</span>
      </div>
    </div>
  );
}

interface Props {
  siteId: SiteId;
  onSite: (id: SiteId) => void;
  view: View;
  onView: (v: View) => void;
  views: SavedView[];
  currentView: string | null;
  onOpenView: (id: string) => void;
  onSaveView: () => void;
  collapsed: boolean;
  onCollapse: (c: boolean) => void;
  reduced: boolean;
}

export function Sidebar({ siteId, onSite, view, onView, views, currentView, onOpenView, onSaveView, collapsed, onCollapse, reduced }: Props) {
  const site = SITES.find((s) => s.id === siteId)!;
  const [menu, setMenu] = useState<"workspace" | "account" | null>(null);
  const [viewsOpen, setViewsOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [prefs, setPrefs] = useState({ email: true, internal: true });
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
            <span className={styles.mark} data-tone={site.tone} aria-hidden="true">
              <WedgeMark />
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
              {SITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={s.id === siteId}
                  className={styles.menuItem}
                  data-tall=""
                  tabIndex={-1}
                  onClick={() => {
                    setMenu(null);
                    onSite(s.id);
                    wsRef.current?.focus();
                  }}
                >
                  <span className={styles.mark} data-tone={s.tone} aria-hidden="true">
                    <WedgeMark />
                  </span>
                  <span className={styles.menuText}>
                    <span className={styles.menuLabel}>{s.name}</span>
                    <span className={styles.menuDetail}>{s.detail}</span>
                  </span>
                  {s.id === siteId && <Icon name="check" size={14} stroke={2} className={styles.menuCheck} />}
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
                key={n.view}
                type="button"
                className={styles.item}
                data-ss-item=""
                data-kind="nav"
                aria-current={view === n.view ? "page" : undefined}
                aria-label={collapsed ? n.label : undefined}
                onClick={() => onView(n.view)}
              >
                {view === n.view && <span className={styles.itemActive} aria-hidden="true" />}
                <span className={styles.itemMarker}>
                  <Icon name={n.icon} size={16} className={styles.itemIcon} />
                </span>
                <span className={styles.itemLabel}>{n.label}</span>
                {n.count && <span className={styles.itemCount}>{n.count}</span>}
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
              <button type="button" className={styles.sectionAction} aria-label="Save current view" title="Save current view" onClick={onSaveView}>
                <Icon name="plus" size={14} />
              </button>
            </div>
            <div className={styles.sectionBody} id={sectionId} role="group" aria-label="Saved views" data-open={viewsOpen ? "" : undefined}>
              <div className={styles.sectionContent}>
                <ul className={styles.views}>
                  {viewsShown.map((v) => (
                    <li key={v.id}>
                      <button type="button" className={styles.viewRow} aria-label={v.aria} aria-current={currentView === v.id ? "page" : undefined} onClick={() => onOpenView(v.id)}>
                        <span className={styles.viewGlyph}>{GLYPHS[v.glyph]}</span>
                        <span className={styles.viewLabel}>{v.label}</span>
                        <span className={styles.viewMeta}>{v.meta}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.fold}>
          <Realtime reduced={reduced} />
        </div>
        <button
          ref={accRef}
          type="button"
          className={styles.account}
          aria-haspopup="menu"
          aria-expanded={menu === "account"}
          data-open={menu === "account" ? "" : undefined}
          onClick={() => setMenu((m) => (m === "account" ? null : "account"))}
        >
          <span className={styles.avatar} aria-hidden="true">
            <img src={avatarUrl} alt="" />
          </span>
          <span className={styles.accountText}>
            <span className={styles.accountName}>Chloe Nguyen</span>
            <span className={styles.accountDetail}>chloe@halden.io</span>
          </span>
          <Icon name="chevronsUpDown" size={14} className={styles.accountChevron} />
        </button>
        {menu === "account" && (
          <div ref={menuRef} className={`${styles.shellMenu} ${styles.accountMenu}`} role="menu" aria-label="Account" onKeyDown={(e) => menuKeys(e, '[role="menuitemcheckbox"]')}>
            <div className={styles.menuHead}>
              <span className={styles.avatar} aria-hidden="true">
                <img src={avatarUrl} alt="" />
              </span>
              <span className={styles.menuText}>
                <span className={styles.menuLabel}>Chloe Nguyen</span>
                <span className={styles.menuDetail}>chloe@halden.io</span>
              </span>
            </div>
            {(
              [
                ["email", "mail", "Weekly email report"],
                ["internal", "shieldCheck", "Exclude internal traffic"],
              ] as const
            ).map(([key, icon, label]) => (
              <div key={key} className={styles.menuGroup}>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={prefs[key]}
                  className={styles.menuItem}
                  tabIndex={-1}
                  onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
                >
                  <Icon name={icon} size={16} className={styles.menuIcon} />
                  <span className={styles.menuLabel}>{label}</span>
                  {prefs[key] && <Icon name="check" size={14} stroke={2} className={styles.menuCheck} />}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
