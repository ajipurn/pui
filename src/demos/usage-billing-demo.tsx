import { useState } from "react";
import { UsageBilling } from "@/components/pui/blocks/usage-billing/usage-billing";
import { billingPeriod, currentPlan, dailySpend, invoices, meters, paymentMethod, spendAlerts, upgradePlan } from "./data/usage-billing";
import { chargeUpgrade, fetchInvoicePdf } from "./usage-billing-simulation";

/**
 * The block is its own demo: it brings its own surface, at the docs preview's width of 864px. The demo
 * owns the plan and switches it once the simulated charge goes through.
 */
export function UsageBillingDemo() {
  const [plan, setPlan] = useState(currentPlan);
  return (
    <div style={{ width: "min(864px, 100%)" }}>
      <UsageBilling
        period={billingPeriod}
        daily={dailySpend}
        budget={2000}
        meters={meters}
        plan={plan}
        upgrade={upgradePlan}
        onUpgrade={async (next) => {
          await chargeUpgrade();
          setPlan(next);
        }}
        defaultAlerts={spendAlerts}
        invoices={invoices}
        payment={paymentMethod}
        onDownloadInvoice={fetchInvoicePdf}
        currency="EUR"
      />
    </div>
  );
}
