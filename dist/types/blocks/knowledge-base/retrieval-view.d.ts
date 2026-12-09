import type { RetrievalSettings, RetrievedChunk, SourceKind } from "./types";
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
type Status = {
    kind: "idle";
} | {
    kind: "searching";
    query: string;
} | Done | {
    kind: "error";
    query: string;
    message: string;
};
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
export declare function useRetrieval({ settings, run, simulated, indexVersion, announce, reduced }: RetrievalOptions): {
    query: string;
    setQuery: import("react").Dispatch<import("react").SetStateAction<string>>;
    status: Status;
    reranked: boolean;
    reranking: boolean;
    open: Set<string>;
    toggle: (id: string) => void;
    search: (q: string) => Promise<void>;
    reset: () => void;
    stale: boolean;
};
export type Retrieval = ReturnType<typeof useRetrieval>;
interface RetrievalViewProps {
    retrieval: Retrieval;
    settings: RetrievalSettings;
    onRerankChange: (on: boolean) => void;
    suggestions: {
        question: string;
        kind?: SourceKind;
    }[];
    sourceInfo: (id: string) => SourceInfo | undefined;
    neighbourLocation: (chunk: RetrievedChunk, pos: "before" | "after") => string | undefined;
    searchableChunks: number;
    searchableSources: number;
    reduced: boolean;
}
export declare function RetrievalView({ retrieval, settings, onRerankChange, suggestions, sourceInfo, neighbourLocation, searchableChunks, searchableSources, reduced }: RetrievalViewProps): import("react").JSX.Element;
export {};
