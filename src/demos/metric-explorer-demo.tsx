import { MetricExplorer } from "@/components/pui/blocks/metric-explorer/metric-explorer";
import { END_DATE, METRICS, SUBTITLE, TITLE } from "./data/metric-explorer";

/** Parcelwise's growth metrics from the docs preview; the wrapper matches the preview's widest frame. */
export function MetricExplorerDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <MetricExplorer title={TITLE} subtitle={SUBTITLE} metrics={METRICS} endDate={END_DATE} />
    </div>
  );
}
