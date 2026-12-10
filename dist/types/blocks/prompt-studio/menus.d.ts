import { type RefObject } from "react";
import { type Effort, type PromptModel, type PromptVersion } from "./prompt-data";
export declare function VersionMenu({ versions, openId, productionId, pickId, canUndo, now, reduced, listRef, onPick, onCompare, onPromote, onUndo, }: {
    versions: PromptVersion[];
    openId: string;
    productionId: string | null;
    pickId: string;
    canUndo: boolean;
    now: number;
    reduced: boolean;
    listRef: RefObject<HTMLDivElement | null>;
    onPick: (id: string) => void;
    onCompare: () => void;
    onPromote: () => void;
    onUndo: () => void;
}): import("react").JSX.Element;
export declare function ModelMenu({ models, modelId, effort, reduced, listRef, onModel, onEffort, }: {
    models: PromptModel[];
    modelId: string;
    effort: Effort;
    reduced: boolean;
    listRef: RefObject<HTMLDivElement | null>;
    onModel: (id: string) => void;
    onEffort: (effort: Effort) => void;
}): import("react").JSX.Element;
