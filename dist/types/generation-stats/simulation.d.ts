import type { GenerationFrame, GenerationModel, GenerationPricing } from "./types";
export interface GenerationSampleRun {
    model: GenerationModel;
    pricing: GenerationPricing;
    /** Cached tokens included. */
    inputTokens: number;
    cachedTokens?: number;
    reasoningTokens?: number;
    outputTokens: number;
    ttftMs: number;
    /** The steady output rate once the stream has ramped up. */
    tokensPerSecond: number;
    /** The first attempt fails once it reaches this many output tokens; the retry succeeds. */
    failAtTokens?: number;
    error?: string;
    /** How the run looks settled, for a first frame shown before anything plays. */
    settled?: {
        durationMs: number;
        speedSamples: number[];
    };
}
export declare const generationSampleRuns: GenerationSampleRun[];
interface SimulationOptions {
    runs?: GenerationSampleRun[];
    active?: boolean;
    hold?: boolean;
    loop?: boolean;
}
/**
 * The simulated stream behind the preview. Nothing is sent anywhere: output ramps up, wavers a few percent and
 * arrives in chunks of four or more tokens. Returns the current frame, whether the breakdown is cued open, and
 * `retry` and `next` to drive it.
 */
export declare function useGenerationSimulation({ runs, active, hold, loop }?: SimulationOptions): {
    frame: GenerationFrame;
    cueOpen: boolean;
    retry: () => void;
    next: () => void;
};
export {};
