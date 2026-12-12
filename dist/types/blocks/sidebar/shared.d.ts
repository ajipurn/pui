import { type RefObject } from "react";
/** True when a key press belongs to a text field, a menu, or a dialog, so shortcuts stay out of the way. */
export declare function isTypingTarget(target: EventTarget | null): boolean;
/**
 * The "[" shortcut that folds a sidebar. It listens on the window, so with several sidebars on one page the
 * press goes to the one holding focus, else to the first on the page: one press folds one sidebar.
 */
export declare function useFoldShortcut(root: RefObject<HTMLElement | null>, fold: () => void, enabled?: boolean): void;
