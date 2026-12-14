import { useState, type CSSProperties } from "react";
import { RulerSlider } from "@/components/pui/ruler-slider/ruler-slider";
import styles from "./ruler-slider-demo.module.css";

const panel: CSSProperties = {
  display: "grid",
  gap: 12,
  width: "min(420px, 100%)",
  padding: 16,
  border: "1px solid var(--pui-border)",
  borderRadius: "var(--pui-radius-panel)",
  background: "var(--pui-surface)",
};
const row: CSSProperties = { display: "grid", gridTemplateColumns: "88px minmax(0, 1fr)", alignItems: "center", gap: 16 };
const name: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

/** A compact ruler in a settings row: the row names it, and the needle and tick labels show the value, so the label and
 * the large readout are hidden. */
export function Examples() {
  const [scale, setScale] = useState(100);
  return (
    <div style={panel}>
      <div style={row}>
        <span style={name} aria-hidden="true">Scale</span>
        <RulerSlider
          className={styles.compact}
          label="Scale"
          hideLabel
          showValue={false}
          unit="%"
          min={90}
          max={110}
          step={5}
          majorEvery={1}
          spacing={36}
          value={scale}
          onValueChange={setScale}
        />
      </div>
    </div>
  );
}
