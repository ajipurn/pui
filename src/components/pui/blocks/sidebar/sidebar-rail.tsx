import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatedCounter } from "./animated-counter";
import { Avatar } from "./avatar";
import { Badge } from "./badge";
import { Icon, PanelIcon } from "./icons";
import { Spring, Ticker, useReducedMotion } from "./motion";
import type { Person } from "./people";
import { FOOTER, PAGES, SECTIONS, peopleOn, type PageId, type RailGroup, type RailItem } from "./sidebar-rail-data";
import { Swap, TextSwap } from "./swap";
import { Tooltip } from "./tooltip";
import { isTypingTarget, useHeightToggle } from "./shared";
import s from "./sidebar-rail.module.css";

const FULL = 240;
const RAIL = 64;
/** Below this shell width the sidebar starts folded, and folds again whenever the shell shrinks past it. */
const AUTO_FOLD = 760;
/** Below this the sidebar leaves the layout and opens as a sheet from the menu button. */
const SHEET = 480;

const isGroup = (entry: RailItem | RailGroup): entry is RailGroup => "children" in entry;

/**
 * An app shell whose sidebar folds into an icon rail and slides in as a sheet on phones.
 * Sections and page content are sample data.
 */
export function SidebarRail() {
  const reduced = useReducedMotion();
  const ids = useId();
  const [current, setCurrent] = useState<PageId>("checkout");
  const [folded, setFolded] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [status, setStatus] = useState("");
  const shell = useRef<HTMLElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const highlightFrom = useRef<DOMRect | null>(null);
  const page = PAGES[current];
  const rail = folded && !narrow;

  // Width rides one spring; the lists never re-render while it moves.
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(FULL, 0.05);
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (isTypingTarget(e.target)) return;
      if (narrow && sheetOpen) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, narrow, sheetOpen]);

  const open = (id: PageId) => {
    const hl = shell.current?.querySelector<HTMLElement>(`[data-highlight="${sheetOpen ? "sheet" : "side"}"]`);
    highlightFrom.current = hl?.getBoundingClientRect() ?? null;
    setCurrent(id);
    setStatus(`${PAGES[id].title} opened`);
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
  }, [current, reduced, rail]);

  const nav = (where: "side" | "sheet") => (
    <Nav
      where={where}
      ids={ids}
      current={current}
      rail={where === "side" && rail}
      projectsOpen={projectsOpen}
      reduced={reduced}
      onOpen={open}
      onToggleProjects={() => setProjectsOpen((o) => !o)}
    />
  );

  return (
    <section
      ref={shell}
      className={s.shell}
      aria-label="Northline workspace"
      data-rail={rail || undefined}
      data-narrow={narrow || undefined}
    >
      <div ref={slot} className={s.slot} style={{ width: FULL }}>
        <div ref={sidebar} className={s.sidebar} id={`${ids}-sidebar`} style={{ width: FULL }}>
          <Brand />
          {nav("side")}
          <Profile />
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
          <Crumbs parent={page.parent} title={page.title} reduced={reduced} />
          <div className={s.team}>
            <AvatarGroup people={peopleOn(page)} extra={"extra" in page ? page.extra : 0} reduced={reduced} />
          </div>
        </header>
        <div className={s.content}>
          <Swap swapKey={current} reduced={reduced}>
            <div data-swap-item="0">
              <h2 className={s.title}>{page.title}</h2>
              <p className={s.summary}>{page.summary}</p>
            </div>
          </Swap>
          <div className={s.stats}>
            {page.stats.map(([label, value], i) => (
              <div key={i} className={s.stat}>
                <span className={s.counter}>
                  <span className={s.statLabel}>
                    <TextSwap text={label} reduced={reduced} />
                  </span>
                  <span className={s.statValue}>
                    <AnimatedCounter value={value} reduced={reduced} />
                  </span>
                </span>
              </div>
            ))}
          </div>
          <Swap swapKey={current} reduced={reduced}>
            <div className={s.listBlock}>
              <h3 className={s.listTitle} data-swap-item="0">
                {page.listTitle}
              </h3>
              <ul className={s.rows} role="list">
                {page.rows.map((row, i) => (
                  <li key={i} className={s.row} data-swap-item={i + 1}>
                    <Avatar person={row.person} />
                    <span className={s.rowText}>
                      <strong>{row.title}</strong>
                      <span>{row.detail}</span>
                    </span>
                    <Badge tone={row.tone}>{row.status}</Badge>
                    <span className={s.when}>{row.when}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Swap>
        </div>
      </div>
      <p className={s.srOnly} role="status" aria-live="polite">
        {status}
      </p>
      {narrow && (
        <Sheet open={sheetOpen} reduced={reduced} returnFocus={menuButton} onClose={() => setSheetOpen(false)} ids={ids}>
          {nav("sheet")}
        </Sheet>
      )}
    </section>
  );
}

function Brand({ onClose }: { onClose?: () => void }) {
  return (
    <div className={onClose ? s.sheetHead : s.brand}>
      <span className={s.mark} data-logo="" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 3.5 5.5 19.5 12 15.6z" fill="currentColor" />
          <path d="M12 3.5l6.5 16-6.5-3.9z" fill="currentColor" opacity=".55" />
        </svg>
      </span>
      <span className={s.stack}>
        <strong>Northline</strong>
        <span>Product design</span>
      </span>
      {onClose && (
        <button type="button" className={`${s.iconButton} ${s.close}`} aria-label="Close navigation" onClick={onClose}>
          <Icon name="x" size={18} />
        </button>
      )}
    </div>
  );
}

function Profile() {
  return (
    <div className={s.profile}>
      <Avatar person="Emma Collins" presence="online" />
      <span className={s.stack}>
        <strong>Emma Collins</strong>
        <span>Product designer</span>
      </span>
    </div>
  );
}

interface NavProps {
  where: "side" | "sheet";
  ids: string;
  current: PageId;
  rail: boolean;
  projectsOpen: boolean;
  reduced: boolean;
  onOpen: (id: PageId) => void;
  onToggleProjects: () => void;
}

function Nav({ where, ids, current, rail, projectsOpen, reduced, onOpen, onToggleProjects }: NavProps) {
  const prefix = `${ids}-${where}`;
  const item = (entry: RailItem) => (
    <li key={entry.id}>
      <NavButton
        label={PAGES[entry.id].title}
        icon={entry.icon}
        count={entry.count}
        current={current === entry.id}
        rail={rail}
        where={where}
        onClick={() => onOpen(entry.id)}
      />
    </li>
  );
  return (
    <nav className={s.nav} aria-label="Northline">
      {SECTIONS.map((section) => (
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
                  current={current}
                  open={projectsOpen && !rail}
                  rail={rail}
                  where={where}
                  reduced={reduced}
                  onOpen={onOpen}
                  onToggle={onToggleProjects}
                />
              ) : (
                item(entry)
              ),
            )}
          </ul>
        </div>
      ))}
      <ul className={`${s.list} ${s.footerList}`} role="list">
        {item(FOOTER)}
      </ul>
    </nav>
  );
}

interface GroupProps {
  group: RailGroup;
  listId: string;
  current: PageId;
  open: boolean;
  rail: boolean;
  where: "side" | "sheet";
  reduced: boolean;
  onOpen: (id: PageId) => void;
  onToggle: () => void;
}

function Group({ group, listId, current, open, rail, where, reduced, onOpen, onToggle }: GroupProps) {
  const list = useRef<HTMLUListElement>(null);
  useHeightToggle(list, open, reduced);
  const holdsCurrent = group.children.includes(current);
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
        {group.children.map((id) => (
          <li key={id}>
            <NavButton label={PAGES[id].title} nested current={current === id} rail={rail} where={where} onClick={() => onOpen(id)} />
          </li>
        ))}
      </ul>
    </li>
  );
}

interface NavButtonProps {
  label: string;
  icon?: RailItem["icon"];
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
    <Tooltip label={label} enabled={rail}>
      <button
        type="button"
        className={`${s.item}${nested ? ` ${s.nested}` : ""}${highlighted ? ` ${s.lit}` : ""}`}
        aria-current={current ? "page" : undefined}
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onClick}
      >
        {highlighted && <span className={s.highlight} data-highlight={where} />}
        {icon && <Icon name={icon} className={s.icon} />}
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

function Crumbs({ parent, title, reduced }: { parent: string | null; title: string; reduced: boolean }) {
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
        <li className={s.crumbRoot}>Northline</li>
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

function AvatarGroup({ people, extra, reduced }: { people: Person[]; extra: number; reduced: boolean }) {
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
        <span key={person} className={s.lift} ref={pop}>
          <Avatar person={person} className={s.groupAvatar} />
          <span className={s.tip} aria-hidden="true">
            {person}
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
  returnFocus: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  children: React.ReactNode;
}

/** The phone navigation: a modal sheet from the left that drags closed and gives focus back. */
function Sheet({ open, reduced, ids, returnFocus, onClose, children }: SheetProps) {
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
        <Brand onClose={onClose} />
        {children}
        <Profile />
      </div>
    </>
  );
}
