import { type Ingestion } from "./simulation";
import { type KnowledgeSource } from "./types";
export declare const formatTokens: (t: number) => string;
/** A failed upload of an unsupported type can only be removed; anything else can be retried. */
export declare const canRetry: (src: KnowledgeSource) => boolean;
interface SourcesViewProps {
    sources: KnowledgeSource[];
    engine: Ingestion | null;
    reduced: boolean;
    reindexCount: number;
    showNotice: boolean;
    onReindex: () => void;
    onRetry: (id: string) => void;
    onRemove: (id: string) => void;
    onFiles: (files: File[]) => void;
    onBrowse: () => void;
}
export declare function SourcesView({ sources, engine, reduced, reindexCount, showNotice, onReindex, onRetry, onRemove, onFiles, onBrowse }: SourcesViewProps): import("react").JSX.Element;
export {};
