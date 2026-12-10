import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "../lib/pui-foundation.css";
export declare function Dialog({ open: openProp, defaultOpen, onOpenChange, ...props }: ComponentPropsWithoutRef<typeof DialogPrimitive.Root>): import("react").JSX.Element;
export declare const DialogTrigger: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DialogClose: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface DialogContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    title: string;
    description?: string;
    children?: ReactNode;
    /** pui: actions under the body, right-aligned. The header and footer stay put and the body scrolls between them. */
    footer?: ReactNode;
    /** pui: the panel's width, any CSS length (a number is px). Default 440px; it never grows past the viewport minus a gutter. */
    width?: number | string;
}
export declare function DialogContent({ title, description, children, className, onPointerDownOutside, footer, width, style, onCloseAutoFocus, ...props }: DialogContentProps): import("react").JSX.Element;
export interface ConfirmDialogProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    title: string;
    description?: string;
    /** The confirm button's label. */
    confirmLabel?: string;
    cancelLabel?: string;
    /** "danger" draws the confirm button in the danger style, for an action that destroys something. */
    tone?: "default" | "danger";
    /** Work tracked outside onConfirm. While true the confirm button spins and the dialog cannot be dismissed. */
    pending?: boolean;
    /**
     * Runs on confirm. Return nothing and the dialog closes at once. Return a promise and the dialog stays open and pending until it
     * settles: it closes when the promise fulfils and stays open for a retry or a cancel when it rejects (show the error yourself).
     */
    onConfirm: () => void | PromiseLike<unknown>;
    /** Rendered inside the root: put a DialogTrigger here to open the dialog without managing `open`. */
    children?: ReactNode;
}
/**
 * Asks before something that cannot be undone. An alertdialog: focus starts on Cancel, Escape and Cancel dismiss it, a click outside
 * does not, and nothing dismisses it while the confirmation is pending.
 */
export declare function ConfirmDialog({ open: openProp, defaultOpen, onOpenChange, title, description, confirmLabel, cancelLabel, tone, pending, onConfirm, children }: ConfirmDialogProps): import("react").JSX.Element;
