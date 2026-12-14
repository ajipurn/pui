import type { CSSProperties } from "react";
import { GhostMascot, type GhostStatus, type GhostTone } from "@/components/pui/ghost-mascot/ghost-mascot";

interface Helper {
  name: string;
  status: GhostStatus;
  tone?: GhostTone;
  color?: string;
  note: string;
}

/** Background helpers, each in its own state, one with a name long enough to wrap. */
const HELPERS: Helper[] = [
  { name: "Boo", status: "writing", color: "oklch(0.7 0.12 300)", note: "Drafting release notes" },
  { name: "Wisp", status: "idle", tone: "sheet", note: "Waiting for a prompt" },
  { name: "Custodian of the shared onboarding checklist for every new hire in the Lisbon office", status: "done", tone: "ink", note: "Checklist sent" },
];

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 20, width: "min(440px, 100%)", fontSize: "var(--pui-text-base)", lineHeight: "var(--pui-leading-compact)" };
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 12, minWidth: 0 };
const text: CSSProperties = { display: "grid", minWidth: 0, overflowWrap: "anywhere" };
const note: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

export function Examples() {
  return (
    <div style={root}>
      <div style={{ ...row, justifyContent: "center" }}>
        <GhostMascot size={88} name="Boo" status="thinking" color="oklch(0.7 0.12 300)" />
      </div>
      {HELPERS.map((helper) => (
        <div key={helper.name} style={row}>
          <GhostMascot size={32} name={helper.name} status={helper.status} tone={helper.tone} color={helper.color} />
          <span style={text}>
            <span>{helper.name}</span>
            <span style={note}>{helper.note}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
