import { type ReactNode } from "react";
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
    /** Singular noun; an s is added when count is not 1. */
    noun?: string;
    className?: string;
}
/** A floating bar that appears while items are selected, showing a rolling count, bulk actions, and a clear button. */
export declare function SelectionToolbar({ count, actions, onClear, noun, className, }: SelectionToolbarProps): import("react").JSX.Element;
