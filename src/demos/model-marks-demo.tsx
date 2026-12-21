import { useState, type CSSProperties } from "react";
import { Input } from "@/components/pui/input/input";
import { MODEL_MARKS, modelMark, modelVendor, type ModelMarkKey } from "@/components/pui/model-marks/model-marks";

const GROUPS: { label: string; marks: [ModelMarkKey, string][] }[] = [
  {
    label: "Model makers",
    marks: [["claude", "Claude"], ["anthropic", "Anthropic"], ["openai", "OpenAI"], ["gemini", "Gemini"], ["grok", "Grok"],
      ["mistral", "Mistral"], ["deepseek", "DeepSeek"], ["meta", "Meta"], ["qwen", "Qwen"]],
  },
  {
    label: "Platforms",
    marks: [["bedrock", "Amazon Bedrock"], ["workers-ai", "Workers AI"], ["azure-ai", "Microsoft Foundry"],
      ["vertex-ai", "Vertex AI"], ["ai-studio", "AI Studio"]],
  },
];

const grid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))", gap: 8, margin: 0, padding: 0 };
const tile: CSSProperties = {
  display: "grid", justifyItems: "center", gap: 8, padding: "16px 8px 12px", listStyle: "none",
  border: "1px solid var(--pui-border)", borderRadius: "var(--pui-radius-panel)", background: "var(--pui-surface)",
};
const mark: CSSProperties = { width: 28, height: 28 };
const name: CSSProperties = { fontSize: "var(--pui-text-sm)", fontWeight: 500 };
const key: CSSProperties = { fontFamily: "var(--pui-font-mono)", fontSize: "var(--pui-text-xs)", color: "var(--pui-text-secondary)" };
const heading: CSSProperties = { margin: "0 0 8px", fontSize: "var(--pui-text-sm)", fontWeight: 500, color: "var(--pui-text-secondary)" };

/** Every mark pui-kit/model-marks draws, then a model id read to its maker's mark. */
export function ModelMarksDemo() {
  const [id, setId] = useState("us.anthropic.claude-sonnet-5-5");
  const Found = modelMark(id);
  return (
    <div style={{ display: "grid", gap: 24, width: "min(720px, 100%)" }}>
      {GROUPS.map((group) => (
        <section key={group.label} aria-label={group.label}>
          <h3 style={heading}>{group.label}</h3>
          <ul style={grid}>
            {group.marks.map(([k, label]) => {
              const Mark = MODEL_MARKS[k];
              return (
                <li key={k} style={tile}>
                  <Mark style={mark} />
                  <span style={name}>{label}</span>
                  <code style={key}>{k}</code>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <section aria-label="Lookup" style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <Input label="Model id" value={id} onChange={(event) => setId(event.target.value)} spellCheck={false} />
        <p style={{ display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: "var(--pui-text-sm)" }} data-testid="mark-lookup">
          {Found ? <Found style={{ width: 18, height: 18 }} /> : null}
          {Found ? `Made by ${modelVendor(id)}` : "No mark for this id"}
        </p>
      </section>
    </div>
  );
}
