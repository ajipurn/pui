# billing-overview

A billing settings page. The plan card opens into a picker with a monthly or yearly switch and a quote, the usage meters fill when they scroll into view, the payment card takes a new card in place and turns its digits when it changes, and invoices can be paid or downloaded. The app owns every record. It prices each pick through `quote` and makes each change in a callback; the block shows the call's progress and the records it is given.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `workspace` | `string` | required | In the header ("… workspace") and on the card face. |
| `plans` | `Plan[]` | required | Every plan, smallest first. A pick further down the list is an upgrade, further up a downgrade. |
| `subscription` | `Subscription` | required | Current plan id, billing period and renewal date. Pass the new one once `onChangePlan` has gone through. |
| `usage` | `UsageMeter[]` | required | Meters against the current plan's allowance. A meter at 90% or more shows "Near limit". |
| `usagePeriod` | `string` | – | Beside the usage heading: "Sep 14 – Oct 13". |
| `card` | `PaymentCard` | required | The card on file. Pass the new one once `onSaveCard` has gone through. |
| `invoices` | `Invoice[]` | required | Newest first. An empty list shows "No invoices yet". A row whose id is new since the last render opens in. |
| `recipient` | `Recipient` | – | Who receives invoices, beside the invoices heading, with an optional avatar. |
| `quote` | `(planId: string, period: BillingPeriod) => PlanQuote` | – | Prices a pick in the plan picker. Called on every render of the open picker, so answer from data you already have. Required with `onChangePlan`. |
| `onChangePlan` | `(change: PlanChange) => Promise<void> \| void` | – | Makes the confirmed change. Pending until it settles: fulfilled closes the picker with a notice; rejected keeps the picker open with the pick. Without it there is no Upgrade or Change plan button. Required with `quote`. |
| `period` | `BillingPeriod` | – | The period picked in the plan picker's switch. Controlled: pair it with `onPeriodChange`. |
| `defaultPeriod` | `BillingPeriod` | `subscription.period` | The picker's starting period when `period` is not set. |
| `onPeriodChange` | `(period: BillingPeriod) => void` | – | The reader flipped the Monthly or Yearly switch. |
| `onSaveCard` | `(card: CardDraft) => Promise<void> \| void` | – | Saves a new card. The block checks the shape first (16 digits, a future MM/YY, 3 or 4 digit code). Pending until it settles: fulfilled shows "Card ending … saved"; rejected keeps the form as typed. Without it there is no Update button. |
| `onPayInvoice` | `(invoice: Invoice) => Promise<void> \| void` | – | Retries a failed invoice. Pending until it settles. Pass the invoice back as paid to remove its Pay now button. Without it failed invoices have no Pay now button. |
| `onDownloadInvoice` | `(invoice: Invoice) => Promise<void> \| void` | – | Fetches an invoice PDF. Pending until it settles, then a check for two seconds; rejected goes back to the download icon. Without it the rows have no download button. |
| `currency` | `string` | `"USD"` | ISO code for every price and amount. |
| `className` | `string` | – | Added to the root `<section>`. |

## Types

```ts
import type { BillingPeriod, CardDraft, Invoice, InvoiceStatus, PaymentCard, Plan, PlanChange, PlanQuote, Recipient, Subscription, UsageMeter } from "@/components/pui/blocks/billing-overview/billing-overview";

type BillingPeriod = "monthly" | "yearly";

interface Plan {
  id: string;
  name: string;
  monthly: number;        // price per month billed monthly, whole currency units
  yearlyPerMonth: number; // price per month billed yearly
  limits: string;         // "15 seats · 1M API calls · 100 GB"
  unavailable?: string;   // shown instead of limits, and the plan cannot be picked: "12 seats in use, Starter allows 5"
}

interface Subscription { planId: string; period: BillingPeriod; renews: Date } // dates are read in UTC

interface UsageMeter {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit?: string;      // after the used figure: "GB"
  usedText?: string;  // default: used with digit grouping
  limitText?: string; // default: limit with digit grouping and the unit
  remaining?: string; // after the share in the caption; default "<limit - used> <unit> left"
}

interface PaymentCard { last4: string; expiry: string; label?: string } // label: a word on the card face, "Business"
type InvoiceStatus = "paid" | "failed" | "due";
interface Invoice { id: string; date: Date; title: string; detail: string; cents: number; status: InvoiceStatus } // cents: minor units
interface Recipient { name: string; avatar?: string }
interface PlanQuote { cents: number; detail: string } // positive is due today, negative is credited; detail: "Prorated for 22 days"
interface PlanChange { plan: Plan; period: BillingPeriod; quote: PlanQuote }
interface CardDraft { number: string; expiry: string; code: string } // as typed: "4242 4242 4242 4242", "08/29", "123"
```

## Usage

```tsx
import { BillingOverview } from "@/components/pui/blocks/billing-overview/billing-overview";

<BillingOverview
  workspace={org.name}
  plans={catalog.plans}
  subscription={billing.subscription}
  usage={billing.meters}
  usagePeriod={billing.periodLabel}
  card={billing.card}
  invoices={billing.invoices}
  recipient={{ name: org.billingContact.name, avatar: org.billingContact.avatarUrl }}
  quote={(planId, period) => previews[`${planId}:${period}`]} // preview invoices fetched when the page loads
  onChangePlan={async ({ plan, period }) => {
    await api.subscription.update({ plan: plan.id, period }); // rejects when the change fails
    await refetchBilling();
  }}
  onSaveCard={async (draft) => {
    await api.cards.attach(await tokenize(draft)); // send a token, not the raw number
    await refetchBilling();
  }}
  onPayInvoice={async (invoice) => {
    await api.invoices.pay(invoice.id);
    await refetchBilling();
  }}
  onDownloadInvoice={(invoice) => downloadFile(`/api/invoices/${invoice.id}.pdf`)}
/>
```

## Breaking changes from v0.3.0

- `BillingOverview` took no props and simulated every charge. `workspace`, `plans`, `subscription`, `usage`, `card` and `invoices` are now required. The sample data and the avatar moved to `src/demos`, and the proration math moved to `src/demos/billing-overview-simulation.ts`.
- Prices come from the app: pass `quote`. The block works out from plan order and period whether a pick is an upgrade, a downgrade or a period switch, and words the button and the notice from that.
- Confirming a plan, saving a card, paying and downloading call `onChangePlan`, `onSaveCard`, `onPayInvoice` and `onDownloadInvoice`. The block no longer changes the plan, the card or an invoice itself. Pass the new records back.
- A control whose callback is missing is hidden (Upgrade, Update, Pay now, download).
- `Plan` describes its allowance as text (`limits`) and its availability as `unavailable`. Plan ids are strings. Usage meters are passed in, not derived from the plan.
- The picker period is a controlled/uncontrolled trio (`period`, `defaultPeriod`, `onPeriodChange`). Opening the picker keeps the last period picked; it used to reset to the subscription's.
- "Yearly billing saves 20%" is computed from the plans and hidden when no plan saves anything.
- The card's expiry is checked against today's date, not the sample's.
- The buttons, the billing period switch, the plan name morph, the status badges and the card fields are pui's `Button`, `IconButton`, `SegmentedControl`, `TextMorph`, `Badge` and `Input`, so they take pui's look.
