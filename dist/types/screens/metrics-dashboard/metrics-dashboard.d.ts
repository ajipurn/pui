import { type SiteId } from "./metrics-dashboard-data";
import { type Metric, type RangeKey } from "./model";
export interface MetricsDashboardProps {
    /** The site the screen opens on: halden.io, docs.halden.io or status.halden.io. */
    defaultSite?: SiteId;
    /** The starting date range. */
    defaultRange?: RangeKey;
    /** The KPI the main chart starts on. */
    defaultMetric?: Metric;
    /** Class on the outer wrapper. The screen fills its parent's height (at least 640px). */
    className?: string;
}
/**
 * A complete product analytics screen: sites, saved views, a date range and filters over KPI tabs and one chart,
 * breakdowns by page, source, location and device, goals, sortable tables and a detail panel for any row.
 */
export declare function MetricsDashboard({ defaultSite, defaultRange, defaultMetric, className }: MetricsDashboardProps): import("react").JSX.Element;
