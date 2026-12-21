"use client";

import "../../lib/pui-foundation.css";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import SegmentedControl from "../../segmented-control/segmented-control";
import { RollingCount, Swap } from "./bits";
import { AddSourceMenu, SettingsPopover } from "./header-controls";
import { AlertIcon, CheckIcon } from "./icons";
import { ACCEPT, DEFAULT_SETTINGS, isSearchable, isWorking, type AddSourceRequest, type EmbeddingModel, type KnowledgeSource, type KnowledgeSuggestion, type RetrievalSettings, type RetrievedChunk, type View } from "./model";
import { RetrievalView, useRetrieval, type SourceInfo } from "./retrieval-view";
import { SourcesView } from "./sources-view";
import s from "./knowledge-base.module.css";
import tokens from "./tokens.module.css";

export { DEFAULT_SETTINGS, STEPS, isWorking } from "./model";
export type { AddSourceRequest, EmbeddingModel, KnowledgeSource, KnowledgeSuggestion, RetrievalSettings, RetrievedChunk, SourceKind, SourceStatus, Step, View } from "./model";

export interface KnowledgeBaseProps {
  /** Heading at the top of the card. */
  title: string;
  /** The knowledge base's sources. A source that is not indexed or failed shows its current step and `progress`. */
  sources: KnowledgeSource[];
  /** Options for the embedding model select; the text before the first comma shows in the summary. */
  embeddingModels: EmbeddingModel[];
  /** Runs a retrieval test. Return the candidates, or a Promise of them; a rejected Promise shows the error state with its message. */
  onQuery: (query: string, settings: RetrievalSettings) => Promise<RetrievedChunk[]> | RetrievedChunk[];
  /** Called by the Add source menu with a kind to connect, and once per dropped or picked file. Add the new source to `sources`. */
  onAddSource: (request: AddSourceRequest) => void;
  /** Called by Retry on a failed source. Move it back to a working step in `sources`. */
  onRetrySource: (id: string) => void;
  /** Called by Remove on a failed source that cannot be retried. Drop it from `sources`. */
  onRemoveSource: (id: string) => void;
  /** Called by Re-index after chunk size, overlap or the embedding model changed, with the settings to build the index with. */
  onReindex: (settings: RetrievalSettings) => void;
  /** Questions offered before the first search. */
  suggestions?: KnowledgeSuggestion[];
  /** Controlled settings; pair with onSettingsChange. */
  settings?: RetrievalSettings;
  /** Starting settings when uncontrolled. The embedding model defaults to the first of `embeddingModels`. */
  defaultSettings?: Partial<RetrievalSettings>;
  /** Called on every settings change. Overlap is clamped to half the chunk size. */
  onSettingsChange?: (settings: RetrievalSettings) => void;
  /** The view shown, controlled. */
  view?: View;
  /** The view shown first when uncontrolled. */
  defaultView?: View;
  onViewChange?: (view: View) => void;
  /** File types the upload picker offers. */
  accept?: string;
  /** The line under the drop zone. */
  uploadHint?: ReactNode;
  /** The test query field's placeholder. */
  queryPlaceholder?: string;
  className?: string;
}

const clampSettings = (x: RetrievalSettings): RetrievalSettings => ({ ...x, overlap: Math.min(x.overlap, Math.floor(x.chunkSize / 2)) });
const indexKey = (x: Pick<RetrievalSettings, "chunkSize" | "overlap" | "embeddingModel">) => `${x.chunkSize}/${x.overlap}/${x.embeddingModel}`;
const names = (list: KnowledgeSource[]) => list.map((x) => x.name).join(", ");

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
 * Announces what changed between one `sources` and the next (added, indexed, failed, removed) and counts the
 * times a source finished indexing, so a search run before that offers "Run again".
 */
function useSourceChanges(sources: KnowledgeSource[], announce: (message: string) => void) {
  const prev = useRef(sources);
  const [indexed, setIndexed] = useState(0);
  useEffect(() => {
    const before = new Map(prev.current.map((x) => [x.id, x]));
    const now = new Set(sources.map((x) => x.id));
    prev.current = sources;
    const added = sources.filter((x) => !before.has(x.id));
    const done = sources.filter((x) => x.status === "indexed" && before.has(x.id) && before.get(x.id)!.status !== "indexed");
    const failed = sources.filter((x) => x.status === "failed" && before.get(x.id)?.status !== "failed");
    const removed = [...before.values()].filter((x) => !now.has(x.id));
    if (added.length) announce(`${names(added)} added.`);
    if (done.length) {
      setIndexed((n) => n + 1);
      announce(`${names(done)} indexed and searchable.`);
    }
    for (const f of failed) announce(`${f.name} failed: ${f.error ?? "ingestion failed"}.`);
    if (removed.length) announce(`${names(removed)} removed.`);
  }, [sources, announce]);
  return indexed;
}

/**
 * A retrieval knowledge base in one card. Sources show their ingestion through parse, chunk, embed and index; the
 * Test retrieval view sends a query to `onQuery` and shows which chunks come back, how reranking reorders them,
 * and each chunk between its neighbours.
 */
export function KnowledgeBase({
  title,
  sources,
  embeddingModels,
  onQuery,
  onAddSource,
  onRetrySource,
  onRemoveSource,
  onReindex,
  suggestions: suggestionsProp = NO_SUGGESTIONS,
  settings: settingsProp,
  defaultSettings,
  onSettingsChange,
  view: viewProp,
  defaultView = "sources",
  onViewChange,
  accept = ACCEPT,
  uploadHint = "PDF, DOCX, Markdown or TXT",
  queryPlaceholder = "Ask what a customer would ask",
  className,
}: KnowledgeBaseProps) {
  const reduced = useReducedMotion();
  const { region, announce } = useAnnouncer();
  const indexedCount = useSourceChanges(sources, announce);

  // Settings: controlled or our own.
  const [ownSettings, setOwnSettings] = useState<RetrievalSettings>(() =>
    clampSettings({ ...DEFAULT_SETTINGS, embeddingModel: embeddingModels[0]?.value ?? "", ...defaultSettings }),
  );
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

  const searchable = useMemo(() => new Set(sources.filter(isSearchable).map((x) => x.id)), [sources]);
  const searchableChunks = sources.filter((x) => searchable.has(x.id)).reduce((n, x) => n + x.chunks, 0);
  const indexVersion = useMemo(() => `${[...searchable].join(",")}#${indexedCount}`, [searchable, indexedCount]);
  const reindexCount = sources.filter((x) => x.status === "indexed").length;
  const retrieval = useRetrieval({ settings, run: onQuery, indexVersion, announce, reduced });

  const [ownView, setOwnView] = useState<View>(defaultView);
  const view = viewProp ?? ownView;
  const changeView = (next: View) => {
    if (viewProp === undefined) setOwnView(next);
    onViewChange?.(next);
  };
  const fileInput = useRef<HTMLInputElement>(null);

  const addFiles = (files: File[]) => {
    for (const file of files) onAddSource({ kind: "file", file });
  };

  const retry = (id: string) => {
    onRetrySource(id);
    const src = sources.find((x) => x.id === id);
    if (src) announce(`Retrying ${src.name}.`);
  };

  const reindex = () => {
    setIndexedWith({ chunkSize: settings.chunkSize, overlap: settings.overlap, embeddingModel: settings.embeddingModel });
    onReindex(settings);
    announce("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  };

  const sourceInfo = useCallback((id: string): SourceInfo | undefined => sources.find((x) => x.id === id), [sources]);

  const suggestions = useMemo(
    () =>
      suggestionsProp
        .filter((sg) => !sg.sourceId || searchable.has(sg.sourceId))
        .map((sg) => ({ question: sg.question, kind: sources.find((x) => x.id === sg.sourceId)?.kind })),
    [suggestionsProp, searchable, sources],
  );

  const model = embeddingModels.find((m) => m.value === settings.embeddingModel) ?? embeddingModels[0];
  const working = sources.filter(isWorking).length;
  const failed = sources.filter((x) => x.status === "failed").length;
  const [statusKey, statusNode] = !sources.length
    ? ["empty", <>No sources yet</>]
    : working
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
            {model && (
              <>
                <span className={s.dot} aria-hidden="true" />
                <span className={s.summaryModel}>{model.label.split(",")[0]}</span>
              </>
            )}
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
          <AddSourceMenu accept={accept} onAdd={(kind) => onAddSource({ kind })} onFiles={addFiles} fileInput={fileInput} />
        </div>
      </header>
      <div className={s.tabs}>
        <SegmentedControl
          label="View"
          size="sm"
          value={view}
          onValueChange={changeView}
          options={[
            { value: "sources", label: "Sources", accessory: <span className={s.tabCount}>{sources.length}</span> },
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
              reduced={reduced}
              reindexCount={reindexCount}
              showNotice={needsReindex && reindexCount > 0}
              uploadHint={uploadHint}
              onReindex={reindex}
              onRetry={retry}
              onRemove={onRemoveSource}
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
              searchableChunks={searchableChunks}
              searchableSources={searchable.size}
              placeholder={queryPlaceholder}
              reduced={reduced}
            />
          )}
        </div>
      </div>
      <p ref={region} className={s.srOnly} role="status" aria-live="polite" />
    </section>
  );
}

const NO_SUGGESTIONS: KnowledgeSuggestion[] = [];
