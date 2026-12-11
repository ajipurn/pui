import type { ReactNode } from "react";
export type SpanKind = "thinking" | "tool" | "waiting";
export interface AgentTimelineAgent {
    id: string;
    name: string;
    model?: string;
    role?: string;
    /** Any CSS colour. Defaults to neutral for the first agent and --series-1 to --series-4 after it. */
    color?: string;
    mark?: ReactNode;
    /** Blended USD per million tokens, used for cost. */
    price?: number;
}
export type AgentTimelineTool = string | {
    name: string;
    mark: ReactNode;
};
export interface AgentTimelineSpan {
    id?: string;
    agentId: string;
    kind: SpanKind;
    /** Seconds from the start of the run. */
    start: number;
    /** Leave out while the span is open in a live run. */
    end?: number;
    label: string;
    detail?: string;
    tool?: AgentTimelineTool;
    tokens?: number;
    cost?: number;
    status?: "ok" | "failed";
    retry?: boolean;
}
export interface AgentTimelineHandoff {
    from: string;
    to: string;
    at: number;
    label?: string;
}
export interface AgentTimelineRun {
    title?: string;
    agents: AgentTimelineAgent[];
    spans: AgentTimelineSpan[];
    handoffs?: AgentTimelineHandoff[];
    duration?: number;
    /** Epoch ms the live clock counts from. */
    startedAt?: number;
}
/** One agent row. */
export interface Row {
    id: string;
    index: number;
    name: string;
    model?: string;
    role?: string;
    /** CSS colour for the dot, the tints and the connectors. */
    color: string;
    mark?: ReactNode;
    price: number;
    spans: Bar[];
}
/** A span after normalizing: sorted into its row, its id fixed and its handoffs attached. */
export interface Bar {
    id: string;
    row: number;
    kind: SpanKind;
    start: number;
    /** null while open in a live run. */
    end: number | null;
    label: string;
    detail?: string;
    toolName?: string;
    toolMark?: ReactNode;
    tokens: number;
    cost?: number;
    failed: boolean;
    retry: boolean;
    /** Handoffs that leave from or land in this span. */
    links: Link[];
    /** The span as passed in, for onSpanSelect. */
    source: AgentTimelineSpan;
}
/**
 * A connector between two rows. "out" drops from the source at `at` and runs into the target's next span;
 * "in" leaves the end of the source's last span and rises into the target at `at`.
 */
export interface Link {
    index: number;
    from: number;
    to: number;
    at: number;
    label?: string;
    shape: "out" | "in";
    /** Time where the elbow starts and ends. */
    x0: number;
    x1: number;
    source: Bar | null;
    target: Bar | null;
}
export interface Model {
    rows: Row[];
    bars: Bar[];
    byId: Map<string, Bar>;
    links: Link[];
    /** The end of the data: the last span end or handoff. */
    end: number;
    /** Seconds of real work (thinking and tool calls), for the speedup. */
    work: number;
}
/** Normalizes the run once per data change: rows in agent order, spans sorted, connector shapes inferred. */
export declare function normalize(agents: AgentTimelineAgent[], spans: AgentTimelineSpan[], handoffs: AgentTimelineHandoff[]): Model;
/** End of a span at time t: open spans grow to now. */
export declare const barEnd: (b: Bar, t: number) => number;
/** Tokens and cost so far: each span counts in proportion to how much of it has played. */
export declare function totals(model: Model, t: number): {
    tokens: number;
    cost: number;
};
/** Agents doing real work at time t. */
export declare function working(model: Model, t: number): number;
/** The spans and connectors a pinned span is traced to. */
export interface Path {
    bars: Set<string>;
    links: Set<number>;
}
/**
 * The orchestrator's span traces to the other end of each handoff it sends or receives. A subagent's span traces its
 * whole task: the handoff that brought the work in, every span until the result goes back, and both ends.
 */
export declare function tracePath(model: Model, bar: Bar): Path;
export declare const KIND_LABEL: Record<SpanKind, string>;
export declare const formatTime: (t: number) => string;
export declare const formatTokens: (n: number) => string;
export declare const formatCost: (n: number) => string;
/** Agent, kind, tool, failure, what it did, time range and tokens. */
export declare function spanName(row: Row, b: Bar): string;
/** Gridline spacing: the smallest round step that keeps about six ticks or fewer. */
export declare function tickStep(axis: number): number;
export declare function formatTick(t: number): string;
