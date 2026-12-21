# eval-suite

One card for running an evaluation suite on a new version of an LLM feature against its baseline. It shows a live grid of graded cases per category, the score against the baseline, cost, time, and run history, and a case list that opens into a side-by-side drilldown with the judge's rubric and triage. The app runs the suite and reports the run through `run`; the block draws it and counts its numbers up. Triage results come back through `triage`.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `suite` | `EvalSuiteData` | required | The suite: name, versions and models, judge, rubric, categories, and cases with their baseline outcomes. |
| `runs` | `EvalRunRecord[]` | required | Earlier runs, oldest first. The last seven draw the history line; pass `[]` for none. |
| `run` | `EvalRun` | – | The current run: its status, the results so far, the cases in flight, and its time. Leave it out before the first run. |
| `onRun` | `() => void \| Promise<void>` | – | Shows Run (Run again, Try again after a failure). Start a run and report it through `run`. A returned Promise keeps the button busy until it settles; a rejection is announced with its `message`. No button without it. |
| `onStop` | `() => void` | – | While `run.status` is `"running"`, the button is Stop and calls this. Set `status: "stopped"`. Without it, Stop is disabled. |
| `triage` | `Record<string, EvalTriage>` | `{}` | How each case was triaged, by case id. A triaged regression counts in "N of M triaged" and shows its tag in the list. |
| `onTriage` | `(caseId: string, action: TriageAction) => void \| Promise<void>` | – | Shows Mark as expected and Open issue in each drilldown. The pressed button is busy while the Promise runs; a rejection is announced and the buttons come back. Report the result through `triage`. |
| `onUndoTriage` | `(caseId: string) => void` | – | Shows Undo on a case marked as expected. Remove the case from `triage`. |
| `tracker` | `IssueTracker` | – | Where Open issue files issues: its name ends the confirmation ("ENG-9 opened in Linear") and its mark sits on the button and the tags. Without it the confirmation reads "ENG-9 opened". |
| `filter` | `EvalFilter` | – | The case list's filter, when the app owns it. |
| `defaultFilter` | `EvalFilter` | `"regressions"` | The first filter when the block owns it. |
| `onFilterChange` | `(filter: EvalFilter) => void` | – | Called when the user picks a filter, or clicks a grid cell whose case needs another filter. |
| `className` | `string` | – | Added to the root. |

The screen reader status line announces a run as it starts, stops, fails, or finishes (with the score against the baseline), and each triage change, whoever made it.

## Types

All exported from `eval-suite.tsx`.

```ts
type Outcome = "pass" | "fail" | "error";
type EvalFilter = "all" | "failed" | "regressions" | "improved";
type TriageAction = "expected" | "issue";

interface EvalModel { name: string; brand?: "claude" | "openai"; mark?: ReactNode }  // `mark` replaces the built-in brand mark

interface EvalCase {
  id: string;
  category: string;
  title: string;
  baseline: Outcome;           // how the baseline version did
  input?: string;              // input, expected, or baselineOutput opens a drilldown
  expected?: string;
  baselineOutput?: string;
  baselineScores?: number[];   // one 1 to 5 score per rubric criterion
}

interface EvalSuiteData {
  name: string;
  candidate: { version: string; model: EvalModel };
  baseline: { version: string; model: EvalModel };
  judge: EvalModel;
  categories?: string[];       // row order; defaults to the order cases mention them
  rubric: string[];
  cases: EvalCase[];
  estimate?: { costUsd: number; seconds: number };  // shown before the first run
}

interface EvalRunRecord { id: string; label: string; score: number; date?: string }  // score: pass rate in percent

interface EvalCaseResult {
  caseId: string;
  outcome: Outcome;
  output?: string;
  scores?: number[];
  rationale?: string;
  error?: string;
  costUsd?: number;
}

interface EvalRun {
  id: string;                  // new for every run, so the numbers jump instead of counting down
  status: "running" | "done" | "stopped" | "failed";
  results: EvalCaseResult[];   // in arrival order; a later result for a case replaces the earlier one
  inFlight?: string[];         // case ids being scored now; their cells pulse
  seconds: number;
  error?: string;              // why a failed run stopped
}

type EvalTriage = { kind: "expected" } | { kind: "issue"; key: string };
interface IssueTracker { name: string; mark?: ReactNode }
```

## Usage

```tsx
import { EvalSuite, type EvalRun, type EvalTriage } from "@/components/pui/blocks/eval-suite/eval-suite";

function SuitePage({ suite, history }: { suite: EvalSuiteData; history: EvalRunRecord[] }) {
  const run = useEvalRun(suite.id);       // your store, fed by the run's event stream
  const triage = useTriage(suite.id);     // Record<caseId, EvalTriage>
  return (
    <EvalSuite
      suite={suite}
      runs={history}
      run={run}
      onRun={() => api.startRun(suite.id)}
      onStop={() => api.stopRun(run!.id)}
      triage={triage}
      onTriage={(caseId, action) => (action === "expected" ? api.markExpected(caseId) : api.openIssue(caseId))}
      onUndoTriage={(caseId) => api.clearTriage(caseId)}
      tracker={{ name: "Linear", mark: <LinearLogo /> }}
    />
  );
}
```

## Breaking changes from v0.3.0

- `suite` and `runs` are required. The block no longer falls back to the sample suite or simulates a run; the gallery's copies live in `src/demos/data/eval-suite.ts` and `src/demos/eval-suite-simulation.ts`.
- `onRun` no longer runs the suite: it was an `EvalRunner` that the block called with the suite and an abort signal, consuming the results it yielded. Now it starts a run, and the run comes back through the new `run` prop. `EvalRunner` and `EvalRunContext` are gone, and the new `onStop` replaces the abort signal.
- `onTriage` returns `void | Promise<void>`; it no longer returns the issue key. Pass the outcome through the new `triage` prop. Without `onTriage` there are no triage buttons (Mark as expected used to work locally, and Open issue was simulated). `EvalTriageHandler` is gone.
- Undo calls the new `onUndoTriage` and shows only with it.
- Open issue no longer names Linear or draws its mark. Pass `tracker`.
- New: `filter` and `onFilterChange`, next to `defaultFilter`.
- Run and the triage buttons are pui `Button`s (`sm`), and the case filter is pui's `SegmentedControl` (`sm`), with pui's radius and colors. The block's private `button` is gone.
- Grid cells stop at 28px, so a category with a few cases keeps small squares. The suite in the preview is unchanged.
