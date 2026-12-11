import { useState, type RefObject } from "react";
import { Button, IconButton } from "../../button/button";
import { AnimatedCounter } from "../../lib/animated-counter";
import { Spark } from "./chart";
import { Icon } from "./icons";
import { addDays, changeDelta, dayLabel, DIMS, fmtDuration, fmtInt, fmtPct1, type BreakdownRow, type Dim, type Filter, type Goal, type MetricsData, type Related } from "./model";
import { DeltaBadge, RowMarker } from "./parts";
import styles from "./metrics-dashboard.module.css";

/** What the panel shows: a breakdown row or a goal. */
export type DetailTarget = { kind: "row"; dim: Dim; row: BreakdownRow } | { kind: "goal"; goal: Goal };

interface Props {
  target: DetailTarget;
  /** Changes with the target, so the body fades to the new one. */
  detailKey: string;
  data: MetricsData;
  closing: boolean;
  reduced: boolean;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onAddFilter: (filter: Filter) => void;
}

/** A floating panel over the page with one row's trend, figures, a related breakdown and actions. */
export function DetailPanel({ target, detailKey, data, closing, reduced, closeRef, onClose, onAddFilter }: Props) {
  const [said, setSaid] = useState("");
  const n = data.metrics.visitors.daily.length;
  const axis = [dayLabel(data.from), dayLabel(addDays(data.from, Math.max(0, n - 1)))];
  const visitors = data.metrics.visitors.total;
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* Clipboard access can be refused; the announcement still confirms the attempt. */
    }
    setSaid("Copied");
    window.setTimeout(() => setSaid(""), 2000);
  };

  let title: { code?: string; label: string };
  let sub: string;
  let value: number;
  let unit: string;
  let change: number;
  let spark: number[] | undefined;
  let sparkLabel: string;
  let stats: [string, string][];
  let related: Related | undefined;
  let actions: { label: string; icon: "listFilter" | "copy"; primary?: boolean; run: () => void }[];

  if (target.kind === "goal") {
    const g = target.goal;
    title = { label: g.name };
    sub = `Goal, ${g.detail}`;
    value = g.uniques;
    unit = "uniques";
    change = g.change;
    spark = g.daily;
    sparkLabel = `Daily uniques for ${g.name}`;
    stats = [
      ["Total events", fmtInt(g.total)],
      ["Conversion", `${((visitors ? g.uniques / visitors : 0) * 100).toFixed(2)}%`],
      ["Per visitor", (g.uniques ? g.total / g.uniques : 0).toFixed(1)],
      ["Event name", g.event],
    ];
    related = g.related;
    actions = [{ label: "Copy event name", icon: "copy", run: () => copy(g.event) }];
  } else {
    const { dim, row } = target;
    title = { code: row.code, label: row.label };
    sub = `${DIMS[dim].name}, ${fmtPct1((visitors ? row.visitors / visitors : 0) * 100)} of visitors`;
    value = row.visitors;
    unit = "visitors";
    change = row.change;
    spark = row.daily;
    sparkLabel = `Daily visitors for ${row.label}`;
    stats = [
      ["Page views", fmtInt(row.pageviews)],
      ["Bounce rate", fmtPct1(row.bounce)],
      ["Visit duration", fmtDuration(row.duration)],
      ["Signups", fmtInt(row.signups)],
    ];
    related = row.related;
    const url = row.url;
    actions = [
      { label: "Add filter", icon: "listFilter", primary: true, run: () => onAddFilter({ dim: dim === "entry" ? "page" : dim, id: row.id, label: row.label }) },
      ...(url ? [{ label: "Copy URL", icon: "copy" as const, run: () => copy(url) }] : []),
    ];
  }
  const relatedRows = related?.rows ?? [];
  const max = Math.max(...relatedRows.map((r) => r.value), 1);

  return (
    <aside className={styles.detail} aria-label={`Details for ${title.label}`} data-closing={closing ? "" : undefined}>
      <IconButton ref={closeRef} variant="ghost" size="sm" className={styles.detailClose} aria-label="Close details" onClick={onClose}>
        <Icon name="x" size={16} />
      </IconButton>
      <div key={detailKey} className={styles.detailBody}>
        <div className={styles.detailScroll}>
          <h3 className={styles.detailTitle}>
            {title.code && <span className={styles.code}>{title.code}</span>}
            <span>{title.label}</span>
          </h3>
          <p className={styles.detailSub}>{sub}</p>
          <div className={styles.detailFigure}>
            <span className={styles.detailValue}>
              <AnimatedCounter value={fmtInt(value)} reduced={reduced} />
            </span>
            <span className={styles.detailUnit}>{unit}</span>
            <DeltaBadge delta={changeDelta(change)} />
          </div>
          {spark && spark.length > 1 && (
            <>
              <Spark values={spark} label={sparkLabel} />
              <div className={styles.sparkAxis} aria-hidden="true">
                <span>{axis[0]}</span>
                <span>{axis[1]}</span>
              </div>
            </>
          )}
          <dl className={styles.stats}>
            {stats.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {related && relatedRows.length > 0 && (
            <>
              <h4 className={styles.detailListTitle}>{DIMS[related.dim].top}</h4>
              <ul className={styles.detailList}>
                {relatedRows.map((r) => (
                  <li key={r.id}>
                    <span className={styles.bar} style={{ transform: `scaleX(${Number((r.value / max).toFixed(4))})` }} aria-hidden="true" />
                    {related.dim === "source" && <RowMarker dim="source" id={r.id} />}
                    <span className={styles.rowName}>{r.label}</span>
                    <span className={styles.rowValue}>{fmtInt(r.value)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <div className={styles.detailActions}>
        {actions.map((a) => (
          <Button key={a.label} variant={a.primary ? "primary" : "secondary"} size="sm" className={styles.detailButton} onClick={a.run}>
            <Icon name={a.icon} size={16} />
            {a.icon === "copy" && said ? "Copied" : a.label}
          </Button>
        ))}
        <span className={styles.srOnly} aria-live="polite">
          {said}
        </span>
      </div>
    </aside>
  );
}
