"use client";

import { command } from "../lib/keyboard";
import {
  memo,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { ArchiveIcon, TrashIcon } from "./icons";
import { REST, paint, usePresence, type VisualKey } from "./layers";
import {
  RESTORING,
  UNDO_FAILED,
  commitFailedText,
  isApple,
  isTextField,
  messageText,
  pendingMessage,
  restoredMessage,
  undoHint,
  type UndoAction,
  type UndoEntry,
  type UndoRowContext,
  type UndoToastHandle,
} from "./model";
import { Animator, EASE_ENTER, EASE_OUT, EASE_STANDARD, MORPH, SMOOTH, SNAPPY, blurTween, tween } from "./motion";
import { Toast, type ToastView } from "./toast";
import { usePuiPortalProps } from "../theme/theme";
import "../lib/pui-foundation.css";
import styles from "./undo-toast.module.css";

export type { UndoAction, UndoEntry, UndoRowContext, UndoToastHandle } from "./model";

const DEFAULT_ACTIONS: Record<string, UndoAction> = {
  archive: { label: "Archive", done: "archived", icon: <ArchiveIcon /> },
  delete: { label: "Delete", done: "deleted", icon: <TrashIcon /> },
};
const DEFAULT_NOUN = ["item", "items"] as const;
/** How long the restored check and a failure stay before the toast leaves. */
const RESTORED_MS = 2000;
const ERROR_MS = 4000;
/** Restored rows reopen top to bottom with this stagger; their content follows the height. */
const STAGGER = 0.035;
const CONTENT_LAG = 0.06;

export interface UndoToastProps<T> {
  /** A stable key for each item. */
  getKey: (item: T) => string;
  renderItem: (item: T, ctx: UndoRowContext) => ReactNode;
  /** Accessible name of the list. */
  label: string;
  items?: readonly T[];
  defaultItems?: readonly T[];
  /** Called with the new list when a batch is committed, never while it can still be undone. */
  onItemsChange?: (items: T[]) => void;
  actions?: Record<string, UndoAction>;
  noun?: readonly [string, string];
  duration?: number;
  onRemove?: (entries: UndoEntry<T>[]) => void;
  onUndo?: (entries: UndoEntry<T>[]) => void | Promise<unknown>;
  onCommit?: (entries: UndoEntry<T>[]) => void | Promise<unknown>;
  undoShortcut?: boolean;
  pauseOnHover?: boolean;
  empty?: ReactNode;
  toastPlacement?: "container" | "viewport";
  ref?: Ref<UndoToastHandle>;
  className?: string;
  style?: CSSProperties;
}

/* ---------------------------------------------------------------- state */

type Phase =
  | { phase: "idle" }
  | { phase: "pending"; undoFailed: boolean }
  | { phase: "restoring" }
  | { phase: "restored"; count: number; token: number }
  | { phase: "error"; text: string; token: number };

interface State<T> {
  /** Every folded row and its kind: the pending batch plus batches still committing. */
  folded: ReadonlyMap<string, string>;
  /** The pending batch, in removal order. */
  batch: readonly UndoEntry<T>[];
  /** When each row was last put back, and its place in that reopening wave. */
  restored: ReadonlyMap<string, { at: number; order: number }>;
  toast: Phase;
  /** Bumps whenever the countdown should start or refill. */
  run: number;
  token: number;
}

type Action<T> =
  | { type: "remove"; entry: UndoEntry<T> }
  | { type: "restoring" }
  | { type: "restore"; entries: readonly UndoEntry<T>[]; at: number }
  | { type: "undoFailed" }
  | { type: "commit" }
  | { type: "committed"; keys: readonly string[] }
  | { type: "commitFailed"; entries: readonly UndoEntry<T>[]; text: string; at: number }
  | { type: "hide"; token: number };

function without<V>(map: ReadonlyMap<string, V>, keys: Iterable<string>) {
  const next = new Map(map);
  for (const k of keys) next.delete(k);
  return next;
}

/** Puts entries back, top to bottom by their original index. */
function reopen<T>(state: State<T>, entries: readonly UndoEntry<T>[], at: number) {
  const restored = new Map(state.restored);
  [...entries].sort((a, b) => a.index - b.index).forEach((e, order) => restored.set(e.key, { at, order }));
  return { folded: without(state.folded, entries.map((e) => e.key)), restored };
}

function reducer<T>(state: State<T>, action: Action<T>): State<T> {
  switch (action.type) {
    case "remove": {
      const folded = new Map(state.folded).set(action.entry.key, action.entry.kind);
      const restoring = state.toast.phase === "restoring";
      return { ...state, folded, batch: [...state.batch, action.entry], toast: restoring ? state.toast : { phase: "pending", undoFailed: false }, run: restoring ? state.run : state.run + 1 };
    }
    case "restoring":
      return { ...state, toast: { phase: "restoring" } };
    case "restore": {
      const keys = new Set(action.entries.map((e) => e.key));
      const batch = state.batch.filter((e) => !keys.has(e.key));
      const token = state.token + 1;
      const toast: Phase = batch.length ? { phase: "pending", undoFailed: false } : { phase: "restored", count: action.entries.length, token };
      return { ...state, ...reopen(state, action.entries, action.at), batch, toast, run: batch.length ? state.run + 1 : state.run, token };
    }
    case "undoFailed":
      return { ...state, toast: { phase: "pending", undoFailed: true }, run: state.run + 1 };
    case "commit":
      return { ...state, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...state, folded: without(state.folded, action.keys) };
    case "commitFailed": {
      const token = state.token + 1;
      const busy = state.toast.phase === "pending" || state.toast.phase === "restoring";
      return { ...state, ...reopen(state, action.entries, action.at), toast: busy ? state.toast : { phase: "error", text: action.text, token }, token };
    }
    case "hide":
      return "token" in state.toast && state.toast.token === action.token ? { ...state, toast: { phase: "idle" } } : state;
  }
}

/* ---------------------------------------------------------------- rows */

const CONTENT_KEYS: readonly VisualKey[] = ["opacity", "blur", "x", "scale"];
const FOLDED = { opacity: 0, blur: 2, x: 28, scale: 0.985 };

/** Fractional height, so a reopened row lands on exactly the height it had. */
const measure = (el: HTMLElement) => parseFloat(getComputedStyle(el).height) || el.offsetHeight;

/** Every focusable control in a row, the row itself first. */
function focusables(root: Element | null | undefined) {
  if (!root) return [];
  return [...root.querySelectorAll<HTMLElement>('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')];
}

interface RowProps<T> {
  item: T;
  rowKey: string;
  folded: boolean;
  restoredAt: number | undefined;
  /** Seconds before this row starts reopening, for the top to bottom stagger. */
  openDelay: number;
  /** Mounted after the list's first render, so it opens in. */
  appear: boolean;
  reduced: boolean;
  renderItem: (item: T, ctx: UndoRowContext) => ReactNode;
  onRemove: (key: string, kind?: string) => void;
  register: (key: string, el: HTMLLIElement | null) => void;
}

/**
 * One list row. Its height is the one layout property that moves; the content fades and slips aside with
 * transforms. Rendered through this memoised child so a toast update leaves every row's content alone.
 */
function RowImpl<T>({ item, rowKey, folded, restoredAt, openDelay, appear, reduced, renderItem, onRemove, register }: RowProps<T>) {
  const li = useRef<HTMLLIElement | null>(null);
  const inner = useRef<HTMLDivElement>(null);
  const height = useRef<Animator<"h"> | null>(null);
  const content = useRef<Animator<VisualKey> | null>(null);

  useLayoutEffect(() => {
    const row = li.current!;
    const box = inner.current!;
    const auto = () => {
      row.style.height = "auto";
    };
    const h = new Animator({ h: folded || appear ? 0 : measure(box) }, ({ h }) => {
      row.style.height = `${h}px`;
    });
    const c = new Animator<VisualKey>({ ...REST, ...(folded ? FOLDED : appear && !reduced ? { opacity: 0, x: 28 } : {}) }, (v) => paint(box, v, CONTENT_KEYS));
    height.current = h;
    content.current = c;
    c.set({});
    if (folded) h.set({});
    else if (appear && !reduced) {
      h.set({});
      void h.to({ h: measure(box) }, MORPH).then((done) => done && auto());
      void c.to(REST, { ...SNAPPY, delay: CONTENT_LAG });
    } else auto();
    return () => {
      h.stop();
      c.stop();
    };
    // The first frame is decided once, on mount.
  }, []);

  // Runs only when the fold or the restore stamp really changes, never on a development double-run.
  const seen = useRef({ folded, restoredAt });
  useLayoutEffect(() => {
    if (seen.current.folded === folded && seen.current.restoredAt === restoredAt) return;
    seen.current = { folded, restoredAt };
    const h = height.current!;
    const c = content.current!;
    const row = li.current!;
    if (row.style.height === "auto") h.set({ h: measure(row) });
    if (folded) {
      if (reduced) {
        h.set({ h: 0 });
        c.set({ opacity: 0 });
        return;
      }
      void c.to(FOLDED, tween(0.15, EASE_ENTER));
      void h.to({ h: 0 }, { ...SMOOTH, delay: 0.05 });
      return;
    }
    const target = measure(inner.current!);
    const auto = (done: boolean) => {
      if (done) row.style.height = "auto";
    };
    if (reduced) {
      h.set({ h: target });
      c.set(REST);
      auto(true);
      return;
    }
    const lag = openDelay + CONTENT_LAG;
    void h.to({ h: target }, { ...SMOOTH, delay: openDelay }).then(auto);
    void c.to(REST, { opacity: { ...SNAPPY, delay: lag }, x: { ...SNAPPY, delay: lag }, scale: { ...SNAPPY, delay: lag }, blur: blurTween(lag) });
  }, [folded, restoredAt]);

  const remove = useCallback((kind?: string) => onRemove(rowKey, kind), [onRemove, rowKey]);
  return (
    <li
      ref={(el) => {
        li.current = el;
        register(rowKey, el);
      }}
      data-key={rowKey}
      className={styles.row}
      aria-hidden={folded || undefined}
      inert={folded}
    >
      <div ref={inner} className={styles.rowInner}>
        {restoredAt !== undefined && <span key={restoredAt} className={styles.flash} aria-hidden="true" />}
        {renderItem(item, { remove, removed: folded, restoredAt })}
      </div>
    </li>
  );
}

const Row = memo(RowImpl) as typeof RowImpl;

/* ---------------------------------------------------------------- empty */

function Empty({ show, appear, reduced, children }: { show: boolean; appear: boolean; reduced: boolean; children: ReactNode }) {
  const [mounted, gone] = usePresence(show);
  return mounted ? (
    <EmptyLayer leaving={!show} appear={appear} reduced={reduced} onGone={gone}>
      {children}
    </EmptyLayer>
  ) : null;
}

/** Fades up a moment after the last row goes; fades out as soon as one comes back. */
function EmptyLayer({ leaving, appear, reduced, onGone, children }: { leaving: boolean; appear: boolean; reduced: boolean; onGone: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const anim = useRef<Animator<VisualKey> | null>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const a = new Animator<VisualKey>({ ...REST, ...(appear ? { opacity: 0, y: reduced ? 0 : 6 } : {}) }, (v) => paint(el, v, ["opacity", "y"]));
    anim.current = a;
    a.set({});
    if (appear) void a.to(REST, { ...MORPH, delay: 0.18 });
    return () => a.stop();
  }, []);
  const seen = useRef(leaving);
  useLayoutEffect(() => {
    const a = anim.current!;
    if (seen.current === leaving) return;
    seen.current = leaving;
    if (leaving) void a.to({ opacity: 0 }, tween(0.1, EASE_OUT)).then((done) => done && onGone());
    else void a.to(REST, { opacity: tween(0.3, EASE_STANDARD), y: MORPH });
  }, [leaving, onGone]);
  return (
    <div ref={ref} className={styles.empty} aria-hidden={leaving || undefined}>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- UndoToast */

/** Calls the latest version of a callback through a stable function. */
function useLatest<A extends unknown[], R>(fn: (...args: A) => R) {
  const ref = useRef(fn);
  useLayoutEffect(() => {
    ref.current = fn;
  });
  return useCallback((...args: A) => ref.current(...args), []);
}

const isThenable = (v: unknown): v is Promise<unknown> => !!v && typeof (v as Promise<unknown>).then === "function";

/**
 * A list whose rows can be archived or deleted with a second chance. Removed rows fold away, a toast with a
 * countdown gathers every removal into one batch, and Undo or Cmd/Ctrl+Z opens them again in place.
 */
export function UndoToast<T>({
  getKey,
  renderItem,
  label,
  items: itemsProp,
  defaultItems,
  onItemsChange,
  actions = DEFAULT_ACTIONS,
  noun = DEFAULT_NOUN,
  duration = 6000,
  onRemove,
  onUndo,
  onCommit,
  undoShortcut = true,
  pauseOnHover = true,
  empty,
  toastPlacement = "container",
  ref,
  className,
  style,
}: UndoToastProps<T>) {
  const [ownItems, setOwnItems] = useState<readonly T[]>(defaultItems ?? []);
  const items = itemsProp ?? ownItems;
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const [state, dispatch] = useReducer(reducer<T>, undefined, () => ({ folded: new Map(), batch: [], restored: new Map(), toast: { phase: "idle" }, run: 0, token: 0 }) as State<T>);
  const stateRef = useRef(state);
  stateRef.current = state;
  const portal = usePuiPortalProps();
  const reduced = useReducedMotion();
  const liveId = useId();

  const rows = useRef(new Map<string, HTMLLIElement>());
  const register = useCallback((key: string, el: HTMLLIElement | null) => {
    if (el) rows.current.set(key, el);
    else rows.current.delete(key);
  }, []);
  const undoRef = useRef<HTMLButtonElement | null>(null);
  const toastHost = useRef<HTMLDivElement>(null);
  /** Where focus goes once the next render has settled: the Undo button, or a restored row. */
  const focusNext = useRef<{ to: "undo" } | { to: "row"; key: string } | null>(null);

  const firstRender = useRef(true);
  useEffect(() => {
    firstRender.current = false;
  }, []);

  const kinds = Object.keys(actions);

  const remove = useLatest((key: string, kind?: string) => {
    const s = stateRef.current;
    if (s.folded.has(key)) return;
    const list = itemsRef.current;
    const index = list.findIndex((i) => getKey(i) === key);
    if (index < 0) return;
    const entry: UndoEntry<T> = { key, item: list[index], index, kind: kind && kind in actions ? kind : kinds[0] };

    // Hand focus to the same control on the next open row, or the previous one, or Undo when none is left.
    const li = rows.current.get(key);
    const active = document.activeElement as HTMLElement | null;
    if (li && active && li.contains(active)) {
      const slot = Math.max(0, focusables(li).indexOf(active));
      const open = list.map(getKey).filter((k) => k !== key && !s.folded.has(k));
      const after = list.slice(index + 1).map(getKey).find((k) => open.includes(k));
      const before = list.slice(0, index).map(getKey).reverse().find((k) => open.includes(k));
      const target = after ?? before;
      if (target) {
        const controls = focusables(rows.current.get(target));
        controls[Math.min(slot, controls.length - 1)]?.focus();
      } else {
        focusNext.current = { to: "undo" };
      }
    }
    dispatch({ type: "remove", entry });
    onRemove?.([entry]);
  });

  const restore = (entries: readonly UndoEntry<T>[], fromToast: boolean) => {
    dispatch({ type: "restore", entries, at: performance.now() });
    const first = [...entries].sort((a, b) => a.index - b.index)[0];
    if (fromToast && first) focusNext.current = { to: "row", key: first.key };
  };

  const undo = useLatest(() => {
    const s = stateRef.current;
    if (s.toast.phase !== "pending" || !s.batch.length) return;
    const entries = [...s.batch];
    const fromToast = !!toastHost.current?.contains(document.activeElement);
    const result = onUndo?.(entries);
    if (!isThenable(result)) {
      restore(entries, fromToast);
      return;
    }
    dispatch({ type: "restoring" });
    result.then(
      () => restore(entries, fromToast),
      () => dispatch({ type: "undoFailed" }),
    );
  });

  const commit = useLatest(() => {
    const s = stateRef.current;
    if (!s.batch.length || s.toast.phase === "restoring") return;
    const entries = [...s.batch];
    dispatch({ type: "commit" });
    const done = () => {
      const gone = new Set(entries.map((e) => e.key));
      const next = itemsRef.current.filter((i) => !gone.has(getKey(i)));
      if (itemsProp === undefined) setOwnItems(next);
      onItemsChange?.(next);
      dispatch({ type: "committed", keys: [...gone] });
    };
    const result = onCommit?.(entries);
    if (!isThenable(result)) {
      done();
      return;
    }
    result.then(done, () => dispatch({ type: "commitFailed", entries, text: commitFailedText(entries, actions, noun), at: performance.now() }));
  });

  useImperativeHandle(ref, () => ({ remove: (key, kind) => remove(key, kind), undo, commit }), [remove, undo, commit]);

  // Cmd+Z on Apple devices and Ctrl+Z elsewhere undo the pending batch, unless a text field owns the keys.
  useEffect(() => {
    if (!undoShortcut) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || !command(e, "z")) return;
      if (isTextField(e.target) || stateRef.current.toast.phase !== "pending") return;
      e.preventDefault();
      undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undoShortcut, undo]);

  // The restored check and a failure linger, then the toast leaves.
  const toastToken = "token" in state.toast ? state.toast.token : null;
  useEffect(() => {
    if (toastToken === null) return;
    const t = setTimeout(() => dispatch({ type: "hide", token: toastToken }), state.toast.phase === "error" ? ERROR_MS : RESTORED_MS);
    return () => clearTimeout(t);
  }, [toastToken, state.toast.phase]);

  useEffect(() => {
    const next = focusNext.current;
    if (!next) return;
    focusNext.current = null;
    if (next.to === "undo") undoRef.current?.focus();
    else focusables(rows.current.get(next.key))[0]?.focus();
  });

  // Forget folds for keys that are no longer in the list, so an item added back later starts open.
  useEffect(() => {
    const present = new Set(items.map(getKey));
    const stale = [...state.folded.keys()].filter((k) => !present.has(k));
    if (stale.length) dispatch({ type: "committed", keys: stale });
  }, [items, getKey, state.folded]);

  const view = toastView(state, actions, noun);
  const live = state.toast.phase === "pending" && !state.toast.undoFailed && view ? `${messageText(view.message)}. ${undoHint(undoShortcut)}` : view ? messageText(view.message) : "";
  const kbd = undoShortcut ? (isApple() ? "⌘Z" : "Ctrl Z") : null;
  const openCount = items.filter((i) => !state.folded.has(getKey(i))).length;

  const layer = (
    <div {...(toastPlacement === "viewport" && portal)} ref={toastHost} className={styles.toastLayer} data-placement={toastPlacement}>
      <Toast
        view={view}
        run={state.run}
        counting={state.toast.phase === "pending"}
        duration={duration}
        pauseOnHover={pauseOnHover}
        reduced={reduced}
        liveId={liveId}
        kbd={kbd}
        undoRef={undoRef}
        onUndo={undo}
        onExpire={commit}
        onEscape={commit}
      />
    </div>
  );

  return (
    <div className={className ? `${styles.root} ${className}` : styles.root} style={style}>
      <ul className={styles.list} aria-label={label}>
        {items.map((item) => {
          const key = getKey(item);
          const r = state.restored.get(key);
          return (
            <Row
              key={key}
              item={item}
              rowKey={key}
              folded={state.folded.has(key)}
              restoredAt={r?.at}
              openDelay={(r?.order ?? 0) * STAGGER}
              appear={!firstRender.current}
              reduced={reduced}
              renderItem={renderItem}
              onRemove={remove}
              register={register}
            />
          );
        })}
      </ul>
      {empty !== undefined && (
        <Empty show={openCount === 0} appear={!firstRender.current} reduced={reduced}>
          {empty}
        </Empty>
      )}
      <div id={liveId} className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
        {live}
      </div>
      {toastPlacement === "viewport" && typeof document !== "undefined" ? createPortal(layer, document.body) : layer}
    </div>
  );
}

function toastView<T>(state: State<T>, actions: Record<string, UndoAction>, noun: readonly [string, string]): ToastView | null {
  const t = state.toast;
  switch (t.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: true, message: t.undoFailed ? { shape: "undo-failed", text: UNDO_FAILED } : pendingMessage(state.batch, actions, noun) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: false, message: { shape: "restoring", text: RESTORING } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: false, message: restoredMessage(t.count, noun) };
    case "error":
      return { phase: "error", lead: "alert", undoable: false, message: { shape: `error:${t.text}`, text: t.text } };
  }
}

/* ---------------------------------------------------------------- UndoToastRow */

export interface UndoToastRowProps {
  title: ReactNode;
  leading?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  /** Single key shortcuts on the focused row, such as { e: archive, Backspace: remove }. */
  shortcuts?: Record<string, () => void>;
  label?: string;
  unread?: boolean;
  className?: string;
}

/** A ready made row: media, two truncated lines, and a time that gives way to the actions on hover and focus. */
export function UndoToastRow({ title, leading, description, meta, actions, shortcuts, label, unread, className }: UndoToastRowProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!shortcuts || e.target !== e.currentTarget || e.metaKey || e.ctrlKey || e.altKey) return;
    const run = shortcuts[e.key] ?? shortcuts[e.key.toLowerCase()];
    if (!run) return;
    e.preventDefault();
    run();
  };
  return (
    <div className={className ? `${styles.item} ${className}` : styles.item} data-unread={unread || undefined} tabIndex={0} aria-label={label} onKeyDown={onKeyDown}>
      {leading !== undefined && <span className={styles.leading}>{leading}</span>}
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        {description !== undefined && <span className={styles.description}>{description}</span>}
      </span>
      {(meta !== undefined || actions !== undefined) && (
        <span className={styles.trailing}>
          {meta !== undefined && <span className={styles.meta}>{meta}</span>}
          {actions !== undefined && <span className={styles.actions}>{actions}</span>}
        </span>
      )}
    </div>
  );
}

/** A round icon button for a row action, named by its label. The click does not bubble to the row. */
export function UndoToastRowAction({ label, icon, onClick }: { label: string; icon: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      className={styles.rowAction}
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {icon}
    </button>
  );
}
