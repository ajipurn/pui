import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { AlertIcon, ArrowLeftIcon, CheckIcon, WandIcon, XIcon } from "./icons";
import { EASE, SPRING, enter, prefersReduced, usePresence } from "./motion";
import { checkCell, type CellIssue, type ImportTarget, type ParsedFile } from "./model";
import { Roll } from "./roll";
import styles from "./import-wizard.module.css";

/** Auto fix applies one cell every 90 ms so the counts roll down in a cascade. */
const FIX_EVERY = 90;
/** A fixed cell glows this long. */
const GLOW_MS = 1000;
/** Rows that turned clean wait this long after the last change, then slide out one after another. */
const SETTLE_MS = 550;
const STAGGER_MS = 75;
const EXIT_MS = 260;

interface Column {
  col: number;
  target: ImportTarget;
}

const cellKey = (row: number, col: number) => `${row}:${col}`;

interface ReviewStepProps {
  file: ParsedFile;
  values: string[][];
  mapping: (string | null)[];
  targets: ImportTarget[];
  skipped: ReadonlySet<number>;
  noun: [string, string];
  onEdit: (row: number, col: number, value: string) => void;
  onSkip: (row: number) => void;
  onBack: () => void;
  onImport: () => void;
}

export function ReviewStep({ values, mapping, targets, skipped, noun, onEdit, onSkip, onBack, onImport }: ReviewStepProps) {
  const columns = useMemo<Column[]>(
    () => mapping.flatMap((key, col) => {
      const target = targets.find((t) => t.key === key);
      return target ? [{ col, target }] : [];
    }),
    [mapping, targets],
  );
  // Validation runs over rows × mapped columns, once per change of values or mapping.
  const issues = useMemo(
    () => values.map((row) => new Map(columns.flatMap(({ col, target }) => {
      const issue = checkCell(target, row[col]);
      return issue ? [[col, issue] as const] : [];
    }))),
    [values, columns],
  );
  const live = values.map((_, r) => r).filter((r) => !skipped.has(r));
  const issueRows = live.filter((r) => issues[r].size > 0);
  const ready = live.length - issueRows.length;
  const fixable = issueRows.flatMap((r) => [...issues[r]].filter(([, i]) => i.fix !== null).map(([col, i]) => ({ row: r, col, fix: i.fix! })));

  const [view, setView] = useState<"issues" | "all">("issues");
  const viewRef = useRef(view);
  viewRef.current = view;
  const [fixing, setFixing] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [glow, setGlow] = useState<ReadonlySet<string>>(new Set());
  const [linger, setLinger] = useState<ReadonlySet<number>>(new Set());
  const [gone, setGone] = useState<ReadonlySet<number>>(new Set());
  const timers = useRef<number[]>([]);
  const settle = useRef(0);
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    clearTimeout(settle.current);
  }, []);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  const shine = (key: string) => {
    setGlow((g) => new Set(g).add(key));
    later(GLOW_MS, () => setGlow((g) => {
      const next = new Set(g);
      next.delete(key);
      return next;
    }));
  };

  // A row that turns clean stays in the issues view, marked, until the edits settle; then it slides out.
  // Derived during render so the row never leaves the table for a frame.
  const [prevIssueRows, setPrevIssueRows] = useState(issueRows);
  if (prevIssueRows.join() !== issueRows.join()) {
    const cleaned = prevIssueRows.filter((r) => !issueRows.includes(r) && !skipped.has(r));
    if (cleaned.length) setLinger((l) => new Set([...l, ...cleaned]));
    setPrevIssueRows(issueRows);
  }
  useEffect(() => {
    clearTimeout(settle.current);
    if (!linger.size) return;
    settle.current = window.setTimeout(() => {
      const rows = [...linger].sort((a, b) => a - b);
      if (viewRef.current === "all") {
        setLinger(new Set());
        return;
      }
      const stagger = prefersReduced() ? 0 : STAGGER_MS;
      rows.forEach((r, k) => later(k * stagger, () => setGone((g) => new Set(g).add(r))));
      later((rows.length - 1) * stagger + (prefersReduced() ? 0 : EXIT_MS), () => {
        setLinger((l) => new Set([...l].filter((r) => !rows.includes(r))));
        setGone((g) => new Set([...g].filter((r) => !rows.includes(r))));
      });
    }, SETTLE_MS);
  }, [linger, values]); // eslint-disable-line react-hooks/exhaustive-deps

  const skip = (r: number) => {
    onSkip(r);
    setGone((g) => new Set(g).add(r));
    later(prefersReduced() ? 0 : EXIT_MS, () => {
      setGone((g) => {
        const next = new Set(g);
        next.delete(r);
        return next;
      });
    });
  };

  const fixAll = () => {
    if (fixing) return;
    const step = prefersReduced() ? 0 : FIX_EVERY;
    setFixing(true);
    later(fixable.length * step, () => setFixing(false));
    fixable.forEach(({ row, col, fix }, k) =>
      later(k * step, () => {
        onEdit(row, col, fix);
        shine(cellKey(row, col));
      }),
    );
  };

  const commit = (row: number, col: number, value: string) => {
    setEditing(null);
    if (value === values[row][col]) return;
    const before = issues[row].get(col);
    onEdit(row, col, value);
    const target = columns.find((c) => c.col === col)?.target;
    if (before && !checkCell(target, value)) shine(cellKey(row, col));
  };

  const shown = (view === "issues" ? [...new Set([...issueRows, ...linger, ...gone])] : [...new Set([...live, ...gone])]).sort((a, b) => a - b);

  const tbody = useRef<HTMLTableSectionElement>(null);
  useRowMotion(tbody, gone);

  const fixRef = useRef<HTMLButtonElement>(null);
  const lastFixCount = useRef(fixable.length);
  if (fixable.length) lastFixCount.current = fixable.length;
  const showFix = usePresence(fixable.length > 0, fixRef, { from: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, to: { opacity: 0, filter: "blur(3px)", transform: "scale(0.96)" }, duration: 340, easing: EASE });

  const issueCount = issueRows.length;
  return (
    <div className={styles.step}>
      <div className={styles.stepHead}>
        <h2>Review</h2>
        <p aria-live="polite">
          {issueCount === 0 ? (
            <>
              <CheckIcon size={14} className={styles.okIcon} /> All <Roll value={ready} /> rows are ready
            </>
          ) : (
            <>
              <Roll value={issueCount} /> {issueCount === 1 ? "row needs" : "rows need"} attention · <Roll value={ready} /> ready
            </>
          )}
        </p>
      </div>
      <div className={styles.reviewBar}>
        <Filter view={view} onView={setView} issues={issueRows.reduce((n, r) => n + issues[r].size, 0)} all={live.length} />
        {showFix && (
          <button ref={fixRef} type="button" className={styles.fixButton} onClick={fixAll} disabled={fixing || fixable.length === 0}>
            <WandIcon /> Fix <Roll value={lastFixCount.current} /> formatting {lastFixCount.current === 1 ? "issue" : "issues"}
          </button>
        )}
      </div>
      <div className={styles.tableScroll} role="region" aria-label="Rows to review" tabIndex={0}>
        <table className={`${styles.table} ${styles.reviewTable}`}>
          <thead>
            <tr>
              <th scope="col" className={styles.rowNum}>
                Row
              </th>
              {columns.map(({ col, target }) => (
                <th key={col} scope="col">
                  {target.label}
                </th>
              ))}
              <th scope="col">
                <span className={styles.srOnly}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody ref={tbody}>
            {shown.map((r) => {
              const line = r + 2;
              const clean = issues[r].size === 0 && !skipped.has(r);
              return (
                <tr key={r} data-row={r} data-clean={(view === "issues" && clean) || undefined}>
                  <td className={styles.rowNum}>{line}</td>
                  {columns.map(({ col, target }) => (
                    <Cell
                      key={col}
                      label={target.label}
                      line={line}
                      value={values[r][col]}
                      issue={issues[r].get(col) ?? null}
                      glowing={glow.has(cellKey(r, col))}
                      editing={editing === cellKey(r, col)}
                      onStart={() => setEditing(cellKey(r, col))}
                      onCommit={(v) => commit(r, col, v)}
                      onCancel={() => setEditing(null)}
                    />
                  ))}
                  <td className={styles.rowActions}>
                    <button type="button" className={styles.icon} aria-label={`Skip row ${line}`} title="Skip row" onClick={() => skip(r)}>
                      <XIcon size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {view === "issues" && shown.length === 0 && (
          <p className={styles.clean}>
            <CheckIcon size={15} /> Nothing left to fix
          </p>
        )}
      </div>
      <div className={styles.foot}>
        <button type="button" className={styles.ghost} onClick={onBack}>
          <ArrowLeftIcon /> Back
        </button>
        <button type="button" className={styles.primary} disabled={ready === 0} onClick={onImport}>
          <span className={styles.buttonText}>
            Import <Roll value={ready} /> {ready === 1 ? noun[0] : noun[1]}
            {issueCount > 0 && (
              <span className={styles.skipNote}>
                {" "}
                · skip <Roll value={issueCount} />
              </span>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}

/** Issues or all rows; the pill slides to the chosen option. */
function Filter({ view, onView, issues, all }: { view: "issues" | "all"; onView: (v: "issues" | "all") => void; issues: number; all: number }) {
  const pill = useRef<HTMLSpanElement>(null);
  const last = useRef<DOMRect | null>(null);
  useLayoutEffect(() => {
    const el = pill.current;
    if (!el) return;
    const now = el.getBoundingClientRect();
    const prev = last.current;
    if (prev && Math.abs(prev.left - now.left) > 0.5) {
      enter(el, { transformOrigin: "0 0", transform: `translateX(${prev.left - now.left}px) scaleX(${prev.width / now.width})` });
    }
    last.current = now;
  }, [view]);
  const option = (v: "issues" | "all", label: string, n: number) => (
    <button type="button" role="radio" aria-checked={view === v} className={styles.filterOption} onClick={() => onView(v)}>
      {view === v && <span ref={pill} className={styles.filterPill} />}
      <span className={styles.filterLabel}>
        {label} <Roll value={n} />
      </span>
    </button>
  );
  return (
    <div className={styles.filter} role="radiogroup" aria-label="Rows">
      {option("issues", "Issues", issues)}
      {option("all", "All rows", all)}
    </div>
  );
}

interface CellProps {
  label: string;
  line: number;
  value: string;
  issue: CellIssue | null;
  glowing: boolean;
  editing: boolean;
  onStart: () => void;
  onCommit: (value: string) => void;
  onCancel: () => void;
}

/** A review cell: a button that names the field, row and any error; Enter or Space turns it into an input. */
function Cell({ label, line, value, issue, glowing, editing, onStart, onCommit, onCancel }: CellProps) {
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const done = useRef(false);
  const refocus = useRef(false);
  useLayoutEffect(() => {
    if (editing) {
      done.current = false;
      const el = input.current;
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
    } else if (refocus.current) {
      refocus.current = false;
      button.current?.focus({ preventScroll: true });
    }
  }, [editing]);

  const finish = (save: boolean) => {
    if (done.current) return;
    done.current = true;
    refocus.current = document.activeElement === input.current;
    if (save) onCommit(input.current?.value ?? value);
    else onCancel();
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      finish(true);
    } else if (e.key === "Escape") {
      e.preventDefault();
      finish(false);
    }
  };

  return (
    <td className={styles.cell} data-issue={issue ? "" : undefined} data-fixed={(glowing && !issue) || undefined}>
      {editing ? (
        <input ref={input} className={styles.cellInput} aria-label={`${label}, row ${line}`} defaultValue={value} onKeyDown={onKey} onBlur={() => finish(true)} />
      ) : (
        <button ref={button} type="button" className={styles.cellButton} aria-label={`Edit ${label}, row ${line}${issue ? `, ${issue.message}` : ""}`} onClick={onStart}>
          {issue ? <AlertIcon className={styles.cellIcon} /> : glowing ? <CheckIcon className={styles.cellOk} /> : null}
          <span className={styles.cellValue}>{value.trim() ? value : <span className={styles.empty}>Empty</span>}</span>
          {issue && <span className={styles.cellMessage}>{issue.message}</span>}
        </button>
      )}
    </td>
  );
}

/**
 * Rows glide to their new places when others leave, grow or shrink, rows that appear fade in, and rows in
 * `gone` slide out to the right.
 */
function useRowMotion(tbody: RefObject<HTMLTableSectionElement | null>, gone: ReadonlySet<number>) {
  const tops = useRef(new Map<string, number>());
  const exiting = useRef(new Set<string>());
  useLayoutEffect(() => {
    const body = tbody.current;
    if (!body) return;
    const next = new Map<string, number>();
    const first = tops.current.size === 0;
    for (const tr of body.querySelectorAll<HTMLTableRowElement>("tr[data-row]")) {
      const key = tr.dataset.row!;
      const top = tr.offsetTop;
      next.set(key, top);
      if (gone.has(Number(key))) {
        if (!exiting.current.has(key) && !prefersReduced()) {
          exiting.current.add(key);
          tr.animate([{ transform: "translateX(24px)", opacity: 0 }], { duration: EXIT_MS, easing: "cubic-bezier(0.33, 1, 0.68, 1)", fill: "forwards" });
        }
        continue;
      }
      exiting.current.delete(key);
      const before = tops.current.get(key);
      if (before === undefined) {
        if (!first) enter(tr, { opacity: 0 }, { duration: 260, easing: EASE });
        continue;
      }
      const shift = new DOMMatrixReadOnly(getComputedStyle(tr).transform).m42;
      const dy = before - top + shift;
      if (Math.abs(dy) < 0.5) continue;
      for (const a of tr.getAnimations()) a.cancel();
      if (!prefersReduced()) tr.animate([{ transform: `translate3d(0, ${dy}px, 0)` }, { transform: "none" }], { duration: 440, easing: SPRING });
    }
    for (const key of exiting.current) if (!next.has(key)) exiting.current.delete(key);
    tops.current = next;
  });
}
