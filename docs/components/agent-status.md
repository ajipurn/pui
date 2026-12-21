# agent-status

A compact live status pill for a running AI agent. It shows the agent's mark in a live ring, the current activity, and an elapsed timer. It opens in place into the latest steps and the run's controls. The app reports the run through props, and every control calls back. The pill only animates what it is given and ticks the timer from `startedAt`.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `status` | `AgentRunStatus` | required | The run's state. |
| `activity` | `AgentActivity` | – | What the agent is doing now, shown in the pill. |
| `steps` | `AgentStep[]` | `[]` | The run's steps, shown in the open panel. An empty list shows **No steps yet.** |
| `startedAt` | `number \| Date` | – | When the run started. The timer counts from here. |
| `endedAt` | `number \| Date` | – | When the run ended. The timer stops here. |
| `agent` | `{ name: string; mark?: ReactNode }` | `{ name: "Agent" }` | The agent's name for the accessible label, and its mark in the ring. |
| `onPause` | `() => void` | – | **Pause** in the panel while the status is `working`. |
| `onResume` | `() => void` | – | **Resume** in the panel while the status is `paused`. |
| `onStop` | `() => void` | – | **Stop** in the panel while the run is working or paused. |
| `onApprove` | `() => void` | – | **Approve** in the pill and the panel while the status is `needs-input`. |
| `onDeny` | `() => void` | – | **Deny** next to **Approve**. |
| `onRetry` | `() => void` | – | **Retry** in the pill and the panel while the status is `failed`. |
| `onOpenRun` | `() => void` | – | **Open run** in the panel. It shows **Opened** for a moment after the click. |
| `settleAfter` | `number \| null` | `4000` | How long a done or stopped run stays prominent before the pill quiets down, in ms. `null` keeps it prominent. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Which edge the panel grows from. |
| `expanded` | `boolean` | – | Whether the panel is open, when the app owns it. |
| `defaultExpanded` | `boolean` | `false` | Whether the panel starts open, when the pill owns it. |
| `onExpandedChange` | `(expanded: boolean) => void` | – | Called when the user opens or closes the panel. |
| `maxSteps` | `number` | `5` | How many of the latest steps the panel lists. |
| `notice` | `string` | – | A one-off message for the screen reader live region, such as "Run stopped." |
| `className` | `string` | – | Added to the root. |

Each callback is called with no arguments. Report the result by changing `status`: after `onPause`, set `status` to `"paused"`.

## Types

All exported from `agent-status.tsx`.

```ts
type AgentRunStatus = "idle" | "working" | "needs-input" | "paused" | "done" | "failed" | "stopped";
type AgentIcon = ComponentType<SVGProps<SVGSVGElement>>; // drawn at 16px, hidden from assistive technology

interface AgentActivity {
	label: string;
	icon?: AgentIcon;
	progress?: { value: number; total: number }; // "3 of 12"
}

type AgentStepStatus = "pending" | "active" | "waiting" | "done" | "failed" | "skipped";

interface AgentStep {
	id: string;
	label: string;
	icon?: AgentIcon;
	status: AgentStepStatus;
	startedAt?: number | Date; // when a live step started
	durationMs?: number;       // how long a finished step took
}
```

## Usage

```tsx
import { AgentStatus } from "@/components/pui/agent-status/agent-status";

function RunPill({ runId }: { runId: string }) {
	const run = useAgentRun(runId); // your store, updated from the agent's events
	return (
		<AgentStatus
			status={run.status}
			activity={run.activity}
			steps={run.steps}
			startedAt={run.startedAt}
			endedAt={run.endedAt}
			agent={{ name: run.model.name, mark: <ModelMark model={run.model} /> }}
			onPause={() => api.pause(runId)}
			onResume={() => api.resume(runId)}
			onStop={() => api.stop(runId)}
			onApprove={() => api.approve(runId)}
			onDeny={() => api.deny(runId)}
			onRetry={() => api.retry(runId)}
			onOpenRun={() => router.push(`/runs/${runId}`)}
		/>
	);
}
```

## Breaking changes from v0.3.0

- `status` is required. Without it the pill used to play a simulated coding run.
- `useAgentRunSimulation` and `AgentScenarioId` are no longer exported. The simulation moved to the gallery.
- Callbacks no longer receive the click event.
- The pill's and the panel's buttons are pui's `Button` and `IconButton` at `sm`, 32px tall. They take pui's radii, so the inline actions are no longer fully rounded.
