export type SourceKind = "pdf" | "notion" | "drive" | "web" | "file";
/** The four ingestion steps, in order. */
export declare const STEPS: readonly ["parse", "chunk", "embed", "index"];
export type Step = (typeof STEPS)[number];
export type SourceStatus = "queued" | Step | "indexed" | "failed";
export interface KnowledgeSource {
    id: string;
    name: string;
    kind: SourceKind;
    pages: number;
    chunks: number;
    tokens: number;
    status: SourceStatus;
    /** 0 to 1 within the current step. */
    progress?: number;
    /** The step a failed source stopped at. */
    failedStep?: Step;
    error?: string;
    /** A short line after the counts, such as "Uploaded Oct 14". */
    note?: string;
    /** Whether search can use this source. Defaults to true once it is indexed; set it on a source that re-indexes to keep its current index searchable. */
    searchable?: boolean;
    /** Whether a failed source offers Retry. False offers Remove instead, for a failure a retry cannot fix, such as an unsupported file. Defaults to true. */
    retryable?: boolean;
}
/** A question offered before the first search. With `sourceId` it shows that source's mark and only while the source is searchable. */
export interface KnowledgeSuggestion {
    question: string;
    sourceId?: string;
}
export interface RetrievalSettings {
    chunkSize: number;
    overlap: number;
    topK: number;
    hybrid: boolean;
    rerank: boolean;
    embeddingModel: string;
}
export interface RetrievedChunk {
    id: string;
    sourceId: string;
    text: string;
    location?: string;
    similarity: number;
    relevance?: number;
    /** The chunk before this one in its source, shown when the result opens. */
    before?: string;
    beforeLocation?: string;
    /** The chunk after this one in its source. */
    after?: string;
    afterLocation?: string;
}
export interface EmbeddingModel {
    value: string;
    label: string;
}
export type View = "sources" | "retrieval";
/** What the Add source menu asks for: a kind to connect, or one uploaded file. */
export type AddSourceRequest = {
    kind: Exclude<SourceKind, "file">;
} | {
    kind: "file";
    file: File;
};
/** Chunking and search defaults; the embedding model defaults to the first one offered. */
export declare const DEFAULT_SETTINGS: Omit<RetrievalSettings, "embeddingModel">;
export declare const ACCEPT = ".pdf,.doc,.docx,.md,.markdown,.txt,.html";
export declare const KIND_LABEL: Record<SourceKind, string>;
export declare const MENU_ITEMS: {
    kind: Exclude<SourceKind, "file">;
    label: string;
}[];
export declare const isWorking: (s: KnowledgeSource) => boolean;
export declare const isSearchable: (s: KnowledgeSource) => boolean;
export declare function stepIndex(s: KnowledgeSource): number;
/** Overall ingestion share, 0 to 1: each step is a quarter. */
export declare function overall(s: KnowledgeSource, progress?: number): number;
