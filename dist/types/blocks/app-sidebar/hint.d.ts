import { type ReactElement } from "react";
/**
 * A label to the right of its trigger that opens at once on hover or keyboard focus. As in Panelo, the trigger is also
 * described by the label, through a hidden copy, since Base UI only mounts the popup while it is open.
 */
export declare function Hint({ label, children }: {
    label: string;
    children: ReactElement;
}): import("react").JSX.Element;
export type DropdownEntry = {
    label: string;
    onSelect?: () => void;
} | "separator";
interface DropdownProps {
    /** The button that opens the menu. */
    trigger: ReactElement;
    /** Shown beside the trigger while the menu is closed. */
    hint?: string;
    entries: readonly DropdownEntry[];
    side: "bottom" | "right";
    align: "start" | "end";
    width: number;
}
/** A small menu of plain items, opened from `trigger`. */
export declare function Dropdown({ trigger, hint, entries, side, align, width }: DropdownProps): import("react").JSX.Element;
export {};
