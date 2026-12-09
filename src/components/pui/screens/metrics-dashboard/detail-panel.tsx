import { useState, type RefObject } from "react";
import { AnimatedCounter } from "./animated-counter";
import { Spark } from "./chart";
import { Icon } from "./icons";
import type { Dim, Site } from "./metrics-dashboard-data";
import { DIMS, RELATED, changeDelta, dayLabel, findRow, fmtDuration, fmtInt, fmtPct1, goalsFor, rowsFor, type Filter, type Slice } from "./model";
import { DeltaBadge, RowMarker } from "./parts";
import styles from "./metrics-dashboard.module.css";

interface Props {
  site: Site;
  slice: Slice;
  filters: Filter[];
  detailKey: string;
  closing: boolean;
  reduced: boolean;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onAddFilter: (dim: Dim, id: string) => void;
}

interface Related {
  key: string;
  dim: Dim;
  id: string;
  label: string;
  code?: string;
  value: number;
}

/** A floating panel over the page with one row's trend, figures, a related breakdown and actions. */
export function DetailPanel({ site, slice, filters, detailKey, closing, reduced, closeRef, onClose, onAddFilter }: Props) {
  const [said, setSaid] = useState("");
  const [prefix, id] = [detailKey.slice(0, detailKey.indexOf(":")), detailKey.slice(detailKey.indexOf(":") + 1)];
  const span = slice.span;
  const axis = [dayLabel(span.a), dayLabel(span.b)];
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
  let spark: number[];
  let sparkLabel: string;
  let stats: [string, string][];
  let listTitle: string;
  let related: Related[];
  let actions: { label: string; icon: "listFilter" | "copy"; primary?: boolean; run: () => void }[];

  if (prefix === "goal") {
    const g = goalsFor(slice).find((x) => x.goal.id === id)!;
    title = { label: g.goal.name };
    sub = `Goal, ${g.goal.detail}`;
    value = g.uniques;
    unit = "uniques";
    change = g.change;
    spark = slice.cur[g.goal.basis === "signups" ? 2 : 0].map((v) => v * g.goal.factor);
    sparkLabel = `Daily uniques for ${g.goal.name}`;
    stats = [
      ["Total events", fmtInt(g.total)],
      ["Conversion", `${(g.conversion * 100).toFixed(2)}%`],
      ["Per visitor", g.goal.perVisitor.toFixed(1)],
      ["Event name", g.goal.event],
    ];
    listTitle = "Top sources";
    related = rowsFor(site, "source", slice, filters)
      .sort((a, b) => b.signups - a.signups)
      .slice(0, 5)
      .map((r) => ({ key: r.key, dim: "source" as Dim, id: r.row.id, label: r.row.label, value: r.signups * g.goal.factor }));
    actions = [{ label: "Copy event name", icon: "copy", run: () => copy(g.goal.event) }];
  } else {
    const dim = prefix as Dim;
    const fig = rowsFor(site, dim, slice, filters).find((r) => r.row.id === id) ?? rowsFor(site, dim, slice, []).find((r) => r.row.id === id)!;
    const rel = RELATED[dim];
    title = { code: fig.row.code, label: fig.row.label };
    sub = `${DIMS[dim].name}, ${fmtPct1(fig.share * 100)} of visitors`;
    value = fig.visitors;
    unit = "visitors";
    change = fig.change;
    spark = slice.cur[0].map((v) => v * fig.share);
    sparkLabel = `Daily visitors for ${fig.row.label}`;
    stats = [
      ["Page views", fmtInt(fig.pageviews)],
      ["Bounce rate", fmtPct1(fig.bounce)],
      ["Visit duration", fmtDuration(fig.duration)],
      ["Signups", fmtInt(fig.signups)],
    ];
    listTitle = rel.title;
    related = (fig.row.rel ?? []).flatMap(([rid, share]) => {
      const r = findRow(site, rel.dim, rid);
      return r ? [{ key: `${rel.dim}:${rid}`, dim: rel.dim, id: rid, label: r.label, code: r.code, value: fig.visitors * share }] : [];
    });
    const isPage = dim === "page" || dim === "entry";
    actions = [
      { label: "Add filter", icon: "listFilter", primary: true, run: () => onAddFilter(dim === "entry" ? "page" : dim, fig.row.id) },
      ...(isPage ? [{ label: "Copy URL", icon: "copy" as const, run: () => copy(`https://${site.name}${fig.row.id}`) }] : []),
    ];
  }
  const max = Math.max(...related.map((r) => r.value), 1);

  return (
    <aside className={styles.detail} aria-label={`Details for ${title.label}`} data-closing={closing ? "" : undefined}>
      <button ref={closeRef} type="button" className={`${styles.button} ${styles.ghost} ${styles.iconOnly} ${styles.detailClose}`} aria-label="Close details" onClick={onClose}>
        <Icon name="x" size={16} />
      </button>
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
          <Spark values={spark} label={sparkLabel} />
          <div className={styles.sparkAxis} aria-hidden="true">
            <span>{axis[0]}</span>
            <span>{axis[1]}</span>
          </div>
          <dl className={styles.stats}>
            {stats.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h4 className={styles.detailListTitle}>{listTitle}</h4>
          <ul className={styles.detailList}>
            {related.map((r) => (
              <li key={r.key}>
                <span className={styles.bar} style={{ transform: `scaleX(${Number((r.value / max).toFixed(4))})` }} aria-hidden="true" />
                {r.dim === "source" && <RowMarker dim={r.dim} id={r.id} />}
                <span className={styles.rowName}>{r.label}</span>
                <span className={styles.rowValue}>{fmtInt(r.value)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.detailActions}>
        {actions.map((a) => (
          <button key={a.label} type="button" className={`${styles.button} ${a.primary ? styles.primary : styles.secondary} ${styles.detailButton}`} onClick={a.run}>
            <Icon name={a.icon} size={16} />
            {a.icon === "copy" ? (
              <span className={styles.swapLabel} data-swapped={said ? "" : undefined}>
                <span aria-hidden={said ? "true" : undefined}>{a.label}</span>
                <span aria-hidden={said ? undefined : "true"}>Copied</span>
              </span>
            ) : (
              a.label
            )}
          </button>
        ))}
        <span className={styles.srOnly} aria-live="polite">
          {said}
        </span>
      </div>
    </aside>
  );
}
