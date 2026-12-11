import { UsageForecast } from "../components/pui/blocks/usage-forecast/usage-forecast";
import { exampleBudgets, exampleMetrics, examplePeriod } from "./data/usage-forecast";

/** A different account in euros, read early in a 31-day month, with a long metric label and unit. */
export function Examples() {
  return (
    <div style={{ width: "min(440px, 100%)" }}>
      <UsageForecast
        metrics={exampleMetrics}
        period={examplePeriod}
        subtitle="Kestrel Analytics GmbH, Enterprise annual agreement with pooled usage across 14 regional workspaces"
        defaultBudgets={exampleBudgets}
        defaultRules={[
          { share: 0.75, on: true },
          { share: 1, on: true },
        ]}
        currency="EUR"
      />
    </div>
  );
}
