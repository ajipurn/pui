import { useState } from "react";
import { BillingOverview } from "../components/pui/blocks/billing-overview/billing-overview";
import { exampleCard, exampleMeters, examplePlans, exampleSubscription, exampleWorkspace } from "./data/billing-overview";
import { LATENCY, wait } from "./billing-overview-simulation";

/** A one-seat account in euros on the smaller of two plans: no invoices yet, a long workspace and plan name, a full seat meter. */
export function Examples() {
  const [subscription, setSubscription] = useState(exampleSubscription);
  return (
    <div style={{ width: "min(560px, 100%)" }}>
      <BillingOverview
        workspace={exampleWorkspace}
        plans={examplePlans}
        subscription={subscription}
        usage={exampleMeters}
        card={exampleCard}
        invoices={[]}
        recipient={{ name: "Dr. Maximiliane Hohenberger-Castellanos" }}
        quote={(planId, period) =>
          planId === "solo" ? { cents: -32_000, detail: "Unused yearly time, credited" } : { cents: period === "yearly" ? 1_186_000 : 128_400, detail: "Prorated for 52 days" }
        }
        onChangePlan={async ({ plan, period }) => {
          await wait(LATENCY.confirm);
          setSubscription((sub) => ({ ...sub, planId: plan.id, period }));
        }}
        currency="EUR"
      />
    </div>
  );
}
