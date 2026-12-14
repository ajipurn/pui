import { type ComponentPropsWithRef, type ReactNode } from "react";
import * as Panel from "@radix-ui/react-dialog";
import "../lib/pui-foundation.css";
export declare function useDrawerItem<T>(item: T | null | undefined): T | null | undefined;
export declare function Drawer({ open, defaultOpen, onOpenChange, modal, ...props }: Panel.DialogProps): import("react").JSX.Element;
export default Drawer;
export declare const DrawerTrigger: import("react").ForwardRefExoticComponent<Panel.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DrawerClose: import("react").ForwardRefExoticComponent<Panel.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface DrawerContentProps extends ComponentPropsWithRef<typeof Panel.Content> {
    title: string;
    description?: string;
    children: ReactNode;
    side?: "left" | "right" | "top" | "bottom";
    container?: HTMLElement | null;
    width?: number | string;
    actions?: ReactNode;
    closeLabel?: string;
}
export declare function DrawerContent({ title, description, actions, children, side, container, width, closeLabel, className, style, onOpenAutoFocus, onCloseAutoFocus, ...props }: DrawerContentProps): import("react").JSX.Element;
