import "../lib/pui-foundation.css";
import { type CSSProperties, type ReactNode } from "react";
import { type TraceLabels, type TraceService, type TraceSpan } from "./model";
export type { TraceLabels, TraceService, TraceSpan } from "./model";
export interface ObservabilityTraceProps {
    /** The trace: one entry per span, times in milliseconds. */
    spans: TraceSpan[];
    /** Labels, icons and hover text for the services the spans name. A service left out shows its id. */
    services?: TraceService[];
    title?: string;
    labels?: TraceLabels;
    /** Multiplies the pace. At 1 the trace builds in about 4.6 seconds and the loop takes about 9.5. 0 holds still; mounted at 0 or paused, it holds the settled trace. */
    speed?: number;
    paused?: boolean;
    accent?: string;
    hideMap?: boolean;
    label?: string;
    caption?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * An animated distributed trace illustration: a playhead sweeps the trace and the waterfall builds itself span by
 * span, while a small service map lights each service as a packet carries the request to it.
 */
export declare function ObservabilityTrace({ spans, services, title, labels, speed, paused, accent, hideMap, label, caption, className, style, }: ObservabilityTraceProps): import("react").JSX.Element;
