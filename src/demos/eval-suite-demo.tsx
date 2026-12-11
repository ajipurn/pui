import { EvalSuite } from "@/components/pui/blocks/eval-suite/eval-suite";
import { sampleRuns, sampleSuite, sampleTracker } from "./data/eval-suite";
import { useEvalSuiteSimulation } from "./eval-suite-simulation";

/** The preview's runs are simulated: the hook scores the sample suite and answers triage. The wrapper matches the docs preview's card width. */
export function EvalSuiteDemo() {
  const simulation = useEvalSuiteSimulation(sampleSuite);
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <EvalSuite suite={sampleSuite} runs={sampleRuns} tracker={sampleTracker} {...simulation} />
    </div>
  );
}
