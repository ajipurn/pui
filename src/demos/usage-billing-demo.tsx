import { useState } from "react";
import { UsageBilling } from "@/components/pui/blocks/usage-billing/usage-billing";
import { billingPeriod, currentPlan, dailySpend, invoices, meters, paymentMethod, spendAlerts, upgradePlan } from "./data/usage-billing";
import { chargeUpgrade, fetchInvoicePdf } from "./usage-billing-simulation";

/**
 * The block is its own demo. It sits on the docs preview's canvas (the block itself is transparent),
 * at the preview's width: 864px of block inside 14px of padding. The demo owns the plan and switches it
 * once the simulated charge goes through.
 */
export function UsageBillingDemo() {
  const [plan, setPlan] = useState(currentPlan);
  return (
    <div
      style={{
        width: "min(894px, 100%)",
        padding: 14,
        border: "1px solid light-dark(oklch(0.935 0 0), oklch(0.29 0 0))",
        borderRadius: 20,
        background: "light-dark(oklch(0.978 0 0), oklch(0.26 0 0))",
      }}
    >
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
