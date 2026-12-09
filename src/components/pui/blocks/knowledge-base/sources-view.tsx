import { useLayoutEffect, useRef, useState, type DragEvent, type ReactNode } from "react";
import { Collapse, Swap, TextShimmer } from "./bits";
import { AlertIcon, CheckIcon, KindIcon, UploadIcon } from "./icons";
import { slideHeight, usePresence } from "./motion";
import { KIND_LABEL } from "./sample-data";
import { overall, stepIndex, type Ingestion } from "./simulation";
import { STEPS, type KnowledgeSource, type Step } from "./types";
import s from "./knowledge-base.module.css";

export const formatTokens = (t: number) => (t >= 100_000 ? `${Math.round(t / 1000)}K` : t >= 1000 ? `${(t / 1000).toFixed(1)}K` : String(t));
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const STEP_NAME: Record<Step, string> = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" };

const Dot = () => <span className={s.dot} aria-hidden="true" />;

/** The count a working step shows, from its progress. */
function stepCount(src: KnowledgeSource, p: number) {
  if (src.status === "parse") return Math.floor(p * src.pages);
  if (src.status === "chunk" || src.status === "embed") return Math.floor(p * src.chunks);
  return 0;
}

function meta(src: KnowledgeSource, p: number): [string, ReactNode] {
  switch (src.status) {
    case "indexed":
      return [
        "indexed",
        <>
          {plural(src.pages, "page")}
          <Dot />
          {plural(src.chunks, "chunk")}
          <Dot />
          {formatTokens(src.tokens)} tokens
          {src.note && (
            <span className={s.note}>
              <Dot />
              {src.note}
            </span>
          )}
        </>,
      ];
    case "failed":
      return [
        "failed",
        <span className={s.failText}>
          <AlertIcon />
          {src.error ?? "Ingestion failed"}
        </span>,
      ];
    case "queued":
      return [
        "queued",
        <>
          Queued
          <Dot />
          {plural(src.pages, "page")}
        </>,
      ];
    case "parse":
      return [
        "parse",
        <>
          <TextShimmer>Parsing</TextShimmer>
          <Dot />
          <span className={s.count} data-count>
            {stepCount(src, p)}
          </span>
          {` of ${plural(src.pages, "page")}`}
        </>,
      ];
    case "chunk":
      return [
        "chunk",
        <>
          <TextShimmer>Chunking</TextShimmer>
          <Dot />
          <span className={s.count} data-count>
            {stepCount(src, p)}
          </span>
          {" chunks"}
        </>,
      ];
    case "embed":
      return [
        "embed",
        <>
          <TextShimmer>Embedding</TextShimmer>
          <Dot />
          <span className={s.count} data-count>
            {stepCount(src, p)}
          </span>
          {` of ${plural(src.chunks, "chunk")}`}
        </>,
      ];
    case "index":
      return [
        "index",
        <>
          <TextShimmer>Writing to the index</TextShimmer>
          <Dot />
          {plural(src.chunks, "chunk")}
        </>,
      ];
  }
}

/** A failed upload of an unsupported type can only be removed; anything else can be retried. */
export const canRetry = (src: KnowledgeSource) => !(src.kind === "file" && src.failedStep === "parse");

function valueText(src: KnowledgeSource) {
  if (src.status === "indexed") return "Indexed";
  if (src.status === "queued") return "Queued";
  if (src.status === "failed") return `Failed at ${src.failedStep ?? "parse"}`;
  return `${STEP_NAME[src.status]}, step ${STEPS.indexOf(src.status) + 1} of ${STEPS.length}`;
}

interface RowProps {
  source: KnowledgeSource;
  engine: Ingestion | null;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

function SourceRow({ source: src, engine, onRetry, onRemove }: RowProps) {
  const p = src.progress ?? 0;
  const current = stepIndex(src);
  const bar = useRef<HTMLSpanElement>(null);
  const percent = useRef<HTMLSpanElement>(null);

  // The engine paints progress inside a step straight into the DOM, every frame.
  useLayoutEffect(() => {
    if (!engine) return;
    return engine.paint(src.id, (live, progress) => {
      const fill = bar.current?.children[stepIndex(live)]?.firstElementChild as HTMLElement | undefined;
      if (fill) fill.style.transform = `scaleX(${progress})`;
      const pct = String(Math.round(overall(live, progress) * 100));
      bar.current?.setAttribute("aria-valuenow", pct);
      if (percent.current) percent.current.textContent = `${pct}%`;
      // The entering meta line comes first, so this is the live count even mid-crossfade.
      const count = bar.current?.parentElement?.querySelector<HTMLElement>("[data-count]");
      if (count) count.textContent = String(stepCount(live, progress));
    });
  }, [engine, src.id]);

  const [metaKey, metaNode] = meta(src, p);
  const pct = Math.round(overall(src) * 100);
  const end: [string, ReactNode] =
    src.status === "indexed"
      ? ["indexed", <CheckIcon className={s.okIcon} aria-hidden={undefined} aria-label="Indexed" />]
      : src.status === "failed"
        ? canRetry(src)
          ? [
              "retry",
              <button type="button" className={s.rowAction} aria-label={`Retry ${src.name}`} onClick={() => onRetry(src.id)}>
                Retry
              </button>,
            ]
          : [
              "remove",
              <button type="button" className={s.rowAction} aria-label={`Remove ${src.name}`} onClick={() => onRemove(src.id)}>
                Remove
              </button>,
            ]
        : [
            "working",
            <span ref={percent} className={s.percent}>
              {pct}%
            </span>,
          ];

  return (
    <div className={s.sourceRow} data-status={src.status}>
      <KindIcon kind={src.kind} className={s.sourceMark} />
      <div className={s.sourceMain}>
        <span className={s.sourceName} title={src.name}>
          {src.name}
          <span className={s.srOnly}>, {KIND_LABEL[src.kind]}</span>
        </span>
        <Swap swapKey={metaKey} className={s.sourceMeta} itemClassName={s.metaItem}>
          {metaNode}
        </Swap>
      </div>
      <span
        ref={bar}
        className={s.pipeline}
        role="progressbar"
        aria-label={`${src.name} ingestion`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={valueText(src)}
      >
        {STEPS.map((step, k) => {
          const state =
            src.status === "indexed" || k < current ? "done" : k === current ? (src.status === "failed" ? "failed" : src.status === "queued" ? "pending" : "active") : "pending";
          const fill = state === "done" ? 1 : state === "pending" ? 0 : p;
          return (
            <span key={step} className={s.segment} data-state={state} data-complete={src.status === "indexed" || undefined}>
              <span className={s.segmentFill} style={{ transform: `scaleX(${fill})` }} />
            </span>
          );
        })}
      </span>
      <span className={s.sourceEnd}>
        <Swap swapKey={end[0]}>{end[1]}</Swap>
      </span>
    </div>
  );
}

/** A list item that opens its height on mount (after the first paint) and closes it before it is removed. */
function Presence({ exiting, appear, onGone, reduced, children }: { exiting: boolean; appear: boolean; onGone: () => void; reduced: boolean; children: ReactNode }) {
  const li = useRef<HTMLLIElement>(null);
  const mounted = useRef(false);
  useLayoutEffect(() => {
    const el = li.current;
    if (!el) return;
    if (!mounted.current) {
      mounted.current = true;
      if (appear && !reduced) {
        el.style.height = "0px";
        el.style.opacity = "0";
        slideHeight(el, true, { reduced });
      }
      return;
    }
    if (exiting) slideHeight(el, false, { reduced, onDone: onGone });
  }, [exiting]);
  return (
    <li ref={li} className={s.sourceItem} inert={exiting || undefined}>
      {children}
    </li>
  );
}

interface SourcesViewProps {
  sources: KnowledgeSource[];
  engine: Ingestion | null;
  reduced: boolean;
  reindexCount: number;
  showNotice: boolean;
  onReindex: () => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
  onFiles: (files: File[]) => void;
  onBrowse: () => void;
}

export function SourcesView({ sources, engine, reduced, reindexCount, showNotice, onReindex, onRetry, onRemove, onFiles, onBrowse }: SourcesViewProps) {
  const [entries, drop] = usePresence(sources, (x) => x.id);
  const first = useRef(true);
  useLayoutEffect(() => {
    first.current = false;
  }, []);
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);
  const onDrag = (e: DragEvent<HTMLDivElement>) => {
    if (!e.dataTransfer?.types.includes("Files")) return;
    e.preventDefault();
    if (e.type === "dragenter") depth.current++;
    if (e.type === "dragleave") depth.current = Math.max(0, depth.current - 1);
    setDragging(depth.current > 0);
  };

  return (
    <>
      <div className={s.columns} aria-hidden="true">
        <span>Source</span>
        <span className={s.stepLabels}>
          {STEPS.map((step) => (
            <span key={step}>{STEP_NAME[step]}</span>
          ))}
        </span>
        <span />
      </div>
      <Collapse open={showNotice} className={s.collapse}>
        <div className={s.notice}>
          <span>Settings changed since the last index. Search uses the old chunks until you re-index.</span>
          <button type="button" className={s.accentButton} onClick={onReindex}>
            Re-index {reindexCount}
          </button>
        </div>
      </Collapse>
      <ul className={s.sourceList}>
        {entries.map((e) => (
          <Presence key={e.key} exiting={e.exiting} appear={!first.current} reduced={reduced} onGone={() => drop(e.key)}>
            <SourceRow source={e.item} engine={engine} onRetry={onRetry} onRemove={onRemove} />
          </Presence>
        ))}
      </ul>
      <div
        className={s.drop}
        data-dragging={dragging || undefined}
        onDragEnter={onDrag}
        onDragOver={onDrag}
        onDragLeave={onDrag}
        onDrop={(e) => {
          e.preventDefault();
          depth.current = 0;
          setDragging(false);
          const files = [...(e.dataTransfer?.files ?? [])];
          if (files.length) onFiles(files);
        }}
      >
        <UploadIcon className={s.dropIcon} />
        <span className={s.dropText}>
          <span>
            Drop files here, or{" "}
            <button type="button" className={s.link} onClick={onBrowse}>
              browse
            </button>
          </span>
          <span className={s.dropHint}>PDF, DOCX, Markdown or TXT. Demo files stay in your browser</span>
        </span>
      </div>
    </>
  );
}
