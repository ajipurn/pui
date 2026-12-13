import type { ReactNode } from "react";
export interface TraceSpan {
    id: string;
    name: string;
    service: string;
    parent?: string;
    /** Milliseconds from the start of the trace. */
    start: number;
    /** Milliseconds. */
    duration: number;
    /** true, or a short badge text such as "503". */
    error?: boolean | string;
    /** Marks the span to highlight; otherwise the span with the most time of its own is picked. */
    slow?: boolean;
}
export interface TraceService {
    id: string;
    label: string;
    /** SVG path data on a 24 by 24 viewBox painted in color, an image URL, or any ReactNode. */
    icon?: ReactNode;
    color?: string;
    /** Replaces the hover tag text. */
    detail?: string;
}
export interface TraceLabels {
    slow?: string;
    error?: string;
    spans?: string;
    services?: string;
}
/** One span, placed in tree order. Times are relative to the start of the trace. */
export interface Row {
    span: TraceSpan;
    depth: number;
    parent: number;
    start: number;
    end: number;
    duration: number;
    service: number;
    /** Badge text of a failed span. */
    error: string | null;
    slow: boolean;
}
export interface ServiceNode {
    id: string;
    label: string;
    icon?: ReactNode;
    color?: string;
    tag: string;
    depth: number;
    parent: number;
    /** Vertical slot in the tidy tree; fractional for parents centred over their children. */
    slot: number;
    rows: number[];
    /** The edge that carries the request in, or -1 for the root service. */
    inbound: number;
}
/** A call from one service to another, carried by the first span that crosses it. */
export interface ServiceEdge {
    from: number;
    to: number;
    row: number;
}
export interface TraceModel {
    rows: Row[];
    nodes: ServiceNode[];
    edges: ServiceEdge[];
    total: number;
    slow: number;
    title: string;
    slots: number;
    maxDepth: number;
    /** Edges and nodes on the way from the root service to the slow span's service. */
    slowEdges: Set<number>;
    slowNodes: Set<number>;
    labels: Required<TraceLabels>;
    ariaLabel: string;
}
export declare function buildModel(spans: TraceSpan[], services: TraceService[], title: string | undefined, labelsIn: TraceLabels | undefined, hideMap: boolean): TraceModel;
