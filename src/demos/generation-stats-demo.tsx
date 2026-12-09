import { GenerationStats } from "@/components/pui/generation-stats/generation-stats";

/** With no props the strip plays its sample runs; the wrapper is the docs preview's width. */
export function GenerationStatsDemo() {
  return (
    <div style={{ width: "min(521.625px, 100%)" }}>
      <GenerationStats />
    </div>
  );
}
