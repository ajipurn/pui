import { useMemo, useState, type CSSProperties } from "react";
import { MetricsDashboard, type Range } from "@/components/pui/screens/metrics-dashboard/metrics-dashboard";
import { EMPTY_METRICS, PEBBLE_SITES, PEBBLE_USER, pebbleMetrics } from "./data/metrics-dashboard";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(1100px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", lineHeight: "var(--pui-leading-compact)" };

/** A side project with a very long page path and site name, no avatar or saved views; then a site with no data yet. */
export function Examples() {
  const [range, setRange] = useState<Range>("7d");
  const data = useMemo(() => pebbleMetrics(range), [range]);
  return (
    <div style={root}>
      <p style={caption}>
        A side project: a few dozen visitors a day, a blog path too long for its row, a site name too long for the sidebar, initials
        instead of a photo, no campaigns, no saved views and no realtime card. Only the range reaches the data here.
      </p>
      <div style={{ height: 760 }}>
        <MetricsDashboard sites={PEBBLE_SITES} range={range} onRangeChange={setRange} data={data} user={PEBBLE_USER} />
      </div>
      <p style={caption}>A site added this morning: every series is zero and every list is empty.</p>
      <div style={{ height: 680 }}>
        <MetricsDashboard
          sites={[{ id: "new", name: "launch.pebble.dev" }]}
          defaultRange="7d"
          data={EMPTY_METRICS}
          user={{ name: "Ren Ito", email: "ren@pebble.dev" }}
        />
      </div>
    </div>
  );
}
