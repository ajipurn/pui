import { type CSSProperties } from "react";
import { type AgentTimelineAgent, type AgentTimelineHandoff, type AgentTimelineRun, type AgentTimelineSpan } from "./model";
export type { AgentTimelineAgent, AgentTimelineHandoff, AgentTimelineRun, AgentTimelineSpan } from "./model";
export { sampleRun } from "./sample-run";
export interface AgentTimelineProps {
    run?: AgentTimelineRun;
    agents?: AgentTimelineAgent[];
    spans?: AgentTimelineSpan[];
    handoffs?: AgentTimelineHandoff[];
    title?: string;
    autoPlay?: boolean;
    speed?: number;
    speeds?: number[];
    live?: boolean;
    onSpanSelect?: (span: AgentTimelineSpan | null) => void;
    onComplete?: () => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * A compact timeline of one orchestrated agent run. Rows are agents on a shared time axis, connectors show
 * handoffs, and a playhead replays the run while the header counts time, tokens and cost.
 */
export declare function AgentTimeline({ run, agents, spans, handoffs, title, autoPlay, speed: initialSpeed, speeds, live, onSpanSelect, onComplete, className, style, }: AgentTimelineProps): import("react").JSX.Element;
