import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { RollingCount, Swap } from "./bits";
import { AddSourceMenu, SettingsPopover } from "./header-controls";
import { AlertIcon, CheckIcon } from "./icons";
import { useReducedMotion } from "./motion";
import { RetrievalView, useRetrieval, type SourceInfo } from "./retrieval-view";
import { retrieve } from "./retriever";
import { SAMPLE_CHUNKS, SAMPLE_QUESTIONS } from "./sample-corpus";
import { DEFAULT_SETTINGS, DEFAULT_TITLE, SAMPLE_ADDS, SAMPLE_MODELS, SAMPLE_SOURCES, UNSUPPORTED, UPLOAD_SAMPLE, isSupported } from "./sample-data";
import { SegmentedControl } from "./segmented-control";
import { Ingestion, isWorking, type IngestionEvent } from "./simulation";
import { SourcesView } from "./sources-view";
import type { EmbeddingModel, KnowledgeChunk, KnowledgeSource, RetrievalSettings, RetrievedChunk, SourceKind, View } from "./types";
import s from "./knowledge-base.module.css";
import tokens from "./tokens.module.css";

export type { EmbeddingModel, KnowledgeChunk, KnowledgeSource, RetrievalSettings, RetrievedChunk, SourceKind, View } from "./types";

export interface KnowledgeBaseProps {
  /** Heading at the top of the card. */
  title?: string;
  /** Live sources. Omit to run the built-in simulation with sample company documents. */
  sources?: KnowledgeSource[];
  /** Chunks the built-in retriever searches when onQuery is not set. */
  chunks?: KnowledgeChunk[];
  /** Controlled settings; pair with onSettingsChange. */
  settings?: RetrievalSettings;
  /** Starting settings when uncontrolled. */
  defaultSettings?: Partial<RetrievalSettings>;
  /** Called on every settings change. Overlap is clamped to half the chunk size. */
  onSettingsChange?: (settings: RetrievalSettings) => void;
  /** Options for the embedding model select; the text before the first comma shows in the summary. */
  embeddingModels?: EmbeddingModel[];
  /** Questions offered before the first search. */
  suggestions?: string[];
  /** Runs a retrieval test. Throw to show the error state. */
  onQuery?: (query: string, settings: RetrievalSettings) => Promise<RetrievedChunk[]> | RetrievedChunk[];
  /** Called by the Add source menu and for dropped or picked files. */
  onAddSource?: (request: { kind: SourceKind; file?: File }) => void;
  /** Called by Retry on a failed source. */
  onRetrySource?: (id: string) => void;
  /** Called by Remove on a source that cannot be retried. */
  onRemoveSource?: (id: string) => void;
  /** Called by Re-index after chunk size, overlap or the embedding model changed. */
  onReindex?: (settings: RetrievalSettings) => void;
  /** The view shown first. */
  defaultView?: View;
  className?: string;
}

const clampSettings = (x: RetrievalSettings): RetrievalSettings => ({ ...x, overlap: Math.min(x.overlap, Math.floor(x.chunkSize / 2)) });
const indexKey = (x: Pick<RetrievalSettings, "chunkSize" | "overlap" | "embeddingModel">) => `${x.chunkSize}/${x.overlap}/${x.embeddingModel}`;

/** How many chunks a source of this many tokens splits into: each chunk advances by its size minus the overlap. */
export const chunkCount = (tokens: number, x: Pick<RetrievalSettings, "chunkSize" | "overlap">) =>
  Math.max(1, Math.ceil((tokens - x.overlap) / Math.max(1, x.chunkSize - x.overlap)));

/** One polite status region; the same message twice is announced twice. */
function useAnnouncer() {
  const region = useRef<HTMLParagraphElement>(null);
  const raf = useRef(0);
  const announce = useCallback((message: string) => {
    const el = region.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    if (el.textContent === message) {
      el.textContent = "";
      raf.current = requestAnimationFrame(() => (el.textContent = message));
    } else el.textContent = message;
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { region, announce };
}

/**
 * A retrieval knowledge base in one card. Sources ingest through parse, chunk, embed and index; the Test
 * retrieval view runs a query and shows which chunks come back, how reranking reorders them, and each chunk
 * between its neighbours. With no props it simulates the whole thing with sample documents.
 */
export function KnowledgeBase({
  title = DEFAULT_TITLE,
  sources: sourcesProp,
  chunks: chunksProp,
  settings: settingsProp,
  defaultSettings,
  onSettingsChange,
  embeddingModels = SAMPLE_MODELS,
  suggestions: suggestionsProp,
  onQuery,
  onAddSource,
  onRetrySource,
  onRemoveSource,
  onReindex,
  defaultView = "sources",
  className,
}: KnowledgeBaseProps) {
  const reduced = useReducedMotion();
  const { region, announce } = useAnnouncer();
  const simulated = sourcesProp === undefined;

  // Sources: the simulation's, or the live ones passed in.
  const [engine] = useState(() => (simulated ? new Ingestion(SAMPLE_SOURCES) : null));
  const simSources = useSyncExternalStore(engine?.subscribe ?? noopSubscribe, engine?.getSnapshot ?? emptySnapshot, engine?.getSnapshot ?? emptySnapshot);
  const sources = sourcesProp ?? simSources;
  const [indexedEvents, setIndexedEvents] = useState(0);

  useEffect(() => {
    if (!engine) return;
    let batch: IngestionEvent[] = [];
    let raf = 0;
    engine.onEvent = (e) => {
      batch.push(e);
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          const done = batch.filter((x) => x.type === "indexed").map((x) => x.source.name);
          const failed = batch.filter((x) => x.type === "failed");
          batch = [];
          if (done.length) {
            setIndexedEvents((n) => n + 1);
            announce(`${done.join(", ")} indexed and searchable.`);
          }
          for (const f of failed) announce(`${f.source.name} failed: ${f.source.error}.`);
        });
    };
    engine.start();
    return () => {
      engine.onEvent = null;
      engine.stop();
      cancelAnimationFrame(raf);
    };
  }, [engine, announce]);

  // Settings: controlled or our own.
  const [ownSettings, setOwnSettings] = useState<RetrievalSettings>(() => clampSettings({ ...DEFAULT_SETTINGS, ...defaultSettings }));
  const settings = settingsProp ?? ownSettings;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const changeSettings = useCallback(
    (patch: Partial<RetrievalSettings>) => {
      const next = clampSettings({ ...settingsRef.current, ...patch });
      if (!settingsProp) setOwnSettings(next);
      onSettingsChange?.(next);
    },
    [settingsProp, onSettingsChange],
  );
  // The settings the current index was built with; chunking or model changes since then need a re-index.
  const [indexedWith, setIndexedWith] = useState(() => ({ chunkSize: settings.chunkSize, overlap: settings.overlap, embeddingModel: settings.embeddingModel }));
  const needsReindex = indexKey(settings) !== indexKey(indexedWith);

  const searchable = useMemo(() => new Set(sources.filter((x) => (engine ? engine.isSearchable(x.id) : x.status === "indexed")).map((x) => x.id)), [sources, engine]);
  const searchableChunks = sources.filter((x) => searchable.has(x.id)).reduce((n, x) => n + x.chunks, 0);
  const indexVersion = useMemo(() => `${[...searchable].join(",")}#${indexedEvents}`, [searchable, indexedEvents]);
  const reindexCount = sources.filter((x) => x.status === "indexed").length;

  const corpus = chunksProp ?? (simulated ? SAMPLE_CHUNKS : NO_CHUNKS);
  const searchableRef = useRef(searchable);
  searchableRef.current = searchable;
  const run = useCallback(
    (query: string, at: RetrievalSettings) => (onQuery ? onQuery(query, at) : retrieve(query, at, corpus, searchableRef.current)),
    [onQuery, corpus],
  );
  const retrieval = useRetrieval({ settings, run, simulated: !onQuery, indexVersion, announce, reduced });

  const [view, setView] = useState<View>(defaultView);
  const fileInput = useRef<HTMLInputElement>(null);
  const [addedKinds, setAddedKinds] = useState<Set<SourceKind>>(() => new Set());
  const uploads = useRef(0);

  const addKind = (kind: Exclude<SourceKind, "file">) => {
    onAddSource?.({ kind });
    if (!engine) return;
    const sample = SAMPLE_ADDS[kind];
    engine.add({ ...sample, chunks: chunkCount(sample.tokens, indexedWith), status: "queued" });
    setAddedKinds((cur) => new Set(cur).add(kind));
    announce(`Simulated: ${sample.name} added. Ingestion started.`);
  };

  const addFiles = (files: File[]) => {
    for (const file of files) onAddSource?.({ kind: "file", file });
    if (!engine) return;
    for (const file of [...files].reverse()) {
      const id = `upload-${++uploads.current}`;
      const source: KnowledgeSource = { id, name: file.name, kind: "file", ...UPLOAD_SAMPLE, chunks: chunkCount(UPLOAD_SAMPLE.tokens, indexedWith), status: "queued" };
      engine.add(source, isSupported(file.name) ? undefined : { step: "parse", at: 0.35, error: UNSUPPORTED });
    }
    announce(`Simulated: ${files.length} ${files.length === 1 ? "file" : "files"} added. Files stay in this browser.`);
  };

  const retry = (id: string) => {
    onRetrySource?.(id);
    const src = sources.find((x) => x.id === id);
    if (!engine || !src) return;
    engine.retry(id);
    announce(`Retrying ${src.name}.`);
  };

  const remove = (id: string) => {
    onRemoveSource?.(id);
    const src = sources.find((x) => x.id === id);
    if (!engine || !src) return;
    engine.remove(id);
    announce(`${src.name} removed.`);
  };

  const reindex = () => {
    setIndexedWith({ chunkSize: settings.chunkSize, overlap: settings.overlap, embeddingModel: settings.embeddingModel });
    onReindex?.(settings);
    if (engine) {
      engine.reindex((src) => chunkCount(src.tokens, settings));
      announce("Simulated: re-indexing with the new settings. Search keeps using the current index until each source finishes.");
    } else announce("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  };

  const sourceInfo = useCallback((id: string): SourceInfo | undefined => sources.find((x) => x.id === id), [sources]);
  const neighbourLocation = useCallback(
    (chunk: RetrievedChunk, pos: "before" | "after") => {
      const c = corpus.find((x) => x.id === chunk.id);
      if (!c) return undefined;
      return corpus.find((x) => x.sourceId === c.sourceId && x.index === c.index + (pos === "before" ? -1 : 1))?.location;
    },
    [corpus],
  );

  const suggestions = useMemo(() => {
    if (suggestionsProp) return suggestionsProp.map((question) => ({ question }));
    return SAMPLE_QUESTIONS.filter((q) => searchable.has(q.sourceId)).map((q) => ({ question: q.question, kind: sources.find((x) => x.id === q.sourceId)?.kind }));
  }, [suggestionsProp, searchable, sources]);

  const model = embeddingModels.find((m) => m.value === settings.embeddingModel) ?? embeddingModels[0];
  const working = sources.filter(isWorking).length;
  const failed = sources.filter((x) => x.status === "failed").length;
  const [statusKey, statusNode] = working
    ? [
        "working",
        <>
          <span className={s.spinner} aria-hidden="true" />
          {working} indexing
        </>,
      ]
    : failed
      ? [
          "failed",
          <>
            <AlertIcon className={s.failIcon} />
            {failed} failed
          </>,
        ]
      : [
          "ok",
          <>
            <CheckIcon className={s.okIcon} />
            All indexed
          </>,
        ];

  return (
    <section className={[tokens.tokens, s.root, className].filter(Boolean).join(" ")} aria-label={title} data-knowledge-base="">
      <header className={s.header}>
        <div className={s.titleBlock}>
          <h2 className={s.title}>{title}</h2>
          <p className={s.summary}>
            <span>
              {sources.length} {sources.length === 1 ? "source" : "sources"}
            </span>
            <span className={s.dot} aria-hidden="true" />
            <span>
              <RollingCount value={searchableChunks} className={s.tabular} /> chunks
            </span>
            <span className={s.dot} aria-hidden="true" />
            <span className={s.summaryModel}>{model?.label.split(",")[0]}</span>
          </p>
        </div>
        <div className={s.actions}>
          <SettingsPopover
            settings={settings}
            onChange={changeSettings}
            models={embeddingModels}
            reindexCount={reindexCount}
            needsReindex={needsReindex}
            onReindex={reindex}
          />
          <AddSourceMenu added={addedKinds} onAdd={addKind} onFiles={addFiles} fileInput={fileInput} />
        </div>
      </header>
      <div className={s.tabs}>
        <SegmentedControl
          label="View"
          value={view}
          onValueChange={setView}
          reduced={reduced}
          options={[
            {
              value: "sources",
              label: (
                <>
                  Sources<span className={s.tabCount}>{sources.length}</span>
                </>
              ),
            },
            { value: "retrieval", label: "Test retrieval" },
          ]}
        />
        <span className={s.tabStatus}>
          <Swap swapKey={statusKey} itemClassName={s.statusItem}>
            {statusNode}
          </Swap>
        </span>
      </div>
      <div className={s.body}>
        <div key={view} className={s.panel}>
          {view === "sources" ? (
            <SourcesView
              sources={sources}
              engine={engine}
              reduced={reduced}
              reindexCount={reindexCount}
              showNotice={needsReindex && reindexCount > 0}
              onReindex={reindex}
              onRetry={retry}
              onRemove={remove}
              onFiles={addFiles}
              onBrowse={() => fileInput.current?.click()}
            />
          ) : (
            <RetrievalView
              retrieval={retrieval}
              settings={settings}
              onRerankChange={(rerank) => changeSettings({ rerank })}
              suggestions={suggestions}
              sourceInfo={sourceInfo}
              neighbourLocation={neighbourLocation}
              searchableChunks={searchableChunks}
              searchableSources={searchable.size}
              reduced={reduced}
            />
          )}
        </div>
      </div>
      <p ref={region} className={s.srOnly} role="status" aria-live="polite" />
    </section>
  );
}

const noopSubscribe = () => () => {};
const EMPTY: KnowledgeSource[] = [];
const NO_CHUNKS: KnowledgeChunk[] = [];
const emptySnapshot = () => EMPTY;
