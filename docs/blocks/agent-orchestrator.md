# agent-orchestrator

A lead agent writes a plan, splits it across subagents that work in parallel lanes, and merges what they return into a summary with the run's totals. The app owns the run: `run` is a function that talks to your runtime and yields `OrchestratorEvent`s. Run and Run again call it, Stop aborts its signal, and the block renders the events as they arrive. The block keeps the run's state itself, reduced from the events, and never makes up progress.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `goal` | `string` | required | What the lead was asked to do, the card title. |
| `workers` | `OrchestratorWorker[]` | required | The subagents, one lane each, in order. More than 4 stack the lanes. |
| `lead` | `OrchestratorLead` | required | The lead agent that plans and merges. |
| `run` | `OrchestratorRun` | required | Called on Run and Run again with the goal, plan, workers, the live concurrency, and an `AbortSignal` that Stop aborts. A new run aborts the previous one. |
| `plan` | `OrchestratorSubtask[]` | – | Subtasks known before the run; they reach `run` in its context. Leave it out when the lead plans at run time: lanes fill from `plan` events either way. Before the run, the summary waits for `plan.length` results, or one per worker without a plan. |
| `concurrency` | `number` | – | How many lanes may work at once, when the app owns it. Clamped to 1…min(4, workers). |
| `defaultConcurrency` | `number` | min(4, workers) | The first limit when the block owns it. |
| `onConcurrencyChange` | `(value: number) => void` | – | Called when the user picks a limit. `run` reads the live value through `context.concurrency()`. |
| `autoStart` | `boolean` | `false` | Calls `run` once, the first time the block scrolls into view, unless the reader prefers reduced motion. |
| `onComplete` | `(result: OrchestratorResult) => void` | – | Called on the `done` event with the summary, the totals, and every lane's result. |
| `className` | `string` | – | Added to the root. |

## Types

All exported from `agent-orchestrator.tsx`.

```ts
interface OrchestratorWorker { id: string; name: string; mark?: ReactNode }
interface OrchestratorLead { name: string; mark?: ReactNode }
interface OrchestratorSubtask { id: string; title: string; instruction?: string; workerId?: string }  // workerId picks the lane

interface OrchestratorRunContext {
  goal: string;
  plan: OrchestratorSubtask[];   // [] when the prop is left out
  workers: OrchestratorWorker[];
  concurrency: () => number;     // the live limit
  signal: AbortSignal;           // aborted by Stop, Run again, or unmount
}
type OrchestratorRun = (context: OrchestratorRunContext) => AsyncIterable<OrchestratorEvent>;

type OrchestratorEvent =
  | { type: "plan"; subtask: OrchestratorSubtask }
  | { type: "dispatch"; subtaskId: string }
  | { type: "tool"; subtaskId: string; tool: string; target?: string }
  | { type: "toolResult"; subtaskId: string; detail?: string }
  | { type: "output"; subtaskId: string; delta: string; newLine?: boolean }
  | { type: "usage"; subtaskId?: string; tokens: number; cost: number }  // no subtaskId: the lead's usage
  | { type: "error"; subtaskId: string; message: string; retryInMs?: number }
  | { type: "retry"; subtaskId: string }
  | { type: "result"; subtaskId: string; text: string }
  | { type: "fail"; subtaskId: string; message: string }
  | { type: "summary"; delta: string }
  | { type: "done" };

interface OrchestratorResult {
  summary: string;
  tokens: number;
  cost: number;
  wallMs: number;
  sequentialMs: number;
  speedup: number;
  lanes: OrchestratorLaneResult[];
}
interface OrchestratorLaneResult {
  subtask: OrchestratorSubtask;
  worker: OrchestratorWorker;
  status: "returned" | "failed" | "stopped";
  text: string;
  tokens: number;
  cost: number;
  ms: number;
}
```

## Usage

```tsx
import { AgentOrchestrator, type OrchestratorEvent, type OrchestratorRun, type OrchestratorWorker } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";

// Streams the runtime's server-sent events until the run ends or Stop aborts the request.
const run: OrchestratorRun = async function* ({ goal, workers, concurrency, signal }) {
  const response = await fetch("/api/orchestrations", {
    method: "POST",
    body: JSON.stringify({ goal, workers: workers.map((w) => w.id), concurrency: concurrency() }),
    signal,
  });
  for await (const event of readEvents<OrchestratorEvent>(response.body!, signal)) yield event;
};

function PricingResearch({ workers }: { workers: OrchestratorWorker[] }) {
  const [limit, setLimit] = useState(2);
  return (
    <AgentOrchestrator
      goal="Compare our pricing page with four competitors and suggest changes"
      lead={{ name: "Claude Opus 5.5", mark: <ClaudeLogo /> }}
      workers={workers}
      run={run}
      concurrency={limit}
      onConcurrencyChange={setLimit}
      onComplete={(result) => saveReport(result.summary, result.lanes)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `goal`, `workers`, `lead`, and `run` are required. The block no longer falls back to a simulated run: the exports `simulateOrchestration` and `samplePlan` are gone. The gallery's simulation lives in `src/demos/agent-orchestrator-simulation.ts` and its sample data in `src/demos/data/agent-orchestrator.tsx`.
- `plan` no longer defaults to the sample plan. Without it `run` receives `plan: []`.
- `autoStart` defaults to `false`, so a real run never starts because the block scrolled into view. Pass `autoStart` for the old behaviour.
- The first announcement is "Planning." The simulated-run note ("This is a simulated run; nothing is sent.") is gone with the simulation.
- The concurrency control is pui's `SegmentedControl` (`md`), and Run / Stop / Run again and Copy summary are pui `Button`s (`md` and `sm` ghost), with pui's radius, colors, and label morph. Copy summary's width now springs between "Copy summary", "Copied", and "Failed" instead of holding the widest label.
- The block's private `segmented-control` and its hand-rolled Run and Copy buttons are gone.
