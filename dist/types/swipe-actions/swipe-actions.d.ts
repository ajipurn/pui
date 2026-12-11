import type { ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface SwipeAction {
    label: string;
    icon: ReactNode;
    /** Fill of the revealed action. Pair `danger` with a label that names the destructive result. */
    tone?: "neutral" | "accent" | "danger";
    /** Runs for a full swipe, a tap on the revealed action, or the More actions menu. Remove the item here unless `keepRow` is set. */
    onSelect: () => void;
    /** The row springs home after the action instead of sliding away and collapsing, for actions such as Mark as unread. */
    keepRow?: boolean;
}
/**
 * A list whose rows reveal actions on a horizontal swipe, the way a mail inbox does. Use it for short lists where people triage items quickly.
 * Only one row stays open at a time; touching anywhere else or pressing Escape puts it away. Every row also has a More actions menu with the same
 * actions, so keyboard and screen reader users never need the gesture.
 */
export interface SwipeActionsProps {
    label: string;
    children: ReactNode;
    className?: string;
}
/** One row. `leading` actions sit under the left edge and `trailing` actions under the right; the outermost action on each side commits on a full swipe. */
export interface SwipeActionsRowProps {
    /** Names the row in its menu button, for example the message subject. */
    label: string;
    leading?: SwipeAction[];
    trailing?: SwipeAction[];
    /** Lets a long swipe commit the outermost action without a tap. On by default. */
    fullSwipe?: boolean;
    children: ReactNode;
    className?: string;
}
export declare function SwipeActions({ label, children, className, }: SwipeActionsProps): import("react").JSX.Element;
export declare function SwipeActionsRow({ label, leading, trailing, fullSwipe, children, className, }: SwipeActionsRowProps): import("react").JSX.Element;
export default SwipeActions;
