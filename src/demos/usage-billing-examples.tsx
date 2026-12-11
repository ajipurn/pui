import { useState } from "react";
import { UsageBilling } from "@/components/pui/blocks/usage-billing/usage-billing";
import {
  exampleBillingPeriod,
  exampleCurrentPlan,
  exampleDailySpend,
  exampleMeters,
  examplePaymentMethod,
  exampleUpgradePlan,
} from "./data/usage-billing";
import { chargeUpgrade } from "./usage-billing-simulation";

/** A small account in dollars three days into the month: no invoices or alerts yet, long meter and plan names. */
export function Examples() {
  const [plan, setPlan] = useState(exampleCurrentPlan);
  return (
    <div style={{ width: "min(560px, 100%)" }}>
      <UsageBilling
        period={exampleBillingPeriod}
        daily={exampleDailySpend}
        budget={60}
        meters={exampleMeters}
        plan={plan}
        upgrade={exampleUpgradePlan}
        onUpgrade={async (next) => {
          await chargeUpgrade();
          setPlan(next);
        }}
        invoices={[]}
        payment={examplePaymentMethod}
      />
    </div>
  );
}
