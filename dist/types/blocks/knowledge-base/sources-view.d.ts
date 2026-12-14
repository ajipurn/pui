import { type ReactNode } from "react";
import { type KnowledgeSource } from "./model";
export declare const formatTokens: (t: number) => string;
interface SourcesViewProps {
    sources: KnowledgeSource[];
    reduced: boolean;
    reindexCount: number;
    showNotice: boolean;
    uploadHint: ReactNode;
    onReindex: () => void;
    onRetry: (id: string) => void;
    onRemove: (id: string) => void;
    onFiles: (files: File[]) => void;
    onBrowse: () => void;
}
export declare function SourcesView({ sources, reduced, reindexCount, showNotice, uploadHint, onReindex, onRetry, onRemove, onFiles, onBrowse }: SourcesViewProps): import("react").JSX.Element;
export {};
