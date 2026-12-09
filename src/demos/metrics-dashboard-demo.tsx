import { MetricsDashboard } from "@/components/pui/screens/metrics-dashboard/metrics-dashboard";

/** The screen at the docs preview's live size: 1440 × 900, the frame the original renders in. */
export function MetricsDashboardDemo() {
  return (
    <div style={{ width: "min(1440px, 100%)", height: 900 }}>
      <MetricsDashboard />
    </div>
  );
}
