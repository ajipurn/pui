import { useId, useState } from "react";
import { Icon } from "./icons";
import type { Dim, Site } from "./metrics-dashboard-data";
import { DIMS, changeDelta, fmtDuration, fmtInt, fmtPct1, goalsFor, rowsFor, type Filter, type RowFigures, type Slice } from "./model";
import { GROUPS, moveInList, type Group } from "./overview";
import { DeltaBadge, RowMarker } from "./parts";
import { SegmentedControl } from "./segmented-control";
import styles from "./metrics-dashboard.module.css";

type SortKey = "name" | "visitors" | "change" | "pageviews" | "bounce" | "duration" | "signups";

const COLUMNS: { key: Exclude<SortKey, "name">; label: string; cls: string }[] = [
  { key: "visitors", label: "Visitors", cls: "" },
  { key: "change", label: "Change", cls: styles.colChange },
  { key: "pageviews", label: "Page views", cls: styles.colViews },
  { key: "bounce", label: "Bounce rate", cls: styles.colBounce },
  { key: "duration", label: "Duration", cls: styles.colDuration },
  { key: "signups", label: "Signups", cls: styles.colSignups },
];

interface Props {
  uid: string;
  site: Site;
  slice: Slice;
  filters: Filter[];
  group: Group;
  dim: Dim;
  onTab: (group: Group, dim: Dim) => void;
  openKey: string | null;
  onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void;
  onRows: (rows: RowFigures[]) => void;
}

/** One dimension as a sortable, searchable table; any row opens its detail panel. */
export function TableView({ uid, site, slice, filters, group, dim, onTab, openKey, onOpen, onRows }: Props) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "visitors", dir: -1 });
  const meta = DIMS[dim];
  const g = GROUPS.find((x) => x.group === group)!;
  const all = rowsFor(site, dim, slice, filters);
  const q = query.trim().toLowerCase();
  const shown = all
    .filter((r) => !q || r.row.label.toLowerCase().includes(q))
    .sort((a, b) => {
      if (sort.key === "name") return a.row.label.localeCompare(b.row.label) * sort.dir;
      return (a[sort.key] - b[sort.key]) * sort.dir;
    });
  onRows(shown);
  const max = Math.max(...all.map((r) => r.visitors), 1);
  const T = slice.now;
  const onSort = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: key === "name" ? 1 : -1 }));
  const ariaSort = (key: SortKey) => (sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none");

  return (
    <section className={styles.tablePage} aria-label={g.label}>
      <div className={styles.tableTools}>
        <SegmentedControl id={`${uid}-t-${group}`} label={g.label} options={g.tabs} value={dim} onChange={(v) => onTab(group, v)} className={styles.cardTabs} />
        <span className={styles.tableCount}>{`${shown.length} of ${all.length} ${all.length === 1 ? meta.one : meta.many}`}</span>
        <div className={styles.tableSearch}>
          <div className={styles.searchField}>
            <label className={styles.srOnly} htmlFor={searchId}>{`Search ${meta.many}`}</label>
            <div className={styles.searchShell}>
              <Icon name="search" size={16} />
              <input
                id={searchId}
                className={styles.searchInput}
                type="search"
                placeholder={`Search ${meta.many}`}
                spellCheck={false}
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <span className={styles.searchClear}>
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                    <Icon name="x" size={14} />
                  </button>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colName} scope="col" aria-sort={ariaSort("name")}>
                <SortButton on={sort.key === "name"} up={sort.dir === 1} onClick={() => onSort("name")}>
                  {meta.column}
                </SortButton>
              </th>
              {COLUMNS.map((c) => (
                <th key={c.key} className={c.cls} scope="col" aria-sort={ariaSort(c.key)}>
                  <SortButton on={sort.key === c.key} up={sort.dir === 1} onClick={() => onSort(c.key)}>
                    {c.label}
                  </SortButton>
                </th>
              ))}
            </tr>
          </thead>
          <tbody data-rows="">
            {shown.map((r) => (
              <tr key={r.key} className={styles.tr} aria-current={openKey === r.key ? "true" : undefined} onClick={(e) => onOpen(r.key, e.currentTarget.querySelector("button")!, false)}>
                <td className={styles.colName}>
                  <button
                    type="button"
                    className={styles.cellButton}
                    data-row=""
                    data-detail-key={r.key}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(r.key, e.currentTarget, e.detail === 0);
                    }}
                    onKeyDown={moveInList}
                  >
                    <span className={styles.bar} style={{ transform: `scaleX(${Number((r.visitors / max).toFixed(4))})` }} aria-hidden="true" />
                    <RowMarker dim={dim} id={r.row.id} code={r.row.code} />
                    <span className={styles.rowName}>{r.row.label}</span>
                  </button>
                </td>
                <td>
                  <span>{fmtInt(r.visitors)}</span>
                </td>
                <td className={styles.colChange}>
                  <DeltaBadge delta={changeDelta(r.change)} compact />
                </td>
                <td className={styles.colViews}>{fmtInt(r.pageviews)}</td>
                <td className={styles.colBounce}>{fmtPct1(r.bounce)}</td>
                <td className={styles.colDuration}>{fmtDuration(r.duration)}</td>
                <td className={styles.colSignups}>
                  {fmtInt(r.signups)}
                  <span className={styles.cellMuted}>{fmtPct1(r.visitors ? (r.signups / r.visitors) * 100 : 0)}</span>
                </td>
              </tr>
            ))}
            {!shown.length && (
              <tr>
                <td className={styles.empty} colSpan={7}>
                  {`No ${meta.many} match “${query.trim()}”`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className={styles.tableFoot}>
        {`Averages for this range: ${fmtDuration(T.duration)} per visit, ${fmtPct1(T.bounce)} bounce rate, ${(T.visitors ? T.pageviews / T.visitors : 0).toFixed(1)} pages per visit.`}
      </p>
    </section>
  );
}

function SortButton({ on, up, onClick, children }: { on: boolean; up: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" className={styles.sortButton} data-on={on ? "" : undefined} data-up={on && up ? "" : undefined} onClick={onClick}>
      {children}
      <span className={styles.sortIcon} aria-hidden="true">
        <Icon name="arrowDown" size={12} stroke={2} />
      </span>
    </button>
  );
}

/** Goals as a table: uniques, total events, conversion and change. */
export function GoalsTable({ slice, openKey, onOpen }: { slice: Slice; openKey: string | null; onOpen: (key: string, from: HTMLElement, byKeyboard: boolean) => void }) {
  const goals = goalsFor(slice);
  return (
    <section className={`${styles.tablePage} ${styles.goalsPage}`} aria-label="Goals">
      <div className={styles.tableTools}>
        <span className={styles.tableCount}>{`${goals.length} goals, counted once per visitor`}</span>
      </div>
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.goalsTable}`}>
          <thead>
            <tr>
              <th className={styles.colName} scope="col">
                <span className={styles.thText}>Goal</span>
              </th>
              <th className={styles.colViews} scope="col">
                <span className={styles.thText}>Uniques</span>
              </th>
              <th className={styles.colViews} scope="col">
                <span className={styles.thText}>Total</span>
              </th>
              <th className={styles.colViews} scope="col">
                <span className={styles.thText}>Conversion</span>
              </th>
              <th className={styles.colChange} scope="col">
                <span className={styles.thText}>Change</span>
              </th>
            </tr>
          </thead>
          <tbody data-rows="">
            {goals.map((g) => (
              <tr key={g.key} className={styles.tr} aria-current={openKey === g.key ? "true" : undefined} onClick={(e) => onOpen(g.key, e.currentTarget.querySelector("button")!, false)}>
                <td className={styles.colName}>
                  <button
                    type="button"
                    className={`${styles.cellButton} ${styles.goalCell}`}
                    data-row=""
                    data-detail-key={g.key}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(g.key, e.currentTarget, e.detail === 0);
                    }}
                    onKeyDown={moveInList}
                  >
                    <span className={styles.goalText}>
                      <span className={styles.rowName}>{g.goal.name}</span>
                      <span className={styles.goalDetail}>{g.goal.detail[0].toUpperCase() + g.goal.detail.slice(1)}</span>
                    </span>
                  </button>
                </td>
                <td className={styles.colViews}>{fmtInt(g.uniques)}</td>
                <td className={styles.colViews}>{fmtInt(g.total)}</td>
                <td className={styles.colViews}>{`${(g.conversion * 100).toFixed(2)}%`}</td>
                <td className={styles.colChange}>
                  <DeltaBadge delta={changeDelta(g.change)} compact />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
