import type { KnowledgeChunk, RetrievalSettings, RetrievedChunk } from "./types";
/** A light stemmer: "encrypted", "encryption" and "encrypts" all become "encrypt". */
export declare function stem(word: string): string;
/** The query's searchable words, stemmed, without stop words. */
export declare function queryTerms(query: string): Set<string>;
export interface Segment {
    text: string;
    hit: boolean;
}
/** Splits text into plain runs and matched runs; matched words separated only by spaces join one run. */
export declare function highlight(text: string, terms: Set<string>): Segment[];
export declare const normalizeQuestion: (q: string) => string;
/**
 * The built-in retriever over the sample corpus. Sample questions return the candidates the demo was
 * written with; any other query is scored by plain string matching, with a small boost for words that
 * appear early in the chunk when hybrid search is on. Neighbours come from the chunk index.
 */
export declare function retrieve(query: string, settings: RetrievalSettings, chunks: KnowledgeChunk[], searchable: Set<string>): RetrievedChunk[];
