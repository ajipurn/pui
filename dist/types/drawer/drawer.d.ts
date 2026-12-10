import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "../lib/pui-foundation.css";
/**
 * The last item a drawer showed. Pass the selected item (or null when nothing is open) and render the drawer's content
 * from the result, so the content stays on screen while the panel slides out instead of vanishing the moment it closes.
 */
export declare function useDrawerItem<T>(item: T | null | undefined): T | null | undefined;
export declare function Drawer({ open: openProp, defaultOpen, onOpenChange, ...props }: ComponentPropsWithoutRef<typeof DialogPrimitive.Root>): import("react").JSX.Element;
export declare const DrawerTrigger: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DrawerClose: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface DrawerContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    title: string;
    description?: string;
    children: ReactNode;
    side?: "left" | "right" | "top" | "bottom";
    /** Renders the drawer inside this element instead of the page body, anchored to its edges. The element needs position: relative and overflow: hidden. */
    container?: HTMLElement | null;
    /** pui: the width of a left or right panel, any CSS length (a number is px). Default 30rem (22rem in a container); it always leaves a gutter. */
    width?: number | string;
    /** pui: controls in the header before the close button, such as Download or Delete. They are not part of the drag handle. */
    actions?: ReactNode;
}
export declare function DrawerContent({ title, description, children, side, container, className, onInteractOutside, width, actions, style, onCloseAutoFocus, ...props }: DrawerContentProps): import("react").JSX.Element;
export default Drawer;
