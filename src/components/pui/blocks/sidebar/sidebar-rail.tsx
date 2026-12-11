import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Spring, Ticker } from "../../lib/spring";
import { useControllable } from "../../lib/use-controllable";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { Tooltip } from "../../tooltip/tooltip";
import { Avatar } from "./avatar";
import { Icon, PanelIcon } from "./icons";
import type { SidebarPerson, SidebarUser } from "./model";
import { TextSwap } from "./swap";
import { useFoldShortcut, useHeightToggle } from "./shared";
import { OMEGA } from "./motion";
import s from "./sidebar-rail.module.css";

/** A destination in the nav. */
export interface SidebarRailItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Unread count: a number in the full sidebar, a dot on the rail. */
  count?: number;
}

/** A row that folds open to its items; it carries the highlight while folded over the active one. */
export interface SidebarRailGroup {
  id: string;
  label: string;
  icon?: ReactNode;
  items: SidebarRailItem[];
}

export type SidebarRailEntry = SidebarRailItem | SidebarRailGroup;

export interface SidebarRailSection {
  id: string;
  /** Without a heading the section is a plain list. A heading is also the breadcrumb above its items. */
  heading?: string;
  entries: SidebarRailEntry[];
}

export interface SidebarRailBrand {
  name: string;
  /** The line under the name, such as the team or plan. */
  description?: string;
  /** The mark in the dark tile. Defaults to the name's first letter. */
  logo?: ReactNode;
}

export interface SidebarRailProps {
  brand: SidebarRailBrand;
  /** The signed-in person in the footer; `detail` is the line under the name. */
  user: SidebarUser;
  sections: SidebarRailSection[];
  /** Items pinned to the bottom of the nav, such as Settings. */
  footer?: SidebarRailItem[];
  /** The open item. Connect `onActiveIdChange` to your router: it is how the nav navigates. */
  activeId?: string;
  defaultActiveId?: string;
  onActiveIdChange?: (id: string, item: SidebarRailItem) => void;
  /** Faces in the topbar, such as the people on the open page. */
  people?: SidebarPerson[];
  /** People beyond `people`, drawn as "+N". */
  morePeople?: number;
  /** The open page, in the main area beside the sidebar. */
  children?: ReactNode;
  className?: string;
}

const FULL = 240;
const RAIL = 64;
/** Below this shell width the sidebar starts folded, and folds again whenever the shell shrinks past it. */
const AUTO_FOLD = 760;
/** Below this the sidebar leaves the layout and opens as a sheet from the menu button. */
const SHEET = 480;

const isGroup = (entry: SidebarRailEntry): entry is SidebarRailGroup => "items" in entry;

/** Where an item sits: the item, and the breadcrumb above it (its group's label, else its section's heading). */
function locate(sections: SidebarRailSection[], footer: SidebarRailItem[], id: string | undefined) {
  for (const section of sections)
    for (const entry of section.entries) {
      if (!isGroup(entry)) {
        if (entry.id === id) return { item: entry, parent: section.heading ?? null };
      } else {
        const item = entry.items.find((x) => x.id === id);
        if (item) return { item, parent: entry.label };
      }
    }
  const item = footer.find((x) => x.id === id);
  return item ? { item, parent: null } : null;
}

/**
 * An app shell whose sidebar folds into an icon rail and slides in as a sheet on phones.
 * The app passes the nav, the brand, the signed-in user, and the open page as children.
 */
export function SidebarRail({
  brand,
  user,
  sections,
  footer = [],
  activeId: activeIdProp,
  defaultActiveId,
  onActiveIdChange,
  people = [],
  morePeople = 0,
  children,
  className,
}: SidebarRailProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const [activeId, setOwnActiveId] = useControllable(activeIdProp, defaultActiveId);
  const [folded, setFolded] = useState(false);
  const [narrow, setNarrow] = useState(false);
  /** Groups folded shut by hand; every group starts open. */
  const [shut, setShut] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [status, setStatus] = useState("");
  const shell = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const highlightFrom = useRef<DOMRect | null>(null);
  const here = locate(sections, footer, activeId);
  const rail = folded && !narrow;

  // Width rides one spring; the lists never re-render while it moves.
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(FULL, { omega: OMEGA, eps: 0.05 });
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      writeWidth(spring.x);
      return !spring.resting;
    });
    width.current = { spring, ticker };
  }
  function writeWidth(px: number) {
    const w = `${Math.round(px * 1000) / 1000}px`;
    if (slot.current) slot.current.style.width = w;
    if (sidebar.current) sidebar.current.style.width = w;
  }

  useLayoutEffect(() => {
    const { spring, ticker } = width.current!;
    spring.target = folded ? RAIL : FULL;
    if (reduced || !shell.current?.dataset.ready) {
      ticker.stop();
      spring.snap();
      writeWidth(spring.x);
      return;
    }
    ticker.kick();
  }, [folded, reduced]);

  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  // The shell's own width decides the layout: fold below AUTO_FOLD, sheet below SHEET.
  useLayoutEffect(() => {
    const el = shell.current;
    if (!el) return;
    let wide = el.offsetWidth >= AUTO_FOLD;
    setFolded(!wide);
    setNarrow(el.offsetWidth < SHEET);
    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth;
      const nowWide = w >= AUTO_FOLD;
      if (nowWide !== wide) setFolded(!nowWide);
      wide = nowWide;
      setNarrow(w < SHEET);
    });
    ro.observe(el);
    requestAnimationFrame(() => (el.dataset.ready = "1"));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!narrow) setSheetOpen(false);
  }, [narrow]);

  const fold = useCallback((next: boolean) => {
    setFolded(next);
    setStatus(next ? "Sidebar collapsed" : "Sidebar expanded");
  }, []);

  const toggle = useCallback(() => {
    if (narrow) setSheetOpen((open) => !open);
    else fold(!folded);
  }, [narrow, folded, fold]);

  useFoldShortcut(shell, toggle, !(narrow && sheetOpen));

  const open = (item: SidebarRailItem) => {
    const hl = shell.current?.querySelector<HTMLElement>(`[data-highlight="${sheetOpen ? "sheet" : "side"}"]`);
    highlightFrom.current = hl?.getBoundingClientRect() ?? null;
    setOwnActiveId(item.id);
    onActiveIdChange?.(item.id, item);
    setStatus(`${item.label} opened`);
    if (sheetOpen) setSheetOpen(false);
  };

  // The shared highlight glides from the old row to the new one.
  useLayoutEffect(() => {
    const from = highlightFrom.current;
    highlightFrom.current = null;
    const hl = shell.current?.querySelector<HTMLElement>('[data-highlight="side"]');
    if (!from || !hl || reduced || rail) return;
    const to = hl.getBoundingClientRect();
    if (!to.width) return;
    hl.animate(
      [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, width: `${from.width}px`, height: `${from.height}px` },
        { transform: "none", width: `${to.width}px`, height: `${to.height}px` },
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [activeId, reduced, rail]);

  const nav = (where: "side" | "sheet") => (
    <Nav
      where={where}
      ids={ids}
      label={brand.name}
      sections={sections}
      footer={footer}
      activeId={activeId}
      rail={where === "side" && rail}
      shut={shut}
      reduced={reduced}
      onOpen={open}
      onToggleGroup={(id) => setShut((all) => ({ ...all, [id]: !all[id] }))}
    />
  );

  return (
    <section
      ref={shell}
      data-fold-shortcut=""
      className={`${s.shell}${className ? ` ${className}` : ""}`}
      aria-label={brand.name}
      data-rail={rail || undefined}
      data-narrow={narrow || undefined}
    >
      <div ref={slot} className={s.slot} style={{ width: FULL }}>
        <div ref={sidebar} className={s.sidebar} id={`${ids}-sidebar`} style={{ width: FULL }}>
          <Brand brand={brand} />
          {nav("side")}
          <Profile user={user} />
        </div>
      </div>
      <div className={s.main}>
        <header className={s.topbar}>
          <button
            type="button"
            className={`${s.iconButton} ${s.railToggle}`}
            aria-label={folded ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!folded}
            aria-controls={`${ids}-sidebar`}
            aria-keyshortcuts="["
            onClick={() => fold(!folded)}
          >
            <PanelIcon folded={folded} />
          </button>
          <button
            ref={menuButton}
            type="button"
            className={`${s.iconButton} ${s.menuButton}`}
            aria-label="Open navigation"
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            aria-keyshortcuts="["
            onClick={() => setSheetOpen(true)}
          >
            <PanelIcon folded={false} />
          </button>
          <Crumbs root={brand.name} parent={here?.parent ?? null} title={here?.item.label ?? ""} reduced={reduced} />
          {(people.length > 0 || morePeople > 0) && (
            <div className={s.team}>
              <AvatarGroup people={people} extra={morePeople} reduced={reduced} />
            </div>
          )}
        </header>
        <div className={s.content}>{children}</div>
      </div>
      <p className={s.srOnly} role="status" aria-live="polite">
        {status}
      </p>
      {narrow && (
        <Sheet open={sheetOpen} reduced={reduced} returnFocus={menuButton} onClose={() => setSheetOpen(false)} ids={ids} brand={brand} user={user}>
          {nav("sheet")}
        </Sheet>
      )}
    </section>
  );
}

function Brand({ brand, onClose }: { brand: SidebarRailBrand; onClose?: () => void }) {
  return (
    <div className={onClose ? s.sheetHead : s.brand}>
      <span className={s.mark} data-logo="" aria-hidden="true">
        {brand.logo ?? [...brand.name][0]}
      </span>
      <span className={s.stack}>
        <strong>{brand.name}</strong>
        {brand.description && <span>{brand.description}</span>}
      </span>
      {onClose && (
        <button type="button" className={`${s.iconButton} ${s.close}`} aria-label="Close navigation" onClick={onClose}>
          <Icon name="x" size={18} />
        </button>
      )}
    </div>
  );
}

function Profile({ user }: { user: SidebarUser }) {
  return (
    <div className={s.profile}>
      <Avatar person={user} presence="online" />
      <span className={s.stack}>
        <strong>{user.name}</strong>
        {user.detail && <span>{user.detail}</span>}
      </span>
    </div>
  );
}

interface NavProps {
  where: "side" | "sheet";
  ids: string;
  label: string;
  sections: SidebarRailSection[];
  footer: SidebarRailItem[];
  activeId: string | undefined;
  rail: boolean;
  shut: Record<string, boolean>;
  reduced: boolean;
  onOpen: (item: SidebarRailItem) => void;
  onToggleGroup: (id: string) => void;
}

function Nav({ where, ids, label, sections, footer, activeId, rail, shut, reduced, onOpen, onToggleGroup }: NavProps) {
  const prefix = `${ids}-${where}`;
  const item = (entry: SidebarRailItem) => (
    <li key={entry.id}>
      <NavButton
        label={entry.label}
        icon={entry.icon}
        count={entry.count}
        current={activeId === entry.id}
        rail={rail}
        where={where}
        onClick={() => onOpen(entry)}
      />
    </li>
  );
  return (
    <nav className={s.nav} aria-label={label}>
      {sections.map((section) => (
        <div
          key={section.id}
          className={s.section}
          role={section.heading ? "group" : undefined}
          aria-labelledby={section.heading ? `${prefix}-${section.id}` : undefined}
        >
          {section.heading && (
            <div className={s.heading}>
              <span className={s.headingText} id={`${prefix}-${section.id}`}>
                {section.heading}
              </span>
              <span className={s.divider} aria-hidden="true" />
            </div>
          )}
          <ul className={s.list} role="list">
            {section.entries.map((entry) =>
              isGroup(entry) ? (
                <Group
                  key={entry.id}
                  group={entry}
                  listId={`${prefix}-${entry.id}-list`}
                  activeId={activeId}
                  open={!shut[entry.id] && !rail}
                  rail={rail}
                  where={where}
                  reduced={reduced}
                  onOpen={onOpen}
                  onToggle={() => onToggleGroup(entry.id)}
                />
              ) : (
                item(entry)
              ),
            )}
          </ul>
        </div>
      ))}
      {footer.length > 0 && (
        <ul className={`${s.list} ${s.footerList}`} role="list">
          {footer.map(item)}
        </ul>
      )}
    </nav>
  );
}

interface GroupProps {
  group: SidebarRailGroup;
  listId: string;
  activeId: string | undefined;
  open: boolean;
  rail: boolean;
  where: "side" | "sheet";
  reduced: boolean;
  onOpen: (item: SidebarRailItem) => void;
  onToggle: () => void;
}

function Group({ group, listId, activeId, open, rail, where, reduced, onOpen, onToggle }: GroupProps) {
  const list = useRef<HTMLUListElement>(null);
  useHeightToggle(list, open, reduced);
  const holdsCurrent = group.items.some((item) => item.id === activeId);
  return (
    <li>
      <NavButton
        label={group.label}
        icon={group.icon}
        rail={rail}
        where={where}
        lit={holdsCurrent && !open}
        expanded={open}
        controls={listId}
        onClick={onToggle}
      />
      <ul ref={list} className={s.children} id={listId} role="list">
        {group.items.map((item) => (
          <li key={item.id}>
            <NavButton label={item.label} nested current={activeId === item.id} rail={rail} where={where} onClick={() => onOpen(item)} />
          </li>
        ))}
      </ul>
    </li>
  );
}

interface NavButtonProps {
  label: string;
  icon?: ReactNode;
  count?: number;
  current?: boolean;
  /** Carries the highlight for a folded group that holds the current page. */
  lit?: boolean;
  nested?: boolean;
  rail: boolean;
  where: "side" | "sheet";
  expanded?: boolean;
  controls?: string;
  onClick: () => void;
}

function NavButton({ label, icon, count, current, lit, nested, rail, where, expanded, controls, onClick }: NavButtonProps) {
  const highlighted = current || lit;
  return (
    <Tooltip content={label} disabled={!rail} side="right">
      <button
        type="button"
        className={`${s.item}${nested ? ` ${s.nested}` : ""}${highlighted ? ` ${s.lit}` : ""}`}
        aria-current={current ? "page" : undefined}
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onClick}
      >
        {highlighted && <span className={s.highlight} data-highlight={where} />}
        {icon && (
          <span className={s.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <span className={s.label}>
          {label}
          {count !== undefined && <span className={s.srOnly}>, {count} unread</span>}
        </span>
        {count !== undefined && (
          <>
            <span className={s.count} aria-hidden="true">
              {count}
            </span>
            <span className={s.dot} aria-hidden="true" />
          </>
        )}
        {expanded !== undefined && (
          <span className={s.chevron} aria-hidden="true">
            <Icon name="chevron-right" size={14} />
          </span>
        )}
      </button>
    </Tooltip>
  );
}

function Crumbs({ root, parent, title, reduced }: { root: string; parent: string | null; title: string; reduced: boolean }) {
  const li = useRef<HTMLLIElement>(null);
  // The middle crumb stays mounted while it closes, then leaves the DOM.
  const [shown, setShown] = useState(parent);
  if (parent && parent !== shown) setShown(parent);
  const last = useRef(parent);
  const width = useRef(0);
  const anim = useRef<Animation | null>(null);

  // It opens and closes by width, so the current crumb slides instead of jumping.
  useLayoutEffect(() => {
    const el = li.current;
    const was = last.current;
    last.current = parent;
    if (was !== parent) {
      anim.current?.cancel();
      anim.current = null;
      if (!parent) {
        if (!el || reduced) setShown(null);
        else {
          const a = el.animate([{ width: `${width.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
          a.onfinish = () => {
            if (!last.current) setShown(null);
          };
          anim.current = a;
        }
      } else if (el && !reduced) {
        const to = el.offsetWidth;
        anim.current = el.animate([{ width: `${was ? width.current : 0}px`, opacity: was ? 1 : 0 }, { width: `${to}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      }
    }
    if (parent && el) width.current = el.scrollWidth;
  }, [parent, reduced]);

  return (
    <nav className={s.crumbs} aria-label="Breadcrumb">
      <ol>
        <li className={s.crumbRoot}>{root}</li>
        {shown && (
          <li ref={li} className={s.crumbParent} aria-hidden={parent ? undefined : true}>
            <span className={s.crumbSwap}>
              <TextSwap text={shown} reduced={reduced} />
            </span>
          </li>
        )}
        <li className={s.crumbCurrent} aria-current="page">
          <span className={s.crumbSwap}>
            <TextSwap text={title} reduced={reduced} />
          </span>
        </li>
      </ol>
    </nav>
  );
}

function AvatarGroup({ people, extra, reduced }: { people: SidebarPerson[]; extra: number; reduced: boolean }) {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  // Faces that join after the first paint pop in; the ones already there hold still.
  const pop = (el: HTMLElement | null) => {
    if (!el || el.dataset.shown) return;
    el.dataset.shown = "1";
    if (!mounted.current || reduced) return;
    el.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  };
  return (
    <div className={s.group} role="group" aria-label="People on this page">
      {people.map((person) => (
        <span key={person.name} className={s.lift} ref={pop}>
          <Avatar person={person} className={s.groupAvatar} />
          <span className={s.tip} aria-hidden="true">
            {person.name}
          </span>
        </span>
      ))}
      {extra > 0 && (
        <span key={`more-${extra}`} ref={pop} className={`${s.lift} ${s.overflow}`} role="img" aria-label={`${extra} more people on this page`}>
          <span aria-hidden="true">+{extra}</span>
        </span>
      )}
    </div>
  );
}

interface SheetProps {
  open: boolean;
  reduced: boolean;
  ids: string;
  brand: SidebarRailBrand;
  user: SidebarUser;
  returnFocus: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  children: ReactNode;
}

/** The phone navigation: a modal sheet from the left that drags closed and gives focus back. */
function Sheet({ open, reduced, ids, brand, user, returnFocus, onClose, children }: SheetProps) {
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  const drag = useRef<{ x: number; dx: number; t: number } | null>(null);

  useLayoutEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (open) {
      if (!reduced) el.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      const target = el.querySelector<HTMLElement>('[aria-current="page"]') ?? el;
      target.focus();
      return;
    }
    const done = () => {
      setMounted(false);
      returnFocus.current?.focus();
    };
    if (reduced) return done();
    const from = getComputedStyle(el).transform;
    const a = el.animate([{ transform: from === "none" ? "none" : from }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    a.onfinish = done;
  }, [open, mounted, reduced, returnFocus]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && panel.current) {
        const focusables = [...panel.current.querySelectorAll<HTMLElement>("button:not([disabled])")].filter((b) => b.offsetParent);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, dx: 0, t: performance.now() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    d.dx = Math.min(0, e.clientX - d.x);
    e.currentTarget.style.transform = d.dx ? `translateX(${d.dx}px)` : "none";
  };
  const up = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const speed = -d.dx / Math.max(1, performance.now() - d.t);
    if (-d.dx > e.currentTarget.offsetWidth / 3 || speed > 0.6) onClose();
    else {
      const el = e.currentTarget;
      el.animate([{ transform: el.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      el.style.transform = "none";
    }
  };

  return (
    <>
      <div className={s.scrim} aria-hidden="true" data-open={open || undefined} onClick={onClose} />
      <div
        ref={panel}
        className={s.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${ids}-sheet-title`}
        tabIndex={-1}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <h2 className={s.srOnly} id={`${ids}-sheet-title`}>
          Navigation
        </h2>
        <Brand brand={brand} onClose={onClose} />
        {children}
        <Profile user={user} />
      </div>
    </>
  );
}
