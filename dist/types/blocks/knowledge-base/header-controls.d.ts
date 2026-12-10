import { type RefObject } from "react";
import type { EmbeddingModel, RetrievalSettings, SourceKind } from "./types";
interface SettingsProps {
    settings: RetrievalSettings;
    onChange: (patch: Partial<RetrievalSettings>) => void;
    models: EmbeddingModel[];
    /** Indexed sources that a re-index would rebuild, or 0 when nothing needs it. */
    reindexCount: number;
    needsReindex: boolean;
    onReindex: () => void;
}
/** The settings button and its popover: chunking sliders, top k, the two retrieval switches and the model. */
export declare function SettingsPopover({ settings, onChange, models, reindexCount, needsReindex, onReindex }: SettingsProps): import("react").JSX.Element;
interface AddSourceProps {
    added: Set<SourceKind>;
    onAdd: (kind: Exclude<SourceKind, "file">) => void;
    onFiles: (files: File[]) => void;
    fileInput: RefObject<HTMLInputElement | null>;
}
/** The Add source button and its menu: one sample per kind, then an upload that opens the file picker. */
export declare function AddSourceMenu({ added, onAdd, onFiles, fileInput }: AddSourceProps): import("react").JSX.Element;
export {};
