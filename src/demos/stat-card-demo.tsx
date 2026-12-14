import { useEffect, useState } from "react";
import { IconActivity } from "@tabler/icons-react";
import { StatCard } from "@/components/pui/stat-card/stat-card";

/** Visitors per minute over the last 30 minutes, as a share of the busiest minute. */
const START_BARS = [0.836, 0.705, 0.765, 0.764, 0.535, 0.493, 0.597, 0.509, 0.511, 0.75, 0.809, 0.75, 0.892, 0.922, 0.711, 0.675, 0.719, 0.552, 0.51, 0.706, 0.733, 0.715, 0.924, 1, 0.85, 0.869, 0.899, 0.684, 0.604, 0.673];

/** The Metrics dashboard's "Online now" card. Every 4 seconds a simulated minute lands: the count drifts and the bars shift left. */
export function StatCardDemo() {
  const [online, setOnline] = useState(138);
  const [bars, setBars] = useState(START_BARS);
  useEffect(() => {
    const t = window.setInterval(() => {
      setOnline((v) => Math.max(96, Math.min(184, v + Math.round((Math.random() - 0.45) * 9))));
      setBars((b) => [...b.slice(1), 0.5 + Math.random() * 0.5]);
    }, 4000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <StatCard
      aria-label="Realtime"
      icon={<IconActivity size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" style={{ color: "var(--pui-success)" }} />}
      label="Online now"
      value={online}
      bars={bars}
      axis={["30 min ago", "Now"]}
      style={{ width: "min(224px, 100%)" }}
    />
  );
}
