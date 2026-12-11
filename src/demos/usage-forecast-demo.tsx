import { UsageForecast } from "../components/pui/blocks/usage-forecast/usage-forecast";
import { budgets, metrics, period, subtitle } from "./data/usage-forecast";

// The block fills its container; this is the width of the docs preview it is compared with.
export function UsageForecastDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <UsageForecast metrics={metrics} period={period} subtitle={subtitle} defaultBudgets={budgets} />
    </div>
  );
}
