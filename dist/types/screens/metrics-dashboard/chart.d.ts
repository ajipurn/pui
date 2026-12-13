import { type Metric, type MetricsData } from "./model";
interface Props {
    id: string;
    data: MetricsData;
    metric: Metric;
    compare: boolean;
    /** Changes whenever the data itself changes (site, range, metric, filters): the plot crossfades. */
    dataKey: string;
    reduced: boolean;
    /** Inclusive ISO dates of the days dragged or selected across. */
    onZoom: (from: string, to: string) => void;
}
/**
 * The overview chart: one metric by day with an optional dashed previous period. Hover or arrow keys inspect a
 * day; dragging or Shift with the arrows selects days, and Enter (or releasing the drag) zooms into them.
 */
export declare function MainChart({ id, data, metric, compare, dataKey, reduced, onZoom }: Props): import("react").JSX.Element;
/** The detail panel's sparkline: the row's daily visitors across the range. */
export declare function Spark({ values, label }: {
    values: number[];
    label: string;
}): import("react").JSX.Element;
export {};
