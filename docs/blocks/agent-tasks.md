# agent-tasks

A home for background coding agents. A composer starts a task on a repository, branch, and model, and each card follows the task from queued to ready for review, then to a pull request. The app owns the tasks: every action calls back, and the result comes back through `tasks`. The block only animates what it is given, and ticks the elapsed time of active tasks from their `startedAt`.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `tasks` | `AgentTask[]` | required | Newest first. Status, the live step, steps, changed files, checks, and the pull request all come from here. |
| `repositories` | `Repository[]` | required | The composer's repository picker. The first one is picked until the user picks another, also when the list loads after mount. |
| `models` | `AgentModel[]` | required | The composer's model picker. The first one is picked until the user picks another. |
| `onStart` | `(request: StartRequest) => void \| Promise<void>` | required | Start, or ⌘↵ in the field. Add the new task to `tasks`. Return a Promise to keep Start busy until it settles. A rejection shows the error's `message` under the composer and keeps the prompt. |
| `onCreatePullRequest` | `(task: AgentTask) => void \| Promise<void>` | – | Shows Create pull request on ready and merged tasks that have no `pullRequest`. Busy while the Promise runs; a rejection turns the button into Try again. Set `task.pullRequest` to show the pull request. |
| `onCancel` | `(task: AgentTask) => void` | – | Shows Cancel on queued, setting-up, and running tasks. Report the stop by setting `status: "cancelled"`. |
| `onRetry` | `(task: AgentTask) => void` | – | Shows Retry on failed and cancelled tasks. |
| `onArchive` | `(task: AgentTask) => void` | – | Shows Archive on finished tasks. Remove the task from `tasks`; its card collapses out. |
| `onRestore` | `(task: AgentTask) => void` | – | After an archive, offers Undo for 6 seconds. Put the task back in `tasks`. No Undo without it. |
| `filter` | `Filter` | – | The selected filter, when the app owns it. |
| `defaultFilter` | `Filter` | `"all"` | The first filter when the block owns it. |
| `onFilterChange` | `(filter: Filter) => void` | – | Called when the user picks a filter. |
| `className` | `string` | – | Added to the root. |

The screen reader status line announces runs that leave an active status (`ready`, `failed`, `cancelled`) and pull requests that appear, whoever changed them.

## Types

All exported from `agent-tasks.tsx`.

```ts
type Provider = "anthropic" | "openai" | "google";
interface AgentModel { id: string; name: string; short: string; provider: Provider }  // `short` labels the chip and cards
interface Repository { name: string; branches: string[]; defaultBranch: string }
interface StartRequest { prompt: string; repo: string; branch: string; model: string }  // `model` is an AgentModel id

type TaskStatus = "queued" | "setting-up" | "running" | "ready" | "merged" | "failed" | "cancelled";
type StepState = "done" | "active" | "failed" | "stopped";
type FileChange = "added" | "modified" | "deleted";
type ChecksState = "passed" | "failed" | "pending";
type Filter = "all" | "running" | "review" | "merged";

interface TaskStep { text: string; state: StepState; seconds?: number; detail?: string }
interface ChangedFile { path: string; change: FileChange; additions: number; deletions: number }
interface PullRequest { number: number; url?: string; state?: "open" | "merged" | "closed" }

interface AgentTask {
  id: string;
  title: string;
  repo: string;
  branch: string;
  baseBranch?: string;
  model: string;          // an AgentModel id
  status: TaskStatus;
  startedAt: number;      // epoch ms
  finishedAt?: number;    // epoch ms
  step?: string;          // the live line while running
  steps?: TaskStep[];
  files?: ChangedFile[];  // the diff totals are summed from these
  checks?: ChecksState;
  pullRequest?: PullRequest;
  error?: string;         // why a failed run stopped
}
```

## Usage

```tsx
import { AgentTasks, type AgentModel, type Repository } from "@/components/pui/blocks/agent-tasks/agent-tasks";

function Agents({ repositories, models }: { repositories: Repository[]; models: AgentModel[] }) {
  const tasks = useTasks(); // your store, updated from the server as runs progress
  return (
    <AgentTasks
      tasks={tasks}
      repositories={repositories}
      models={models}
      onStart={(request) => api.startTask(request)}
      onCreatePullRequest={(task) => api.openPullRequest(task.id)}
      onCancel={(task) => api.cancelTask(task.id)}
      onRetry={(task) => api.retryTask(task.id)}
      onArchive={(task) => api.archiveTask(task.id)}
      onRestore={(task) => api.unarchiveTask(task.id)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `tasks`, `repositories`, `models`, and `onStart` are required. Without `tasks` the block no longer simulates runs, and `sampleModels` and `sampleRepositories` are no longer exported; the gallery's copies live in `src/demos/data/agent-tasks.ts`.
- `onCreatePullRequest` returns `void | Promise<void>` instead of a `PullRequest`. The block no longer keeps a pull request of its own: set `task.pullRequest`.
- Archiving no longer hides the task inside the block. Remove it from `tasks` in `onArchive`. The new `onRestore` handles Undo, which used to only unhide the task.
- An action shows only when its handler is passed: Create pull request, Cancel, Retry, and Archive.
- New: `filter` and `onFilterChange`, next to `defaultFilter`.
- The filter bar is pui's `SegmentedControl`, and Start, Cancel, Retry, Create pull request, Undo, and Archive are pui `Button` / `IconButton` (`sm`), with pui's radius and colors. Archive's tooltip is pui's `Tooltip`. Create pull request shows pui's loading spinner instead of "Creating pull request".
- The block's private `segmented-control` and tooltip are gone.
