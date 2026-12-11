import { useState, type CSSProperties } from "react";
import { MetricExplorer } from "@/components/pui/blocks/metric-explorer/metric-explorer";
import { SUPPORT_END_DATE, SUPPORT_METRICS } from "./data/metric-explorer";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(520px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: 13, lineHeight: 1.4 };

/** Two support metrics, one with a very long name and value, and the range held by the app (controlled). */
export function Examples() {
  const [range, setRange] = useState("90d");
  return (
    <div style={root}>
      <MetricExplorer
        title="Support health"
        metrics={SUPPORT_METRICS}
        endDate={SUPPORT_END_DATE}
        range={range}
        onRangeChange={setRange}
      />
      <p style={caption} role="status">
        The app holds the range: {range}
      </p>
    </div>
  );
}
