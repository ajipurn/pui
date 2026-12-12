import { type ReactNode } from "react";
interface FoldProps {
    open: boolean;
    reduced: boolean;
    id?: string;
    /** Called once the block has folded shut, so a caller can drop its rows from the DOM. */
    onClosed?: () => void;
    /** One element: the block that opens and closes. */
    children: ReactNode;
}
/**
 * Opens and closes its child by `grid-template-rows: 0fr → 1fr`. The first render and reduced motion
 * snap; a toggle mid-flight reverses from where it stands. A closed block stays mounted but inert.
 */
export declare function Fold({ open, reduced, id, onClosed, children }: FoldProps): import("react").JSX.Element;
export {};
