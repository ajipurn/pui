import "../../lib/pui-foundation.css";
import { type BillingPeriod, type CardDraft, type Invoice, type PaymentCard, type Plan, type PlanChange, type PlanQuote, type Recipient, type Subscription, type UsageMeter } from "./model";
export type { BillingPeriod, CardDraft, Invoice, InvoiceStatus, PaymentCard, Plan, PlanChange, PlanQuote, Recipient, Subscription, UsageMeter, } from "./model";
interface BillingOverviewDataProps {
    /** The workspace name: in the header and on the card face. */
    workspace: string;
    /** Every plan, from smallest to largest; a pick further down the list is an upgrade. */
    plans: Plan[];
    /** The current plan, billing period and renewal date. Pass the new one once a plan change has gone through. */
    subscription: Subscription;
    /** Usage meters against the current plan's allowance. */
    usage: UsageMeter[];
    /** The usage period, beside the usage heading: "Sep 14 – Oct 13". */
    usagePeriod?: string;
    /** The card on file. Pass the new one once `onSaveCard` has gone through. */
    card: PaymentCard;
    /** Invoices, newest first. A row whose id is new since the last render opens in. */
    invoices: Invoice[];
    /** Who receives the invoices, beside the invoices heading. */
    recipient?: Recipient;
    /** The billing period picked in the plan picker. Controlled with `onPeriodChange`. */
    period?: BillingPeriod;
    /** The picker's starting period when `period` is not set. Defaults to the subscription's. */
    defaultPeriod?: BillingPeriod;
    onPeriodChange?: (period: BillingPeriod) => void;
    /** Saves a new card. Pending until it settles: fulfilled shows "Card ending … saved"; rejected keeps the form as typed. Without it there is no Update button. */
    onSaveCard?: (card: CardDraft) => Promise<void> | void;
    /** Retries a failed invoice. Pending until it settles; pass the paid invoice back to clear the Pay now button. Without it failed invoices have no Pay now button. */
    onPayInvoice?: (invoice: Invoice) => Promise<void> | void;
    /** Fetches an invoice PDF. Pending until it settles, then a check for a moment. Without it the rows have no download button. */
    onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
    /** ISO currency code for every price and amount. */
    currency?: string;
    className?: string;
}
/** The plan picker needs a price for every pick and a handler for the confirmed one, or neither. */
type PlanChangeProps = {
    /** Prices a pick in the plan picker. Called as the reader moves between plans and periods, so answer from data you already have. */
    quote: (planId: string, period: BillingPeriod) => PlanQuote;
    /** Makes the confirmed change. Pending until it settles: fulfilled closes the picker with a notice (pass the new `subscription`); rejected keeps the picker open. */
    onChangePlan: (change: PlanChange) => Promise<void> | void;
} | {
    quote?: undefined;
    onChangePlan?: undefined;
};
export type BillingOverviewProps = BillingOverviewDataProps & PlanChangeProps;
/**
 * A billing settings page: the plan card morphs into a picker with a monthly or yearly switch and a prorated
 * quote, usage meters fill when seen, the payment card edits in place and turns its digits when replaced, and
 * invoices can be downloaded or paid. The app prices and makes every change; the block shows its progress.
 */
export declare function BillingOverview({ workspace, plans, subscription: sub, usage, usagePeriod, card, invoices, recipient, period: periodProp, defaultPeriod, onPeriodChange, quote, onChangePlan, onSaveCard, onPayInvoice, onDownloadInvoice, currency, className, }: BillingOverviewProps): import("react").JSX.Element;
