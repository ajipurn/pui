import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "../../button/button";
import { AnimatedCounter } from "./animated-counter";
import { Avatar } from "./avatar";
import { Icon, PanelIcon, type IconName } from "./icons";
import type { SidebarPerson, SidebarTone, SidebarUser } from "./model";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { useControllable, useFoldShortcut, useHeightToggle } from "./shared";
import { Swap, TextSwap } from "./swap";
import { Tip } from "./tip";
import s from "./inbox-sidebar.module.css";

export type InboxFolderId = "inbox" | "snoozed" | "sent" | "drafts" | "archive" | "spam" | "trash";
/** A folder, a computed view (starred, all mail), or a label's id. Label ids must not reuse these names. */
export type InboxViewId = InboxFolderId | "starred" | "all" | (string & {});
export interface InboxLabel {
  id: string;
  name: string;
  tone: SidebarTone;
}
export interface InboxMessage {
  id: string;
  /** The sender; for mail in Sent, the recipient (drawn as "To …"). */
  from: SidebarPerson;
  folder: InboxFolderId;
  labelId?: string;
  time: string;
  subject: string;
  preview: string;
  unread?: boolean;
  starred?: boolean;
}
export type InboxMessageChanges = Partial<Pick<InboxMessage, "folder" | "labelId" | "starred" | "unread">>;
export interface InboxDraft {
  to: string;
  subject: string;
  body: string;
}
export interface InboxEmptyState {
  title: string;
  body?: string;
}

export interface InboxSidebarProps {
  messages: InboxMessage[];
  labels: InboxLabel[];
  /** The signed-in person in the footer; `detail` is the email under the name. */
  user: SidebarUser;
  /** The open folder, view, or label. */
  activeId?: InboxViewId;
  /** The view to open first when `activeId` is not set. Default "inbox". */
  defaultActiveId?: InboxViewId;
  onActiveIdChange?: (id: InboxViewId) => void;
  /** Every change the reader makes to a message: star, archive, move, label, read, and Undo, which sends back the old values. */
  onMessageChange?: (message: InboxMessage, changes: InboxMessageChanges) => void;
  onSend?: (draft: InboxDraft) => void;
  /** Called when the composer closes with something in it (Escape or the close button). */
  onSaveDraft?: (draft: InboxDraft) => void;
  /** What an empty view says. Default: { trash: { title: "Trash is empty" } }. */
  emptyStates?: Partial<Record<InboxViewId, InboxEmptyState>>;
  className?: string;
  /** Start with the sidebar collapsed to its icon rail. */
  defaultCollapsed?: boolean;
  /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HINT = "Drag a message onto a folder, or use Move to";
/** Below this root width the sidebar stays on its icon rail. */
const LOCK = 720;
const EMPTY_STATES: Partial<Record<InboxViewId, InboxEmptyState>> = { trash: { title: "Trash is empty" } };

type Count = "unread" | "all" | null;
/** The mail client's own structure: the folder rows, their icons, and how each counts (unread, every message, or nothing). */
const FOLDERS: { id: InboxFolderId | "starred"; name: string; icon: IconName; count: Count }[] = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null },
];
const MORE: { id: "all" | "spam" | "trash"; name: string; icon: IconName; count: Count }[] = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null },
];

const isLabel = (labels: InboxLabel[], view: InboxViewId) => labels.some((l) => l.id === view);

/** Which messages a view lists. Starred, labels and All mail look across the mailbox but never into drafts, spam or trash. */
function inView(view: InboxViewId, m: InboxMessage, labels: InboxLabel[]) {
  const kept = m.folder !== "drafts" && m.folder !== "spam" && m.folder !== "trash";
  if (view === "starred") return kept && !!m.starred;
  if (view === "all") return kept;
  if (isLabel(labels, view)) return kept && m.labelId === view;
  return m.folder === view;
}

const viewName = (view: InboxViewId, labels: InboxLabel[]) =>
  FOLDERS.find((f) => f.id === view)?.name ??
  MORE.find((f) => f.id === view)?.name ??
  labels.find((l) => l.id === view)?.name ??
  view;

/** The old values of the fields a change touches, so Undo can send them back. */
const previous = (m: InboxMessage, changes: InboxMessageChanges) =>
  Object.fromEntries(Object.keys(changes).map((k) => [k, m[k as keyof InboxMessageChanges]])) as InboxMessageChanges;

const quote = (m: InboxMessage) => `“${m.subject}”`;
/** Folders whose quick action sends mail back to the inbox instead of archiving it. */
const RETURNS: InboxFolderId[] = ["archive", "spam", "trash"];
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * A mail shell with folders, labels, a message list you can drag onto folders, row quick actions,
 * and a Compose button that grows into a composer. The app owns the messages: every change the reader
 * makes comes back through `onMessageChange`, and the list shows whatever `messages` holds next.
 */
export function InboxSidebar({
  messages,
  labels,
  user,
  activeId,
  defaultActiveId = "inbox",
  onActiveIdChange,
  onMessageChange,
  onSend,
  onSaveDraft,
  emptyStates = EMPTY_STATES,
  className,
  defaultCollapsed = false,
  onCollapsedChange,
}: InboxSidebarProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const [view, setOwnView] = useControllable(activeId, defaultActiveId);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [locked, setLocked] = useState(false);
  const [labelsOpen, setLabelsOpen] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [status, setStatus] = useState(HINT);
  /** The last undoable change: which message, and the old values of the fields it changed. */
  const [undo, setUndo] = useState<{ id: string; old: InboxMessageChanges } | null>(null);
  const [composing, setComposing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drag, setDrag] = useState<{
    id: string;
    x: number;
    y: number;
    over: InboxViewId | null;
  } | null>(null);
  const [pulse, setPulse] = useState<{ view: InboxViewId; n: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const focusMessage = useRef<string | null>(null);
  const focusCompose = useRef(false);
  const rail = collapsed || locked;

  // A restored message takes focus back once its row is in the list again, which may be a render or more
  // after Undo if the app applies the change late; a closed composer hands focus to Compose.
  useLayoutEffect(() => {
    if (focusMessage.current) {
      const row = root.current?.querySelector<HTMLButtonElement>(`[data-message="${focusMessage.current}"]`);
      if (row) {
        row.focus();
        focusMessage.current = null;
      }
    }
    if (focusCompose.current) root.current?.querySelector<HTMLButtonElement>("[data-compose]")?.focus();
    focusCompose.current = false;
  });

  // The sidebar's open share springs through one CSS variable.
  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(defaultCollapsed ? 0 : 1, 0.0005);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      sidebar.current?.style.setProperty(
        "--open",
        String(Math.round(spring.x * 10000) / 10000),
      );
      return !spring.resting;
    });
    width.current = { spring, ticker };
  }
  useLayoutEffect(() => {
    const { spring, ticker } = width.current!;
    spring.target = rail ? 0 : 1;
    if (reduced || !root.current?.dataset.ready) {
      ticker.stop();
      spring.snap();
      sidebar.current?.style.setProperty("--open", String(spring.x));
      return;
    }
    ticker.kick();
  }, [rail, reduced]);
  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    setLocked(el.offsetWidth < LOCK);
    const ro = new ResizeObserver(() => setLocked(el.offsetWidth < LOCK));
    ro.observe(el);
    requestAnimationFrame(() => (el.dataset.ready = "1"));
    return () => ro.disconnect();
  }, []);

  const toggle = useCallback(() => {
    if (locked) return;
    const next = !collapsed;
    setCollapsed(next);
    setStatus(next ? "Sidebar collapsed" : "Sidebar expanded");
    onCollapsedChange?.(next);
  }, [collapsed, locked, onCollapsedChange]);

  useFoldShortcut(root, toggle);

  const announce = (text: string, undoable?: { id: string; old: InboxMessageChanges }) => {
    setStatus(text);
    setUndo(undoable ?? null);
  };

  /** Reports a change to the app; the list shows it once `messages` comes back with it applied. */
  const change = (m: InboxMessage, changes: InboxMessageChanges, text: string, undoable = false) => {
    onMessageChange?.(m, changes);
    announce(text, undoable ? { id: m.id, old: previous(m, changes) } : undefined);
  };

  const toggleStar = (m: InboxMessage) =>
    change(m, { starred: !m.starred }, m.starred ? `Removed the star from ${quote(m)}` : `Starred ${quote(m)}`);
  const moveTo = (m: InboxMessage, folder: InboxFolderId) => {
    if (m.folder === folder) return;
    setPulse((p) => ({ view: folder, n: (p?.n ?? 0) + 1 }));
    change(
      m,
      { folder },
      folder === "archive" ? `Archived ${quote(m)}` : `Moved ${quote(m)} to ${viewName(folder, labels)}`,
      true,
    );
  };
  const labelAs = (m: InboxMessage, labelId: string) => {
    setPulse((p) => ({ view: labelId, n: (p?.n ?? 0) + 1 }));
    change(m, { labelId }, `Labeled ${quote(m)} ${viewName(labelId, labels)}`);
  };
  /** The quick action: archive, or back to the inbox for mail already archived, flagged as spam, or deleted. */
  const quick = (m: InboxMessage) => moveTo(m, RETURNS.includes(m.folder) ? "inbox" : "archive");
  const dropOn = (m: InboxMessage, target: InboxViewId) => {
    if (target === "starred") {
      if (!m.starred) toggleStar(m);
    } else if (isLabel(labels, target)) labelAs(m, target);
    else if (target !== "all") moveTo(m, target as InboxFolderId);
  };
  const read = (m: InboxMessage) => {
    if (!m.unread) return;
    change(m, { unread: false }, `Marked ${quote(m)} as read`, true);
  };
  const restore = () => {
    const m = undo && messages.find((x) => x.id === undo.id);
    if (!undo || !m) return;
    onMessageChange?.(m, undo.old);
    announce(`Restored ${quote(m)}`);
    focusMessage.current = m.id;
  };
  const open = (v: InboxViewId) => {
    setOwnView(v);
    onActiveIdChange?.(v);
    focusMessage.current = null;
    announce(HINT);
  };

  const list = messages.filter((m) => inView(view, m, labels));
  const unread = list.filter((m) => m.unread).length;
  const count = (v: InboxViewId, kind: Count) => {
    if (!kind) return null;
    const ms = messages.filter((m) => inView(v, m, labels));
    return kind === "unread" ? ms.filter((m) => m.unread).length : ms.length;
  };

  // A drag runs on window listeners: the ghost follows the pointer and the folder under it lights up.
  const startDrag = (e: ReactPointerEvent, m: InboxMessage) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let started = false;
    let over: InboxViewId | null = null;
    const target = (x: number, y: number) =>
      (document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-drop]")
        ?.dataset.drop as InboxViewId | undefined) ?? null;
    const move = (ev: PointerEvent) => {
      if (!started && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      started = true;
      over = target(ev.clientX, ev.clientY);
      setDrag({ id: m.id, x: ev.clientX, y: ev.clientY, over });
    };
    const end = (drop: boolean) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("keydown", key, true);
      if (!started) return;
      setDrag(null);
      // The click that ends a drag must not reach the row. When the browser sends none (the row left the
      // list under the pointer), the guard goes with this task, so the next real click is not swallowed.
      const swallow = (ev: MouseEvent) => ev.stopPropagation();
      window.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", swallow, { capture: true }));
      if (drop && over) dropOn(m, over);
      else if (!drop) announce("Drag cancelled");
    };
    const up = () => end(true);
    const key = (ev: KeyboardEvent) => {
      if (ev.key !== "Escape" || !started) return;
      ev.preventDefault();
      ev.stopPropagation();
      end(false);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("keydown", key, true);
  };

  const navItem = (
    v: InboxViewId,
    name: string,
    /** A folder's glyph, or a label's swatch colour. */
    lead: { icon: IconName } | { tone: SidebarTone },
    kind: Count,
  ) => {
    const n = count(v, kind);
    return (
      <li key={v}>
        <Tip label={name} enabled={rail}>
          <button
            type="button"
            className={s.navItem}
            aria-current={view === v ? "page" : undefined}
            data-drop={v}
            data-over={drag?.over === v || undefined}
            onClick={() => open(v)}
          >
            {view === v && <span className={s.navActive} />}
            <span
              className={s.navIcon}
              aria-hidden="true"
              key={pulse?.view === v ? pulse.n : 0}
              ref={(el) => {
                if (el && pulse?.view === v && !reduced && !el.dataset.pulsed) {
                  el.dataset.pulsed = "1";
                  el.animate(
                    [
                      { transform: "scale(1)" },
                      { transform: "scale(1.35)" },
                      { transform: "scale(1)" },
                    ],
                    { duration: 420, easing: EASE },
                  );
                }
              }}
            >
              {"icon" in lead ? <Icon name={lead.icon} /> : <i className={s.swatch} data-tone={lead.tone} />}
            </span>
            <span className={s.navLabel}>{name}</span>
            <span className={s.navTrail}>
              {n ? (
                <span
                  className={s.navCount}
                  data-strong={(v === "inbox" && n > 0) || undefined}
                  aria-hidden="true"
                >
                  <AnimatedCounter value={String(n)} reduced={reduced} />
                </span>
              ) : null}
            </span>
            {kind === "unread" && v === "inbox" && (
              <span
                className={s.navDot}
                aria-hidden="true"
                data-on={(n ?? 0) > 0 || undefined}
              >
                <span className={s.navDotFace} />
              </span>
            )}
            {n ? (
              <span className={s.srOnly}>
                , {kind === "unread" ? `${n} unread` : plural(n, "message")}
              </span>
            ) : null}
          </button>
        </Tip>
      </li>
    );
  };

  const dragged = drag && messages.find((m) => m.id === drag.id);

  return (
    <div ref={root} data-fold-shortcut="" className={className ? `${s.root} ${className}` : s.root} data-dragging={drag ? "" : undefined}>
      <section className={s.shell} aria-label="Mail">
        <div
          ref={sidebar}
          className={s.sidebar}
          id={`${ids}-sidebar`}
          data-rail={rail || undefined}
          aria-hidden={menuOpen || undefined}
        >
          <div className={s.composeSlot}>
            <Tip label="Compose" enabled={rail && !composing}>
              <button
                type="button"
                className={s.compose}
                aria-haspopup="dialog"
                data-compose=""
                style={{ visibility: composing ? "hidden" : undefined }}
                onClick={() => setComposing(true)}
              >
                <span className={s.composeInner}>
                  <Icon name="square-pen" />
                  <span className={s.composeText}>Compose</span>
                </span>
              </button>
            </Tip>
          </div>
          <nav className={s.nav} aria-label="Mailboxes">
            <ul className={s.navList}>
              {FOLDERS.map((f) => navItem(f.id, f.name, f, f.count))}
            </ul>
            <Section
              id={`${ids}-labels`}
              title="Labels"
              icon="tag"
              open={labelsOpen}
              rail={rail}
              reduced={reduced}
              onToggle={() => setLabelsOpen((o) => !o)}
            >
              <ul className={s.navList}>
                {labels.map((l) => navItem(l.id, l.name, l, "all"))}
              </ul>
            </Section>
            <Section
              id={`${ids}-more`}
              title="More"
              icon="ellipsis"
              open={moreOpen}
              rail={rail}
              reduced={reduced}
              onToggle={() => setMoreOpen((o) => !o)}
            >
              <ul className={s.navList}>
                {MORE.map((f) => navItem(f.id, f.name, f, f.count))}
              </ul>
            </Section>
          </nav>
          <div className={s.account}>
            <Avatar person={user} presence="online" />
            <span className={s.accountText}>
              <span>{user.name}</span>
              {user.detail && <span>{user.detail}</span>}
            </span>
          </div>
        </div>
        <div className={s.pane}>
          <header className={s.paneHeader} aria-hidden={menuOpen || undefined}>
            <div className={s.paneTitle}>
              <button
                type="button"
                className={s.paneToggle}
                aria-label={rail ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!rail}
                aria-controls={`${ids}-sidebar`}
                aria-keyshortcuts="["
                disabled={locked || undefined}
                onClick={toggle}
              >
                <PanelIcon folded={rail} />
              </button>
              <h2 className={s.title} id={`${ids}-title`} tabIndex={-1}>
                <TextSwap
                  text={viewName(view, labels)}
                  reduced={reduced}
                  className={s.titleText}
                />
              </h2>
            </div>
            <p className={s.summary}>
              <span className={s.num}>
                <AnimatedCounter
                  value={String(list.length)}
                  reduced={reduced}
                />
              </span>{" "}
              {list.length === 1 ? "message" : "messages"}
              {unread > 0 && (
                <span className={s.unreadClause}>
                  <span>
                    ,{" "}
                    <span className={s.num}>
                      <AnimatedCounter
                        value={String(unread)}
                        reduced={reduced}
                      />
                    </span>{" "}
                    unread
                  </span>
                </span>
              )}
            </p>
          </header>
          <div className={s.viewport} aria-hidden={menuOpen || undefined}>
            <Swap swapKey={view} reduced={reduced}>
              <div className={s.page} data-swap-item="0">
                {list.length === 0 && emptyStates[view] ? (
                  <div className={s.empty}>
                    <p>{emptyStates[view].title}</p>
                    {emptyStates[view].body && <span>{emptyStates[view].body}</span>}
                  </div>
                ) : (
                  <MessageList
                    messages={list}
                    labels={labels}
                    labelledBy={`${ids}-title`}
                    draggingId={drag?.id}
                    reduced={reduced}
                    onRead={read}
                    onStar={toggleStar}
                    onQuick={quick}
                    onMove={moveTo}
                    onLabel={labelAs}
                    onDragStart={startDrag}
                    onMenuChange={setMenuOpen}
                  />
                )}
              </div>
            </Swap>
          </div>
          <div className={s.statusBar}>
            <p className={s.statusText} aria-hidden="true">
              <TextSwap text={status} reduced={reduced} />
            </p>
            <p className={s.srOnly} role="status" aria-live="polite">
              {status}
            </p>
            {undo && (
              <Button
                variant="ghost"
                size="sm"
                className={s.undo}
                aria-hidden={menuOpen || undefined}
                onClick={restore}
              >
                <Icon name="undo-2" />
                Undo
              </Button>
            )}
          </div>
        </div>
        {composing && (
          <Composer
            reduced={reduced}
            onClose={(result) => {
              setComposing(false);
              focusCompose.current = true;
              if (result.kind === "sent") {
                onSend?.(result.draft);
                announce(`Sent ${result.draft.subject ? `“${result.draft.subject}”` : "your message"}`);
              }
              if (result.kind === "draft") {
                onSaveDraft?.(result.draft);
                announce("Draft saved");
              }
              if (result.kind === "discarded") announce("Draft discarded");
            }}
          />
        )}
      </section>
      {drag &&
        dragged &&
        createPortal(
          <div
            className={s.ghost}
            style={{
              transform: `translate(${drag.x + 12}px, ${drag.y + 10}px)`,
              colorScheme: root.current
                ? getComputedStyle(root.current).colorScheme
                : undefined,
            }}
            aria-hidden="true"
          >
            <Icon name="mail" />
            <span>{dragged.subject}</span>
          </div>,
          document.body,
        )}
    </div>
  );
}

interface SectionProps {
  id: string;
  title: string;
  icon: IconName;
  open: boolean;
  rail: boolean;
  reduced: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function Section({
  id,
  title,
  icon,
  open,
  rail,
  reduced,
  onToggle,
  children,
}: SectionProps) {
  const body = useRef<HTMLDivElement>(null);
  // A closed section drops its rows from the DOM once it has folded shut.
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useHeightToggle(
    body,
    open,
    reduced,
    420,
    (isOpen) => !isOpen && setMounted(false),
  );
  return (
    <div className={s.section}>
      <span className={s.sectionRule} aria-hidden="true" />
      <Tip label={title} enabled={rail}>
        <button
          type="button"
          className={s.sectionToggle}
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <Icon name={icon} className={s.sectionIcon} />
          <span className={s.sectionTitle}>{title}</span>
          <Icon name="chevron-right" size={14} className={s.chevron} />
        </button>
      </Tip>
      <div ref={body} className={s.sectionBody} id={id}>
        {mounted && children}
      </div>
    </div>
  );
}

interface ListProps {
  messages: InboxMessage[];
  labels: InboxLabel[];
  labelledBy: string;
  draggingId?: string;
  reduced: boolean;
  onRead: (m: InboxMessage) => void;
  onStar: (m: InboxMessage) => void;
  onQuick: (m: InboxMessage) => void;
  onMove: (m: InboxMessage, folder: InboxFolderId) => void;
  onLabel: (m: InboxMessage, labelId: string) => void;
  onDragStart: (e: ReactPointerEvent, m: InboxMessage) => void;
  /** A Move menu is modal: while it is open the rest of the shell leaves the accessibility tree. */
  onMenuChange: (open: boolean) => void;
}

/**
 * Rows that leave the list fold away by height while the rest close the gap. A row leaves when the app
 * sends back `messages` without it, so the fold and the focus hand-off wait for that, however late it comes.
 */
function MessageList({
  messages,
  labels,
  labelledBy,
  draggingId,
  reduced,
  onRead,
  onStar,
  onQuick,
  onMove,
  onLabel,
  onDragStart,
  onMenuChange,
}: ListProps) {
  const [leaving, setLeaving] = useState<{ m: InboxMessage; at: number }[]>([]);
  const shown = useRef(messages);
  const list = useRef<HTMLUListElement>(null);
  /** After a quick action: once row `from` leaves, focus moves to its neighbour `to`. */
  const focusNext = useRef<{ from: string; to: string | null } | null>(null);
  const has = (ms: InboxMessage[], id: string) => ms.some((x) => x.id === id);

  useLayoutEffect(() => {
    const before = shown.current;
    shown.current = messages;
    const gone = before.filter((m) => !has(messages, m.id));
    // A row that comes back (Undo) stops leaving.
    if (gone.length || leaving.some((x) => has(messages, x.m.id)))
      setLeaving((l) => [
        ...l.filter((x) => !has(messages, x.m.id)),
        ...(reduced ? [] : gone.map((m) => ({ m, at: before.indexOf(m) }))),
      ]);
    const next = focusNext.current;
    if (next && !has(messages, next.from)) {
      focusNext.current = null;
      if (next.to) list.current?.querySelector<HTMLButtonElement>(`[data-message="${next.to}"]`)?.focus();
    }
  }, [messages, leaving, reduced]);

  // Keep leaving rows in their old slots so the fold happens in place.
  const order = [...messages];
  for (const { m, at } of leaving)
    if (!has(order, m.id)) order.splice(Math.min(at, order.length), 0, m);

  /** Archive or return the row, and hand focus to its neighbour once it leaves. */
  const quick = (m: InboxMessage, i: number) => {
    focusNext.current = { from: m.id, to: (messages[i + 1] ?? messages[i - 1])?.id ?? null };
    onQuick(m);
  };

  const keyed = (e: ReactKeyboardEvent, m: InboxMessage, i: number) => {
    const key = e.key.toLowerCase();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (key === "s") {
      e.preventDefault();
      onStar(m);
    } else if (key === "e") {
      e.preventDefault();
      quick(m, i);
    }
  };

  return (
    <ul ref={list} className={s.list} aria-labelledby={labelledBy}>
      {order.map((m) => {
        const gone = !has(messages, m.id);
        const i = messages.findIndex((x) => x.id === m.id);
        const label = labels.find((l) => l.id === m.labelId);
        return (
          <li
            key={m.id}
            className={s.row}
            data-unread={m.unread || undefined}
            data-dragging={draggingId === m.id || undefined}
            inert={gone || undefined}
            aria-hidden={gone || undefined}
            ref={(el) => {
              if (!el) return;
              if (!gone) {
                // Back before its fold finished: drop the fold so the row stands at full height again.
                if (el.dataset.leaving) {
                  delete el.dataset.leaving;
                  el.getAnimations().forEach((a) => a.cancel());
                }
                return;
              }
              if (el.dataset.leaving) return;
              el.dataset.leaving = "1";
              el.animate(
                [
                  { height: `${el.offsetHeight}px`, opacity: 1 },
                  { height: "0px", opacity: 0 },
                ],
                { duration: 320, easing: EASE, fill: "forwards" },
              ).onfinish = () => setLeaving((l) => l.filter((x) => x.m.id !== m.id));
            }}
          >
            <button
              type="button"
              className={s.rowMain}
              data-message={m.id}
              aria-keyshortcuts="E S"
              onClick={() => onRead(m)}
              onKeyDown={(e) => keyed(e, m, i)}
              onPointerDown={(e) => onDragStart(e, m)}
            >
              {m.unread && <span className={s.dot} />}
              <Avatar person={m.from} size={36} />
              <span className={s.rowText}>
                <span className={s.rowTop}>
                  <span className={s.sender}>{m.folder === "sent" ? `To ${m.from.name}` : m.from.name}</span>
                  <span className={s.rowLabels} aria-hidden="true">
                    {label && <i className={s.swatch} data-tone={label.tone} />}
                  </span>
                  <span className={s.meta}>
                    {m.starred && (
                      <span className={s.starMark} aria-hidden="true">
                        <Icon name="star" size={12} />
                      </span>
                    )}
                    <time>{m.time}</time>
                  </span>
                </span>
                <span className={s.line}>
                  <span className={s.subject}>{m.subject}</span>
                  <span className={s.preview}>{m.preview}</span>
                </span>
              </span>
              <span className={s.srOnly}>
                {[m.unread && "unread", m.starred && "starred", label && `labeled ${label.name}`]
                  .filter(Boolean)
                  .map((t) => `, ${t}`)
                  .join("")}
              </span>
            </button>
            <div className={s.actions}>
              <Tip label={m.starred ? "Unstar" : "Star"} side="top">
                <button
                  type="button"
                  className={s.action}
                  aria-label={`Star ${quote(m)}`}
                  aria-pressed={!!m.starred}
                  onClick={() => onStar(m)}
                >
                  <Icon name="star" />
                </button>
              </Tip>
              <Tip label={RETURNS.includes(m.folder) ? "Move to Inbox" : "Archive"} side="top">
                <button
                  type="button"
                  className={s.action}
                  aria-label={
                    RETURNS.includes(m.folder)
                      ? `Move to Inbox: ${quote(m)}`
                      : `Archive: ${quote(m)}`
                  }
                  onClick={() => quick(m, i)}
                >
                  <Icon
                    name={RETURNS.includes(m.folder) ? "inbox" : "archive"}
                  />
                </button>
              </Tip>
              <MoveMenu
                message={m}
                labels={labels}
                reduced={reduced}
                onMove={onMove}
                onLabel={onLabel}
                onStar={onStar}
                onOpenChange={onMenuChange}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

interface MoveMenuProps {
  message: InboxMessage;
  labels: InboxLabel[];
  reduced: boolean;
  onMove: (m: InboxMessage, folder: InboxFolderId) => void;
  onLabel: (m: InboxMessage, labelId: string) => void;
  onStar: (m: InboxMessage) => void;
  onOpenChange: (open: boolean) => void;
}

const MOVE_TARGETS: {
  id: InboxFolderId | "starred";
  name: string;
  icon: IconName;
}[] = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" },
];

/** The keyboard and touch alternative to dragging: move to a folder or relabel. */
function MoveMenu({
  message: m,
  labels,
  reduced,
  onMove,
  onLabel,
  onStar,
  onOpenChange,
}: MoveMenuProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState<string>();
  const items = () => [
    ...(menu.current?.querySelectorAll<HTMLElement>(
      '[role="menuitem"]:not([aria-disabled])',
    ) ?? []),
  ];

  useEffect(() => {
    onOpenChange(open);
    return () => {
      if (open) onOpenChange(false);
    };
  }, [open, onOpenChange]);

  useLayoutEffect(() => {
    const el = menu.current;
    const b = button.current;
    if (!open || !el || !b) return;
    setScheme(getComputedStyle(b).colorScheme);
    const r = b.getBoundingClientRect();
    el.style.left = `${Math.round(r.right - el.offsetWidth)}px`;
    el.style.top = `${Math.round(r.bottom + 6)}px`;
    el.focus();
    if (!reduced)
      el.animate(
        [
          { opacity: 0, transform: "translateY(-6px) scale(0.96)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 220, easing: EASE },
      );
  }, [open, reduced]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (
        !menu.current?.contains(e.target as Node) &&
        !button.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  const onKey = (e: ReactKeyboardEvent) => {
    const list = items();
    const at = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") list[(at + 1) % list.length]?.focus();
    else if (e.key === "ArrowUp")
      list[at <= 0 ? list.length - 1 : at - 1]?.focus();
    else if (e.key === "Home") list[0]?.focus();
    else if (e.key === "End") list[list.length - 1]?.focus();
    else if (e.key === "Escape") close();
    else if (e.key === "Tab") setOpen(false);
    else if ((e.key === "Enter" || e.key === " ") && at >= 0) list[at].click();
    else return;
    if (e.key !== "Tab") e.preventDefault();
  };

  const targets = MOVE_TARGETS.filter(
    (t) => t.id !== "inbox" || m.folder !== "inbox",
  );
  return (
    <>
      <Tip label="Move to" side="top" enabled={!open}>
        <button
          ref={button}
          type="button"
          className={s.action}
          aria-label={`Move ${quote(m)}`}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name="folder-input" />
        </button>
      </Tip>
      {open &&
        createPortal(
          <div
            ref={menu}
            id={id}
            className={s.menu}
            role="menu"
            aria-orientation="vertical"
            aria-label={`Move ${quote(m)}`}
            tabIndex={-1}
            style={{ colorScheme: scheme }}
            onKeyDown={onKey}
          >
            <div className={s.menuLabel}>Move to</div>
            {targets.map((t) => {
              const current =
                t.id === "starred" ? !!m.starred : m.folder === t.id;
              return (
                <div
                  key={t.id}
                  role="menuitem"
                  tabIndex={-1}
                  className={s.menuItem}
                  aria-disabled={current || undefined}
                  onPointerMove={(e) => !current && e.currentTarget.focus()}
                  onClick={() =>
                    !current &&
                    run(() =>
                      t.id === "starred"
                        ? onStar(m)
                        : onMove(m, t.id as InboxFolderId),
                    )
                  }
                >
                  <Icon name={t.icon} />
                  <span>{t.name}</span>
                </div>
              );
            })}
            {labels.length > 0 && (
              <>
                <div role="separator" aria-orientation="horizontal" className={s.menuSeparator} />
                <div className={s.menuLabel}>Label as</div>
                {labels.map((l) => (
                  <div
                    key={l.id}
                    role="menuitem"
                    tabIndex={-1}
                    className={s.menuItem}
                    aria-disabled={m.labelId === l.id || undefined}
                    onPointerMove={(e) => m.labelId !== l.id && e.currentTarget.focus()}
                    onClick={() => m.labelId !== l.id && run(() => onLabel(m, l.id))}
                  >
                    <i className={s.swatch} data-tone={l.tone} aria-hidden="true" />
                    <span>{l.name}</span>
                  </div>
                ))}
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

type ComposeResult = { kind: "sent" | "draft"; draft: InboxDraft } | { kind: "discarded" | "closed" };

/** The composer grows out of the Compose button; Escape or the close button keeps a draft. */
function Composer({
  reduced,
  onClose,
}: {
  reduced: boolean;
  onClose: (r: ComposeResult) => void;
}) {
  const id = useId();
  const card = useRef<HTMLDivElement>(null);
  const to = useRef<HTMLInputElement>(null);
  const [fields, setFields] = useState({ to: "", subject: "", body: "" });

  useLayoutEffect(() => {
    const el = card.current;
    to.current?.focus();
    const from = el?.parentElement
      ?.querySelector<HTMLElement>("[data-compose]")
      ?.getBoundingClientRect();
    if (!el || !from || reduced) return;
    const r = el.getBoundingClientRect();
    el.animate(
      [
        {
          transform: `translate(${from.left - r.left}px, ${from.top - r.top}px) scale(${from.width / r.width}, ${from.height / r.height})`,
          borderRadius: "10px",
          opacity: 0.4,
        },
        { transform: "none", borderRadius: "16px", opacity: 1 },
      ],
      { duration: 380, easing: EASE },
    );
  }, [reduced]);

  const finish = (kind: ComposeResult["kind"]) => {
    const draft = { to: fields.to.trim(), subject: fields.subject.trim(), body: fields.body.trim() };
    const empty = !draft.to && !draft.subject && !draft.body;
    const result: ComposeResult =
      kind === "discarded" || kind === "closed"
        ? { kind }
        : kind === "draft" && empty
          ? { kind: "closed" }
          : { kind, draft };
    const el = card.current;
    const done = () => onClose(result);
    if (!el || reduced) return done();
    el.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" },
      ],
      { duration: 160, easing: EASE, fill: "forwards" },
    ).onfinish = done;
  };

  return (
    <div
      ref={card}
      className={s.composer}
      role="dialog"
      aria-labelledby={`${id}-title`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          finish("draft");
        }
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          finish("sent");
        }
      }}
    >
      <form
        className={s.composerForm}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          finish("sent");
        }}
      >
        <header className={s.composerHeader}>
          <h3 id={`${id}-title`}>New message</h3>
          <button
            type="button"
            className={s.action}
            aria-label="Save draft and close"
            onClick={() => finish("draft")}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className={s.field}>
          <label htmlFor={`${id}-to`}>To</label>
          <input
            ref={to}
            id={`${id}-to`}
            autoComplete="off"
            placeholder="Name or email"
            value={fields.to}
            onChange={(e) => setFields((f) => ({ ...f, to: e.target.value }))}
          />
        </div>
        <div className={s.field}>
          <label htmlFor={`${id}-subject`}>Subject</label>
          <input
            id={`${id}-subject`}
            autoComplete="off"
            value={fields.subject}
            onChange={(e) =>
              setFields((f) => ({ ...f, subject: e.target.value }))
            }
          />
        </div>
        <textarea
          className={s.body}
          aria-label="Message"
          placeholder="Write a message"
          rows={6}
          value={fields.body}
          onChange={(e) => setFields((f) => ({ ...f, body: e.target.value }))}
        />
        <footer className={s.composerFooter}>
          <Button type="submit" variant="primary" size="sm">
            <Icon name="send" size={15} />
            Send
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => finish("discarded")}>
            Discard
          </Button>
        </footer>
      </form>
    </div>
  );
}
