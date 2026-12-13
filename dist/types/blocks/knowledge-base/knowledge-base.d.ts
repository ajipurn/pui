import "../../lib/pui-foundation.css";
import { type ReactNode } from "react";
import { type AddSourceRequest, type EmbeddingModel, type KnowledgeSource, type KnowledgeSuggestion, type RetrievalSettings, type RetrievedChunk, type View } from "./model";
export { DEFAULT_SETTINGS, STEPS, isWorking } from "./model";
export type { AddSourceRequest, EmbeddingModel, KnowledgeSource, KnowledgeSuggestion, RetrievalSettings, RetrievedChunk, SourceKind, SourceStatus, Step, View } from "./model";
export interface KnowledgeBaseProps {
    /** Heading at the top of the card. */
    title: string;
    /** The knowledge base's sources. A source that is not indexed or failed shows its current step and `progress`. */
    sources: KnowledgeSource[];
    /** Options for the embedding model select; the text before the first comma shows in the summary. */
    embeddingModels: EmbeddingModel[];
    /** Runs a retrieval test. Return the candidates, or a Promise of them; a rejected Promise shows the error state with its message. */
    onQuery: (query: string, settings: RetrievalSettings) => Promise<RetrievedChunk[]> | RetrievedChunk[];
    /** Called by the Add source menu with a kind to connect, and once per dropped or picked file. Add the new source to `sources`. */
    onAddSource: (request: AddSourceRequest) => void;
    /** Called by Retry on a failed source. Move it back to a working step in `sources`. */
    onRetrySource: (id: string) => void;
    /** Called by Remove on a failed source that cannot be retried. Drop it from `sources`. */
    onRemoveSource: (id: string) => void;
    /** Called by Re-index after chunk size, overlap or the embedding model changed, with the settings to build the index with. */
    onReindex: (settings: RetrievalSettings) => void;
    /** Questions offered before the first search. */
    suggestions?: KnowledgeSuggestion[];
    /** Controlled settings; pair with onSettingsChange. */
    settings?: RetrievalSettings;
    /** Starting settings when uncontrolled. The embedding model defaults to the first of `embeddingModels`. */
    defaultSettings?: Partial<RetrievalSettings>;
    /** Called on every settings change. Overlap is clamped to half the chunk size. */
    onSettingsChange?: (settings: RetrievalSettings) => void;
    /** The view shown, controlled. */
    view?: View;
    /** The view shown first when uncontrolled. */
    defaultView?: View;
    onViewChange?: (view: View) => void;
    /** File types the upload picker offers. */
    accept?: string;
    /** The line under the drop zone. */
    uploadHint?: ReactNode;
    /** The test query field's placeholder. */
    queryPlaceholder?: string;
    className?: string;
}
/**
 * A retrieval knowledge base in one card. Sources show their ingestion through parse, chunk, embed and index; the
 * Test retrieval view sends a query to `onQuery` and shows which chunks come back, how reranking reorders them,
 * and each chunk between its neighbours.
 */
export declare function KnowledgeBase({ title, sources, embeddingModels, onQuery, onAddSource, onRetrySource, onRemoveSource, onReindex, suggestions: suggestionsProp, settings: settingsProp, defaultSettings, onSettingsChange, view: viewProp, defaultView, onViewChange, accept, uploadHint, queryPlaceholder, className, }: KnowledgeBaseProps): import("react").JSX.Element;
