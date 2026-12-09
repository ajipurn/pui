import { type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
export type MenuState = "open" | "closed";
/** Keeps a menu mounted through its 100 ms exit; reduced motion unmounts at once. */
export declare function usePresence(open: boolean, reduced: boolean): MenuState | null;
interface SurfaceProps {
    state: MenuState;
    /** Beside a row (a submenu) instead of below the pill. */
    beside?: boolean;
    anchor: () => HTMLElement | null;
    /** The element whose colour scheme and font the portalled menu takes on. */
    host: () => HTMLElement | null;
    menuRef: RefObject<HTMLDivElement | null>;
    className: string;
    id: string;
    label?: string;
    labelledBy: string;
    /** The main menu's page; set, it adds the auto-height wrapper and slides between pages. */
    page?: string;
    /** +1 when moving into a page, -1 when going back. */
    direction?: number;
    reduced: boolean;
    /** True while the last input was the pointer: the highlight then glides instead of jumping. */
    pointer: RefObject<boolean>;
    /** Lets the parent ignore pointer moves on their way into a submenu. */
    ignorePointer?: (e: PointerEvent) => boolean;
    onItemHover?: (item: HTMLElement) => void;
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
    children: ReactNode;
}
/** One menu surface: positioned, animated in and out, with a single highlight that follows focus. */
export declare function Surface(props: SurfaceProps): import("react").ReactPortal;
export {};
