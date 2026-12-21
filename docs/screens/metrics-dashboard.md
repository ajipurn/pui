# metrics-dashboard

A product analytics page: a site switcher, saved views, a date range and filters over five KPI tabs and one chart, breakdowns by page, source, location, and device, goals, sortable tables, and a detail panel for any row. The app owns the data. It passes `data` for the selected site, range, and filters, and passes new `data` when any of them changes. The screen computes nothing from samples and never makes up figures.

Site, range, filters, metric, and section each take a controlled and uncontrolled trio. Pass the value with its `on…Change` callback to own it, or pass only the default and listen to the callback. Either way the app hears every change it needs to load data for. Compare, the breakdown tabs, sorting, table search, the open detail panel, and the collapsed sidebar stay inside the screen.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `sites` | `Site[]` | required | The sites in the workspace menu. Pass at least one. |
| `site` | `string` | – | The selected site's id, when the app owns it. |
| `defaultSite` | `string` | first site | The site the screen opens on when it owns the selection. |
| `onSiteChange` | `(siteId: string) => void` | – | Called when the user picks another site in the workspace menu. Filters stay. The detail panel closes. |
| `range` | `Range` | – | The date range, when the app owns it. |
| `defaultRange` | `Range` | `"30d"` | The first range when the screen owns it. |
| `onRangeChange` | `(range: Range) => void` | – | Called with a preset the user picks from the date menu (not the one already in effect), `{ from, to }` after a zoom on the chart, the range before the zoom after **Reset zoom**, and a saved view's range. |
| `filters` | `Filter[]` | – | The filter chips, when the app owns them. |
| `defaultFilters` | `Filter[]` | `[]` | The first filters when the screen owns them. |
| `onFiltersChange` | `(filters: Filter[]) => void` | – | Called when the user adds a filter from the **Filter** popover or a detail panel, removes a chip, clicks **Clear all**, or opens a saved view. |
| `metric` | `Metric` | – | The KPI the chart plots, when the app owns it. |
| `defaultMetric` | `Metric` | `"visitors"` | The first KPI when the screen owns it. |
| `onMetricChange` | `(metric: Metric) => void` | – | Called when the user picks a KPI tab. |
| `section` | `Section` | – | The page the sidebar marks as current, when the app owns it. |
| `defaultSection` | `Section` | `"overview"` | The first page when the screen owns it. |
| `onSectionChange` | `(section: Section) => void` | – | Called from the sidebar and from **View all** on a card. Route on it if the app keeps the page in the URL. |
| `data` | `MetricsData` | required | Everything the screen shows for the selected site, range, and filters. |
| `user` | `MetricsUser` | required | The person at the foot of the sidebar. Without `avatar`, the screen shows their initials. |
| `views` | `SavedView[]` | `[]` | The saved views in the sidebar. The screen marks a view as current when its range and filters equal the current ones. |
| `onSaveView` | `(view: Omit<SavedView, "id">) => void` | – | Called by **Save current view** with the current range and filters. The label is the first filter's label, or the range's label. Add the view to `views` to show it. Without this prop, the button is hidden. |
| `realtime` | `Realtime` | – | The **Online now** card. Without it, the card is hidden. |
| `accountOptions` | `AccountOption[]` | `[]` | Checkboxes in the account menu. |
| `onAccountOptionChange` | `(id: string, checked: boolean) => void` | – | Called when the user toggles an account option. Pass the new `checked` back through `accountOptions`. |
| `onExport` | `(request: MetricsExport) => void \| Promise<unknown>` | – | Called by **Export** with the page as CSV. The overview and goals export the daily series; a table exports its rows as searched and sorted. Return a Promise to show a spinner. The button reads **Exported** for 2 seconds once it fulfils, and goes back to **Export** if it rejects. Without this prop, the button is hidden. |
| `className` | `string` | – | Added to the root. The screen fills its parent's height, at least 640px. |

## Types

All exported from `metrics-dashboard.tsx`.

```ts
type Metric = "visitors" | "pageviews" | "signups" | "bounce" | "duration";
type Dim = "page" | "entry" | "source" | "campaign" | "country" | "city" | "device" | "browser" | "os";
type RangeKey = "7d" | "30d" | "90d" | "mtd" | "lastMonth";
type Range = RangeKey | { from: string; to: string };   // inclusive ISO dates, "2026-11-03"
type Section = "overview" | "pages" | "sources" | "locations" | "devices" | "goals";

interface Site { id: string; name: string; detail?: string; logo?: ReactNode }   // logo: 22px, defaults to a pie mark
interface MetricsUser { name: string; email: string; avatar?: string }          // avatar: an image URL
interface Filter { dim: Dim; id: string; label: string }                        // label: what the chip shows

interface MetricsData {
  from: string;                                  // the range's first day as an ISO date; every daily series starts here
  metrics: Record<Metric, MetricSeries>;
  breakdowns: Record<Dim, BreakdownRow[]>;       // every row the tables list, with the filters applied
  goals: Goal[];
  filterOptions?: Partial<Record<Dim, FilterOption[]>>;  // what the Filter popover offers; defaults to breakdowns
}
interface MetricSeries {
  total: number;
  previousTotal: number;    // the period of the same length just before the range
  daily: number[];
  previousDaily: number[];  // plotted by Compare
}
interface BreakdownRow {
  id: string;
  label: string;
  code?: string;            // a country code before the label, for countries and cities
  url?: string;             // shows Copy URL in the detail panel
  visitors: number;
  change: number;           // change in visitors on the previous period: 0.12 is up 12%
  pageviews: number;
  bounce: number;           // percent
  duration: number;         // seconds per visit
  signups: number;
  daily?: number[];         // the detail panel's sparkline
  related?: Related;        // the detail panel's list, for example a page's top sources
}
interface Goal {
  id: string;
  name: string;
  detail: string;           // a lower-case phrase, shown capitalised on the card
  event: string;            // what Copy event name copies
  uniques: number;
  total: number;
  change: number;
  daily?: number[];
  related?: Related;
}
interface Related { dim: Dim; rows: { id: string; label: string; value: number }[] }
type FilterOption = { id: string; label: string; code?: string };

interface SavedView { id: string; label: string; range: Range; filters: Filter[] }
interface Realtime { online: number; perMinute: number[] }   // the last 30 minutes, oldest first, each 0 to 1
interface AccountOption { id: string; label: string; icon?: ReactNode; checked: boolean }
interface MetricsExport { section: Section; site: Site; range: Range; filters: Filter[]; filename: string; csv: string }
```

Bounce rate and visit duration are averages, so `total` for those two metrics is the range's average, not a sum. A share of visitors is `row.visitors / data.metrics.visitors.total`. A goal's conversion is `goal.uniques / data.metrics.visitors.total`. Referrer logos come from a built-in set keyed by `id` (`google`, `github`, `x`, `hackernews`, `linkedin`, and others). `direct` shows a link, and any other id shows a globe.

## Usage

```tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MetricsDashboard, type Filter, type MetricsData, type MetricsUser, type Range, type Site } from "@/components/pui/screens/metrics-dashboard/metrics-dashboard";

function Analytics({ sites, user }: { sites: Site[]; user: MetricsUser }) {
  const [site, setSite] = useState(sites[0].id);
  const [range, setRange] = useState<Range>("30d");
  const [filters, setFilters] = useState<Filter[]>([]);
  const views = useSavedViews(site);
  const realtime = useRealtime(site); // polls /api/realtime every few seconds

  // Keep the previous data on screen while the next selection loads.
  const { data } = useQuery({
    queryKey: ["metrics", site, range, filters],
    queryFn: () => fetchJson<MetricsData>("/api/metrics", { site, range, filters }),
    placeholderData: (previous) => previous,
  });
  if (!data) return <Spinner />;

  return (
    <MetricsDashboard
      sites={sites}
      site={site}
      onSiteChange={setSite}
      range={range}
      onRangeChange={setRange}
      filters={filters}
      onFiltersChange={setFilters}
      data={data}
      user={user}
      views={views.list}
      onSaveView={(view) => views.create(view)}
      realtime={realtime}
      onExport={({ filename, csv }) => uploadToDrive(filename, csv)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `sites`, `data`, and `user` are required. The screen no longer renders the halden.io sample: the module `metrics-dashboard-data.ts` and the avatar `chloe-nguyen.svg` are gone from the library. The gallery's sample data and its query function `metricsFor` live in `src/demos/data/metrics-dashboard.ts`.
- The screen no longer computes figures. The filter arithmetic, the breakdown rows, the goals, the sparklines, and the related lists now come from `data`.
- `defaultSite` is any site id instead of `"web" | "docs" | "status"`, and defaults to the first site instead of `"web"`. `defaultRange` also accepts `{ from, to }`.
- **Online now** no longer drifts by itself. It shows `realtime`, and it is hidden without it. The gallery drifts it from `src/demos/metrics-dashboard-simulation.ts`.
- **Online now** uses PUI's `StatCard`. Its bars and the dashboard charts share `--pui-accent` (Graphite by default). The top rule uses `--pui-border` and the axis labels are 12px.
- The saved views, the account menu's checkboxes, and the Goals count come from `views`, `accountOptions`, and `data.goals`. The screen keeps none of them in its own state.
- **Export** no longer downloads a file. It calls `onExport` with the CSV and a file name, and it is hidden without `onExport`. The CSV dates and the file name now use the range's real first day. Before, they were one day early in time zones east of UTC.
- **Copy URL** appears for rows with a `url`, instead of for every page and entry page. The URL is no longer built as `https://` plus the site name plus the path.
- The breakdown tabs are pui's `SegmentedControl` (`md`), Compare is pui's `Switch`, the table search is pui's `SearchField` (`md`), and the date, workspace, and account menus are pui's `DropdownMenu`. The workspace menu is a radio group of two-line rows (the site's mark, name, and detail). The account menu opens with a header row (avatar, name, and email) over checkbox items. All three take pui's panel, rows, highlight, and motion, and name themselves after their trigger. Picking the site or the preset already in effect only closes the menu. Export, Filter, **Clear all**, **Reset zoom**, the detail panel's actions, and its close button are pui `Button`s and `IconButton`s (`sm`). They take pui's radius, colors, weight, and label morph. Compare's track is pui's, so the chart sits 4px lower. Filter chips are as tall as an `sm` control (32px instead of 28px).
- The private `segmented-control.tsx` and the hand-rolled button, switch, date menu, workspace menu, account menu, and search field styles are gone.
- A breakdown card with no rows reads "No pages in this range" and links to its table. The goals card and table read "No goals yet".
