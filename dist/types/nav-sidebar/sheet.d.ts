import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface NavSidebarSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The edge it slides in from. */
    side?: "left" | "right";
    /** The element the sheet and its backdrop cover, instead of the viewport. It needs `position: relative`. */
    container?: HTMLElement | null;
    /** The sheet's accessible name. */
    label?: string;
    /** The sidebar, usually `<NavSidebar onClose={…} />`. It fills the sheet. */
    children: ReactNode;
}
/**
 * The sidebar as a sheet for small screens, on Base UI's drawer: focus trap, Escape, swipe to close and scroll lock come
 * built in. Opening focuses its first control; closing returns focus to what opened it.
 */
export declare function NavSidebarSheet({ open, onOpenChange, side, container, label, children }: NavSidebarSheetProps): import("react").JSX.Element;
