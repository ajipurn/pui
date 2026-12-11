import { useEffect, useRef, useState, type ReactNode } from "react";
import { SegmentedControl } from "../../segmented-control/segmented-control";
import { Drilldown } from "./drilldown";
import { changeOf, hasDrilldown } from "./eval-math";
import { Mini } from "./grid";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon } from "./icons";
import { useAutoHeight, useCollapse } from "./motion";
import type { Status } from "./summary";
import type { EvalCase, EvalCaseResult, EvalFilter, EvalSuiteData, EvalTriage, IssueTracker, TriageAction } from "./types";
import styles from "./eval-suite.module.css";

export const FILTERS: { value: EvalFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" },
];

/** Rows shown before Show more. */
export const PAGE = 8;

/** Mounts its children when it opens, springs their height open, and unmounts them once closed again. */
function Reveal({ open, children, ...rest }: { open: boolean; children: ReactNode; id: string; role: string; "aria-labelledby": string; className: string }) {
  const [mounted, setMounted] = useState(open);
  const kept = useRef(children);
  if (open) kept.current = children;
  if (open && !mounted) setMounted(true);
  return mounted ? (
    <RevealBody open={open} onClosed={() => setMounted(false)} {...rest}>
      {kept.current}
    </RevealBody>
  ) : null;
}

function RevealBody({ open, onClosed, children, ...rest }: { open: boolean; onClosed: () => void; children: ReactNode } & Record<string, unknown>) {
  const ref = useCollapse<HTMLDivElement>(open, { appear: true, onClosed });
  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}

/** A list row that springs open when it appears mid run; rows present when the list renders just show. */
function Item({ appear, open, children }: { appear: boolean; open: boolean; children: ReactNode }) {
  const ref = useCollapse<HTMLLIElement>(true, { appear });
  return (
    <li ref={ref} className={styles.item} data-open={open || undefined}>
      {children}
    </li>
  );
}

interface CasesProps {
  uid: string;
  suite: EvalSuiteData;
  status: Status;
  filter: EvalFilter;
  onFilter: (f: EvalFilter) => void;
  counts: Record<EvalFilter, number>;
  ids: string[];
  results: ReadonlyMap<string, EvalCaseResult>;
  open: ReadonlySet<string>;
  onToggle: (id: string) => void;
  expanded: boolean;
  onExpanded: (v: boolean) => void;
  triage: Record<string, EvalTriage>;
  /** Triage actions waiting on the app, by case id. */
  busy: ReadonlyMap<string, TriageAction>;
  onTriage?: (id: string, action: TriageAction) => void;
  onUndo?: (id: string) => void;
  tracker?: IssueTracker;
  /** Regressions triaged so far, shown on the Regressions filter once the run is done. */
  triaged: number;
}

export function Cases(props: CasesProps) {
  const { uid, suite, status, filter, onFilter, counts, ids, results, open, onToggle, expanded, onExpanded, triage, busy, onTriage, onUndo, tracker, triaged } = props;
  const listId = `${uid}-list`;
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useAutoHeight(outer, inner);

  const byId = new Map(suite.cases.map((c) => [c.id, c]));
  const shown = expanded ? ids : ids.slice(0, PAGE);
  const ran = status !== "idle";

  // Rows that mount after the list first rendered (results arriving) spring in; a filter change re-renders at rest.
  const fresh = useRef(true);
  const lastFilter = useRef(filter);
  if (lastFilter.current !== filter) {
    lastFilter.current = filter;
    fresh.current = true;
  }
  useEffect(() => {
    fresh.current = false;
  });

  const empty = !ran && filter !== "all" ? `Run the suite to compare every case with ${suite.baseline.version}.` : "None so far.";

  return (
    <div className={styles.cases}>
      <div className={styles.casesBar}>
        <SegmentedControl
          label="Filter cases"
          size="sm"
          className={styles.seg}
          options={FILTERS.map((f) => ({ ...f, accessory: counts[f.value] > 0 ? <span className={styles.segCount}>{counts[f.value]}</span> : undefined }))}
          value={filter}
          onValueChange={(value) => onFilter(value as EvalFilter)}
        />
        {status === "done" && filter === "regressions" && counts.regressions > 0 && (
          <span className={styles.casesNote}>
            {triaged} of {counts.regressions} triaged
          </span>
        )}
      </div>
      <div ref={outer} className={styles.autoHeight}>
        <div ref={inner}>
          <div id={listId}>
            {shown.length === 0 ? (
              <p key={`${filter}-${ran}`} className={styles.empty}>
                {empty}
              </p>
            ) : (
              <ul key={filter} className={styles.list}>
                {shown.map((id) => {
                  const c = byId.get(id)!;
                  return (
                    <Item key={id} appear={!fresh.current && status === "running"} open={open.has(id)}>
                      <Row
                        uid={uid}
                        suite={suite}
                        evalCase={c}
                        result={results.get(id)}
                        open={open.has(id)}
                        onToggle={() => onToggle(id)}
                        triage={triage[id]}
                        busy={busy.get(id)}
                        onTriage={onTriage && ((a) => onTriage(id, a))}
                        onUndo={onUndo && (() => onUndo(id))}
                        tracker={tracker}
                      />
                    </Item>
                  );
                })}
              </ul>
            )}
            {ids.length > PAGE && (
              <button type="button" className={styles.more} aria-controls={listId} onClick={() => onExpanded(!expanded)}>
                {expanded ? "Show fewer" : `Show ${ids.length - PAGE} more`}
                <ChevronDownIcon className={styles.moreIcon} data-flip={expanded || undefined} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface RowProps {
  uid: string;
  suite: EvalSuiteData;
  evalCase: EvalCase;
  result?: EvalCaseResult;
  open: boolean;
  onToggle: () => void;
  triage?: EvalTriage;
  busy?: TriageAction;
  onTriage?: (action: TriageAction) => void;
  onUndo?: () => void;
  tracker?: IssueTracker;
}

function Row({ uid, suite, evalCase: c, result: r, open, onToggle, triage, busy, onTriage, onUndo, tracker }: RowProps) {
  const id = `${uid}-row-${c.id}`;
  const change = changeOf(c, r);
  const tag = triage?.kind === "expected" ? "Expected" : triage?.kind === "issue" ? triage.key : null;
  const hidden =
    `. ${c.category}. ${suite.baseline.version} ${c.baseline}, ${suite.candidate.version} ${r ? r.outcome : "not run"}` +
    (change === "same" ? "" : `, ${change}`) +
    (triage?.kind === "expected" ? ". Marked as expected" : triage?.kind === "issue" ? `. Issue ${triage.key}` : "");
  const body = (
    <>
      <span className={styles.trans} aria-hidden="true">
        <Mini outcome={c.baseline} />
        <ArrowRightIcon className={styles.transArrow} />
        <Mini outcome={r?.outcome} strong={change === "regression"} />
      </span>
      <span className={styles.rowTitle}>
        {c.title}
        <span className={styles.srOnly}>{hidden}</span>
      </span>
      {tag && (
        <span className={styles.rowTag} aria-hidden="true">
          {triage?.kind === "issue" && tracker?.mark ? <span className={styles.trackerMark}>{tracker.mark}</span> : <CheckIcon />}
          <span className={styles.rowTagText}>{tag}</span>
        </span>
      )}
      <span className={styles.rowCategory} aria-hidden="true">
        {c.category}
      </span>
    </>
  );
  if (!hasDrilldown(c))
    return (
      <div id={id} className={styles.rowStatic}>
        {body}
        <span className={styles.chevronSpace} aria-hidden="true" />
      </div>
    );
  return (
    <>
      <button type="button" id={id} className={styles.rowButton} aria-expanded={open} aria-controls={`${id}-panel`} onClick={onToggle}>
        {body}
        <ChevronDownIcon className={styles.chevron} />
      </button>
      <Reveal open={open} id={`${id}-panel`} role="region" aria-labelledby={id} className={styles.detailWrap}>
        <Drilldown suite={suite} evalCase={c} result={r} triage={triage} busy={busy} onTriage={onTriage} onUndo={onUndo} tracker={tracker} />
      </Reveal>
    </>
  );
}
