import type { Metric, Range } from "./model";
import { type Timeline } from "./metric-math";
interface MetricChartProps {
    timeline: Timeline;
    metric: Metric;
    range: Range;
    scrub: number | null;
    onScrub: (index: number | null) => void;
    reduced: boolean;
    id: string;
}
export declare function MetricChart({ timeline, metric, range, scrub, onScrub, reduced, id }: MetricChartProps): import("react").JSX.Element;
export {};
