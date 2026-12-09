import { type CSSProperties, type ReactNode } from "react";
import { type TraceLabels, type TraceService, type TraceSpan } from "./model";
export type { TraceLabels, TraceService, TraceSpan } from "./model";
export { SAMPLE_SERVICES, SAMPLE_SPANS } from "./sample-trace";
export interface ObservabilityTraceProps {
    spans?: TraceSpan[];
    services?: TraceService[];
    title?: string;
    labels?: TraceLabels;
    /** Multiplies the pace. At 1 the trace builds in about 4.6 seconds and the loop takes about 9.5. 0 holds still. */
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
