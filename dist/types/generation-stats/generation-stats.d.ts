import type { GenerationStatsProps } from "./types";
import "../lib/pui-foundation.css";
export { useGenerationSimulation, generationSampleRuns, type GenerationSampleRun } from "./simulation";
export type * from "./types";
/**
 * A live stats strip for a streaming LLM response: the model's mark and status, then time to first token, speed
 * with a sparkline, output tokens and cost, opening into a latency and token cost breakdown. With no `status`
 * it plays the sample runs.
 */
export declare function GenerationStats(props: GenerationStatsProps): import("react").JSX.Element;
