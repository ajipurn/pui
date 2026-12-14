import { type ComponentPropsWithoutRef, type ReactNode, type Ref } from "react";
import * as Modal from "@radix-ui/react-dialog";
import { type ButtonSize } from "../button/button";
import "../lib/pui-foundation.css";
export declare function Dialog({ modal, ...props }: ComponentPropsWithoutRef<typeof Modal.Root>): import("react").JSX.Element;
export declare const DialogClose: import("react").ForwardRefExoticComponent<Modal.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DialogTrigger: import("react").ForwardRefExoticComponent<Modal.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface DialogContentProps extends ComponentPropsWithoutRef<typeof Modal.Content> {
    title: string;
    description?: string;
    footer?: ReactNode;
    width?: number | string;
    closeLabel?: string;
    ref?: Ref<HTMLDivElement>;
}
export declare function DialogContent({ title, description, footer, children, width, style, className, closeLabel, onOpenAutoFocus, onCloseAutoFocus, ...content }: DialogContentProps): import("react").JSX.Element;
export interface ConfirmDialogProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: ReactNode;
    title: string;
    description?: string;
    cancelLabel?: string;
    confirmLabel?: string;
    closeLabel?: string;
    pending?: boolean;
    tone?: "danger" | "default";
    /** The size of Cancel and Confirm, to match the app's other dialog footers. */
    size?: ButtonSize;
    onConfirm: () => void | PromiseLike<unknown>;
}
export declare function ConfirmDialog({ open, defaultOpen, onOpenChange, children, title, description, tone, closeLabel, cancelLabel, confirmLabel, pending, size, onConfirm, }: ConfirmDialogProps): import("react").JSX.Element;
