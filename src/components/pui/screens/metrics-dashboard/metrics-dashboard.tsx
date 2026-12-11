import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button, IconButton } from "../../button/button";
import { DetailPanel, type DetailTarget } from "./detail-panel";
import { Icon } from "./icons";
import { DateMenu, FilterPopover } from "./menus";
import {
  addDays,
  DIMS,
  filterKey,
  overviewCsv,
  rangeKey,
  rangeLabel,
  rowsCsv,
  sameView,
  spanText,
  type AccountOption,
  type BreakdownRow,
  type Dim,
  type Filter,
  type Metric,
  type MetricsData,
  type MetricsExport,
  type MetricsUser,
  type Range,
  type Realtime,
  type SavedView,
  type Section,
  type Site,
} from "./model";
import { useReducedMotion } from "./motion";
import { GROUPS, Overview, type Group, type Tabs } from "./overview";
import { RowMarker } from "./parts";
import { Sidebar } from "./sidebar";
import { GoalsTable, TableView } from "./table-view";
import styles from "./metrics-dashboard.module.css";

export type {
  AccountOption,
  BreakdownRow,
  Dim,
  Filter,
  FilterOption,
  Goal,
  Metric,
  MetricSeries,
  MetricsData,
  MetricsExport,
  MetricsUser,
  Range,
  RangeKey,
  Realtime,
  Related,
  SavedView,
  Section,
  Site,
} from "./model";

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

const TITLES: Record<Section, string> = { overview: "Overview", pages: "Pages", sources: "Sources", locations: "Locations", devices: "Devices", goals: "Goals" };

/** A value the app may own: controlled when `value` is passed, otherwise kept here from `initial`. */
function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(initial);
  const current = value ?? own;
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [current, set] as const;
}

const isPromise = (v: unknown): v is Promise<unknown> => typeof (v as Promise<unknown> | undefined)?.then === "function";

/**
 * A complete product analytics screen: sites, saved views, a date range and filters over KPI tabs and one chart,
 * breakdowns by page, source, location and device, goals, sortable tables and a detail panel for any row.
 */
export function MetricsDashboard({
  sites,
  site: siteProp,
  defaultSite,
  onSiteChange,
  range: rangeProp,
  defaultRange = "30d",
  onRangeChange,
  filters: filtersProp,
  defaultFilters = [],
  onFiltersChange,
  metric: metricProp,
  defaultMetric = "visitors",
  onMetricChange,
  section: sectionProp,
  defaultSection = "overview",
  onSectionChange,
  data,
  user,
  views = [],
  onSaveView,
  realtime,
  accountOptions = [],
  onAccountOptionChange,
  onExport,
  className,
}: MetricsDashboardProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const [siteId, setSiteId] = useControllable(siteProp, defaultSite ?? sites[0].id, onSiteChange);
  const [range, setRange] = useControllable(rangeProp, defaultRange, onRangeChange);
  const [filters, setFilters] = useControllable(filtersProp, defaultFilters, onFiltersChange);
  const [metric, setMetric] = useControllable(metricProp, defaultMetric, onMetricChange);
  const [section, setSection] = useControllable(sectionProp, defaultSection, onSectionChange);
  /** The range before a zoom, and the zoomed range it applies to. */
  const [zoom, setZoom] = useState<{ before: Range; at: string } | null>(null);
  const [compare, setCompare] = useState(false);
  const [tabs, setTabs] = useState<Tabs>({ pages: "page", sources: "source", locations: "country", devices: "device" });
  const [detail, setDetail] = useState<{ key: string; closing: boolean } | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [exporting, setExporting] = useState<"idle" | "pending" | "done">("idle");
  const exportTimer = useRef(0);
  const opener = useRef<{ el: HTMLElement | null; key: string } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const tableRows = useRef<BreakdownRow[]>([]);

  const site = sites.find((s) => s.id === siteId) ?? sites[0];
  const days = data.metrics.visitors.daily.length;
  const to = addDays(data.from, days - 1);
  const zoomed = zoom !== null && zoom.at === rangeKey(range);
  const currentView = views.find((v) => sameView(v, range, filters))?.id;
  const dataKey = `${site.id}|${rangeKey(range)}|${metric}|${filters.map(filterKey).join(",")}|${data.from}`;

  const changeRange = (r: Range) => {
    setRange(r);
    setZoom(null);
  };
  const addFilter = (f: Filter) => {
    if (!filters.some((x) => filterKey(x) === filterKey(f))) setFilters([...filters, f]);
  };

  const closeDetail = useCallback(() => {
    setDetail((d) => (d ? { ...d, closing: true } : d));
    window.setTimeout(() => setDetail((d) => (d?.closing ? null : d)), reduced ? 0 : 160);
    const o = opener.current;
    const back = o?.el?.isConnected ? o.el : o ? rootRef.current?.querySelector<HTMLElement>(`[data-detail-key="${CSS.escape(o.key)}"]`) : null;
    back?.focus();
  }, [reduced]);

  // A pointer leaves focus on the row; Enter on a row moves focus to the panel's close button.
  const focusClose = useRef(false);
  const openDetail = (key: string, from: HTMLElement, byKeyboard: boolean) => {
    opener.current = { el: from, key };
    focusClose.current = byKeyboard;
    setDetail({ key, closing: false });
  };
  useEffect(() => {
    if (detail && !detail.closing && focusClose.current) closeRef.current?.focus();
  }, [detail?.key]); // eslint-disable-line react-hooks/exhaustive-deps

  // Escape closes the detail panel unless a menu or popover is open above it.
  useEffect(() => {
    if (!detail || detail.closing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (document.querySelector('[role="menu"]') || rootRef.current?.querySelector('[role="dialog"]')) return;
      closeDetail();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [detail, closeDetail]);

  useEffect(() => () => window.clearTimeout(exportTimer.current), []);

  const onZoom = (from: string, end: string) => {
    const next = { from, to: end };
    setZoom({ before: zoomed && zoom ? zoom.before : range, at: rangeKey(next) });
    setRange(next);
  };
  const resetZoom = () => {
    if (zoom) setRange(zoom.before);
    setZoom(null);
  };
  const openView = (v: SavedView) => {
    changeRange(v.range);
    setFilters(v.filters);
  };
  const saveView = onSaveView && (() => onSaveView({ label: filters[0]?.label ?? rangeLabel(range), range, filters }));
  const runExport = () => {
    if (!onExport || exporting === "pending") return;
    const csv = section === "overview" || section === "goals" ? overviewCsv(data) : rowsCsv(tableRows.current);
    const done = () => {
      setExporting("done");
      window.clearTimeout(exportTimer.current);
      exportTimer.current = window.setTimeout(() => setExporting("idle"), 2000);
    };
    const result = onExport({ section, site, range, filters, filename: `${site.name}-${section}-${data.from}.csv`, csv });
    if (isPromise(result)) {
      setExporting("pending");
      result.then(done, () => setExporting("idle"));
    } else done();
  };
  const onTab = (group: Group, dim: Dim) => setTabs((t) => ({ ...t, [group]: dim }));
  const goTo = (s: Section) => {
    setSection(s);
    setSheet(false);
    if (detail) setDetail(null);
  };

  const group = GROUPS.find((g) => g.group === section);
  const openKey = detail && !detail.closing ? detail.key : null;
  const target = detail ? targetOf(data, detail.key) : null;
  const span = days ? spanText(data.from, to) : rangeLabel(range);
  // New data without the open row (a filter left it out) closes the panel, so it never reopens on stale state.
  useEffect(() => {
    if (detail && !target) setDetail(null);
  }, [detail, target]);

  return (
    <div ref={rootRef} className={`${styles.screen} ${className ?? ""}`}>
      <div className={styles.shell} data-collapsed={collapsed ? "" : undefined} data-sheet={sheet ? "" : undefined}>
        <Sidebar
          sites={sites}
          site={site}
          onSite={(id) => {
            setSiteId(id);
            setDetail(null);
          }}
          section={section}
          onSection={goTo}
          goalCount={data.goals.length}
          views={views}
          currentView={currentView}
          onOpenView={openView}
          onSaveView={saveView}
          collapsed={collapsed}
          onCollapse={setCollapsed}
          realtime={realtime}
          user={user}
          accountOptions={accountOptions}
          onAccountOption={onAccountOptionChange}
        />
        <div className={styles.body}>
          <div className={styles.main}>
            <header className={styles.header}>
              <div className={styles.headerRow}>
                <IconButton variant="ghost" size="sm" className={styles.menuButton} aria-label="Open navigation" onClick={() => setSheet(true)}>
                  <Icon name="menu" size={16} />
                </IconButton>
                <nav className={styles.crumbs} aria-label="Breadcrumb">
                  <span className={styles.crumb}>
                    <span className={styles.crumbText}>{site.name}</span>
                    <Icon name="chevronRight" size={13} className={styles.crumbSep} />
                  </span>
                  <span className={styles.title} aria-current="page">
                    {TITLES[section]}
                  </span>
                </nav>
                <div className={styles.headerActions}>
                  <DateMenu range={range} onChange={changeRange} />
                  {onExport && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className={styles.export}
                      aria-label={exporting === "done" ? "Exported" : "Export CSV"}
                      loading={exporting === "pending"}
                      onClick={runExport}
                    >
                      <Icon name="download" size={16} />
                      <span className={styles.exportLabel}>{exporting === "done" ? "Exported" : "Export"}</span>
                    </Button>
                  )}
                  <span className={styles.srOnly} aria-live="polite">
                    {exporting === "done" ? "CSV exported" : ""}
                  </span>
                </div>
              </div>
            </header>
            <div className={styles.static}>
              <div className={styles.page}>
                <div className={styles.toolbar}>
                  <div className={styles.chips} role="group" aria-label="Filters">
                    {filters.map((f) => (
                      <button
                        key={filterKey(f)}
                        type="button"
                        className={styles.chip}
                        aria-label={`Remove filter: ${DIMS[f.dim].filter} is ${f.label}`}
                        onClick={() => setFilters(filters.filter((x) => x !== f))}
                      >
                        {f.dim === "source" && <RowMarker dim={f.dim} id={f.id} />}
                        <span className={styles.chipDim}>{`${DIMS[f.dim].filter} is`}</span>
                        <span className={styles.chipValue}>{f.label}</span>
                        <Icon name="x" size={13} className={styles.chipX} />
                      </button>
                    ))}
                    <FilterPopover options={(dim) => data.filterOptions?.[dim] ?? data.breakdowns[dim]} filters={filters} onAdd={addFilter} />
                    {filters.length > 1 && (
                      <Button variant="ghost" size="sm" onClick={() => setFilters([])}>
                        Clear all
                      </Button>
                    )}
                  </div>
                  <span className={styles.toolbarNote}>
                    {compare && section === "overview" && days ? `${span}, compared with ${spanText(addDays(data.from, -days), addDays(data.from, -1))}` : span}
                  </span>
                </div>
                <div className={styles.pageBody}>
                  <div className={styles.scroller} data-fade-end="">
                    <div className={styles.content}>
                      {section === "overview" && (
                        <Overview
                          uid={uid}
                          data={data}
                          filters={filters}
                          metric={metric}
                          onMetric={setMetric}
                          compare={compare}
                          onCompare={setCompare}
                          zoomed={zoomed}
                          onZoom={onZoom}
                          onResetZoom={resetZoom}
                          dataKey={dataKey}
                          reduced={reduced}
                          tabs={tabs}
                          onTab={onTab}
                          onViewAll={(g) => goTo(g)}
                          openKey={openKey}
                          onOpen={openDetail}
                        />
                      )}
                      {group && (
                        <TableView
                          key={group.group}
                          data={data}
                          group={group.group}
                          dim={tabs[group.group]}
                          onTab={onTab}
                          openKey={openKey}
                          onOpen={openDetail}
                          onRows={(r) => (tableRows.current = r)}
                        />
                      )}
                      {section === "goals" && <GoalsTable data={data} openKey={openKey} onOpen={openDetail} />}
                    </div>
                  </div>
                  {detail && target && (
                    <DetailPanel
                      target={target}
                      detailKey={detail.key}
                      data={data}
                      closing={detail.closing}
                      reduced={reduced}
                      closeRef={closeRef}
                      onClose={closeDetail}
                      onAddFilter={addFilter}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.scrim} aria-hidden="true" onClick={() => setSheet(false)} />
      </div>
    </div>
  );
}

/** The row or goal a detail key (`page:/pricing`, `goal:signed-up`) names in the current data, if it is still there. */
function targetOf(data: MetricsData, key: string): DetailTarget | null {
  const at = key.indexOf(":");
  const prefix = key.slice(0, at);
  const id = key.slice(at + 1);
  if (prefix === "goal") {
    const goal = data.goals.find((g) => g.id === id);
    return goal ? { kind: "goal", goal } : null;
  }
  const dim = prefix as Dim;
  const row = data.breakdowns[dim]?.find((r) => r.id === id);
  return row ? { kind: "row", dim, row } : null;
}
