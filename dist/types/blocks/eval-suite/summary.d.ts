import type { EvalRunRecord } from "./types";
export type Status = "idle" | "running" | "stopped" | "done" | "failed";
export type Tone = "up" | "down" | "flat";
export declare const toneOf: (delta: number) => Tone;
/** An arrow and a change in points, in green or red. */
export declare function Delta({ value, suffix }: {
    value: number;
    suffix?: string;
}): import("react").JSX.Element;
interface ScoreProps {
    status: Status;
    run: number;
    score: number;
    baselineScore: number;
    scored: number;
    total: number;
    baselineVersion: string;
}
export declare function ScoreStat({ status, run, score, baselineScore, scored, total, baselineVersion }: ScoreProps): import("react").JSX.Element;
interface CostProps {
    status: Status;
    run: number;
    costUsd: number;
    seconds: number;
    estimate?: {
        costUsd: number;
        seconds: number;
    };
}
export declare function CostStat({ status, run, costUsd, seconds, estimate }: CostProps): import("react").JSX.Element;
interface SparkProps {
    runs: EvalRunRecord[];
    version: string;
    /** The current run's score once it has finished. */
    current: number | null;
    baselineScore: number;
}
/**
 * The last seven runs and a slot for this one. It is a slider: arrows and Home/End step through the runs and
 * read each one out, Escape returns to the latest, and hovering previews a run.
 */
export declare function Spark({ runs, version, current, baselineScore }: SparkProps): import("react").JSX.Element;
export {};
