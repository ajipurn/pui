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
}
export interface KnowledgeChunk {
    id: string;
    sourceId: string;
    /** Orders chunks inside a source, so neighbours can be shown. */
    index: number;
    location: string;
    text: string;
    overview?: string;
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
    before?: string;
    after?: string;
}
export interface EmbeddingModel {
    value: string;
    label: string;
}
export type View = "sources" | "retrieval";
