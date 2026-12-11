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
export type Message = {
    shape: string;
    count: number;
    after: string;
} | {
    shape: string;
    text: string;
};
export declare const messageText: (m: Message) => string;
/** "Conversation archived", "3 conversations archived" or "2 archived, 1 deleted". */
export declare function pendingMessage<T>(entries: readonly UndoEntry<T>[], actions: Record<string, UndoAction>, noun: readonly [string, string]): Message;
export declare const restoredMessage: (n: number, noun: readonly [string, string]) => Message;
/** "Couldn't archive conversation", "Couldn't archive or delete 3 conversations". */
export declare function commitFailedText<T>(entries: readonly UndoEntry<T>[], actions: Record<string, UndoAction>, noun: readonly [string, string]): string;
export declare const UNDO_FAILED = "Couldn't undo, try again";
export declare const RESTORING = "Restoring";
export declare const isApple: () => boolean;
/** The spoken hint after a removal. */
export declare const undoHint: (shortcut: boolean) => string;
/** True when a key press belongs to a text field with its own undo. */
export declare function isTextField(target: EventTarget | null): boolean;
