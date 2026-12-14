export type PiiType = "name" | "email" | "phone" | "card";
/** A span of personal data with an exclusive end. */
export interface PiiMatch {
    type: PiiType;
    start: number;
    end: number;
}
export interface PiiEntity extends PiiMatch {
    value: string;
    /** The placeholder that replaced the value, such as [EMAIL_1]. */
    token: string;
}
export declare const PII_TYPES: readonly PiiType[];
/**
 * Finds emails, card numbers (13 to 19 digits that pass Luhn), phone numbers (7 to 15 digits) and names: every name
 * in `names`, plus simple introductions. Spans come back in text order, without overlaps.
 */
export declare function detectPii(text: string, { names }?: {
    names?: string[];
}): PiiMatch[];
/** Swaps each span for a numbered placeholder per type; a repeated value keeps its first token. */
export declare function redactPii(text: string, matches: PiiMatch[]): {
    prompt: string;
    entities: PiiEntity[];
};
/** Puts the original values back in place of their placeholders; unknown placeholders stay as they are. */
export declare function restorePii(reply: string, entities: PiiEntity[]): string;
/** Text split into plain runs and placeholder tokens, for rendering. */
export declare function splitTokens(text: string): {
    text: string;
    type?: PiiType;
}[];
