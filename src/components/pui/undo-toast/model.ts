import type { ReactNode } from "react";

/** One kind of removal, such as archive or delete. */
export interface UndoAction {
  /** Imperative label, used in failure copy: "Archive". */
  label: string;
  /** Past tense, used in the toast: "archived". */
  done: string;
  icon?: ReactNode;
}

/** A removed item with its key, its kind and its index in the list when it was removed. */
export interface UndoEntry<T> {
  key: string;
  item: T;
  index: number;
  kind: string;
}

export interface UndoRowContext {
  /** Removes this row with an action kind; the first key of `actions` by default. */
  remove: (kind?: string) => void;
  /** True while the row is folded away. */
  removed: boolean;
  /** Changes each time the row is put back. */
  restoredAt: number | undefined;
}

export interface UndoToastHandle {
  remove: (key: string, kind?: string) => void;
  undo: () => void;
  commit: () => void;
}

/**
 * The toast's sentence. A count form keeps its shape while the count changes, so the count rolls in
 * place; any other change of shape crossfades the whole sentence.
 */
export type Message = { shape: string; count: number; after: string } | { shape: string; text: string };

export const messageText = (m: Message) => ("text" in m ? m.text : `${m.count}${m.after}`);

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function counted(n: number, noun: readonly [string, string], verb: string): Message {
  if (n === 1) return { shape: `one:${noun[0]} ${verb}`, text: `${capitalise(noun[0])} ${verb}` };
  return { shape: `many:${noun[1]} ${verb}`, count: n, after: ` ${noun[1]} ${verb}` };
}

/** Counts per kind, in the order the actions are declared. */
function tally<T>(entries: readonly UndoEntry<T>[], actions: Record<string, UndoAction>) {
  const counts = new Map<string, number>();
  for (const kind of Object.keys(actions)) counts.set(kind, 0);
  for (const e of entries) counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1);
  return [...counts].filter(([, n]) => n > 0);
}

/** "Conversation archived", "3 conversations archived" or "2 archived, 1 deleted". */
export function pendingMessage<T>(entries: readonly UndoEntry<T>[], actions: Record<string, UndoAction>, noun: readonly [string, string]): Message {
  const kinds = tally(entries, actions);
  if (kinds.length === 1) {
    const [kind, n] = kinds[0];
    return counted(n, noun, actions[kind]?.done ?? kind);
  }
  const text = kinds.map(([kind, n]) => `${n} ${actions[kind]?.done ?? kind}`).join(", ");
  return { shape: `mixed:${text}`, text };
}

export const restoredMessage = (n: number, noun: readonly [string, string]) => counted(n, noun, "restored");

/** "Couldn't archive conversation", "Couldn't archive or delete 3 conversations". */
export function commitFailedText<T>(entries: readonly UndoEntry<T>[], actions: Record<string, UndoAction>, noun: readonly [string, string]) {
  const verbs = tally(entries, actions).map(([kind]) => (actions[kind]?.label ?? kind).toLowerCase());
  const what = entries.length === 1 ? noun[0] : `${entries.length} ${noun[1]}`;
  return `Couldn't ${verbs.join(" or ")} ${what}`;
}

export const UNDO_FAILED = "Couldn't undo, try again";
export const RESTORING = "Restoring";

export const isApple = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

/** The spoken hint after a removal. */
export const undoHint = (shortcut: boolean) =>
  shortcut ? `Press ${isApple() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";

/** True when a key press belongs to a text field with its own undo. */
export function isTextField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target instanceof HTMLTextAreaElement) return true;
  if (target instanceof HTMLInputElement) return !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(target.type);
  return false;
}
