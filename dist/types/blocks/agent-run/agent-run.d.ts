import { type ReactNode } from "react";
import type { AgentRunState, ProposedChange, PullRequest, RunScript } from "./types";
export { useSimulatedRun } from "./simulation";
export { sampleScript } from "./sample-script";
export type * from "./types";
export interface AgentRunProps {
    /** What the agent was asked to do, shown as the card title. */
    task?: string;
    /** The model doing the work. The mark is decorative; the name is read out. */
    model?: {
        name: string;
        mark?: ReactNode;
    };
    /** The simulated run. Ignored when `run` is set. */
    script?: RunScript;
    /** A live run from your agent runtime; the card renders exactly what you pass. */
    run?: AgentRunState;
    /** Start the simulation once the card is on screen. When false, the card shows a Start run button. */
    autoPlay?: boolean;
    onApprove?: (change: ProposedChange) => void;
    onReject?: (change: ProposedChange, reason: string) => void;
    /** Opens a pull request from the result. Throw to report a failure. Without it the preview simulates PR #482. */
    onOpenPullRequest?: () => Promise<PullRequest | void> | PullRequest | void;
    onRestart?: () => void;
    className?: string;
}
/**
 * One card that follows an AI coding agent through a task: steps stream in, tool steps open in place, the agent
 * stops on a diff for approval, and the run ends in a folded step line and a result.
 */
export declare function AgentRun({ task, model, script, run, autoPlay, onApprove, onReject, onOpenPullRequest, onRestart, className, }: AgentRunProps): import("react").JSX.Element;
