# usage-billing

A usage-based billing dashboard: spend so far with a projected line and the alert rules on the chart, usage per meter against the plan's limits, a spend alerts editor, invoice history with downloads, and a plan card that grows into an upgrade confirm sheet. The app owns every record and runs the upgrade and the downloads. The block shows their progress and the plan it is given.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `period` | `BillingPeriod` | required | The current period and which day of it is today. |
| `daily` | `number[]` | required | Usage charges per day so far. Its length is the number of days elapsed. |
| `budget` | `number` | required | Monthly budget, drawn on the chart and used for the alert shares. |
| `meters` | `Meter[]` | required | Metered resources. A meter's limit comes from `plan.limits[meter.id]`, falling back to `meter.limit`. |
| `plan` | `Plan` | required | The current plan. After an upgrade, pass the new plan; the card switches to it as the sheet folds back. |
| `upgrade` | `Plan \| null` | – | The plan offered on the plan card. Hidden when left out, null, or the same id as `plan`. Needs `onUpgrade`. |
| `onUpgrade` | `(plan: Plan) => Promise<void> \| void` | – | Runs the upgrade from the confirm sheet. Pending until it settles: fulfilled shows "You are on …" and folds the sheet back; rejected shows "The payment was declined" and keeps the sheet open. Required with `upgrade`. |
| `alerts` | `SpendAlert[]` | – | Spend alerts. Controlled: pair it with `onAlertsChange`. |
| `defaultAlerts` | `SpendAlert[]` | `[]` | Starting alerts when `alerts` is not set. |
| `onAlertsChange` | `(alerts: SpendAlert[]) => void` | – | The reader added, edited, re-sorted or removed an alert. Receives the whole list. Amounts change as the reader types. |
| `invoices` | `Invoice[]` | required | Past invoices. An empty list shows "No invoices yet". |
| `payment` | `PaymentMethod` | required | Card shown on the plan card, the invoices header and the confirm sheet. |
| `onDownloadInvoice` | `(invoice: Invoice) => Promise<void> \| void` | – | Fetches an invoice PDF. The row's button spins until the promise settles, shows a check when it fulfills, and goes back to the download icon when it rejects. Without it the rows have no download button. |
| `currency` | `string` | `"USD"` | ISO code for every amount. |
| `className` | `string` | – | Added to the root. |

## Types

```ts
import type { BillingPeriod, Invoice, InvoiceStatus, Meter, MeterUnit, PaymentMethod, Plan, SpendAlert } from "@/components/pui/blocks/usage-billing/usage-billing";

interface BillingPeriod { label: string; start: string; days: number; today: number } // label "Sep", start "2026-09-01", today is 1-based
type MeterUnit = "requests" | "gigabytes" | "minutes" | "invocations" | "seats";
interface Meter { id: string; name: string; unit: MeterUnit; used: number; limit: number; overage: string } // overage: "€2 per extra million"
interface Plan { id: string; name: string; price: number; limits: Record<string, number>; perks: string[] } // limits keyed by meter id
interface SpendAlert { id: string; amount: number; email: boolean; slack: boolean }
type InvoiceStatus = "paid" | "open" | "refunded" | "failed";
interface Invoice { id: string; number: string; period: string; issued: string; amount: number; status: InvoiceStatus } // issued is an ISO date
interface PaymentMethod { brand: string; last4: string; expires: string }
```

## Usage

```tsx
import { UsageBilling } from "@/components/pui/blocks/usage-billing/usage-billing";

<UsageBilling
  period={billing.period}
  daily={billing.dailySpend}
  budget={billing.budget}
  meters={billing.meters}
  plan={billing.plan}
  upgrade={billing.nextPlan}
  onUpgrade={async (plan) => {
    await api.subscriptions.update({ plan: plan.id }); // rejects when the card is declined
    await refetchBilling(); // brings the new plan in
  }}
  alerts={settings.spendAlerts}
  onAlertsChange={(alerts) => saveSettings({ spendAlerts: alerts })}
  invoices={billing.invoices}
  payment={billing.card}
  onDownloadInvoice={(invoice) => downloadFile(`/api/invoices/${invoice.id}.pdf`)}
  currency="EUR"
/>
```

## Breaking changes from v0.3.0

- `period`, `daily`, `budget`, `meters`, `plan`, `invoices` and `payment` are required. They defaulted to sample data, which moved to `src/demos/data/usage-billing.ts`.
- `upgrade` no longer defaults to a sample plan; leave it out for no offer. When you pass it, `onUpgrade` is required. Without a handler the upgrade used to be simulated and the sheet said "Preview only".
- The block no longer switches the plan itself after an upgrade. Resolve `onUpgrade` once the plan has changed and pass the new `plan`.
- Without `onDownloadInvoice` the rows have no download button (the download used to be simulated).
- Alerts are a controlled/uncontrolled trio: `alerts` is new, and `defaultAlerts` defaults to `[]`.
- `currency` defaults to `"USD"` (was `"EUR"`).
- The types live in the block's `model.ts`; `billing-data.ts` is gone. Import them from `usage-billing.tsx`.
- The buttons are pui's `Button` and `IconButton` (the invoice download and the sheet's close button included), and the plan, price, pace and meter labels use pui's `TextMorph`, so they take pui's look. The alert channel and remove buttons are 24px (`--pui-control-height-xs`), down from 28px.
