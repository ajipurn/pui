import { type AgentModel, type AgentTask, type Filter, type PullRequest, type Repository, type StartRequest } from "./model";
export type { AgentModel, AgentTask, ChangedFile, Filter, PullRequest, Repository, StartRequest, TaskStatus, TaskStep } from "./model";
export { sampleModels, sampleRepositories } from "./sample-data";
export interface AgentTasksProps {
    /** Newest first. Passing it makes the list controlled: nothing is simulated and every action calls back. */
    tasks?: AgentTask[];
    repositories?: Repository[];
    models?: AgentModel[];
    onStart?: (request: StartRequest) => void | Promise<void>;
    onCreatePullRequest?: (task: AgentTask) => PullRequest | Promise<PullRequest>;
    onCancel?: (task: AgentTask) => void;
    onRetry?: (task: AgentTask) => void;
    onArchive?: (task: AgentTask) => void;
    defaultFilter?: Filter;
    className?: string;
}
/**
 * A home for background coding agents: a composer starts a task on a repository, branch and model,
 * and each card follows it from queued to ready for review, then to a pull request. Without `tasks`
 * the block simulates its runs and says so to assistive technology.
 */
export declare function AgentTasks({ tasks: controlled, repositories, models, onStart, onCreatePullRequest, onCancel, onRetry, onArchive, defaultFilter, className, }: AgentTasksProps): import("react").JSX.Element;
