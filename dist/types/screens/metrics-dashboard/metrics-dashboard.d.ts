import "../../lib/pui-foundation.css";
import { type AccountOption, type Filter, type Metric, type MetricsData, type MetricsExport, type MetricsUser, type Range, type Realtime, type SavedView, type Section, type Site } from "./model";
export type { AccountOption, BreakdownRow, Dim, Filter, FilterOption, Goal, Metric, MetricSeries, MetricsData, MetricsExport, MetricsUser, Range, RangeKey, Realtime, Related, SavedView, Section, Site, } from "./model";
export interface MetricsDashboardProps {
    /** The sites in the workspace menu. At least one. */
    sites: Site[];
    /** The selected site's id. Pass it with `onSiteChange` to own it; leave it out to let the screen keep it. */
    site?: string;
    /** The site the screen opens on when `site` is not passed. Defaults to the first site. */
    defaultSite?: string;
    onSiteChange?: (siteId: string) => void;
    /** The date range: a preset, or ISO dates after a zoom on the chart or a saved view. */
    range?: Range;
    defaultRange?: Range;
    onRangeChange?: (range: Range) => void;
    /** The filter chips over the page. */
    filters?: Filter[];
    defaultFilters?: Filter[];
    onFiltersChange?: (filters: Filter[]) => void;
    /** The KPI the chart plots. */
    metric?: Metric;
    defaultMetric?: Metric;
    onMetricChange?: (metric: Metric) => void;
    /** The page the sidebar shows as current. */
    section?: Section;
    defaultSection?: Section;
    onSectionChange?: (section: Section) => void;
    /** Everything shown for the selected site, range and filters. Pass new data when any of them changes. */
    data: MetricsData;
    /** The signed-in person at the foot of the sidebar. */
    user: MetricsUser;
    /** Saved views in the sidebar. The one matching the current range and filters is marked current. */
    views?: SavedView[];
    /** Save current view: the label comes from the first filter, or the range. Add the view to `views` to show it. Without it, the button is hidden. */
    onSaveView?: (view: Omit<SavedView, "id">) => void;
    /** The Online now card. Without it, the card is hidden. */
    realtime?: Realtime;
    /** Checkboxes in the account menu. */
    accountOptions?: AccountOption[];
    onAccountOptionChange?: (id: string, checked: boolean) => void;
    /** Export: the page as CSV. Return a Promise to show progress; the button reads Exported once it settles, and resets if it rejects. Without it, the button is hidden. */
    onExport?: (request: MetricsExport) => void | Promise<unknown>;
    /** Class on the outer wrapper. The screen fills its parent's height (at least 640px). */
    className?: string;
}
/**
 * A complete product analytics screen: sites, saved views, a date range and filters over KPI tabs and one chart,
 * breakdowns by page, source, location and device, goals, sortable tables and a detail panel for any row.
 */
export declare function MetricsDashboard({ sites, site: siteProp, defaultSite, onSiteChange, range: rangeProp, defaultRange, onRangeChange, filters: filtersProp, defaultFilters, onFiltersChange, metric: metricProp, defaultMetric, onMetricChange, section: sectionProp, defaultSection, onSectionChange, data, user, views, onSaveView, realtime, accountOptions, onAccountOptionChange, onExport, className, }: MetricsDashboardProps): import("react").JSX.Element;
