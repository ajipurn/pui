import { type RefObject } from "react";
import type { PromptVersion } from "./model";
export declare function VersionMenu({ versions, openId, productionId, pickId, canUndo, now, reduced, listRef, onPick, onOpen, onCompare, onPromote, onUndo, onDiscard, }: {
    versions: PromptVersion[];
    openId: string;
    productionId: string | null;
    pickId: string;
    canUndo: boolean;
    now: number;
    reduced: boolean;
    listRef: RefObject<HTMLDivElement | null>;
    onPick: (id: string) => void;
    onOpen: () => void;
    onCompare: () => void;
    /** Absent when the app does not promote from here. */
    onPromote?: () => void;
    onUndo: () => void;
    /** Discards the open draft; absent when the open version is published. */
    onDiscard?: () => void;
}): import("react").JSX.Element;
