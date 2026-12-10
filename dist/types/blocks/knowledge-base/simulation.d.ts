import { type KnowledgeSource, type Step } from "./types";
/** Seconds a step takes for a source of this size; bigger sources parse, chunk and embed for longer. */
export declare function stepSeconds(step: Step, s: KnowledgeSource): number;
export declare const isWorking: (s: KnowledgeSource) => boolean;
export declare function stepIndex(s: KnowledgeSource): number;
/** Overall ingestion share, 0 to 1: each step is a quarter. */
export declare function overall(s: KnowledgeSource, progress?: number): number;
export type IngestionEvent = {
    type: "indexed" | "failed";
    source: KnowledgeSource;
};
type Painter = (source: KnowledgeSource, progress: number) => void;
interface Failure {
    step: Step;
    at: number;
    error: string;
}
/**
 * Runs the sample ingestion. One requestAnimationFrame loop advances every queued or working source and
 * only runs while one exists. Steps and status changes go to React through `subscribe`; the progress inside
 * a step is painted straight into each row's DOM by the painter the row registers.
 */
export declare class Ingestion {
    private list;
    private readonly progress;
    private readonly painters;
    private readonly listeners;
    private readonly failures;
    /** Sources with an index search can use, kept while they re-index. */
    private readonly indexed;
    private readonly ticker;
    onEvent: ((e: IngestionEvent) => void) | null;
    constructor(initial: KnowledgeSource[]);
    get sources(): KnowledgeSource[];
    subscribe: (fn: () => void) => () => boolean;
    getSnapshot: () => KnowledgeSource[];
    /** Starts the loop if anything is queued or working. */
    start(): void;
    stop(): void;
    paint(id: string, painter: Painter): () => void;
    liveProgress(id: string): number;
    /** Whether search can use this source: indexed now, or indexed before and re-indexing. */
    isSearchable(id: string): boolean;
    /** Queues every indexed source again with its new chunk count; search keeps the old index until each one finishes. */
    reindex(chunks: (source: KnowledgeSource) => number): number;
    add(source: KnowledgeSource, failure?: Failure): void;
    retry(id: string): void;
    remove(id: string): void;
    private commit;
    private update;
    private tick;
}
export {};
