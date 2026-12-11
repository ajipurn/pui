import { LeadScoring } from "@/components/pui/blocks/lead-scoring/lead-scoring";
import { crms, leads, model, modelIcon } from "./data/lead-scoring";
import { useLeadScoringSimulation } from "./lead-scoring-simulation";

/** The sample queue playing the docs preview's intro; the wrapper is the docs preview's width. */
export function LeadScoringDemo() {
  const { props, wrapper } = useLeadScoringSimulation(leads, crms, model);
  return (
    <div {...wrapper} style={{ width: "min(523.25px, 100%)" }}>
      <LeadScoring {...props} icon={modelIcon} />
    </div>
  );
}
