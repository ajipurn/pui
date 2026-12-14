import "../../lib/pui-foundation.css";
import { type Metric, type Range } from "./model";
export { DEFAULT_RANGES } from "./model";
export type { Metric, Range } from "./model";
export interface MetricExplorerProps {
    /** The heading over the cards. */
    title: string;
    /** A line under the title, such as the source and when it was updated. */
    subtitle?: string;
    /** The metrics, one card each. Every series holds one value per day and ends on `endDate`; each must reach back twice the longest range. */
    metrics: readonly Metric[];
    /** The UTC day of every series' last value: "today" on the cards and the chart. */
    endDate: Date;
    /** The windows the range control offers. */
    ranges?: readonly Range[];
    /** The selected range's id (controlled). */
    range?: string;
    /** The range the explorer starts on (uncontrolled). Defaults to the first range. */
    defaultRange?: string;
    onRangeChange?: (range: string) => void;
    className?: string;
}
/**
 * Metric cards with a sparkline and the change over the chosen window. A card opens a chart of its metric with the
 * previous period dashed behind it, a scrubber, and tabs to the other metrics; the card's surface morphs into the panel.
 */
export declare function MetricExplorer({ title, subtitle, metrics, endDate, ranges, range: rangeProp, defaultRange, onRangeChange, className, }: MetricExplorerProps): import("react").JSX.Element;
