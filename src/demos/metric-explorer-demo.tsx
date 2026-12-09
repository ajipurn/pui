import { MetricExplorer } from "@/components/pui/blocks/metric-explorer/metric-explorer";

/** The block is its own demo; the wrapper matches the docs preview's widest frame. */
export function MetricExplorerDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <MetricExplorer />
    </div>
  );
}
