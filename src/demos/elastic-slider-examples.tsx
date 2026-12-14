import { useState, type CSSProperties } from "react";
import { ElasticSlider } from "@/components/pui/elastic-slider/elastic-slider";

const panel: CSSProperties = {
  display: "grid",
  gap: 12,
  width: "min(420px, 100%)",
  padding: 16,
  border: "1px solid var(--pui-border)",
  borderRadius: "var(--pui-radius-panel)",
  background: "var(--pui-surface)",
};
const row: CSSProperties = { display: "grid", gridTemplateColumns: "88px minmax(0, 1fr)", alignItems: "start", gap: 16 };
const name: CSSProperties = { paddingTop: 8, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

const CORNERS = ["None", "Small", "Medium", "Large", "Full"];
const cornerMarks = CORNERS.map((label, value) => ({ value, label }));

/** A settings row that names the slider on its left, so the slider hides its own header; the detents carry the value. */
export function Examples() {
  const [corners, setCorners] = useState(2);
  return (
    <div style={panel}>
      <div style={row}>
        <span style={name} aria-hidden="true">Corners</span>
        <ElasticSlider
          label="Corners"
          hideLabel
          value={corners}
          onValueChange={setCorners}
          min={0}
          max={CORNERS.length - 1}
          marks={cornerMarks}
          format={(value) => CORNERS[value] ?? String(value)}
        />
      </div>
    </div>
  );
}
