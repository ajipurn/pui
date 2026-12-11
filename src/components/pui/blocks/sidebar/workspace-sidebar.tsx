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
import { Button } from "../../button/button";
import { SearchField } from "../../search-field/search-field";
import { TextMorph } from "../../text-morph/text-morph";
import { AnimatedCounter } from "./animated-counter";
import { Avatar } from "./avatar";
import { Icon, PanelIcon } from "./icons";
import type { SidebarPerson, SidebarTone } from "./model";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { useControllable, useFoldShortcut } from "./shared";
import { Swap, TextSwap } from "./swap";
import { Tip } from "./tip";
import s from "./workspace-sidebar.module.css";

export interface WorkspaceFavorite {
  id: string;
  name: string;
  icon: ReactNode;
}

export interface WorkspaceProject {
  id: string;
  name: string;
  tone: SidebarTone;
  /** New activity: a dot after the name. */
  unread?: boolean;
}

/** A photo, or a glyph on a coloured tile. */
export type WorkspaceLogo = { image: string } | { icon: ReactNode; color: string };

export interface Workspace {
  id: string;
  name: string;
  /** Plan name, shortened in the switcher ("Business") and spelled out in the menu ("Business plan"). */
  plan: string;
  /** Shown after the plan, such as "24 members". */
  members: string;
  logo: WorkspaceLogo;
  favorites: WorkspaceFavorite[];
  projects: WorkspaceProject[];
  /** Storage in GB; leave it out to hide the meter. */
  storage?: { used: number; total: number };
}

export type WorkspacePresence = "active" | "away";

export interface WorkspaceSidebarProps {
  /** Every workspace the switcher offers. Pass at least one. */
  workspaces: Workspace[];
  /** The signed-in person in the footer. */
  user: SidebarPerson;
  /** The workspace on show. */
  workspaceId?: string;
  /** The workspace on show at first, when `workspaceId` is not set. Default: the first. */
  defaultWorkspaceId?: string;
  /** Called when the switcher picks another workspace. */
  onWorkspaceIdChange?: (id: string, workspace: Workspace) => void;
  /** The open favorite or project. Switching workspace does not change it; the app decides where a switch lands. */
  activeId?: string;
  defaultActiveId?: string;
  /** Called when a favorite or project is opened. Connect it to your router. */
  onActiveIdChange?: (id: string, item: WorkspaceFavorite | WorkspaceProject, workspace: Workspace) => void;
  /** The user's status, toggled from the footer. */
  presence?: WorkspacePresence;
  /** Default "active". */
  defaultPresence?: WorkspacePresence;
  onPresenceChange?: (presence: WorkspacePresence) => void;
  /** Called while favorites are dragged or moved with Alt and an arrow, with the new order. Without it favorites do not reorder. Update `favorites` synchronously. */
  onFavoritesReorder?: (workspaceId: string, favorites: WorkspaceFavorite[]) => void;
  /** Called when "New project" is submitted with the name and the next colour in the cycle. Without it there is no "New project" row. The new project's row takes focus once it appears in `projects`. */
  onProjectCreate?: (project: { workspaceId: string; name: string; tone: SidebarTone }) => void;
  /** Extra class on the root element. */
  className?: string;
  /** Start as the narrow icon rail. */
  defaultCollapsed?: boolean;
  /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

const ROW = 32;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** New projects take the next colour in this cycle. */
const TONES: SidebarTone[] = ["blue", "green", "violet", "amber", "coral", "slate"];
/** Storage turns into a warning from this share up. */
const STORAGE_WARNING = 0.9;

const matches = (name: string, query: string) => name.toLowerCase().includes(query.toLowerCase());

/**
 * A product sidebar with a workspace switcher, live search, draggable favorites, inline project
 * creation, and a collapsible icon rail. The app passes the workspaces and hears every change.
 */
export function WorkspaceSidebar({
  workspaces,
  user,
  workspaceId: workspaceIdProp,
  defaultWorkspaceId,
  onWorkspaceIdChange,
  activeId: activeIdProp,
  defaultActiveId,
  onActiveIdChange,
  presence: presenceProp,
  defaultPresence = "active",
  onPresenceChange,
  onFavoritesReorder,
  onProjectCreate,
  className,
  defaultCollapsed = false,
  onCollapsedChange,
}: WorkspaceSidebarProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const [workspaceId, setOwnWorkspaceId] = useControllable(workspaceIdProp, defaultWorkspaceId ?? workspaces[0]?.id);
  const [activeId, setOwnActiveId] = useControllable(activeIdProp, defaultActiveId);
  const [presence, setOwnPresence] = useControllable(presenceProp, defaultPresence);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  /** The project ids a workspace had when "New project" was submitted; the first new one takes focus. */
  const created = useRef<{ workspaceId: string; known: Set<string> } | null>(null);
  const workspace = workspaces.find((w) => w.id === workspaceId) ?? workspaces[0];
  const away = presence === "away";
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

  // A newly created project takes focus once the app adds its row.
  useLayoutEffect(() => {
    const c = created.current;
    if (!c || c.workspaceId !== workspace.id) return;
    const project = workspace.projects.find((p) => !c.known.has(p.id));
    if (!project) return;
    created.current = null;
    nav.current?.querySelector<HTMLButtonElement>(`[data-row-id="${CSS.escape(project.id)}"]`)?.focus();
    setStatus(`Created ${project.name}`);
  });

  useFoldShortcut(nav, toggle);

  const open = (item: WorkspaceFavorite | WorkspaceProject) => {
    setOwnActiveId(item.id);
    onActiveIdChange?.(item.id, item, workspace);
  };

  const switchTo = (next: Workspace) => {
    if (next.id === workspace.id) return;
    setOwnWorkspaceId(next.id);
    onWorkspaceIdChange?.(next.id, next);
    setQuery("");
    created.current = null;
    setStatus(`Switched to ${next.name}`);
  };

  const setPresence = (next: WorkspacePresence) => {
    setOwnPresence(next);
    onPresenceChange?.(next);
    setStatus(`Status set to ${next}`);
  };

  const favorites = searching ? workspace.favorites.filter((f) => matches(f.name, query)) : workspace.favorites;
  const projects = searching ? workspace.projects.filter((p) => matches(p.name, query)) : workspace.projects;
  const results = favorites.length + projects.length;
  const reorderable = !!onFavoritesReorder && !searching;
  const composing = !!onProjectCreate && !searching;

  const search = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      const n = workspace.favorites.filter((f) => matches(f.name, value)).length + workspace.projects.filter((p) => matches(p.name, value)).length;
      setStatus(n ? `${n} result${n === 1 ? "" : "s"}` : `No results for ${value.trim()}`);
    } else if (query) setStatus("Showing all favorites and projects");
  };

  const moveFavorite = (from: number, to: number) => {
    const next = [...workspace.favorites];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onFavoritesReorder?.(workspace.id, next);
    setStatus(`${item.name} moved to position ${to + 1} of ${next.length}`);
  };

  const storage = workspace.storage;
  const used = storage && storage.total > 0 ? Math.min(1, Math.max(0, storage.used / storage.total)) : 0;
  const percent = Math.round(used * 100);
  const full = used >= STORAGE_WARNING;

  return (
    <nav
      ref={nav}
      data-fold-shortcut=""
      id={`${ids}-sidebar`}
      className={`${s.sidebar}${className ? ` ${className}` : ""}`}
      aria-label="Workspace"
      data-rail={collapsed || undefined}
    >
      <div className={s.header} aria-hidden={menuOpen || undefined}>
        <Switcher workspaces={workspaces} workspace={workspace} rail={collapsed} reduced={reduced} onSelect={switchTo} onOpenChange={setMenuOpen} />
        <div className={s.searchRow}>
          <div className={s.searchClip} data-rail-hidden="" inert={collapsed || undefined}>
            <SearchField
              id={`${ids}-search`}
              label="Search favorites and projects"
              hideLabel
              size="sm"
              placeholder="Search"
              autoComplete="off"
              value={query}
              onValueChange={search}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query) {
                  e.preventDefault();
                  search("");
                }
              }}
            />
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
        <Swap swapKey={workspace.id} reduced={reduced} className={s.stack}>
          <div className={s.panel} data-swap-item="0">
            {searching && results === 0 ? (
              <div className={s.empty}>
                <p>Nothing matches “{query.trim()}”</p>
                <span>Search looks at favorites and projects in {workspace.name}.</span>
                <Button variant="secondary" size="sm" className={s.showAll} onClick={() => search("")}>
                  Show all projects
                </Button>
              </div>
            ) : (
              <>
                {favorites.length > 0 && (
                  <Section id={`${ids}-${workspace.id}-favorites`} title="Favorites">
                    {reorderable && (
                      <p className={s.srOnly} id={`${ids}-hint`}>
                        Drag, or press Alt with the up and down arrows, to reorder.
                      </p>
                    )}
                    <Favorites
                      key={workspace.id}
                      items={favorites}
                      current={activeId}
                      hint={`${ids}-hint`}
                      query={query}
                      rail={collapsed}
                      reorderable={reorderable}
                      reduced={reduced}
                      onOpen={open}
                      onMove={moveFavorite}
                    />
                  </Section>
                )}
                {(projects.length > 0 || composing) && (
                  <Section id={`${ids}-${workspace.id}-projects`} title="Projects">
                    <ul className={s.list}>
                      {projects.map((p) => (
                        <li key={p.id} className={s.item}>
                          <Row
                            id={p.id}
                            name={p.name}
                            query={query}
                            rail={collapsed}
                            current={activeId === p.id}
                            unread={p.unread}
                            lead={<span className={s.dot} data-tone={p.tone} />}
                            onClick={() => open(p)}
                          />
                        </li>
                      ))}
                    </ul>
                    {composing && (
                      <Composer
                        id={`${ids}-${workspace.id}-composer`}
                        tone={TONES[workspace.projects.length % TONES.length]}
                        taken={workspace.projects.map((p) => p.name)}
                        rail={collapsed}
                        reduced={reduced}
                        onCreate={(name, tone) => {
                          created.current = { workspaceId: workspace.id, known: new Set(workspace.projects.map((p) => p.id)) };
                          onProjectCreate?.({ workspaceId: workspace.id, name, tone });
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
        {storage && (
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
                aria-valuetext={`${percent}%, ${storage.used} of ${storage.total} GB`}
              >
                <span className={s.fill} data-full={full || undefined} style={{ transform: `scaleX(${used})` }} />
              </div>
              <span className={s.storageDetail}>
                <TextSwap text={`${storage.used} GB of ${storage.total} GB`} reduced={reduced} />
              </span>
            </div>
          </div>
        )}
        <Tip label={`${user.name}, ${away ? "away" : "active"}`} enabled={collapsed}>
          <button
            type="button"
            className={s.user}
            aria-label={away ? `${user.name}, away. Set status to active` : `${user.name}, active. Set status to away`}
            onClick={() => setPresence(away ? "active" : "away")}
          >
            <Avatar person={user} size={36} presence={away ? "away" : "online"} />
            <span className={s.userText}>
              <span className={s.userName}>{user.name}</span>
              <span className={s.userStatus}>
                <TextMorph>{away ? "Away" : "Active"}</TextMorph>
              </span>
            </span>
            <span className={s.userHint}>
              <TextSwap text={away ? "Set active" : "Set away"} reduced={reduced} />
            </span>
          </button>
        </Tip>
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
    <Tip label={name} enabled={rail}>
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
    </Tip>
  );
}

interface FavoritesProps {
  items: WorkspaceFavorite[];
  current: string | undefined;
  hint: string;
  query: string;
  rail: boolean;
  reorderable: boolean;
  reduced: boolean;
  onOpen: (item: WorkspaceFavorite) => void;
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
      ul.querySelector<HTMLButtonElement>(`li[data-id="${CSS.escape(refocus.current)}"] button`)?.focus();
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
            lead={f.icon}
            onClick={() => onOpen(f)}
            onKeyDown={(e) => keys(e, i, f.id)}
          />
        </li>
      ))}
    </ul>
  );
}

interface ComposerProps {
  id: string;
  tone: SidebarTone;
  taken: string[];
  rail: boolean;
  reduced: boolean;
  onCreate: (name: string, tone: SidebarTone) => void;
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
    onCreate(value, tone);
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
          <Tip label="New project" enabled={rail}>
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
          </Tip>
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

function Logo({ logo, small }: { logo: WorkspaceLogo; small?: boolean }) {
  return (
    <span className={`${s.mark}${small ? ` ${s.markSmall}` : ""}`} aria-hidden="true">
      {"image" in logo ? (
        <span className={s.markFace} data-photo="">
          <img src={logo.image} alt="" draggable={false} />
        </span>
      ) : (
        <span className={s.markFace} data-logo="" style={{ background: logo.color }}>
          {logo.icon}
        </span>
      )}
    </span>
  );
}

interface SwitcherProps {
  workspaces: Workspace[];
  workspace: Workspace;
  rail: boolean;
  reduced: boolean;
  onSelect: (workspace: Workspace) => void;
  /** The menu is modal: while it is open the rest of the sidebar leaves the accessibility tree. */
  onOpenChange: (open: boolean) => void;
}

/** The workspace switcher: a menu button whose menu lists every workspace as a radio item. */
function Switcher({ workspaces, workspace, rail, reduced, onSelect, onOpenChange }: SwitcherProps) {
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
  const choose = (w: Workspace) => {
    close();
    onSelect(w);
  };
  const onMenuKey = (e: ReactKeyboardEvent) => {
    const n = workspaces.length;
    if (e.key === "ArrowDown") setActive((a) => (a + 1) % n);
    else if (e.key === "ArrowUp") setActive((a) => (a <= 0 ? n - 1 : a - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(n - 1);
    else if (e.key === "Escape") close();
    else if (e.key === "Tab") close(false);
    else if ((e.key === "Enter" || e.key === " ") && active >= 0) choose(workspaces[active]);
    else return;
    if (e.key !== "Tab") e.preventDefault();
  };

  return (
    <>
      <Tip label={workspace.name} enabled={rail && !open}>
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
              <Logo logo={workspace.logo} />
            </span>
          </Swap>
          <span className={s.switcherText}>
            <span className={s.workspaceName}>
              <TextMorph>{workspace.name}</TextMorph>
            </span>
            <span className={s.workspaceMeta}>
              <TextSwap text={`${workspace.plan} · ${workspace.members}`} reduced={reduced} />
            </span>
          </span>
          <Icon name="chevrons-up-down" className={s.chevron} />
        </button>
      </Tip>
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
              {workspaces.map((w, i) => (
                <div
                  key={w.id}
                  role="menuitemradio"
                  aria-checked={w.id === workspace.id}
                  tabIndex={-1}
                  className={s.menuItem}
                  onPointerMove={() => active !== i && setActive(i)}
                  onPointerLeave={() => setActive(-1)}
                  onClick={() => choose(w)}
                >
                  <Logo logo={w.logo} small />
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
