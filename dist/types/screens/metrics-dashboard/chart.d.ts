import { type Metric, type Slice, type Span } from "./model";
interface Props {
    id: string;
    slice: Slice;
    metric: Metric;
    compare: boolean;
    /** Changes whenever the data itself changes (site, range, metric, filters): the plot crossfades. */
    dataKey: string;
    reduced: boolean;
    onZoom: (span: Span) => void;
}
/**
 * The overview chart: one metric by day with an optional dashed previous period. Hover or arrow keys inspect a
 * day; dragging or Shift with the arrows selects days, and Enter (or releasing the drag) zooms into them.
 */
export declare function MainChart({ id, slice, metric, compare, dataKey, reduced, onZoom }: Props): import("react").JSX.Element;
/** The detail panel's sparkline: the row's daily visitors across the range. */
export declare function Spark({ values, label }: {
    values: number[];
    label: string;
}): import("react").JSX.Element;
export {};
