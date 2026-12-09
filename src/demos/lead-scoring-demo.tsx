import { LeadScoring } from "@/components/pui/blocks/lead-scoring/lead-scoring";

/** With no props the block plays its sample intro; the wrapper is the docs preview's width. */
export function LeadScoringDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <LeadScoring />
    </div>
  );
}
