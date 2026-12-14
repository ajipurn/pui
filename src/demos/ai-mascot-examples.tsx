import type { CSSProperties } from "react";
import { AiMascot, type MascotStatus, type MascotTone } from "@/components/pui/ai-mascot/ai-mascot";

interface Assistant {
  name: string;
  status: MascotStatus;
  tone?: MascotTone;
  color?: string;
  note: string;
}

/** A team of assistants, each in its own state, one with a name long enough to wrap. */
const TEAM: Assistant[] = [
  { name: "Nova", status: "thinking", color: "oklch(0.62 0.13 190)", note: "Reading 12 files" },
  { name: "Pip", status: "done", tone: "soft", note: "Summary ready" },
  { name: "Quartermaster of the quarterly reconciliation and audit preparation workflow", status: "error", tone: "ink", note: "Ledger locked" },
];

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 20, width: "min(440px, 100%)", fontSize: "var(--pui-text-base)", lineHeight: "var(--pui-leading-compact)" };
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 12, minWidth: 0 };
const text: CSSProperties = { display: "grid", minWidth: 0, overflowWrap: "anywhere" };
const note: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

export function Examples() {
  return (
    <div style={root}>
      <div style={{ ...row, justifyContent: "center" }}>
        <AiMascot size={88} name="Nova" status="listening" color="oklch(0.62 0.13 190)" />
      </div>
      {TEAM.map((assistant) => (
        <div key={assistant.name} style={row}>
          <AiMascot size={32} name={assistant.name} status={assistant.status} tone={assistant.tone} color={assistant.color} followPointer={false} />
          <span style={text}>
            <span>{assistant.name}</span>
            <span style={note}>{assistant.note}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
