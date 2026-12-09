/** Pure helpers: template parsing and rendering, token and cost estimates, dates, and the word diff. */
export type Piece = {
    kind: "text";
    text: string;
} | {
    kind: "var";
    name: string;
};
/** Writes every placeholder as {{name}}, without inner spaces. */
export declare function normalize(text: string): string;
/** Splits normalized text into plain runs and placeholders. */
export declare function parse(text: string): Piece[];
/** Variable names in order of first appearance. */
export declare function variablesIn(...texts: string[]): string[];
/** Fills placeholders with their values; a placeholder without a value stays as written. */
export declare function render(text: string, values: Record<string, string>): string;
/**
 * A rough token count: about 4.2 characters a token, plus half a character per word for its
 * boundary and a sixteenth per line break.
 */
export declare function estimateTokens(text: string): number;
export declare function formatCost(usd: number): string;
/** Prices per million tokens: whole dollars without decimals, the rest with cents. */
export declare function formatPrice(usd: number): string;
export declare function formatSeconds(ms: number): string;
export declare function relativeDate(iso: string, now: number): string;
export type DiffRun = {
    kind: "same" | "add" | "del";
    text: string;
};
export interface WordDiff {
    runs: DiffRun[];
    added: number;
    removed: number;
}
/**
 * Diffs two texts word by word. Whitespace inside a change stays in it; whitespace at a change's
 * edges is kept as plain text, and a removal always sits before the addition that replaced it.
 */
export declare function wordDiff(before: string, after: string): WordDiff;
