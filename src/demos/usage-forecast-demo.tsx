import { UsageForecast } from "../components/pui/blocks/usage-forecast/usage-forecast";

// The block fills its container; this is the width of the docs preview it is compared with.
export function UsageForecastDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <UsageForecast />
    </div>
  );
}
