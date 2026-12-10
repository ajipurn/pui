import { type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { type IconName } from "./icons";
export declare const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** A critically damped spring (the "snappy" curve) sampled as a CSS linear() easing. */
export declare const SPRING_EASING: string;
export declare function usePrefersReducedMotion(): boolean;
/** Value that works controlled (value given) or uncontrolled (internal state seeded from the default). */
export declare function useControllable<T>(value: T | undefined, initial: T | (() => T), onChange?: (v: T) => void): readonly [T, (next: T) => void];
export declare function Counter({ text }: {
    text: string;
}): import("react").JSX.Element;
/**
 * Content that swaps with a short slide, fade and blur whenever its key changes:
 * the old content leaves upward while the new one enters from below, in the same grid cell.
 */
export declare function SwapIn({ swapKey, reduced, className, children }: {
    swapKey: string;
    reduced: boolean;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export type Placement = "start" | "end";
/** A fixed-position surface anchored under an element, closed by Escape, Tab or a press outside. */
export declare function Popover({ anchor, onClose, align, role, label, id, className, focusFirst, offset, children, onKeyDown, }: {
    anchor: HTMLElement;
    offset?: number;
    onClose: (reason: "escape" | "outside" | "tab") => void;
    align?: Placement;
    role: "menu" | "dialog" | "listbox";
    label?: string;
    id?: string;
    className?: string;
    /** true focuses the first item, "container" the surface itself, false leaves focus alone. */
    focusFirst?: boolean | "container";
    children: ReactNode;
    onKeyDown?: (e: ReactKeyboardEvent<HTMLDivElement>) => void;
}): import("react").ReactPortal;
export type MenuEntry = {
    kind: "separator";
} | {
    kind: "item" | "checkbox" | "radio";
    label: string;
    icon?: IconName;
    checked?: boolean;
    meta?: ReactNode;
    trailing?: IconName;
    keepOpen?: boolean;
    disabled?: boolean;
    onSelect: () => void;
};
/** A menu of items with roving focus: arrows, Home/End, Enter or Space to pick, Escape to close. */
export declare function Menu({ anchor, onClose, label, entries, align, id, offset, byPointer, }: {
    anchor: HTMLElement;
    onClose: (reason: "escape" | "outside" | "tab" | "select") => void;
    label?: string;
    entries: MenuEntry[];
    align?: Placement;
    id?: string;
    offset?: number;
    /** Opened with a pointer: focus waits on the menu until an arrow key picks the first item. */
    byPointer?: boolean;
}): import("react").JSX.Element;
export declare function Calendar({ value, label, onPick, onCancel }: {
    value: string | null;
    label: string;
    onPick: (iso: string) => void;
    onCancel: () => void;
}): import("react").JSX.Element;
