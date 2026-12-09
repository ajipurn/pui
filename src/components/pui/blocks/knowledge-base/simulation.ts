import { Ticker } from "./motion";
import { STEPS, type KnowledgeSource, type Step } from "./types";

/** Seconds a step takes for a source of this size; bigger sources parse, chunk and embed for longer. */
export function stepSeconds(step: Step, s: KnowledgeSource) {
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

export const isWorking = (s: KnowledgeSource) => s.status !== "indexed" && s.status !== "failed";

export function stepIndex(s: KnowledgeSource) {
  if (s.status === "indexed") return STEPS.length;
  if (s.status === "failed") return STEPS.indexOf(s.failedStep ?? "parse");
  if (s.status === "queued") return 0;
  return STEPS.indexOf(s.status);
}

/** Overall ingestion share, 0 to 1: each step is a quarter. */
export function overall(s: KnowledgeSource, progress = s.progress ?? 0) {
  if (s.status === "indexed") return 1;
  if (s.status === "queued") return 0;
  return (stepIndex(s) + Math.min(1, Math.max(0, progress))) / STEPS.length;
}

export type IngestionEvent = { type: "indexed" | "failed"; source: KnowledgeSource };

type Painter = (source: KnowledgeSource, progress: number) => void;

interface Failure {
  step: Step;
  at: number;
  error: string;
}

/** How many sources ingest at once; the rest wait as queued, top of the list first. */
const CONCURRENCY = 2;

/**
 * Runs the sample ingestion. One requestAnimationFrame loop advances every queued or working source and
 * only runs while one exists. Steps and status changes go to React through `subscribe`; the progress inside
 * a step is painted straight into each row's DOM by the painter the row registers.
 */
export class Ingestion {
  private list: KnowledgeSource[];
  private readonly progress = new Map<string, number>();
  private readonly painters = new Map<string, Painter>();
  private readonly listeners = new Set<() => void>();
  private readonly failures = new Map<string, Failure>();
  /** Sources with an index search can use, kept while they re-index. */
  private readonly indexed = new Set<string>();
  private readonly ticker = new Ticker((dt) => this.tick(dt));
  onEvent: ((e: IngestionEvent) => void) | null = null;

  constructor(initial: KnowledgeSource[]) {
    this.list = initial;
    for (const s of initial) {
      this.progress.set(s.id, s.progress ?? 0);
      if (s.status === "indexed") this.indexed.add(s.id);
    }
  }

  get sources() {
    return this.list;
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  getSnapshot = () => this.list;

  /** Starts the loop if anything is queued or working. */
  start() {
    if (this.list.some(isWorking)) this.ticker.kick();
  }

  stop() {
    this.ticker.stop();
  }

  paint(id: string, painter: Painter) {
    this.painters.set(id, painter);
    return () => {
      if (this.painters.get(id) === painter) this.painters.delete(id);
    };
  }

  liveProgress(id: string) {
    return this.progress.get(id) ?? 0;
  }

  /** Whether search can use this source: indexed now, or indexed before and re-indexing. */
  isSearchable(id: string) {
    return this.indexed.has(id);
  }

  /** Queues every indexed source again with its new chunk count; search keeps the old index until each one finishes. */
  reindex(chunks: (source: KnowledgeSource) => number) {
    const ids = this.list.filter((s) => s.status === "indexed").map((s) => s.id);
    for (const id of ids) this.progress.set(id, 0);
    this.commit(this.list.map((s) => (ids.includes(s.id) ? { ...s, chunks: chunks(s), status: "queued", progress: 0 } : s)));
    this.start();
    return ids.length;
  }

  add(source: KnowledgeSource, failure?: Failure) {
    this.progress.set(source.id, 0);
    if (failure) this.failures.set(source.id, failure);
    this.commit([{ ...source, status: "queued", progress: 0 }, ...this.list]);
    this.start();
  }

  retry(id: string) {
    const s = this.list.find((x) => x.id === id);
    if (!s || s.status !== "failed") return;
    const step = s.failedStep ?? "parse";
    this.progress.set(id, s.progress ?? 0);
    this.update(id, { status: step, progress: s.progress ?? 0, error: undefined, failedStep: undefined });
    this.start();
  }

  remove(id: string) {
    this.failures.delete(id);
    this.indexed.delete(id);
    this.progress.delete(id);
    this.commit(this.list.filter((s) => s.id !== id));
  }

  private commit(next: KnowledgeSource[]) {
    this.list = next;
    for (const fn of this.listeners) fn();
  }

  private update(id: string, patch: Partial<KnowledgeSource>) {
    this.commit(this.list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  private tick(dt: number) {
    const events: IngestionEvent[] = [];
    let changed = false;
    let slots = CONCURRENCY - this.list.filter((s) => isWorking(s) && s.status !== "queued").length;
    const next = this.list.map((s) => {
      if (!isWorking(s)) return s;
      if (s.status === "queued") {
        if (slots <= 0) return s;
        slots--;
        changed = true;
        this.progress.set(s.id, 0);
        return { ...s, status: "parse" as const, progress: 0 };
      }
      const step = s.status as Step;
      let p = (this.progress.get(s.id) ?? 0) + dt / stepSeconds(step, s);
      const failure = this.failures.get(s.id);
      if (failure && failure.step === step && p >= failure.at) {
        changed = true;
        this.failures.delete(s.id);
        this.progress.set(s.id, failure.at);
        const failed = { ...s, status: "failed" as const, failedStep: step, progress: failure.at, error: failure.error };
        events.push({ type: "failed", source: failed });
        return failed;
      }
      if (p < 1) {
        this.progress.set(s.id, p);
        this.painters.get(s.id)?.(s, p);
        return s;
      }
      changed = true;
      const k = STEPS.indexOf(step);
      if (k === STEPS.length - 1) {
        this.progress.set(s.id, 1);
        this.indexed.add(s.id);
        const done = { ...s, status: "indexed" as const, progress: 1 };
        events.push({ type: "indexed", source: done });
        return done;
      }
      p = 0;
      this.progress.set(s.id, p);
      return { ...s, status: STEPS[k + 1], progress: p };
    });
    if (changed) this.commit(next);
    for (const e of events) this.onEvent?.(e);
    return this.list.some(isWorking);
  }
}
