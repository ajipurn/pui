# agent-timeline

A compact timeline of one orchestrated agent run. Each agent is a row on a shared time axis, connectors show handoffs, and a playhead replays the run while the header counts time, tokens, and cost. The app passes the recorded run. The timeline replays it with `autoPlay`, or follows a run in progress with `live`; it never makes up spans or progress.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `run` | `AgentTimelineRun` | required | The agents, spans, and handoffs. Times are seconds from the start of the run. |
| `autoPlay` | `boolean` | `false` | Replay the run from the start on mount. Reduced motion skips the replay. Without it the timeline rests on the finished run, and Play replays it. |
| `live` | `boolean` | `false` | Follow a run in progress: the clock counts from `run.startedAt`, and a span without `end` grows with it. Set it to `false` when the run ends; the timeline settles on the summary and calls `onComplete`. |
| `speed` | `number` | – | The playback speed, when the app owns it. |
| `defaultSpeed` | `number` | `1` | The first speed when the timeline owns it. |
| `onSpeedChange` | `(speed: number) => void` | – | Called when the user picks a speed. |
| `speeds` | `number[]` | `[1, 2]` | The speeds the speed control offers. One speed or none hides the control. |
| `onSpanSelect` | `(span: AgentTimelineSpan \| null) => void` | – | Called when the user pins a span (click or Enter) or unpins it (again, or Escape), with the span as passed in. |
| `onComplete` | `() => void` | – | Called each time a replay reaches the end, and when a live run ends. |
| `className` | `string` | – | Added to the root. |
| `style` | `CSSProperties` | – | Set on the root. |

## Types

All exported from `agent-timeline.tsx`.

```ts
type SpanKind = "thinking" | "tool" | "waiting";
type AgentTimelineTool = string | { name: string; mark: ReactNode };

interface AgentTimelineAgent {
  id: string;
  name: string;
  model?: string;      // shown under the name; a known model name gets its vendor mark
  role?: string;       // shown under the name when there is no model
  color?: string;      // any CSS colour; defaults to neutral for the first agent and --series-1 to --series-4 after it
  mark?: ReactNode;    // replaces the vendor mark
  price?: number;      // blended USD per million tokens, for cost
}

interface AgentTimelineSpan {
  id?: string;
  agentId: string;
  kind: SpanKind;
  start: number;       // seconds from the start of the run
  end?: number;        // leave out while the span is open in a live run
  label: string;
  detail?: string;
  tool?: AgentTimelineTool;
  tokens?: number;
  cost?: number;       // overrides tokens × price
  status?: "ok" | "failed";
  retry?: boolean;
}

interface AgentTimelineHandoff { from: string; to: string; at: number; label?: string }  // agent ids, seconds

interface AgentTimelineRun {
  title?: string;      // "Agent run" when left out
  agents: AgentTimelineAgent[];
  spans: AgentTimelineSpan[];
  handoffs?: AgentTimelineHandoff[];
  duration?: number;   // seconds; defaults to the last span's end
  startedAt?: number;  // epoch ms the live clock counts from
}
```

## Usage

```tsx
import { AgentTimeline, type AgentTimelineRun, type AgentTimelineSpan } from "@/components/pui/agent-timeline/agent-timeline";

function RunReplay({ run, inProgress }: { run: AgentTimelineRun; inProgress: boolean }) {
  const [selected, setSelected] = useState<AgentTimelineSpan | null>(null);
  return (
    <>
      <AgentTimeline
        run={run}
        live={inProgress}
        autoPlay={!inProgress}
        speeds={[1, 2, 4]}
        onSpanSelect={setSelected}
        onComplete={() => analytics.track("run_replayed", { title: run.title })}
      />
      {selected ? <SpanDetails span={selected} /> : null}
    </>
  );
}
```

## Breaking changes from v0.3.0

- `run` is required. Without it the timeline no longer shows the sample incident run, and `sampleRun` is no longer exported; the gallery's copy lives in `src/demos/data/agent-timeline.ts`.
- `agents`, `spans`, `handoffs`, and `title` are gone. Put them in `run`.
- `autoPlay` defaults to `false`. It used to default to `true` when no data was passed.
- `speed` is now the controlled speed. The old `speed`, the starting speed, is `defaultSpeed`.
- The play, restart, and speed controls are pui's `IconButton` (size `sm`) and `SegmentedControl` (size `sm`), so they take pui's look.
