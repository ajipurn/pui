import { ObservabilityTrace } from "@/components/pui/observability-trace/observability-trace";
import { checkoutServices, checkoutSpans } from "./data/observability-trace";

/** The checkout trace, looping; the wrapper matches the docs preview width at a 1600px viewport. */
export function ObservabilityTraceDemo() {
  return (
    <div style={{ width: "min(788px, 100%)" }}>
      <ObservabilityTrace spans={checkoutSpans} services={checkoutServices} />
    </div>
  );
}
