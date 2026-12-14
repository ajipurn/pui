import type { GenerationStatus } from "./types";
interface SparklineProps {
    status: GenerationStatus;
    outputTokens: number;
    /** Readings in tokens per second, oldest first. Without them the series is sampled from outputTokens. */
    samples?: number[];
    className: string;
    baseClassName: string;
    lineClassName: string;
    dotClassName: string;
}
/** The speed sparkline: a hairline base, the smoothed series scaled to its peak, and a dot on the latest reading. */
export declare function Sparkline({ status, outputTokens, samples, className, baseClassName, lineClassName, dotClassName }: SparklineProps): import("react").JSX.Element;
export {};
