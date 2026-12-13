import "../../lib/pui-foundation.css";
import { type AgentModel, type AgentTask, type Filter, type Repository, type StartRequest } from "./model";
export type { AgentModel, AgentTask, ChangedFile, ChecksState, FileChange, Filter, Provider, PullRequest, Repository, StartRequest, StepState, TaskStatus, TaskStep, } from "./model";
export interface AgentTasksProps {
    /** Newest first. The block shows them as given: progress, steps, files and pull requests all come from here. */
    tasks: AgentTask[];
    /** The composer's repository choices; the first is picked until the user picks another. */
    repositories: Repository[];
    /** The composer's model choices; the first is picked until the user picks another. */
    models: AgentModel[];
    /** Start pressed with a prompt. Return a Promise to keep Start busy until it settles; a rejection shows its message and keeps the prompt. */
    onStart: (request: StartRequest) => void | Promise<void>;
    /** Shows Create pull request on finished tasks. Busy while the returned Promise runs, Try again after a rejection. The pull request arrives on `task.pullRequest`. */
    onCreatePullRequest?: (task: AgentTask) => void | Promise<void>;
    /** Shows Cancel on queued and running tasks. Report the stop through `task.status`. */
    onCancel?: (task: AgentTask) => void;
    /** Shows Retry on failed and cancelled tasks. */
    onRetry?: (task: AgentTask) => void;
    /** Shows Archive on finished tasks. Remove the task from `tasks`. */
    onArchive?: (task: AgentTask) => void;
    /** Offers Undo for a few seconds after an archive. Put the task back in `tasks`. */
    onRestore?: (task: AgentTask) => void;
    /** The selected filter, when the app owns it. */
    filter?: Filter;
    defaultFilter?: Filter;
    onFilterChange?: (filter: Filter) => void;
    className?: string;
}
/**
 * A home for background coding agents: a composer starts a task on a repository, branch and model,
 * and each card follows it from queued to ready for review, then to a pull request. The app owns the
 * tasks: every action calls back, and the result comes back through `tasks`.
 */
export declare function AgentTasks({ tasks, repositories, models, onStart, onCreatePullRequest, onCancel, onRetry, onArchive, onRestore, filter: filterProp, defaultFilter, onFilterChange, className, }: AgentTasksProps): import("react").JSX.Element;
