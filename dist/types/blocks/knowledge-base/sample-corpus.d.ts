import type { KnowledgeChunk } from "./types";
export declare const SAMPLE_CHUNKS: KnowledgeChunk[];
/** Each sample source's question, offered once that source is indexed. */
export declare const SAMPLE_QUESTIONS: {
    sourceId: string;
    question: string;
}[];
/** The sample questions' candidates as [chunk id, similarity, reranker relevance, keyword-only similarity], in similarity order. */
export declare const SAMPLE_ANSWERS: Record<string, [string, number, number, number][]>;
