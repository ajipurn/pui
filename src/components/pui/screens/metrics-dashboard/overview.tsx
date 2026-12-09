import { useRef, type KeyboardEvent } from "react";
import { AnimatedCounter } from "./animated-counter";
import { MainChart } from "./chart";
import { Icon } from "./icons";
import type { Dim, Site } from "./metrics-dashboard-data";
import {
  DIMS,
  deltaOf,
  fmtDuration,
  fmtInt,
  fmtMetric,
  fmtShare,
  goalsFor,
  METRICS,
  rowsFor,
  type Filter,
  type Metric,
  type Slice,
  type Span,
} from "./model";
import { DeltaBadge, RowMarker } from "./parts";
import { SegmentedControl } from "./segmented-control";
import styles from "./metrics-dashboard.module.css";

export type Group = "pages" | "sources" | "locations" | "devices";
export type Tabs = Record<Group, Dim>;

export const GROUPS: { group: Group; label: string; tabs: { value: Dim; label: string }[] }[] = [
  { group: "pages", label: "Pages", tabs: [{ value: "page", label: "Top pages" }, { value: "entry", label: "Entry pages" }] },
  { group: "sources", label: "Sources", tabs: [{ value: "source", label: "Referrers" }, { value: "campaign", label: "Campaigns" }] },
  { group: "locations", label: "Locations", tabs: [{ value: "country", label: "Countries" }, { value: "city", label: "Cities" }] },
  { group: "devices", label: "Devices", tabs: [{ value: "device", label: "Devices" }, { value: "browser", label: "Browsers" }, { value: "os", label: "Systems" }] },
];

/** Up, Down, Home and End move focus between the rows of one list. */
export function moveInList(e: KeyboardEvent<HTMLElement>) {
  const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
  if (!keys.includes(e.key)) return;
  const list = e.currentTarget.closest("[data-rows]");
  const rows = [...(list?.querySelectorAll<HTMLElement>("[data-row]") ?? [])];
  const i = rows.indexOf(e.target as HTMLElement);
  if (i < 0) return;
  e.preventDefault();
  const next = e.key === "Home" ? 0 : e.key === "End" ? rows.length - 1 : Math.min(rows.length - 1, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1)));
  rows[next]?.focus();
}

interface Props {
  uid: string;
  site: Site;
  slice: Slice;
  filters: Filter[];
  metric: Metric;
  onMetric: (m: Metric) => void;
  compare: boolean;
  onCompare: (on: boolean) => void;
  zoomed: boolean;
  onZoom: (span: Span) => void;
  onResetZoom: () => void;
  dataKey: string;
  reduced: boolean;
  tabs: Tabs;
  onTab: (group: Group, dim: Dim) => void;
  onViewAll: (group: Group) => void;
  openKey: string | null;
  onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
}

export function Overview(props: Props) {
  const { uid, slice, metric, reduced } = props;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = METRICS.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    props.onMetric(METRICS[next].key);
    tabRefs.current[next]?.focus();
  };
  const chartId = `${uid}-chart`;
  const label = METRICS.find((m) => m.key === metric)!.label;

  return (
    <>
      <section className={styles.chartCard} aria-label="Key metrics">
        <div className={styles.kpiStrip}>
          <div className={styles.kpis} role="tablist" aria-label="Metric">
            {METRICS.map((m, i) => {
              const now = slice.now[m.key];
              const before = slice.before[m.key];
              const selected = m.key === metric;
              return (
                <button
                  key={m.key}
                  ref={(el) => void (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`${uid}-${m.key}`}
                  className={styles.kpi}
                  aria-selected={selected}
                  aria-controls={chartId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => props.onMetric(m.key)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className={styles.kpiLabel}>{m.label}</span>
                  <span className={styles.kpiValue}>
                    {m.key === "duration" ? (
                      <span className={styles.duration}>
                        {fmtDuration(now)
                          .split(" ")
                          .map((part, k) => (
                            <AnimatedCounter key={k} value={part} reduced={reduced} />
                          ))}
                      </span>
                    ) : (
                      <AnimatedCounter value={fmtMetric(m.key, now)} reduced={reduced} />
                    )}
                  </span>
                  <DeltaBadge delta={deltaOf(m.key, now, before)} />
                </button>
              );
            })}
          </div>
        </div>
        <div className={styles.chartBody} id={chartId} role="tabpanel" aria-labelledby={`${uid}-${metric}`}>
          <div className={styles.chartHead}>
            <div className={styles.legend}>
              <span>
                <i className={styles.swatch} />
                {label}
              </span>
              {props.compare && (
                <span>
                  <i className={styles.swatchPrevious} />
                  Previous period
                </span>
              )}
            </div>
            <div className={styles.chartTools}>
              {props.zoomed ? (
                <button type="button" className={`${styles.button} ${styles.ghost} ${styles.resetZoom}`} onClick={props.onResetZoom}>
                  <Icon name="rotateCcw" size={16} />
                  Reset zoom
                </button>
              ) : (
                <span className={styles.chartHint}>Drag across the chart to zoom</span>
              )}
              <button
                type="button"
                role="switch"
                className={styles.switch}
                aria-checked={props.compare}
                data-state={props.compare ? "checked" : "unchecked"}
                aria-label="Compare with the previous period"
                onClick={() => props.onCompare(!props.compare)}
              >
                <span className={styles.switchTrack}>
                  <span className={styles.switchThumb} />
                </span>
                <span className={styles.switchLabel}>Compare</span>
              </button>
            </div>
          </div>
          <MainChart id={`${uid}-plot`} slice={slice} metric={metric} compare={props.compare} dataKey={props.dataKey} reduced={reduced} onZoom={props.onZoom} />
        </div>
      </section>
      <div className={styles.cards}>
        {GROUPS.map((g) => (
          <BreakdownCard key={g.group} {...props} group={g} />
        ))}
        <GoalsCard {...props} />
      </div>
    </>
  );
}

function BreakdownCard({ uid, site, slice, filters, tabs, onTab, onViewAll, openKey, onOpen, group }: Props & { group: (typeof GROUPS)[number] }) {
  const dim = tabs[group.group];
  const rows = rowsFor(site, dim, slice, filters);
  const top = rows.slice(0, 7);
  const max = top[0]?.visitors || 1;
  const own = filters.some((f) => f.dim === dim);
  const meta = DIMS[dim];
  return (
    <section className={styles.card} aria-label={group.label}>
      <div className={styles.cardHead}>
        <SegmentedControl
          id={`${uid}-${group.group}`}
          label={group.label}
          options={group.tabs}
          value={dim}
          onChange={(v) => onTab(group.group, v)}
          className={styles.cardTabs}
        />
        <span className={styles.cardColumn}>Visitors</span>
      </div>
      <ul className={styles.list} data-rows="">
        {top.map((r) => (
          <li key={r.key}>
            <button
              type="button"
              className={styles.listRow}
              data-row=""
              data-detail-key={r.key}
              aria-current={openKey === r.key ? "true" : undefined}
              onClick={(e) => onOpen(r.key, e.currentTarget, e.detail === 0)}
              onKeyDown={moveInList}
            >
              <span className={styles.bar} style={{ transform: `scaleX(${Number((r.visitors / max).toFixed(4))})` }} aria-hidden="true" />
              <RowMarker dim={dim} id={r.row.id} code={r.row.code} />
              <span className={styles.rowName} title={r.row.label}>
                {r.row.label}
              </span>
              <span className={styles.rowShare}>
                {fmtShare(r.share)}
                <span>%</span>
              </span>
              <span className={styles.rowValue}>
                <span>{fmtInt(r.visitors)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className={styles.cardFoot} onClick={() => onViewAll(group.group)}>
        {own && rows.length < 2 ? "Open the full table" : `View all ${rows.length} ${rows.length === 1 ? meta.one : meta.many}`}
        <Icon name="chevronRight" size={13} />
      </button>
    </section>
  );
}

function GoalsCard({ slice, openKey, onOpen }: Props) {
  const goals = goalsFor(slice);
  return (
    <section className={`${styles.card} ${styles.goalsCard}`} aria-label="Goals">
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>Goals</h3>
        <span className={styles.goalCols}>
          <span>Uniques</span>
          <span>Conversion</span>
        </span>
      </div>
      <ul className={styles.list} data-rows="">
        {goals.map((g) => (
          <li key={g.key}>
            <button
              type="button"
              className={`${styles.listRow} ${styles.goalRow}`}
              data-row=""
              data-detail-key={g.key}
              aria-current={openKey === g.key ? "true" : undefined}
              onClick={(e) => onOpen(g.key, e.currentTarget, e.detail === 0)}
              onKeyDown={moveInList}
            >
              <span className={styles.goalText}>
                <span className={styles.rowName}>{g.goal.name}</span>
                <span className={styles.goalDetail}>{g.goal.detail[0].toUpperCase() + g.goal.detail.slice(1)}</span>
              </span>
              <span className={styles.rowValue}>
                <span>{fmtInt(g.uniques)}</span>
              </span>
              <span className={styles.goalRate}>
                <span className={styles.meter} aria-hidden="true">
                  <span style={{ transform: `scaleX(${Number(Math.min(1, g.conversion / 0.06).toFixed(4))})` }} />
                </span>
                <span className={styles.rowValue}>{`${(g.conversion * 100).toFixed(2)}%`}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
