# agent-run

One card that follows an AI coding agent through a task. Steps stream in, tool steps open in place, the agent stops on a diff for approval, and the run ends in a folded step line and a result. The app owns the run: pass its state as `run` and update it as your runtime reports progress. Every action calls back. The block animates the state it is given and never advances a run by itself.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `task` | `string` | required | What the agent was asked to do, the card title. |
| `model` | `AgentRunModel` | required | The model doing the work. The mark is decorative; the name is read out. |
| `run` | `AgentRunState` | required | The run as your runtime reports it. The card renders exactly this. |
| `onStart` | `() => void` | – | Shows Start run while `run.status` is `"idle"`. Move the run to `"working"`. |
| `onApprove` | `(change: ProposedChange) => void` | – | Approve on the waiting change. Mark the step `"done"` with `outcome: { decision: "approved" }` and continue. Focus moves to the step once `run` changes. |
| `onReject` | `(change: ProposedChange, reason: string) => void` | – | Send back on the waiting change, with the person's note. Mark the step `"rejected"` with the reason, then revise or stop the run. |
| `onOpenPullRequest` | `(result: RunResult) => Promise<PullRequest \| void> \| PullRequest \| void` | – | Shows Open pull request under a finished result. Pending (pui's loading spinner) until it settles. A `PullRequest` shows "PR #n opened"; `void` goes back to idle; a rejection goes back to idle and announces the failure. A pull request belongs to one finished run: when `run.status` leaves `"done"`, `"stopped"` or `"failed"`, the button starts back at idle. Key the card by run id if you swap one finished run for another. |
| `onRestart` | `() => void` | – | Shows the restart button in the header and Run again on a stopped or failed run. Start the task over in `run`. |
| `className` | `string` | – | Added to the root. |

Pass `onApprove` and `onReject` whenever your run can stop on a change: the decision footer always shows on a waiting step.

## Types

All exported from `agent-run.tsx`.

```ts
interface AgentRunModel { name: string; mark?: ReactNode }

type RunStatus = "idle" | "working" | "waiting" | "done" | "stopped" | "failed";
interface AgentRunState {
  status: RunStatus;
  elapsedMs: number;        // time the agent worked; waiting for a person does not count
  steps: RunStep[];
  result?: RunResult;       // shown once the run is done, stopped or failed
}

type StepMark = "think" | "read" | "search" | "edit" | "terminal" | "review" | "npm" | "typescript" | "github";
type StepStatus = "running" | "waiting" | "done" | "rejected";
interface RunStep {
  id: string;
  mark: StepMark;
  icon?: ReactNode;         // your own icon, in place of the mark's
  verb: string;             // "Reading", while running
  doneVerb: string;         // "Read", once done
  target?: string;
  doneTarget?: string;
  status: StepStatus;
  elapsedMs?: number;       // shown once the step is done
  progress?: { value: number; total: number };  // "3 of 12" while running
  io?: StepIO;
  text?: string;
  change?: ProposedChange;  // a step with a change waits for approval
}
interface StepIO { input: string; output: string[] }

interface ProposedChange { id: string; summary: string; files: ChangedFile[]; outcome?: ChangeOutcome }
type ChangeOutcome = { decision: "approved" } | { decision: "rejected"; reason: string };
interface ChangedFile { path: string; status: "added" | "modified" | "deleted"; lines: DiffLine[] }
interface DiffLine { type: "add" | "del" | "ctx"; old?: number; new?: number; text: string }

interface RunResult { summary: string; files: ResultFile[]; tests?: { passed: number; total: number }; checks?: string[] }
interface ResultFile { path: string; additions: number; deletions: number }
interface PullRequest { number: number; url: string }
```

`"stopped"` is a run a person or the app stopped: the header reads Stopped with the stop mark, and the result shows its summary. `"failed"` is a run that ended in an error, such as the provider rejecting the request: the header reads Failed in the danger tone with an alert mark, and the summary shows as an error. Both keep Run again when `onRestart` is set. Map a cancelled or interrupted run to `"stopped"` and a run the provider or a tool failed to `"failed"`, with the error in `result.summary`.

## Usage

```tsx
import { AgentRun, type AgentRunState } from "@/components/pui/blocks/agent-run/agent-run";

function TaskRun({ taskId }: { taskId: string }) {
  const run: AgentRunState = useAgentRun(taskId); // your store, updated from the runtime's events
  return (
    <AgentRun
      task="Add rate limiting to the public API"
      model={{ name: "Claude Sonnet 5.5", mark: <ClaudeLogo /> }}
      run={run}
      onStart={() => api.startRun(taskId)}
      onApprove={(change) => api.approve(taskId, change.id)}
      onReject={(change, reason) => api.reject(taskId, change.id, reason)}
      onOpenPullRequest={(result) => api.openPullRequest(taskId, result.summary)}
      onRestart={() => api.restartRun(taskId)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `task`, `model`, and `run` are required. The block no longer plays a simulated run: `script`, `autoPlay`, and the exports `useSimulatedRun`, `sampleScript`, `RunScript`, and `ScriptStep` are gone. The gallery's simulation lives in `src/demos/agent-run-simulation.ts` and its sample run in `src/demos/data/agent-run.tsx`.
- Start run shows only when `onStart` is passed and the run is idle (it used to show with `autoPlay={false}`).
- `onOpenPullRequest` receives the `RunResult`. Without it there is no pull request button; the block no longer simulates PR #482.
- The restart button and Run again show only when `onRestart` is passed.
- The buttons are pui `Button` / `IconButton` (`sm`), the note field is pui `Input`, and the restart tooltip is pui `Tooltip`, with pui's radius and colors. Open pull request shows pui's loading spinner instead of "Opening", and the opened pull request turns into a secondary button whose width springs to the new label.
- The block's private `button`, `input`, and `tooltip` are gone.
