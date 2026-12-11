// The gallery's stand-in for a real ingestion pipeline and retriever. It drives the knowledge base's props over
// time: sources step through parse, chunk, embed and index, uploads of an unsupported type fail, and test queries
// answer from the sample corpus after a short, made-up delay.
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { queryTerms, stem, WORD } from "@/components/pui/blocks/knowledge-base/highlight";
import {
  DEFAULT_SETTINGS,
  STEPS,
  isWorking,
  type AddSourceRequest,
  type KnowledgeBaseProps,
  type KnowledgeSource,
  type RetrievalSettings,
  type RetrievedChunk,
  type Step,
} from "@/components/pui/blocks/knowledge-base/knowledge-base";
import { SAMPLE_ADDS, SAMPLE_ANSWERS, SAMPLE_CHUNKS, UNSUPPORTED, UPLOAD_SAMPLE, type SampleChunk } from "./data/knowledge-base";

/** How many chunks a source of this many tokens splits into: each chunk advances by its size minus the overlap. */
export const chunkCount = (tokens: number, x: Pick<RetrievalSettings, "chunkSize" | "overlap">) =>
  Math.max(1, Math.ceil((tokens - x.overlap) / Math.max(1, x.chunkSize - x.overlap)));

const SUPPORTED = [".pdf", ".doc", ".docx", ".md", ".markdown", ".txt", ".html"];
const isSupported = (name: string) => SUPPORTED.includes(name.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] ?? "");

/** Seconds a step takes for a source of this size; bigger sources parse, chunk and embed for longer. */
function stepSeconds(step: Step, s: KnowledgeSource) {
  switch (step) {
    case "parse":
      return 0.45 + 0.018 * s.pages;
    case "chunk":
      return 0.4 + 0.0025 * s.chunks;
    case "embed":
      return 0.9 + 0.012 * s.chunks;
    case "index":
      return 0.45;
  }
}

interface Failure {
  step: Step;
  at: number;
  error: string;
}

/** How many sources ingest at once; the rest wait as queued, top of the list first. */
const CONCURRENCY = 2;

/** Advances every queued or working source on one requestAnimationFrame loop, which runs only while one exists. */
class Ingestion {
  private list: KnowledgeSource[];
  private readonly failures = new Map<string, Failure>();
  private readonly listeners = new Set<() => void>();
  private raf = 0;
  private last = 0;

  constructor(initial: KnowledgeSource[]) {
    this.list = initial;
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  getSnapshot = () => this.list;

  start() {
    if (this.raf || !this.list.some(isWorking)) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  /** Queues every indexed source again with its new chunk count; its current index stays searchable until it finishes. */
  reindex(chunks: (source: KnowledgeSource) => number) {
    this.commit(this.list.map((s) => (s.status === "indexed" ? { ...s, chunks: chunks(s), status: "queued", progress: 0, searchable: true } : s)));
    this.start();
  }

  add(source: KnowledgeSource, failure?: Failure) {
    if (this.list.some((s) => s.id === source.id)) return;
    if (failure) this.failures.set(source.id, failure);
    this.commit([{ ...source, status: "queued", progress: 0 }, ...this.list]);
    this.start();
  }

  retry(id: string) {
    const s = this.list.find((x) => x.id === id);
    if (!s || s.status !== "failed") return;
    this.commit(this.list.map((x) => (x.id === id ? { ...x, status: s.failedStep ?? "parse", error: undefined, failedStep: undefined } : x)));
    this.start();
  }

  remove(id: string) {
    this.failures.delete(id);
    this.commit(this.list.filter((s) => s.id !== id));
  }

  private commit(next: KnowledgeSource[]) {
    this.list = next;
    for (const fn of this.listeners) fn();
  }

  private frame = (now: number) => {
    const dt = Math.max(0, (now - this.last) / 1000);
    this.last = now;
    this.raf = 0;
    let slots = CONCURRENCY - this.list.filter((s) => isWorking(s) && s.status !== "queued").length;
    this.commit(
      this.list.map((s): KnowledgeSource => {
        if (!isWorking(s)) return s;
        if (s.status === "queued") {
          if (slots <= 0) return s;
          slots--;
          return { ...s, status: "parse", progress: 0 };
        }
        const step = s.status as Step;
        const p = (s.progress ?? 0) + dt / stepSeconds(step, s);
        const failure = this.failures.get(s.id);
        if (failure && failure.step === step && p >= failure.at) {
          this.failures.delete(s.id);
          return { ...s, status: "failed", failedStep: step, progress: failure.at, error: failure.error, retryable: false };
        }
        if (p < 1) return { ...s, progress: p };
        const k = STEPS.indexOf(step);
        if (k === STEPS.length - 1) return { ...s, status: "indexed", progress: 1, searchable: undefined };
        return { ...s, status: STEPS[k + 1], progress: 0 };
      }),
    );
    if (this.list.some(isWorking)) this.raf = requestAnimationFrame(this.frame);
  };
}

const normalizeQuestion = (q: string) => q.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?.!]+$/, "");
const ANSWERS = new Map(Object.entries(SAMPLE_ANSWERS).map(([q, rows]) => [normalizeQuestion(q), rows]));
const round2 = (x: number) => Math.round(Math.min(0.99, Math.max(0, x)) * 100) / 100;

/**
 * Searches the sample corpus. Sample questions return the candidates the demo was written with; any other query is
 * scored by plain string matching, with a small boost for words early in the chunk when hybrid search is on.
 */
export function retrieve(query: string, settings: RetrievalSettings, chunks: SampleChunk[], searchable: Set<string>): RetrievedChunk[] {
  const byId = new Map(chunks.map((c) => [c.id, c]));
  const withContext = (c: SampleChunk, similarity: number, relevance: number): RetrievedChunk => {
    const near = (d: number) => chunks.find((x) => x.sourceId === c.sourceId && x.index === c.index + d);
    const [before, after] = [near(-1), near(1)];
    return { id: c.id, sourceId: c.sourceId, text: c.text, location: c.location, similarity, relevance, before: before?.text, beforeLocation: before?.location, after: after?.text, afterLocation: after?.location };
  };
  const scripted = ANSWERS.get(normalizeQuestion(query));
  if (scripted) {
    return scripted
      .map(([id, sim, rel, keywordSim]) => ({ c: byId.get(id), sim: settings.hybrid ? sim : keywordSim, rel }))
      .filter((x): x is { c: SampleChunk; sim: number; rel: number } => !!x.c && searchable.has(x.c.sourceId))
      .sort((a, b) => b.sim - a.sim)
      .map(({ c, sim, rel }) => withContext(c, sim, rel));
  }
  const terms = queryTerms(query);
  if (!terms.size) return [];
  const scored: RetrievedChunk[] = [];
  for (const c of chunks) {
    if (!searchable.has(c.sourceId)) continue;
    const words = [...c.text.matchAll(WORD)].map((m) => stem(m[0]));
    const matched = new Set(words.filter((w) => terms.has(w)));
    if (!matched.size) continue;
    const coverage = matched.size / terms.size;
    const hits = words.filter((w) => terms.has(w)).length;
    const early = words.slice(0, 8).some((w) => terms.has(w)) ? 1 : 0;
    const keyword = 0.4 + 0.34 * coverage + 0.12 * Math.min(1, hits / 5);
    const similarity = settings.hybrid ? keyword + 0.06 * early : keyword;
    const relevance = coverage ** 2 * 0.9 + 0.05 * early;
    scored.push(withContext(c, round2(similarity), round2(relevance)));
  }
  return scored.sort((a, b) => b.similarity - a.similarity).slice(0, 20);
}

type Driven = Pick<KnowledgeBaseProps, "sources" | "onAddSource" | "onRetrySource" | "onRemoveSource" | "onReindex" | "onQuery">;

/**
 * Runs the sample ingestion from `initial` and answers queries from the sample corpus. Chunk counts of new sources
 * follow the chunking the index was last built with, like a real pipeline.
 */
export function useKnowledgeBaseSimulation(initial: KnowledgeSource[]): Driven {
  const [engine] = useState(() => new Ingestion(initial));
  const sources = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);
  const [indexedWith, setIndexedWith] = useState<Pick<RetrievalSettings, "chunkSize" | "overlap">>(DEFAULT_SETTINGS);
  const uploads = useRef(0);

  useEffect(() => {
    engine.start();
    return () => engine.stop();
  }, [engine]);

  const onAddSource = (request: AddSourceRequest) => {
    if (request.kind !== "file") {
      const sample = SAMPLE_ADDS[request.kind];
      engine.add({ ...sample, chunks: chunkCount(sample.tokens, indexedWith), status: "queued" });
      return;
    }
    const { file } = request;
    const source: KnowledgeSource = { id: `upload-${++uploads.current}`, name: file.name, kind: "file", ...UPLOAD_SAMPLE, chunks: chunkCount(UPLOAD_SAMPLE.tokens, indexedWith), status: "queued" };
    engine.add(source, isSupported(file.name) ? undefined : { step: "parse", at: 0.35, error: UNSUPPORTED });
  };

  const onReindex = (next: RetrievalSettings) => {
    setIndexedWith(next);
    engine.reindex((src) => chunkCount(src.tokens, next));
  };

  const onQuery = async (query: string, at: RetrievalSettings) => {
    await new Promise((r) => setTimeout(r, 350 + Math.round(Math.random() * 300)));
    const searchable = new Set(engine.getSnapshot().filter((s) => s.searchable ?? s.status === "indexed").map((s) => s.id));
    return retrieve(query, at, SAMPLE_CHUNKS, searchable);
  };

  return { sources, onAddSource, onRetrySource: (id) => engine.retry(id), onRemoveSource: (id) => engine.remove(id), onReindex, onQuery };
}
