import type { GenerationModel, GenerationPricing, GenerationStatus, GenerationUsage } from "./types";
export declare const DASH = "\u2013";
export declare const formatMs: (ms: number) => string;
export declare const formatTokens: (n: number) => string;
export declare const formatSpeed: (n: number) => string;
/**
 * Dollars: two decimals from $1, four below it, and below a cent two significant digits ($0.000038, $0.0012), so a
 * cost too small for four decimals never reads as zero. A real zero reads "$0.00". The bands go by the rounded value,
 * so $0.99999 reads "$1.00".
 */
export declare function formatUsd(usd: number): string;
export declare const formatRate: (perMillion: number) => string;
/** Tokens per second as of a chunk landing `generationMs` after the first token, or null while too early to tell. */
export declare function measureSpeed(outputTokens: number, generationMs: number): number | null;
/** The settled speed: given, or derived from the duration; otherwise the last chunk measurement. */
export declare function settledSpeed(usage: GenerationUsage, measured: number | null): number | null;
export type CostRowKey = "input" | "cached" | "output" | "reasoning";
export interface CostRow {
    key: CostRowKey;
    label: string;
    tokens: number;
    /** USD per million, when pricing is known. */
    rate?: number;
    cost?: number;
}
export interface CostBreakdown {
    rows: CostRow[];
    totalTokens: number;
    totalCost?: number;
}
/** Input bills uncached tokens only; reasoning bills at the output rate; cached input defaults to the input rate. */
export declare function costBreakdown(usage: GenerationUsage, pricing?: GenerationPricing): CostBreakdown;
export declare function statusLabel(status: GenerationStatus, durationMs?: number): string;
interface Outcome {
    status: GenerationStatus;
    name: string;
    usage: GenerationUsage;
    speed: number | null;
    cost?: number;
    error?: string;
}
/** What the polite status region says for a status: settled outcomes, failures and stops, never the live counts. */
export declare function announcement({ status, name, usage, speed, cost, error }: Outcome): string;
/** The stats as the copy button puts them on the clipboard. Unknown fields are left out. */
export declare function statsJson(model: GenerationModel | undefined, status: GenerationStatus, usage: GenerationUsage, speed: number | null, cost?: number): string;
export {};
