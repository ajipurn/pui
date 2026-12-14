/** A light stemmer: "encrypted", "encryption" and "encrypts" all become "encrypt". */
export declare function stem(word: string): string;
export declare const WORD: RegExp;
/** The query's searchable words, stemmed, without stop words. */
export declare function queryTerms(query: string): Set<string>;
export interface Segment {
    text: string;
    hit: boolean;
}
/** Splits text into plain runs and matched runs; matched words separated only by spaces join one run. */
export declare function highlight(text: string, terms: Set<string>): Segment[];
