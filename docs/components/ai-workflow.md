# ai-workflow

A card that shows an automation as a vertical flow: a trigger, AI steps, actions, and at most one branch at the end. The user can add steps from a catalog and remove them. The app owns the test run: it passes the run state in `run`, and the card animates each change. A dot travels down the connector to a step that starts, the step shows **Running**, and its output opens when it is done. **Test run**, **Stop**, and **Retry** call back to the app.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `title` | `string` | required | The workflow's name, also the card's accessible name. |
| `description` | `string` | – | A line under the title. |
| `steps` | `WorkflowStep[]` | – | The flow, when the app owns it. |
| `defaultSteps` | `WorkflowStep[]` | `[]` | The first flow, when the card owns it. An empty flow shows the catalog's triggers. |
| `onStepsChange` | `(steps: WorkflowStep[]) => void` | – | Called with the whole flow after the user adds or removes a step. A new step gets a generated `id`. |
| `catalog` | `WorkflowCatalogItem[]` | `[]` | What the empty state (its triggers) and the add menu (everything else) offer. |
| `run` | `WorkflowRun` | idle | The current test run. Steps missing from `run.steps` are idle. |
| `onRun` | `() => void` | – | **Test run**, or **Run again** after a run ends. The button shows only with this prop. |
| `onStop` | `() => void` | – | **Stop**, while `run.status` is `"running"`. Report the stop by setting `run.status` to `"stopped"`. |
| `onRetry` | `(step: WorkflowStep) => void` | – | **Retry** on a step whose status is `"error"`. |
| `loading` | `boolean` | `false` | Shows skeleton steps. |
| `editable` | `boolean` | `true` | Shows the add menu and the remove buttons. Steps can't be removed during a run, and a trigger can't be removed. |
| `className` | `string` | – | Added to the root. |

The footer summarizes `run`: the step count, **Test run in progress**, **Passed in** the sum of the done steps' `durationMs`, **Failed at** the step in error, or **Stopped**. After an edit, the footer shows the step count until `run` changes. When a branch step is done with a `route` output, the card shows the path the run took. Mark the steps of the other paths `"skipped"`.

## Types

All exported from `ai-workflow.tsx`.

```ts
type AppId = "gmail" | "slack" | "linear" | "claude" | "notion" | "sheets" | "hubspot" | "zendesk" | "github" | "stripe" | "branch";
type WorkflowApp = AppId | { name: string; mark: ReactNode };
type StepKind = "trigger" | "ai" | "action" | "branch";

interface WorkflowStep {
	id: string;
	kind: StepKind;
	app: WorkflowApp;
	title: string;
	detail?: string;
	activity?: string;       // the shimmering line while the step runs
	paths?: WorkflowPath[];  // branches only; a branch must be the last top-level step
}
interface WorkflowPath { id: string; label: string; steps: WorkflowStep[] }
type WorkflowCatalogItem = Omit<WorkflowStep, "id">;

type WorkflowOutput =
	| { type: "email"; from: string; address?: string; subject: string; preview: string }
	| { type: "label"; label: string; confidence?: number; reason?: string }
	| { type: "route"; pathId: string; note?: string }
	| { type: "message"; channel: string; author: string; text: string }
	| { type: "record"; id: string; title: string; meta?: string }
	| { type: "text"; text: string };

type StepStatus = "idle" | "running" | "done" | "error" | "skipped";
interface StepRun { status: StepStatus; durationMs?: number; output?: WorkflowOutput; error?: string }
type RunStatus = "idle" | "running" | "passed" | "failed" | "stopped";
interface WorkflowRun { status: RunStatus; steps: Record<string, StepRun> }
```

## Usage

```tsx
import { AiWorkflow, type WorkflowRun } from "@/components/pui/ai-workflow/ai-workflow";

function WorkflowEditor({ workflow }: { workflow: Workflow }) {
	const [steps, setSteps] = useState(workflow.steps);
	const run: WorkflowRun = useTestRun(workflow.id); // your server pushes step updates
	return (
		<AiWorkflow
			title={workflow.name}
			description={workflow.description}
			steps={steps}
			onStepsChange={(next) => {
				setSteps(next);
				api.saveSteps(workflow.id, next);
			}}
			catalog={workflow.catalog}
			run={run}
			onRun={() => api.startTestRun(workflow.id)}
			onStop={() => api.stopTestRun(workflow.id)}
			onRetry={(step) => api.retryStep(workflow.id, step.id)}
		/>
	);
}
```

## Breaking changes from v0.3.0

- The card no longer runs the flow. `onRunStep`, `onRunComplete`, and `autoPlay` are gone. Pass the run state in `run`, and handle `onRun`, `onStop`, and `onRetry`.
- The step fields that only the simulation used are gone: `WorkflowStep.output`, `durationMs`, and `error`. A step's output, duration, and error now come in `run.steps[id]`.
- `title` is required. It used to default to the sample workflow's name, and `description` to its trigger address.
- `defaultSteps` and `catalog` default to empty lists. The sample flow, the sample catalog, and the failing flow are no longer exported: `workflowSampleSteps`, `workflowSampleCatalog`, and `workflowFailingSteps` moved to the gallery.
- The footer no longer says that runs are simulated.
- **Test run**, the remove buttons, **Retry**, and the add menu's trigger are pui's `Button` and `IconButton`, and the branch's path picker is pui's `SegmentedControl` at `xs`. They take pui's sizes and radii.
