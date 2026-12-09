import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CopyButton, Swap, TextShimmer } from "./bits";
import { Switch } from "./controls";
import { ArrowDownIcon, ArrowUpIcon, CornerDownLeftIcon, KindIcon, SearchIcon, XIcon } from "./icons";
import { SNAPPY, Spring, Ticker, slideHeight, springTo } from "./motion";
import { highlight, queryTerms } from "./retriever";
import type { RetrievalSettings, RetrievedChunk, SourceKind } from "./types";
import s from "./knowledge-base.module.css";

export interface SourceInfo {
  name: string;
  kind: SourceKind;
}

interface Done {
  kind: "done";
  query: string;
  candidates: RetrievedChunk[];
  ms: number;
  /** The index version the search ran against; a newer index offers "Run again". */
  version: string;
}

type Status = { kind: "idle" } | { kind: "searching"; query: string } | Done | { kind: "error"; query: string; message: string };

const RERANK_MS = 440;

interface RetrievalOptions {
  settings: RetrievalSettings;
  run: (query: string, settings: RetrievalSettings) => Promise<RetrievedChunk[]> | RetrievedChunk[];
  /** True for the built-in retriever, which simulates network latency. */
  simulated: boolean;
  indexVersion: string;
  announce: (message: string) => void;
  reduced: boolean;
}

/** The test bench's state: the query, the last search and whether its results show in reranker order. */
export function useRetrieval({ settings, run, simulated, indexVersion, announce, reduced }: RetrievalOptions) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [reranked, setReranked] = useState(settings.rerank);
  const [reranking, setReranking] = useState(false);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const ticket = useRef(0);
  const latest = useRef({ settings, run, simulated, indexVersion });
  latest.current = { settings, run, simulated, indexVersion };

  const search = useCallback(
    async (q: string) => {
      const text = q.trim();
      if (!text) return;
      const id = ++ticket.current;
      const { settings: at, run: runQuery, simulated: sim, indexVersion: version } = latest.current;
      setStatus({ kind: "searching", query: text });
      setOpen(new Set());
      setReranking(false);
      const t0 = performance.now();
      try {
        const wait = sim ? 350 + Math.round(Math.random() * 300) : 0;
        if (wait) await new Promise((r) => setTimeout(r, wait));
        const candidates = await runQuery(text, at);
        if (id !== ticket.current) return;
        const ms = Math.round(performance.now() - t0);
        setReranked(latest.current.settings.rerank);
        setStatus({ kind: "done", query: text, candidates, ms, version });
        const shown = Math.min(candidates.length, latest.current.settings.topK);
        announce(shown ? `${shown} ${shown === 1 ? "chunk" : "chunks"} retrieved in ${ms} milliseconds.` : "No chunks matched.");
      } catch (e) {
        if (id !== ticket.current) return;
        const message = e instanceof Error ? e.message : "The retriever did not respond";
        setStatus({ kind: "error", query: text, message });
        announce(`Search failed: ${message}.`);
      }
    },
    [announce],
  );

  const reset = useCallback(() => {
    ticket.current++;
    setQuery("");
    setStatus({ kind: "idle" });
    setReranking(false);
    setOpen(new Set());
  }, []);

  // Rerank on: a short reranking state, then the reorder. Off: straight back to similarity order.
  const done = status.kind === "done" ? status : null;
  useEffect(() => {
    if (!done || !done.candidates.length) {
      setReranked(settings.rerank);
      return;
    }
    if (!settings.rerank) {
      setReranking(false);
      setReranked(false);
      return;
    }
    if (reranked) return;
    if (reduced) {
      setReranked(true);
      announce("Results reordered by the reranker.");
      return;
    }
    setReranking(true);
    const t = setTimeout(() => {
      setReranking(false);
      setReranked(true);
      announce("Results reordered by the reranker.");
    }, RERANK_MS);
    return () => clearTimeout(t);
  }, [settings.rerank]);

  // Hybrid search changes the scores, so the current query runs again.
  const hybrid = useRef(settings.hybrid);
  useEffect(() => {
    if (hybrid.current === settings.hybrid) return;
    hybrid.current = settings.hybrid;
    if (status.kind === "done" || status.kind === "error") search(status.query);
  }, [settings.hybrid]);

  const toggle = useCallback((id: string) => {
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { query, setQuery, status, reranked, reranking, open, toggle, search, reset, stale: !!done && done.version !== indexVersion };
}

export type Retrieval = ReturnType<typeof useRetrieval>;

/** A score bar and its two-decimal value, rolling to each new value on the snappy spring. */
function Score({ value, kind, reduced }: { value: number; kind: "similarity" | "relevance"; reduced: boolean }) {
  const fill = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const cancel = useRef<(() => void) | null>(null);
  const paint = (x: number) => {
    shown.current = x;
    if (fill.current) fill.current.style.transform = `scaleX(${Math.max(0, Math.min(1, x))})`;
    if (text.current) text.current.textContent = x.toFixed(2);
  };
  useLayoutEffect(() => {
    if (Math.abs(shown.current - value) < 1e-6) return;
    cancel.current?.();
    if (reduced) paint(value);
    else cancel.current = springTo(shown.current, value, SNAPPY, paint, () => paint(value));
  }, [value, reduced]);
  useEffect(() => () => cancel.current?.(), []);
  return (
    <span className={s.score} data-kind={kind}>
      <span className={s.scoreTrack} aria-hidden="true">
        <span ref={fill} className={s.scoreFill} style={{ transform: `scaleX(${shown.current})` }} />
      </span>
      <span className={s.scoreValue}>
        <span ref={text} className={s.tabular}>
          {shown.current.toFixed(2)}
        </span>
      </span>
    </span>
  );
}

const CLAMP_LINES = 2;

interface ResultProps {
  chunk: RetrievedChunk;
  rank: number;
  wasRank: number;
  reranked: boolean;
  source: SourceInfo | undefined;
  terms: Set<string>;
  open: boolean;
  onToggle: () => void;
  neighbourLocation: (pos: "before" | "after") => string | undefined;
  overlap: number;
  reduced: boolean;
}

function Result({ chunk, rank, wasRank, reranked, source, terms, open, onToggle, neighbourLocation, overlap, reduced }: ResultProps) {
  const bodyId = useId();
  const clip = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const [clipped, setClipped] = useState<{ full: number; short: number } | null>(null);
  const shownOpen = useRef(open);
  const heightAnim = useRef<(() => void) | null>(null);
  const score = reranked ? (chunk.relevance ?? 0) : chunk.similarity;
  const delta = reranked ? wasRank - rank : 0;
  const segments = useMemo(() => highlight(chunk.text, terms), [chunk.text, terms]);

  // Measure the excerpt's full and two-line heights; re-measure only when the width changes.
  useLayoutEffect(() => {
    const el = clip.current;
    const p = el?.firstElementChild as HTMLElement | null;
    if (!el || !p) return;
    let width = -1;
    const measure = () => {
      if (p.offsetWidth === width) return;
      width = p.offsetWidth;
      const line = parseFloat(getComputedStyle(p).lineHeight);
      const full = Math.ceil(p.getBoundingClientRect().height);
      const short = Math.min(full, Math.round(line * CLAMP_LINES));
      setClipped({ full, short });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    return () => ro.disconnect();
  }, [chunk.text]);

  // The context mounts when the result opens and unmounts once its close finishes.
  const [ctx, setCtx] = useState(open);
  if (open && !ctx) setCtx(true);

  useLayoutEffect(() => {
    const el = clip.current;
    if (!el || !clipped) return;
    const target = open ? clipped.full : clipped.short;
    const collapses = [before.current, after.current].filter((c): c is HTMLDivElement => !!c);
    heightAnim.current?.();
    if (shownOpen.current === open || reduced) {
      shownOpen.current = open;
      el.style.height = `${target}px`;
      for (const c of collapses) slideHeight(c, open, { reduced: true });
      if (!open) setCtx(false);
      return;
    }
    shownOpen.current = open;
    heightAnim.current = springTo(el.getBoundingClientRect().height, target, 16, (h) => (el.style.height = `${h}px`));
    collapses.forEach((c, k) => slideHeight(c, open, { reduced, onDone: !open && k === collapses.length - 1 ? () => setCtx(false) : undefined }));
  }, [open, clipped, reduced, ctx]);

  useEffect(() => () => heightAnim.current?.(), []);

  const name = source?.name ?? chunk.sourceId;
  const beforeLoc = neighbourLocation("before");
  const afterLoc = neighbourLocation("after");
  const rankChange = delta > 0 ? `Up ${delta}` : `Down ${-delta}`;

  return (
    <>
      <button type="button" className={s.resultHead} aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
        <Swap swapKey={String(rank)} className={s.rank}>
          {rank}
        </Swap>
        <span className={s.where}>
          {source && <KindIcon kind={source.kind} className={s.resultMark} />}
          <span className={s.whereName}>{name}</span>
          {chunk.location && <span className={s.whereLoc}>{chunk.location}</span>}
        </span>
        <span className={s.deltaSlot}>
          {delta !== 0 && (
            <span key={`${delta}`} className={s.delta} data-dir={delta > 0 ? "up" : "down"}>
              {delta > 0 ? <ArrowUpIcon /> : <ArrowDownIcon />}
              <span className={s.tabular}>{Math.abs(delta)}</span>
              <span className={s.srOnly}>
                {rankChange} after reranking, was {wasRank}
              </span>
            </span>
          )}
        </span>
        <Score value={score} kind={reranked ? "relevance" : "similarity"} reduced={reduced} />
        <span className={s.srOnly}>
          {reranked ? "Reranker score" : "Similarity"} {score.toFixed(2)}
        </span>
      </button>
      <div id={bodyId} className={s.resultBody}>
        {ctx && chunk.before !== undefined && (
          <div ref={before} className={s.collapse} style={reduced ? undefined : { height: 0, opacity: 0 }}>
            <div className={s.neighbour} data-pos="before">
              <span className={s.ctxLabel}>
                Previous chunk
                {beforeLoc && `, ${beforeLoc}`}
              </span>
              <p className={s.neighbourText}>{chunk.before}</p>
            </div>
          </div>
        )}
        <div className={s.focus}>
          <div ref={clip} className={s.excerptClip} data-clipped={(clipped && !open && clipped.full > clipped.short) || undefined}>
            <p className={s.excerpt}>
              {segments.map((seg, k) => (seg.hit ? <mark key={k} className={s.hit}>{seg.text}</mark> : <span key={k}>{seg.text}</span>))}
            </p>
          </div>
        </div>
        {ctx && (
          <div ref={after} className={s.collapse} style={reduced ? undefined : { height: 0, opacity: 0 }}>
            {chunk.after !== undefined && (
              <div className={s.neighbour} data-pos="after">
                <span className={s.ctxLabel}>
                  Next chunk
                  {afterLoc && `, ${afterLoc}`}
                </span>
                <p className={s.neighbourText}>{chunk.after}</p>
              </div>
            )}
            <div className={s.ctxFoot}>
              <span className={s.ctxMeta}>
                <span>
                  Similarity <span className={s.tabular}>{chunk.similarity.toFixed(2)}</span>
                </span>
                {chunk.relevance !== undefined && (
                  <>
                    <span className={s.dot} aria-hidden="true" />
                    <span>
                      Reranker <span className={s.tabular}>{chunk.relevance.toFixed(2)}</span>
                    </span>
                  </>
                )}
                <span className={s.dot} aria-hidden="true" />
                <span>{overlap} token overlap</span>
              </span>
              <CopyButton text={chunk.text} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

interface Row {
  chunk: RetrievedChunk;
  rank: number;
  wasRank: number;
  leaving: boolean;
}

/** The pause between a reorder and the move, while rows that fell below the cut fade out. */
const MOVE_DELAY_MS = 120;
/** The reorder spring: critically damped, settling in about 0.4s. */
const MOVE_OMEGA = 17;

/**
 * The ranked results. On a reorder, rows that fell below the cut fade out where they stood; then the others
 * spring from where they were to their new places (FLIP) while rows pulled up from below fade in. `busy` dims
 * the list during the short reranking state.
 */
function ResultList({ rows, busy, render, reduced }: { rows: Row[]; busy: boolean; render: (row: Row) => ReactNode; reduced: boolean }) {
  const list = useRef<HTMLUListElement>(null);
  const tops = useRef(new Map<string, number>());
  const springs = useRef(new Map<string, { spring: Spring; ticker: Ticker; timer: number }>());
  /** Where rows that just left the list last stood, so they fade out in place. */
  const gone = useRef(new Map<string, number>());
  /** Rows that just joined the list, kept marked until their fade-in is over. */
  const entering = useRef(new Set<string>());
  const known = tops.current;

  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const next = new Map<string, number>();
    for (const li of [...ul.children] as HTMLElement[]) {
      const id = li.dataset.id!;
      if (li.dataset.leaving) {
        const kept = tops.current.get(id);
        if (kept !== undefined) next.set(id, kept);
        continue;
      }
      const top = li.offsetTop;
      next.set(id, top);
      const prev = tops.current.get(id);
      if (prev === undefined || prev === top || reduced) continue;
      let m = springs.current.get(id);
      if (!m) {
        const spring = new Spring(0, MOVE_OMEGA, 0.3);
        const ticker = new Ticker((dt) => {
          spring.step(dt);
          const el = ul.querySelector<HTMLElement>(`:scope > [data-id="${CSS.escape(id)}"]`);
          if (el) el.style.transform = spring.resting ? "" : `translateY(${spring.x}px)`;
          return !spring.resting;
        });
        m = { spring, ticker, timer: 0 };
        springs.current.set(id, m);
      }
      const motion = m;
      motion.ticker.stop();
      clearTimeout(motion.timer);
      motion.spring.snap(motion.spring.x + prev - top);
      motion.spring.target = 0;
      li.style.transform = `translateY(${motion.spring.x}px)`;
      motion.timer = window.setTimeout(() => motion.ticker.kick(), MOVE_DELAY_MS);
    }
    for (const [id, top] of tops.current) if (!next.has(id)) gone.current.set(id, top);
    if (tops.current.size) {
      for (const id of next.keys()) {
        if (tops.current.has(id) || gone.current.has(id) || entering.current.has(id)) continue;
        entering.current.add(id);
        window.setTimeout(() => entering.current.delete(id), 400);
      }
    }
    tops.current = next;
  });

  useEffect(
    () => () =>
      springs.current.forEach((m) => {
        m.ticker.stop();
        clearTimeout(m.timer);
      }),
    [],
  );

  return (
    <ul ref={list} className={s.results} data-busy={busy || undefined}>
      {rows.map((row) => (
        <li
          key={row.chunk.id}
          data-id={row.chunk.id}
          data-leaving={row.leaving || undefined}
          data-entering={(!row.leaving && ((known.size > 0 && !known.has(row.chunk.id)) || entering.current.has(row.chunk.id))) || undefined}
          className={s.result}
          style={row.leaving ? { top: gone.current.get(row.chunk.id) ?? known.get(row.chunk.id) ?? 0 } : undefined}
          inert={row.leaving || undefined}
        >
          {render(row)}
        </li>
      ))}
    </ul>
  );
}

interface RetrievalViewProps {
  retrieval: Retrieval;
  settings: RetrievalSettings;
  onRerankChange: (on: boolean) => void;
  suggestions: { question: string; kind?: SourceKind }[];
  sourceInfo: (id: string) => SourceInfo | undefined;
  neighbourLocation: (chunk: RetrievedChunk, pos: "before" | "after") => string | undefined;
  searchableChunks: number;
  searchableSources: number;
  reduced: boolean;
}

export function RetrievalView({ retrieval, settings, onRerankChange, suggestions, sourceInfo, neighbourLocation, searchableChunks, searchableSources, reduced }: RetrievalViewProps) {
  const { query, setQuery, status, reranked, reranking, open, toggle, search, reset, stale } = retrieval;
  const input = useRef<HTMLInputElement>(null);
  const done = status.kind === "done" ? status : null;
  const terms = useMemo(() => queryTerms(done?.query ?? ""), [done?.query]);

  const rows = useMemo<Row[]>(() => {
    if (!done) return [];
    const bySim = [...done.candidates].sort((a, b) => b.similarity - a.similarity);
    const simRank = new Map(bySim.map((c, k) => [c.id, k + 1]));
    const order = reranked ? [...done.candidates].sort((a, b) => (b.relevance ?? 0) - (a.relevance ?? 0)) : bySim;
    return order.slice(0, settings.topK).map((chunk, k) => ({ chunk, rank: k + 1, wasRank: simRank.get(chunk.id) ?? k + 1, leaving: false }));
  }, [done, reranked, settings.topK]);

  // Rows that just fell below the cut stay a moment to fade out where they stood.
  const [leaving, setLeaving] = useState<Row[]>([]);
  const prevRows = useRef<Row[]>(rows);
  const prevDone = useRef(done);
  useLayoutEffect(() => {
    const sameSearch = prevDone.current === done;
    if (sameSearch && !reduced) {
      const ids = new Set(rows.map((r) => r.chunk.id));
      const gone = prevRows.current.filter((r) => !ids.has(r.chunk.id)).map((r) => ({ ...r, leaving: true }));
      if (gone.length) setLeaving(gone);
    } else setLeaving([]);
    prevRows.current = rows;
    prevDone.current = done;
  }, [rows]);
  useEffect(() => {
    if (!leaving.length) return;
    const t = setTimeout(() => setLeaving([]), 200);
    return () => clearTimeout(t);
  }, [leaving]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    search(query);
  };

  const ask = (q: string) => {
    setQuery(q);
    search(q);
  };

  const dot = <span className={s.dot} aria-hidden="true" />;
  const [barKey, barNode]: [string, ReactNode] = (() => {
    if (status.kind === "searching") return ["searching", <TextShimmer>{`Searching ${searchableChunks} chunks`}</TextShimmer>];
    if (done && reranking) return ["reranking", <TextShimmer>{`Reranking ${done.candidates.length} candidates`}</TextShimmer>];
    if (done && stale)
      return [
        "stale",
        <>
          Index updated
          {dot}
          <button type="button" className={s.link} onClick={() => search(done.query)}>
            Run again
          </button>
        </>,
      ];
    if (done)
      return [
        `done-${reranked}`,
        <>
          {rows.length ? `Top ${rows.length} of ${done.candidates.length}` : "No matches"}
          {dot}
          <span className={s.tabular}>{done.ms} ms</span>
          {dot}
          {reranked && rows.length ? "by reranker" : "by similarity"}
        </>,
      ];
    if (status.kind === "error") return ["error", "Search failed"];
    return [
      "idle",
      <>
        {searchableChunks} chunks from {searchableSources} {searchableSources === 1 ? "source" : "sources"}
      </>,
    ];
  })();

  return (
    <>
      <form className={s.query} role="search" onSubmit={submit}>
        <SearchIcon className={s.queryIcon} />
        <input
          ref={input}
          className={s.queryInput}
          placeholder="Ask what a customer would ask"
          aria-label="Test query"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && (query || status.kind !== "idle")) {
              e.preventDefault();
              reset();
            }
          }}
        />
        <span className={s.clearSlot}>
          {query && (
            <button
              type="button"
              className={s.clear}
              aria-label="Clear query"
              onClick={() => {
                reset();
                input.current?.focus();
              }}
            >
              <XIcon />
            </button>
          )}
        </span>
        <button type="submit" className={s.accentButton} disabled={!query.trim()}>
          Search
        </button>
      </form>
      <div className={s.resultsBar}>
        <span className={s.resultsStatus} aria-hidden="true">
          <Swap swapKey={barKey} itemClassName={s.barItem}>
            {barNode}
          </Swap>
        </span>
        <label className={s.rerank}>
          <span>Rerank</span>
          <Switch label="Rerank results" checked={settings.rerank} onCheckedChange={onRerankChange} />
        </label>
      </div>
      {status.kind === "idle" && (
        <div className={s.idle}>
          <p className={s.idleText}>See which chunks a question pulls back, and how reranking changes the order.</p>
          <ul className={s.suggestions}>
            {suggestions.map((sg) => (
              <li key={sg.question}>
                <button type="button" className={s.suggestion} onClick={() => ask(sg.question)}>
                  {sg.kind ? <KindIcon kind={sg.kind} className={s.suggestionMark} /> : <SearchIcon className={s.suggestionMark} />}
                  <span className={s.suggestionText}>{sg.question}</span>
                  <CornerDownLeftIcon className={s.suggestionGo} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {status.kind === "searching" && (
        <ul className={s.skeletons} aria-hidden="true">
          {[0, 1, 2].map((k) => (
            <li key={k} className={s.skeleton} style={{ animationDelay: `${k * 90}ms` }}>
              <span />
              <span />
              <span />
            </li>
          ))}
        </ul>
      )}
      {done && rows.length > 0 && (
        <ResultList
          rows={[...rows, ...leaving.filter((l) => !rows.some((r) => r.chunk.id === l.chunk.id))]}
          busy={reranking}
          reduced={reduced}
          render={(row) => (
            <Result
              chunk={row.chunk}
              rank={row.rank}
              wasRank={row.wasRank}
              reranked={reranked}
              source={sourceInfo(row.chunk.sourceId)}
              terms={terms}
              open={open.has(row.chunk.id)}
              onToggle={() => toggle(row.chunk.id)}
              neighbourLocation={(pos) => neighbourLocation(row.chunk, pos)}
              overlap={settings.overlap}
              reduced={reduced}
            />
          )}
        />
      )}
      {done && !rows.length && (
        <div className={s.empty}>
          <p className={s.emptyTitle}>No chunks matched</p>
          <p className={s.emptyText}>{settings.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms."}</p>
        </div>
      )}
      {status.kind === "error" && (
        <div className={s.empty}>
          <p className={s.emptyTitle}>The search did not finish</p>
          <p className={s.emptyText}>{status.message}</p>
        </div>
      )}
    </>
  );
}
