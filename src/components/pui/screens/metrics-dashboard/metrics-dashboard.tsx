import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { DetailPanel } from "./detail-panel";
import { Icon } from "./icons";
import { SITES, type Dim, type SiteId } from "./metrics-dashboard-data";
import { DateMenu, FilterPopover } from "./menus";
import {
  DIMS,
  dayLabel,
  findRow,
  overviewCsv,
  periodLabel,
  periodShort,
  rowsCsv,
  slice as sliceOf,
  spanOf,
  spanText,
  type Filter,
  type Metric,
  type Period,
  type RangeKey,
  type RowFigures,
  type Span,
} from "./model";
import { useReducedMotion } from "./motion";
import { GROUPS, Overview, type Group, type Tabs } from "./overview";
import { RowMarker } from "./parts";
import { Sidebar, type SavedView, type View } from "./sidebar";
import { GoalsTable, TableView } from "./table-view";
import styles from "./metrics-dashboard.module.css";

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

interface StoredView extends SavedView {
  period: Period;
  filters: Filter[];
}

const day = (m: number, d: number) => Math.round((new Date(2026, m, d).getTime() - new Date(2026, 4, 16).getTime()) / 86400000);

const VIEWS: StoredView[] = [
  { id: "launch", label: "Launch week", glyph: "calendar", meta: "Nov 3", aria: "Launch week, No filters, Nov 3 to Nov 9", period: { kind: "custom", a: day(10, 3), b: day(10, 9) }, filters: [] },
  { id: "pricing", label: "Pricing page", glyph: "page", meta: "30d", aria: "Pricing page, 1 filter, Last 30 days", period: { kind: "preset", key: "30d" }, filters: [{ dim: "page", id: "/pricing" }] },
  { id: "organic", label: "Organic search", glyph: "google", meta: "90d", aria: "Organic search, 1 filter, Last 90 days", period: { kind: "preset", key: "90d" }, filters: [{ dim: "source", id: "google" }] },
  { id: "dach", label: "DACH visitors", glyph: "pin", meta: "30d", aria: "DACH visitors, 2 filters, Last 30 days", period: { kind: "preset", key: "30d" }, filters: [{ dim: "country", id: "DE" }, { dim: "country", id: "CH" }] },
];

const TITLES: Record<View, string> = { overview: "Overview", pages: "Pages", sources: "Sources", locations: "Locations", devices: "Devices", goals: "Goals" };

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * A complete product analytics screen: sites, saved views, a date range and filters over KPI tabs and one chart,
 * breakdowns by page, source, location and device, goals, sortable tables and a detail panel for any row.
 */
export function MetricsDashboard({ defaultSite = "web", defaultRange = "30d", defaultMetric = "visitors", className }: MetricsDashboardProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const [siteId, setSiteId] = useState<SiteId>(defaultSite);
  const [period, setPeriod] = useState<Period>({ kind: "preset", key: defaultRange });
  const [zoomFrom, setZoomFrom] = useState<Period | null>(null);
  const [metric, setMetric] = useState<Metric>(defaultMetric);
  const [compare, setCompare] = useState(false);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [view, setView] = useState<View>("overview");
  const [tabs, setTabs] = useState<Tabs>({ pages: "page", sources: "source", locations: "country", devices: "device" });
  const [detail, setDetail] = useState<{ key: string; closing: boolean } | null>(null);
  const [views, setViews] = useState<StoredView[]>(VIEWS);
  const [currentView, setCurrentView] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [exported, setExported] = useState(false);
  const [exportSaid, setExportSaid] = useState("");
  const opener = useRef<{ el: HTMLElement | null; key: string } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const tableRows = useRef<RowFigures[]>([]);

  const site = SITES.find((s) => s.id === siteId)!;
  const span = spanOf(period);
  const slice = useMemo(() => sliceOf(site, span, filters), [site, span.a, span.b, filters]); // eslint-disable-line react-hooks/exhaustive-deps
  const dataKey = `${siteId}|${span.a}-${span.b}|${metric}|${filters.map((f) => `${f.dim}:${f.id}`).join(",")}`;

  const changePeriod = (p: Period) => {
    setPeriod(p);
    setZoomFrom(null);
    setCurrentView(null);
  };
  const changeFilters = (next: Filter[]) => {
    setFilters(next);
    setCurrentView(null);
  };
  const addFilter = (dim: Dim, id: string) => {
    if (!filters.some((f) => f.dim === dim && f.id === id)) changeFilters([...filters, { dim, id }]);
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
      if (rootRef.current?.querySelector('[role="menu"], [role="dialog"]')) return;
      closeDetail();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [detail, closeDetail]);

  const onZoom = (s: Span) => {
    setZoomFrom((z) => z ?? period);
    setPeriod({ kind: "custom", a: s.a, b: s.b });
  };
  const openView = (id: string) => {
    const v = views.find((x) => x.id === id)!;
    setPeriod(v.period);
    setZoomFrom(null);
    setFilters(v.filters);
    setCurrentView(id);
  };
  const saveView = () => {
    const first = filters[0];
    const row = first ? findRow(site, first.dim, first.id) : null;
    const label = row?.label ?? periodLabel(period);
    const id = `view-${views.length + 1}`;
    const glyph: SavedView["glyph"] = !first ? "calendar" : first.dim === "source" && first.id === "google" ? "google" : first.dim === "country" || first.dim === "city" ? "pin" : "page";
    const meta = period.kind === "preset" ? periodShort(period) : dayLabel(period.a);
    const count = filters.length ? `${filters.length} filter${filters.length === 1 ? "" : "s"}` : "No filters";
    setViews((vs) => [...vs, { id, label, glyph, meta, aria: `${label}, ${count}, ${periodLabel(period)}`, period, filters }]);
    setCurrentView(id);
  };
  const onExport = () => {
    const viewName = view === "overview" ? "overview" : view;
    const csv = view === "overview" || view === "goals" ? overviewCsv(slice) : rowsCsv(tableRows.current, slice);
    download(`${site.name}-${viewName}-${csv.name}.csv`, csv.text);
    setExported(true);
    setExportSaid("CSV exported");
    window.setTimeout(() => {
      setExported(false);
      setExportSaid("");
    }, 2000);
  };
  const onTab = (group: Group, dim: Dim) => setTabs((t) => ({ ...t, [group]: dim }));
  const goTo = (v: View) => {
    setView(v);
    setSheet(false);
    if (detail) setDetail(null);
  };

  const group = GROUPS.find((g) => g.group === view);

  return (
    <div ref={rootRef} className={`${styles.screen} ${className ?? ""}`}>
      <div className={styles.shell} data-collapsed={collapsed ? "" : undefined} data-sheet={sheet ? "" : undefined}>
        <Sidebar
          siteId={siteId}
          onSite={(id) => {
            setSiteId(id);
            setCurrentView(null);
            setDetail(null);
          }}
          view={view}
          onView={goTo}
          views={views}
          currentView={currentView}
          onOpenView={openView}
          onSaveView={saveView}
          collapsed={collapsed}
          onCollapse={setCollapsed}
          reduced={reduced}
        />
        <div className={styles.body}>
          <div className={styles.main}>
            <header className={styles.header}>
              <div className={styles.headerRow}>
                <button type="button" className={`${styles.iconButton} ${styles.menuButton}`} aria-label="Open navigation" onClick={() => setSheet(true)}>
                  <Icon name="menu" size={16} />
                </button>
                <nav className={styles.crumbs} aria-label="Breadcrumb">
                  <span className={styles.crumb}>
                    <span className={styles.crumbText}>{site.name}</span>
                    <Icon name="chevronRight" size={13} className={styles.crumbSep} />
                  </span>
                  <span className={styles.title} aria-current="page">
                    {TITLES[view]}
                  </span>
                </nav>
                <div className={styles.headerActions}>
                  <DateMenu value={period.kind === "preset" ? period.key : null} label={periodLabel(period)} short={periodShort(period)} onChange={(key) => changePeriod({ kind: "preset", key })} />
                  <button type="button" className={`${styles.button} ${styles.secondary} ${styles.export}`} aria-label={exported ? "Exported" : "Export CSV"} onClick={onExport}>
                    <Icon name="download" size={16} />
                    <span className={styles.swapLabel} aria-hidden="true" data-swapped={exported ? "" : undefined}>
                      <span>Export</span>
                      <span>Exported</span>
                    </span>
                  </button>
                  <span className={styles.srOnly} aria-live="polite">
                    {exportSaid}
                  </span>
                </div>
              </div>
            </header>
            <div className={styles.static}>
              <div className={styles.page}>
                <div className={styles.toolbar}>
                  <div className={styles.chips} role="group" aria-label="Filters">
                    {filters.map((f) => {
                      const row = findRow(site, f.dim, f.id);
                      return (
                        <button
                          key={`${f.dim}:${f.id}`}
                          type="button"
                          className={styles.chip}
                          aria-label={`Remove filter: ${DIMS[f.dim].filter} is ${row?.label ?? f.id}`}
                          onClick={() => changeFilters(filters.filter((x) => x !== f))}
                        >
                          {f.dim === "source" && <RowMarker dim={f.dim} id={f.id} />}
                          <span className={styles.chipDim}>{`${DIMS[f.dim].filter} is`}</span>
                          <span className={styles.chipValue}>{row?.label ?? f.id}</span>
                          <Icon name="x" size={13} className={styles.chipX} />
                        </button>
                      );
                    })}
                    <FilterPopover site={site} filters={filters} onAdd={addFilter} />
                    {filters.length > 1 && (
                      <button type="button" className={`${styles.button} ${styles.ghost} ${styles.clearAll}`} onClick={() => changeFilters([])}>
                        Clear all
                      </button>
                    )}
                  </div>
                  <span className={styles.toolbarNote}>
                    {compare && view === "overview" ? `${spanText(span)}, compared with ${spanText({ a: span.a - (span.b - span.a + 1), b: span.a - 1 })}` : spanText(span)}
                  </span>
                </div>
                <div className={styles.pageBody}>
                  <div className={styles.scroller} data-fade-end="">
                    <div className={styles.content}>
                      {view === "overview" && (
                        <Overview
                          uid={uid}
                          site={site}
                          slice={slice}
                          filters={filters}
                          metric={metric}
                          onMetric={setMetric}
                          compare={compare}
                          onCompare={setCompare}
                          zoomed={zoomFrom !== null}
                          onZoom={onZoom}
                          onResetZoom={() => {
                            if (zoomFrom) setPeriod(zoomFrom);
                            setZoomFrom(null);
                          }}
                          dataKey={dataKey}
                          reduced={reduced}
                          tabs={tabs}
                          onTab={onTab}
                          onViewAll={(g) => goTo(g)}
                          openKey={detail && !detail.closing ? detail.key : null}
                          onOpen={openDetail}
                        />
                      )}
                      {group && (
                        <TableView
                          key={group.group}
                          uid={uid}
                          site={site}
                          slice={slice}
                          filters={filters}
                          group={group.group}
                          dim={tabs[group.group]}
                          onTab={onTab}
                          openKey={detail && !detail.closing ? detail.key : null}
                          onOpen={openDetail}
                          onRows={(r) => (tableRows.current = r)}
                        />
                      )}
                      {view === "goals" && <GoalsTable slice={slice} openKey={detail && !detail.closing ? detail.key : null} onOpen={openDetail} />}
                    </div>
                  </div>
                  {detail && (
                    <DetailPanel
                      site={site}
                      slice={slice}
                      filters={filters}
                      detailKey={detail.key}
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

