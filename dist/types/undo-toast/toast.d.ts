import { type RefObject } from "react";
import type { Message } from "./model";
export type Lead = "ring" | "done" | "spinner" | "alert";
/** What the toast says right now. */
export interface ToastView {
    phase: "pending" | "restoring" | "restored" | "error";
    lead: Lead;
    message: Message;
    /** The Undo button is shown. */
    undoable: boolean;
}
export interface ToastProps {
    /** Null hides the toast, which plays out its exit first. */
    view: ToastView | null;
    /** Starts or refills the countdown each time it changes while `counting`. */
    run: number;
    counting: boolean;
    duration: number;
    pauseOnHover: boolean;
    reduced: boolean;
    liveId: string;
    /** The shortcut hint on the Undo button, or null for none. */
    kbd: string | null;
    undoRef: RefObject<HTMLButtonElement | null>;
    onUndo: () => void;
    onExpire: () => void;
    onEscape: () => void;
}
/** Mounts the toast while there is something to say, and keeps it until its exit has played. */
export declare function Toast(props: ToastProps): import("react").JSX.Element | null;
