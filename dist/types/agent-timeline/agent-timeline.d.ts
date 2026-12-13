import "../lib/pui-foundation.css";
import { type CSSProperties } from "react";
import { type AgentTimelineRun, type AgentTimelineSpan } from "./model";
export type { AgentTimelineAgent, AgentTimelineHandoff, AgentTimelineRun, AgentTimelineSpan, AgentTimelineTool, SpanKind } from "./model";
export interface AgentTimelineProps {
    /** The recorded run, or a run in progress with `live`. */
    run: AgentTimelineRun;
    /** Replay the run from the start on mount, unless reduced motion is on. Otherwise it rests on the finished run. */
    autoPlay?: boolean;
    /** Playback speed, controlled. */
    speed?: number;
    defaultSpeed?: number;
    onSpeedChange?: (speed: number) => void;
    /** The speeds the speed control offers. One or none hides the control. */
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
export declare function AgentTimeline({ run, autoPlay, speed: speedProp, defaultSpeed, onSpeedChange, speeds, live, onSpanSelect, onComplete, className, style, }: AgentTimelineProps): import("react").JSX.Element;
