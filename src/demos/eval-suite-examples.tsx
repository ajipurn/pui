import { useState } from "react";
import { EvalSuite, type EvalRun, type EvalTriage } from "@/components/pui/blocks/eval-suite/eval-suite";
import { emptySuite, exampleRun, exampleRuns, exampleSuite } from "./data/eval-suite";

/** A finished run held in plain state; triage answers at once, the way an app with a local store would. */
function FinishedRun() {
  const [triage, setTriage] = useState<Record<string, EvalTriage>>({});
  return (
    <EvalSuite
      suite={exampleSuite}
      runs={exampleRuns}
      run={exampleRun}
      triage={triage}
      onTriage={(caseId, action) => setTriage((t) => ({ ...t, [caseId]: action === "expected" ? { kind: "expected" } : { kind: "issue", key: "FIN-77" } }))}
      onUndoTriage={(caseId) => setTriage(({ [caseId]: _, ...rest }) => rest)}
      defaultFilter="all"
    />
  );
}

/** Before the first run, with no history: Run scores every case at once. */
function FirstRun() {
  const [run, setRun] = useState<EvalRun>();
  return (
    <EvalSuite
      suite={emptySuite}
      runs={[]}
      run={run}
      defaultFilter="failed"
      onRun={() => setRun({ id: `t-${Date.now()}`, status: "done", seconds: 4, results: emptySuite.cases.map((c) => ({ caseId: c.id, outcome: "pass", costUsd: 0.01 })) })}
    />
  );
}

export function Examples() {
  return (
    <div style={{ display: "grid", gap: 24, justifyItems: "center", width: "min(523.25px, 100%)" }}>
      <div style={{ width: "min(523.25px, 100%)" }}>
        <FinishedRun />
      </div>
      <div style={{ width: "min(380px, 100%)" }}>
        <FirstRun />
      </div>
    </div>
  );
}
