import { type AgentModel, type AgentTask, type PullRequest } from "./model";
export type PrPhase = "idle" | "creating" | "error";
export type CardEnter = "none" | "grow" | "fresh";
interface TaskCardProps {
    task: AgentTask;
    model?: AgentModel;
    now: number;
    detailsId: string;
    expanded: boolean;
    /** The pull request to show: the task's own wins over a locally created one. */
    pullRequest?: PullRequest;
    prPhase: PrPhase;
    enter: CardEnter;
    exiting: boolean;
    reduced: boolean;
    onToggle: () => void;
    onCreatePullRequest: () => void;
    onCancel: () => void;
    onRetry: () => void;
    onArchive: () => void;
    onExited: () => void;
}
export declare function TaskCard(props: TaskCardProps): import("react").JSX.Element;
export {};
