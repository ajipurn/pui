import { type AgentModel, type AgentTask } from "./model";
export type PrPhase = "idle" | "creating" | "error";
export type CardEnter = "none" | "grow" | "fresh";
interface TaskCardProps {
    task: AgentTask;
    model?: AgentModel;
    now: number;
    detailsId: string;
    expanded: boolean;
    prPhase: PrPhase;
    enter: CardEnter;
    exiting: boolean;
    reduced: boolean;
    onToggle: () => void;
    /** Each action shows only when the app handles it. */
    onCreatePullRequest?: () => void;
    onCancel?: () => void;
    onRetry?: () => void;
    onArchive?: () => void;
    onExited: () => void;
}
export declare function TaskCard(props: TaskCardProps): import("react").JSX.Element;
export {};
