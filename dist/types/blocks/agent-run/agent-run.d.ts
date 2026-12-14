import "../../lib/pui-foundation.css";
import type { AgentRunModel, AgentRunState, ProposedChange, PullRequest, RunResult } from "./types";
export type * from "./types";
export interface AgentRunProps {
    /** What the agent was asked to do, shown as the card title. */
    task: string;
    /** The model doing the work. The mark is decorative; the name is read out. */
    model: AgentRunModel;
    /** The run as your agent runtime reports it; the card renders exactly what you pass. */
    run: AgentRunState;
    /** Starts the run. While the run is idle, the card shows a Start run button that calls it. */
    onStart?: () => void;
    /** The person approved the waiting change. Move the step to done in `run` to continue. */
    onApprove?: (change: ProposedChange) => void;
    /** The person sent the waiting change back with a note. Mark the step rejected in `run`. */
    onReject?: (change: ProposedChange, reason: string) => void;
    /** Opens a pull request for the result. Pending until it settles; resolve the pull request to show it, throw to report a failure. Without it the result has no pull request button. */
    onOpenPullRequest?: (result: RunResult) => Promise<PullRequest | void> | PullRequest | void;
    /** Starts the task over. Without it the card has no restart or Run again button. */
    onRestart?: () => void;
    className?: string;
}
/**
 * One card that follows an AI coding agent through a task: steps stream in, tool steps open in place, the agent
 * stops on a diff for approval, and the run ends in a folded step line and a result.
 */
export declare function AgentRun({ task, model, run: state, onStart, onApprove, onReject, onOpenPullRequest, onRestart, className }: AgentRunProps): import("react").JSX.Element;
