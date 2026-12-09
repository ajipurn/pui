import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatedCounter } from "./animated-counter";
import { Avatar } from "./avatar";
import { Icon, PanelIcon } from "./icons";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { PEOPLE } from "./people";
import { isTypingTarget } from "./shared";
import { Swap, TextSwap } from "./swap";
import { TextMorph } from "./text-morph";
import { Tooltip } from "./tooltip";
import { STORAGE_WARNING, TONES, WORKSPACES, type Favorite, type Project, type Workspace } from "./workspace-sidebar-data";
import s from "./workspace-sidebar.module.css";

const ROW = 32;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export interface WorkspaceSidebarProps {
  /** Extra class on the root element. */
  className?: string;
  /** Called when a favorite or project is opened. Connect it to your router. */
  onNavigate?: (target: { workspace: string; id: string; name: string }) => void;
  /** Start as the narrow icon rail. */
  defaultCollapsed?: boolean;
  /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

/** What each workspace keeps while you look at another one. */
interface WorkspaceState {
  favorites: Favorite[];
  projects: Project[];
  current: string;
}

const initialState = (): Record<string, WorkspaceState> =>
  Object.fromEntries(WORKSPACES.map((w) => [w.id, { favorites: w.favorites, projects: w.projects, current: w.projects[0].id }]));

const matches = (name: string, query: string) => name.toLowerCase().includes(query.toLowerCase());

/**
 * A product sidebar with a workspace switcher, live search, draggable favorites, inline project
 * creation, and a collapsible icon rail. Workspaces, favorites, and projects are sample data.
 */
export function WorkspaceSidebar({ className, onNavigate, defaultCollapsed = false, onCollapsedChange }: WorkspaceSidebarProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const [workspaceId, setWorkspaceId] = useState(WORKSPACES[0].id);
  const [lists, setLists] = useState(initialState);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [query, setQuery] = useState("");
  const [away, setAway] = useState(false);
  const [status, setStatus] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const focusRow = useRef<string | null>(null);
  const workspace = WORKSPACES.find((w) => w.id === workspaceId)!;
  const state = lists[workspaceId];
  const searching = query.trim() !== "";

  // The open share springs between rail and full width through one CSS variable; nothing re-renders.
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(defaultCollapsed ? 0 : 1, 0.0005);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      nav.current?.style.setProperty("--open", String(Math.round(spring.x * 10000) / 10000));
      return !spring.resting;
    });
    width.current = { spring, ticker };
  }
  useLayoutEffect(() => {
    const { spring, ticker } = width.current!;
    spring.target = collapsed ? 0 : 1;
    if (reduced || !nav.current?.dataset.ready) {
      ticker.stop();
      spring.snap();
      nav.current?.style.setProperty("--open", String(spring.x));
      if (nav.current) nav.current.dataset.ready = "1";
      return;
    }
    ticker.kick();
  }, [collapsed, reduced]);
  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  const toggle = useCallback(() => {
    const next = !collapsed;
    setCollapsed(next);
    setStatus(next ? "Sidebar collapsed" : "Sidebar expanded");
    onCollapsedChange?.(next);
  }, [collapsed, onCollapsedChange]);

  // A newly created project takes focus once its row exists.
  useLayoutEffect(() => {
    if (!focusRow.current) return;
    nav.current?.querySelector<HTMLButtonElement>(`[data-row-id="${focusRow.current}"]`)?.focus();
    focusRow.current = null;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || isTypingTarget(e.target)) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const update = (fn: (st: WorkspaceState) => WorkspaceState) => setLists((all) => ({ ...all, [workspaceId]: fn(all[workspaceId]) }));

  const open = (id: string, name: string) => {
    update((st) => ({ ...st, current: id, projects: st.projects.map((p) => (p.id === id ? { ...p, unread: false } : p)) }));
    onNavigate?.({ workspace: workspaceId, id, name });
  };

  const switchTo = (id: string) => {
    if (id === workspaceId) return;
    setWorkspaceId(id);
    setQuery("");
    setStatus(`Switched to ${WORKSPACES.find((w) => w.id === id)!.name}`);
  };

  const favorites = searching ? state.favorites.filter((f) => matches(f.name, query)) : state.favorites;
  const projects = searching ? state.projects.filter((p) => matches(p.name, query)) : state.projects;
  const results = favorites.length + projects.length;

  const search = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      const n = state.favorites.filter((f) => matches(f.name, value)).length + state.projects.filter((p) => matches(p.name, value)).length;
      setStatus(n ? `${n} result${n === 1 ? "" : "s"}` : `No results for ${value.trim()}`);
    } else if (query) setStatus("Showing all favorites and projects");
  };

  const used = workspace.storage.used / workspace.storage.total;
  const percent = Math.round(used * 100);
  const full = used >= STORAGE_WARNING;

  return (
    <nav
      ref={nav}
      id={`${ids}-sidebar`}
      className={`${s.sidebar}${className ? ` ${className}` : ""}`}
      aria-label="Workspace"
      data-rail={collapsed || undefined}
    >
      <div className={s.header} aria-hidden={menuOpen || undefined}>
        <Switcher workspace={workspace} rail={collapsed} reduced={reduced} onSelect={switchTo} onOpenChange={setMenuOpen} />
        <div className={s.searchRow}>
          <div className={s.searchClip} data-rail-hidden="" inert={collapsed || undefined}>
            <SearchField id={`${ids}-search`} value={query} onChange={search} />
          </div>
          <button
            type="button"
            className={s.toggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls={`${ids}-sidebar`}
            aria-keyshortcuts="["
            onClick={toggle}
          >
            <PanelIcon folded={collapsed} />
          </button>
        </div>
      </div>
      <div className={s.scroll} aria-hidden={menuOpen || undefined}>
        <Swap swapKey={workspaceId} reduced={reduced} className={s.stack}>
          <div className={s.panel} data-swap-item="0">
            {searching && results === 0 ? (
              <div className={s.empty}>
                <p>Nothing matches “{query.trim()}”</p>
                <span>Search looks at favorites and projects in {workspace.name}.</span>
                <button type="button" className={s.secondary} onClick={() => search("")}>
                  Show all projects
                </button>
              </div>
            ) : (
              <>
                {favorites.length > 0 && (
                  <Section id={`${ids}-${workspaceId}-favorites`} title="Favorites">
                    <p className={s.srOnly} id={`${ids}-hint`}>
                      Drag, or press Alt with the up and down arrows, to reorder.
                    </p>
                    <Favorites
                      key={workspaceId}
                      items={favorites}
                      current={state.current}
                      hint={`${ids}-hint`}
                      query={query}
                      rail={collapsed}
                      reorderable={!searching}
                      reduced={reduced}
                      onOpen={(f) => open(f.id, f.name)}
                      onMove={(from, to) => {
                        const item = state.favorites[from];
                        update((st) => {
                          const next = [...st.favorites];
                          next.splice(to, 0, ...next.splice(from, 1));
                          return { ...st, favorites: next };
                        });
                        setStatus(`${item.name} moved to position ${to + 1} of ${state.favorites.length}`);
                      }}
                    />
                  </Section>
                )}
                {projects.length > 0 && (
                  <Section id={`${ids}-${workspaceId}-projects`} title="Projects">
                    <ul className={s.list}>
                      {projects.map((p) => (
                        <li key={p.id} className={s.item}>
                          <Row
                            id={p.id}
                            name={p.name}
                            query={query}
                            rail={collapsed}
                            current={state.current === p.id}
                            unread={p.unread}
                            lead={<span className={s.dot} data-tone={p.tone} />}
                            onClick={() => open(p.id, p.name)}
                          />
                        </li>
                      ))}
                    </ul>
                    {!searching && (
                      <Composer
                        id={`${ids}-${workspaceId}-composer`}
                        tone={TONES[state.projects.length % TONES.length]}
                        taken={state.projects.map((p) => p.name)}
                        rail={collapsed}
                        reduced={reduced}
                        onCreate={(name) => {
                          const project: Project = { id: `new-${Date.now()}`, name, tone: TONES[state.projects.length % TONES.length] };
                          update((st) => ({ ...st, projects: [...st.projects, project], current: project.id }));
                          focusRow.current = project.id;
                          setStatus(`Created ${name}`);
                          onNavigate?.({ workspace: workspaceId, id: project.id, name });
                        }}
                      />
                    )}
                  </Section>
                )}
              </>
            )}
          </div>
        </Swap>
      </div>
      <div className={s.footer} aria-hidden={menuOpen || undefined}>
        <div className={s.storageFold} data-rail-hidden="" inert={collapsed || undefined}>
          <div className={s.storage}>
            <div className={s.storageHead}>
              <span className={s.storageLabel} data-full={full || undefined}>
                <TextSwap text={full ? "Storage almost full" : "Storage"} reduced={reduced} />
              </span>
              <span className={s.percent}>
                <AnimatedCounter value={`${percent}%`} reduced={reduced} />
              </span>
            </div>
            <div
              className={s.track}
              role="meter"
              aria-label="Storage used"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-valuetext={`${percent}%, ${workspace.storage.used} of ${workspace.storage.total} GB`}
            >
              <span className={s.fill} data-full={full || undefined} style={{ transform: `scaleX(${used})` }} />
            </div>
            <span className={s.storageDetail}>
              <TextSwap text={`${workspace.storage.used} GB of ${workspace.storage.total} GB`} reduced={reduced} />
            </span>
          </div>
        </div>
        <Tooltip label={away ? "Emma Collins, away" : "Emma Collins, active"} enabled={collapsed}>
          <button
            type="button"
            className={s.user}
            aria-label={away ? "Emma Collins, away. Set status to active" : "Emma Collins, active. Set status to away"}
            onClick={() => {
              setAway((a) => !a);
              setStatus(away ? "Status set to active" : "Status set to away");
            }}
          >
            <Avatar person="Emma Collins" size={36} presence={away ? "away" : "online"} />
            <span className={s.userText}>
              <span className={s.userName}>Emma Collins</span>
              <span className={s.userStatus}>
                <TextMorph text={away ? "Away" : "Active"} reduced={reduced} />
              </span>
            </span>
            <span className={s.userHint}>
              <TextSwap text={away ? "Set active" : "Set away"} reduced={reduced} />
            </span>
          </button>
        </Tooltip>
      </div>
      <p className={s.srOnly} role="status" aria-live="polite">
        {status}
      </p>
    </nav>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={s.section} aria-labelledby={id}>
      <h2 className={s.sectionTitle} id={id}>
        <span className={s.sectionText}>{title}</span>
        <span className={s.divider} aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}

/** A name with the search match drawn in medium weight. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className={s.match}>{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  );
}

interface RowProps {
  id?: string;
  name: string;
  query: string;
  rail: boolean;
  current: boolean;
  unread?: boolean;
  lead: ReactNode;
  describedBy?: string;
  onClick: () => void;
  onKeyDown?: (e: ReactKeyboardEvent<HTMLButtonElement>) => void;
}

function Row({ id, name, query, rail, current, unread, lead, describedBy, onClick, onKeyDown }: RowProps) {
  return (
    <Tooltip label={name} enabled={rail}>
      <button
        type="button"
        className={s.row}
        data-row-id={id}
        aria-current={current ? "page" : undefined}
        aria-describedby={describedBy}
        onClick={onClick}
        onKeyDown={onKeyDown}
      >
        {current && <span className={s.highlight} aria-hidden="true" />}
        <span className={s.lead}>{lead}</span>
        <span className={s.name} data-unread={unread || undefined}>
          <Highlight text={name} query={query} />
        </span>
        <span className={s.trail}>
          {unread && (
            <span className={s.unread}>
              <span className={s.srOnly}>, new activity</span>
            </span>
          )}
        </span>
        <span className={s.railDot} aria-hidden="true" data-on={unread || undefined} />
      </button>
    </Tooltip>
  );
}

interface FavoritesProps {
  items: Favorite[];
  current: string;
  hint: string;
  query: string;
  rail: boolean;
  reorderable: boolean;
  reduced: boolean;
  onOpen: (item: Favorite) => void;
  onMove: (from: number, to: number) => void;
}

/** Favorites reorder by dragging on the y axis or with Alt and the arrow keys; neighbours glide aside. */
function Favorites({ items, current, hint, query, rail, reorderable, reduced, onOpen, onMove }: FavoritesProps) {
  const list = useRef<HTMLUListElement>(null);
  const tops = useRef(new Map<string, number>());
  const drag = useRef<{ id: string; origin: number; pointer: number; startY: number; index: number; moved: boolean; el: HTMLLIElement } | null>(null);
  const refocus = useRef<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);

  // FLIP: every row that changed place slides from where it was; the dragged row follows the pointer.
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    for (const li of ul.querySelectorAll<HTMLLIElement>(":scope > li")) {
      const id = li.dataset.id!;
      const before = tops.current.get(id);
      const now = li.offsetTop;
      tops.current.set(id, now);
      if (before === undefined || before === now || reduced || id === drag.current?.id) continue;
      li.animate([{ transform: `translateY(${before - now}px)` }, { transform: "none" }], { duration: 300, easing: EASE });
    }
    const d = drag.current;
    if (d?.moved) d.el.style.transform = `translateY(${d.startY + d.pointer - d.el.offsetTop}px)`;
    if (refocus.current) {
      ul.querySelector<HTMLButtonElement>(`li[data-id="${refocus.current}"] button`)?.focus();
      refocus.current = null;
    }
  });

  const down = (e: ReactPointerEvent<HTMLLIElement>, id: string, index: number) => {
    if (!reorderable || e.button !== 0) return;
    drag.current = { id, origin: e.clientY, pointer: 0, startY: e.currentTarget.offsetTop, index, moved: false, el: e.currentTarget };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: ReactPointerEvent<HTMLLIElement>) => {
    const d = drag.current;
    if (!d) return;
    const dy = e.clientY - d.origin;
    if (!d.moved && Math.abs(dy) < 4) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(d.id);
    }
    const max = (items.length - 1) * ROW;
    d.pointer = Math.max(-d.startY - 6, Math.min(max - d.startY + 6, dy));
    const target = Math.max(0, Math.min(items.length - 1, Math.round((d.startY + d.pointer) / ROW)));
    if (target !== d.index) {
      onMove(d.index, target);
      d.index = target;
    } else d.el.style.transform = `translateY(${d.startY + d.pointer - d.el.offsetTop}px)`;
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    setDragging(null);
    const from = d.el.style.transform || "none";
    d.el.style.transform = "";
    if (!reduced) d.el.animate([{ transform: from }, { transform: "none" }], { duration: 280, easing: EASE });
    // The release is not a click.
    window.addEventListener("click", (ev) => ev.stopPropagation(), { capture: true, once: true });
  };

  const keys = (e: ReactKeyboardEvent<HTMLButtonElement>, index: number, id: string) => {
    if (!reorderable || !e.altKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    const to = index + (e.key === "ArrowUp" ? -1 : 1);
    if (to < 0 || to >= items.length) return;
    refocus.current = id;
    onMove(index, to);
  };

  return (
    <ul ref={list} className={s.list} style={{ overflowAnchor: "none" }}>
      {items.map((f, i) => (
        <li
          key={f.id}
          data-id={f.id}
          className={s.item}
          data-dragging={dragging === f.id || undefined}
          onPointerDown={(e) => down(e, f.id, i)}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <Row
            name={f.name}
            query={query}
            rail={rail}
            current={current === f.id}
            describedBy={reorderable ? hint : undefined}
            lead={<Icon name={f.icon} />}
            onClick={() => onOpen(f)}
            onKeyDown={(e) => keys(e, i, f.id)}
          />
        </li>
      ))}
    </ul>
  );
}

function SearchField({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={s.field}>
      <label className={s.srOnly} htmlFor={id}>
        Search favorites and projects
      </label>
      <div className={s.fieldShell}>
        <Icon name="search" strokeWidth={2} />
        <input
          ref={input}
          id={id}
          className={s.input}
          type="search"
          placeholder="Search"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && value) {
              e.preventDefault();
              onChange("");
            }
          }}
        />
        <span className={s.clearSlot}>
          {value && (
            <button
              type="button"
              className={s.clear}
              aria-label="Clear search"
              onClick={() => {
                onChange("");
                input.current?.focus();
              }}
            >
              <Icon name="x" strokeWidth={2} />
            </button>
          )}
        </span>
      </div>
    </div>
  );
}

interface ComposerProps {
  id: string;
  tone: Project["tone"];
  taken: string[];
  rail: boolean;
  reduced: boolean;
  onCreate: (name: string) => void;
}

/** "New project" opens into a name field in place; Enter creates, Escape or an empty Enter cancels. */
function Composer({ id, tone, taken, rail, reduced, onCreate }: ComposerProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);

  useLayoutEffect(() => {
    if (open) input.current?.focus();
    else if (refocus.current) trigger.current?.focus();
    refocus.current = false;
  }, [open]);

  const close = (focusTrigger: boolean) => {
    refocus.current = focusTrigger;
    setOpen(false);
    setName("");
    setError("");
  };
  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const value = name.trim();
    if (!value) return close(true);
    if (taken.some((t) => t.toLowerCase() === value.toLowerCase())) {
      setError(`There is already a project named ${value}`);
      return;
    }
    close(false);
    onCreate(value);
  };

  return (
    <div className={s.composerWrap}>
      <form className={s.composer} data-state={open ? "open" : "idle"} onSubmit={submit}>
        <span className={s.lead} aria-hidden="true">
          {open ? (
            <span className={s.dot} data-tone={tone} data-hollow="" />
          ) : (
            <span className={s.plus}>
              <Icon name="plus" size={15} />
            </span>
          )}
        </span>
        <span className={s.composerField}>
          {open ? (
            <input
              ref={input}
              className={s.composerInput}
              maxLength={32}
              placeholder="Project name"
              aria-label="Project name"
              aria-describedby={`${id}-help`}
              aria-invalid={error ? true : undefined}
              autoComplete="off"
              enterKeyHint="done"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  close(true);
                }
              }}
              onBlur={() => {
                if (name.trim() && !error) submit();
                else if (!name.trim()) close(false);
              }}
            />
          ) : (
            <span className={s.composerLabel} aria-hidden="true">
              New project
            </span>
          )}
        </span>
        <span className={s.composerNote} aria-hidden="true">
          {error ? "Name taken" : ""}
        </span>
        {!open && (
          <Tooltip label="New project" enabled={rail}>
            <button
              ref={trigger}
              type="button"
              className={s.composerTrigger}
              onClick={() => {
                if (!reduced) input.current?.focus();
                setOpen(true);
              }}
            >
              New project
            </button>
          </Tooltip>
        )}
        <span className={s.srOnly} id={`${id}-help`}>
          Press Enter to create the project or Escape to cancel.
        </span>
        <span className={s.srOnly} id={`${id}-error`} role="alert">
          {error}
        </span>
      </form>
    </div>
  );
}

function Logo({ workspace, small }: { workspace: Workspace; small?: boolean }) {
  const { logo } = workspace;
  return (
    <span className={`${s.mark}${small ? ` ${s.markSmall}` : ""}`} aria-hidden="true">
      {logo.kind === "photo" ? (
        <span className={s.markFace} data-photo="">
          <img src={PEOPLE["Emma Collins"]} alt="" draggable={false} />
        </span>
      ) : (
        <span className={s.markFace} data-logo="" style={{ background: logo.color }}>
          {logo.kind === "wind" ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 9h9.5a2.75 2.75 0 1 0-2.6-3.6" />
              <path d="M4 12.5h13a2.75 2.75 0 1 1-2.6 3.6" />
              <path d="M4 16h5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.5 4.5C10.5 4.5 5 9 5 15.2c0 1.3.25 2.5.7 3.6 1.3-5 4.8-8.3 9.3-10.3-3.8 2.4-6.6 5.8-7.9 11 1.1.3 2.2.5 3.4.5 5.4 0 9-4.6 9-15.5z" />
            </svg>
          )}
        </span>
      )}
    </span>
  );
}

interface SwitcherProps {
  workspace: Workspace;
  rail: boolean;
  reduced: boolean;
  onSelect: (id: string) => void;
  /** The menu is modal: while it is open the rest of the sidebar leaves the accessibility tree. */
  onOpenChange: (open: boolean) => void;
}

/** The workspace switcher: a menu button whose menu lists every workspace as a radio item. */
function Switcher({ workspace, rail, reduced, onSelect, onOpenChange }: SwitcherProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [scheme, setScheme] = useState<string>();
  const openedBy = useRef<"pointer" | "keyboard">("pointer");

  const items = () => [...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])];

  useEffect(() => onOpenChange(open), [open, onOpenChange]);

  useLayoutEffect(() => {
    const m = menu.current;
    const b = button.current;
    if (!open || !m || !b) return;
    setScheme(getComputedStyle(b).colorScheme);
    const r = b.getBoundingClientRect();
    m.style.left = `${Math.round(r.left)}px`;
    m.style.top = `${Math.round(r.bottom + 6)}px`;
    if (openedBy.current === "keyboard") setActive(0);
    m.focus();
    if (!reduced) {
      m.animate(
        [
          { opacity: 0, transform: "translateY(-6px) scale(0.94)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 440, easing: EASE },
      );
      items().forEach((el, i) =>
        el.animate(
          [
            { opacity: 0, transform: "translateY(-3px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 200, delay: 20 + i * 30, easing: EASE, fill: "backwards" },
        ),
      );
    }
  }, [open, reduced]);

  // The highlight slides to the active item and fades when none is active.
  useLayoutEffect(() => {
    const h = highlight.current;
    const el = items()[active];
    if (!h) return;
    if (!el) {
      h.style.opacity = "0";
      return;
    }
    const first = h.style.opacity !== "1";
    h.style.transition = first || reduced ? "none" : "";
    h.style.transform = `translateY(${el.offsetTop - 4}px)`;
    h.style.opacity = "1";
    el.focus();
  }, [active, open, reduced]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const close = (focus = true) => {
    setOpen(false);
    setActive(-1);
    if (focus) button.current?.focus();
  };
  const choose = (wid: string) => {
    close();
    onSelect(wid);
  };
  const onMenuKey = (e: ReactKeyboardEvent) => {
    const n = WORKSPACES.length;
    if (e.key === "ArrowDown") setActive((a) => (a + 1) % n);
    else if (e.key === "ArrowUp") setActive((a) => (a <= 0 ? n - 1 : a - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(n - 1);
    else if (e.key === "Escape") close();
    else if (e.key === "Tab") close(false);
    else if ((e.key === "Enter" || e.key === " ") && active >= 0) choose(WORKSPACES[active].id);
    else return;
    if (e.key !== "Tab") e.preventDefault();
  };

  return (
    <>
      <Tooltip label={workspace.name} enabled={rail && !open}>
        <button
          ref={button}
          type="button"
          className={s.switcher}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? `${id}-menu` : undefined}
          aria-label={`${workspace.name}, ${workspace.plan} plan. Switch workspace`}
          data-state={open ? "open" : "closed"}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.preventDefault();
            openedBy.current = "pointer";
            setOpen((o) => !o);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
              e.preventDefault();
              openedBy.current = "keyboard";
              setOpen(true);
            }
          }}
        >
          <Swap swapKey={workspace.id} reduced={reduced} className={s.markSwap}>
            <span data-swap-item="0">
              <Logo workspace={workspace} />
            </span>
          </Swap>
          <span className={s.switcherText}>
            <span className={s.workspaceName}>
              <TextMorph text={workspace.name} reduced={reduced} />
            </span>
            <span className={s.workspaceMeta}>
              <TextSwap text={`${workspace.plan} · ${workspace.members}`} reduced={reduced} />
            </span>
          </span>
          <Icon name="chevrons-up-down" className={s.chevron} />
        </button>
      </Tooltip>
      {open &&
        createPortal(
          <div
            ref={menu}
            id={`${id}-menu`}
            className={s.menu}
            role="menu"
            aria-orientation="vertical"
            aria-label="Switch workspace"
            tabIndex={-1}
            style={{ colorScheme: scheme }}
            onKeyDown={onMenuKey}
          >
            <span ref={highlight} className={s.menuHighlight} aria-hidden="true" />
            <div className={s.menuLabel}>Switch workspace</div>
            <div role="group">
              {WORKSPACES.map((w, i) => (
                <div
                  key={w.id}
                  role="menuitemradio"
                  aria-checked={w.id === workspace.id}
                  tabIndex={-1}
                  className={s.menuItem}
                  onPointerMove={() => active !== i && setActive(i)}
                  onPointerLeave={() => setActive(-1)}
                  onClick={() => choose(w.id)}
                >
                  <Logo workspace={w} small />
                  <span className={s.menuText}>
                    <span>{w.name}</span>
                    <small>
                      {w.plan} plan · {w.members}
                    </small>
                  </span>
                  {w.id === workspace.id && (
                    <span className={s.menuCheck}>
                      <Icon name="check" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
