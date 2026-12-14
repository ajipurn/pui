import { type CSSProperties, type ReactNode, type Ref } from "react";
import { type UndoAction, type UndoEntry, type UndoRowContext, type UndoToastHandle } from "./model";
import "../lib/pui-foundation.css";
export type { UndoAction, UndoEntry, UndoRowContext, UndoToastHandle } from "./model";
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
/**
 * A list whose rows can be archived or deleted with a second chance. Removed rows fold away, a toast with a
 * countdown gathers every removal into one batch, and Undo or Cmd/Ctrl+Z opens them again in place.
 */
export declare function UndoToast<T>({ getKey, renderItem, label, items: itemsProp, defaultItems, onItemsChange, actions, noun, duration, onRemove, onUndo, onCommit, undoShortcut, pauseOnHover, empty, toastPlacement, ref, className, style, }: UndoToastProps<T>): import("react").JSX.Element;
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
export declare function UndoToastRow({ title, leading, description, meta, actions, shortcuts, label, unread, className }: UndoToastRowProps): import("react").JSX.Element;
/** A round icon button for a row action, named by its label. The click does not bubble to the row. */
export declare function UndoToastRowAction({ label, icon, onClick }: {
    label: string;
    icon: ReactNode;
    onClick: () => void;
}): import("react").JSX.Element;
