import type { CSSProperties } from "react";
import { AgentStatus, type AgentStep } from "@/components/pui/agent-status/agent-status";
import { FilePenIcon, SquareTerminalIcon } from "@/components/pui/agent-status/icons";

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 20, width: "min(460px, 100%)" };
const row: CSSProperties = { display: "flex", justifyContent: "center", minHeight: 40 };
const tall: CSSProperties = { ...row, minHeight: 220, alignItems: "flex-start" };

const mark = (hue: number) => <span style={{ display: "block", width: 12, height: 12, borderRadius: 3, background: `oklch(0.62 0.15 ${hue})` }} />;
const minutesAgo = (m: number) => Date.now() - m * 60_000;

/** A deploy run that stopped at a migration and waits for a person. */
const DEPLOY_STEPS: AgentStep[] = [
  { id: "build", label: "Built the release image", icon: SquareTerminalIcon, status: "done", durationMs: 74_000 },
  { id: "migrate", label: "Run migration 0042", icon: FilePenIcon, status: "waiting" },
  { id: "rollout", label: "Roll out to production", status: "pending" },
];

/** Three runs with app data: one waiting on a very long approval, one failed, and a fresh run with no steps yet, opened. */
export function Examples() {
  return (
    <div style={root}>
      <div style={row}>
        <AgentStatus
          status="needs-input"
          agent={{ name: "Release captain", mark: mark(150) }}
          activity={{ label: "Waiting for approval to run migration 0042_add_invoice_line_items_and_backfill_historical_totals on the primary database" }}
          steps={DEPLOY_STEPS}
          startedAt={minutesAgo(3)}
          onApprove={() => {}}
          onDeny={() => {}}
        />
      </div>
      <div style={row}>
        <AgentStatus status="failed" agent={{ name: "Docs writer", mark: mark(30) }} activity={{ label: "Rate limited by the search API" }} startedAt={minutesAgo(12)} endedAt={minutesAgo(1)} onRetry={() => {}} />
      </div>
      <div style={tall}>
        <AgentStatus status="idle" agent={{ name: "Triage" }} steps={[]} defaultExpanded onOpenRun={() => {}} />
      </div>
    </div>
  );
}
