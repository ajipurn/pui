import type { ProposedChange } from "./types";
/** "+15 −1" with words for screen readers; the signs are decorative. */
export declare function DiffCount({ additions, deletions }: {
    additions: number;
    deletions: number;
}): import("react").JSX.Element;
/**
 * A proposed change: its summary, a compact unified diff with one tab per file, and, while it waits, the
 * decision footer. Every file shares one grid cell, so switching tabs only crossfades.
 */
export declare function ChangeReview({ change, waiting, onApprove, onReject }: {
    change: ProposedChange;
    waiting: boolean;
    onApprove: () => void;
    onReject: (reason: string) => void;
}): import("react").JSX.Element;
