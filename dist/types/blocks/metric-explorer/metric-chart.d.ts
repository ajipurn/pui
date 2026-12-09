import type { Metric, Range } from "./metric-data";
interface MetricChartProps {
    metric: Metric;
    range: Range;
    scrub: number | null;
    onScrub: (index: number | null) => void;
    reduced: boolean;
    id: string;
}
export declare function MetricChart({ metric, range, scrub, onScrub, reduced, id }: MetricChartProps): import("react").JSX.Element;
export {};
