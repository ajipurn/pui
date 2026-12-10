import type { EmbeddingModel, KnowledgeChunk, KnowledgeSource, RetrievalSettings, RetrievedChunk, SourceKind, View } from "./types";
export type { EmbeddingModel, KnowledgeChunk, KnowledgeSource, RetrievalSettings, RetrievedChunk, SourceKind, View } from "./types";
export interface KnowledgeBaseProps {
    /** Heading at the top of the card. */
    title?: string;
    /** Live sources. Omit to run the built-in simulation with sample company documents. */
    sources?: KnowledgeSource[];
    /** Chunks the built-in retriever searches when onQuery is not set. */
    chunks?: KnowledgeChunk[];
    /** Controlled settings; pair with onSettingsChange. */
    settings?: RetrievalSettings;
    /** Starting settings when uncontrolled. */
    defaultSettings?: Partial<RetrievalSettings>;
    /** Called on every settings change. Overlap is clamped to half the chunk size. */
    onSettingsChange?: (settings: RetrievalSettings) => void;
    /** Options for the embedding model select; the text before the first comma shows in the summary. */
    embeddingModels?: EmbeddingModel[];
    /** Questions offered before the first search. */
    suggestions?: string[];
    /** Runs a retrieval test. Throw to show the error state. */
    onQuery?: (query: string, settings: RetrievalSettings) => Promise<RetrievedChunk[]> | RetrievedChunk[];
    /** Called by the Add source menu and for dropped or picked files. */
    onAddSource?: (request: {
        kind: SourceKind;
        file?: File;
    }) => void;
    /** Called by Retry on a failed source. */
    onRetrySource?: (id: string) => void;
    /** Called by Remove on a source that cannot be retried. */
    onRemoveSource?: (id: string) => void;
    /** Called by Re-index after chunk size, overlap or the embedding model changed. */
    onReindex?: (settings: RetrievalSettings) => void;
    /** The view shown first. */
    defaultView?: View;
    className?: string;
}
/** How many chunks a source of this many tokens splits into: each chunk advances by its size minus the overlap. */
export declare const chunkCount: (tokens: number, x: Pick<RetrievalSettings, "chunkSize" | "overlap">) => number;
/**
 * A retrieval knowledge base in one card. Sources ingest through parse, chunk, embed and index; the Test
 * retrieval view runs a query and shows which chunks come back, how reranking reorders them, and each chunk
 * between its neighbours. With no props it simulates the whole thing with sample documents.
 */
export declare function KnowledgeBase({ title, sources: sourcesProp, chunks: chunksProp, settings: settingsProp, defaultSettings, onSettingsChange, embeddingModels, suggestions: suggestionsProp, onQuery, onAddSource, onRetrySource, onRemoveSource, onReindex, defaultView, className, }: KnowledgeBaseProps): import("react").JSX.Element;
