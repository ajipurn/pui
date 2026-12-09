import { BillingOverview } from "../components/pui/blocks/billing-overview/billing-overview";

// The block fills its container; this is the width of the docs preview it is compared with.
export function BillingOverviewDemo() {
  return (
    <div style={{ width: "min(864px, 100%)" }}>
      <BillingOverview />
    </div>
  );
}
