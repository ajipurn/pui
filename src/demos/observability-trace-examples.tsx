import { ObservabilityTrace } from "@/components/pui/observability-trace/observability-trace";
import { checkoutSpans, ragServices, ragSpans } from "./data/observability-trace";

/** A retrieval trace with a very long span name, held on its settled frame; and the checkout spans alone, with no service list and no map. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 12, width: "min(640px, 100%)" }}>
      <ObservabilityTrace spans={ragSpans} services={ragServices} title="Answer a support question" paused />
      <ObservabilityTrace spans={checkoutSpans} hideMap speed={0.75} />
    </div>
  );
}
