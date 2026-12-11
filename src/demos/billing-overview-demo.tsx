import { useState } from "react";
import { BillingOverview } from "../components/pui/blocks/billing-overview/billing-overview";
import avatar from "./billing-overview-avatar.svg";
import { card as initialCard, invoices as initialInvoices, metersFor, plans, recipientName, subscription, subscriptionStart, usagePeriod, workspace } from "./data/billing-overview";
import { changePlan, downloadInvoice, payInvoice, quote, saveCard, type Account } from "./billing-overview-simulation";

// The block fills its container; this is the width of the docs preview it is compared with.
// The demo plays the app: it keeps the records and hands each change to the simulated billing provider.
export function BillingOverviewDemo() {
  const [account, setAccount] = useState<Account>({ sub: subscription, start: subscriptionStart });
  const [card, setCard] = useState(initialCard);
  const [invoices, setInvoices] = useState(initialInvoices);
  return (
    <div style={{ width: "min(864px, 100%)" }}>
      <BillingOverview
        workspace={workspace}
        plans={plans}
        subscription={account.sub}
        usage={metersFor(account.sub.planId)}
        usagePeriod={usagePeriod}
        card={card}
        invoices={invoices}
        recipient={{ name: recipientName, avatar }}
        quote={(planId, period) => quote(plans, account, planId, period)}
        onChangePlan={async (change) => {
          const done = await changePlan(account, change);
          setAccount(done.account);
          if (done.invoice) setInvoices((list) => [done.invoice!, ...list]);
        }}
        onSaveCard={async (draft) => setCard(await saveCard(draft, card.label))}
        onPayInvoice={async (invoice) => {
          const paid = await payInvoice(invoice, card);
          setInvoices((list) => list.map((i) => (i.id === paid.id ? paid : i)));
        }}
        onDownloadInvoice={downloadInvoice}
      />
    </div>
  );
}
