import { type ReactNode, type RefObject } from "react";
import "../../lib/pui-foundation.css";
export interface SelectionAction {
    /** Button text. Also the React key, so keep labels unique. */
    label: string;
    icon?: ReactNode;
    /** Runs the action on your selection; the bar does not know which items are selected. */
    onClick: () => void;
    /** Draws the action in the danger color, for deletes and other actions that lose data. */
    destructive?: boolean;
}
export interface SelectionToolbarProps {
    /** Number of selected items. The bar mounts above 0 and leaves at 0. */
    count: number;
    /** Bulk actions rendered as buttons after the count. */
    actions: SelectionAction[];
    /** Called by the clear button. Reset your selection here. */
    onClear: () => void;
    /** Singular noun for screen readers, which hear "7 projects selected"; an s is added when count is not 1. The bar shows "7 selected". */
    noun?: string;
    /**
     * "inline" (the default) draws the bar where it renders. "floating" portals it to the foot of the viewport, above the
     * safe area, centred over `anchor` and following its box as it resizes or the page scrolls.
     */
    placement?: "inline" | "floating";
    /** With "floating": the element the bar centres over, such as the table's panel. Without it, the viewport. */
    anchor?: HTMLElement | null | RefObject<HTMLElement | null>;
    /** The buttons' size on the control ramp, and the bar around them. */
    size?: "sm" | "md";
    /** "raised" sits on a raised surface; "inverted" is a dark bar that stands out over busy content. */
    appearance?: "raised" | "inverted";
    className?: string;
}
/** A bar that appears while items are selected, showing a rolling count, bulk actions and a clear button. */
export declare function SelectionToolbar({ count, actions, onClear, noun, placement, anchor, size, appearance, className, }: SelectionToolbarProps): import("react").JSX.Element | null;
