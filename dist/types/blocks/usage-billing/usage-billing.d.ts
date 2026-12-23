import "../../lib/pui-foundation.css";
import type { BillingPeriod, Invoice, Meter, PaymentMethod, Plan, SpendAlert } from "./model";
export type { BillingPeriod, Invoice, InvoiceStatus, Meter, MeterUnit, PaymentMethod, Plan, SpendAlert } from "./model";
interface UsageBillingDataProps {
    /** The current billing period and which day it is. */
    period: BillingPeriod;
    /** Usage charges per day so far. Its length is the number of days elapsed. */
    daily: number[];
    /** Monthly budget drawn on the chart. */
    budget: number;
    /** Metered resources: id, name, unit, used, limit, and an overage price label. */
    meters: Meter[];
    /** The current plan: name, monthly price, limits keyed by meter id, and perks. */
    plan: Plan;
    /** Spend alerts. Controlled with `onAlertsChange`; leave it out to let the block keep them. */
    alerts?: SpendAlert[];
    /** Starting alerts when `alerts` is not set. */
    defaultAlerts?: SpendAlert[];
    /** Called whenever alerts are added, edited, re-sorted, or removed, with the whole list. */
    onAlertsChange?: (alerts: SpendAlert[]) => void;
    /** Past invoices with number, period, issue date, amount, and status. */
    invoices: Invoice[];
    /** Card shown on the plan card, the invoices header, and the confirm sheet. */
    payment: PaymentMethod;
    /** Fetches an invoice PDF. The row's button spins until the promise settles and shows a check when it fulfills. Without it rows have no download button. */
    onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
    /** ISO currency code for every amount. */
    currency?: string;
    className?: string;
}
/** The upgrade offer and the handler that runs it come together, or not at all. */
type UpgradeOfferProps = {
    /** The plan offered in the upgrade card. */
    upgrade: Plan;
    /** Runs the upgrade from the confirm sheet. Resolve once the plan has changed (then pass the new `plan`); reject to show a declined message. */
    onUpgrade: (plan: Plan) => Promise<void> | void;
} | {
    upgrade?: null;
    onUpgrade?: undefined;
};
export type UsageBillingProps = UsageBillingDataProps & UpgradeOfferProps;
/**
 * A usage based billing dashboard: spend so far with a projected line and live alert rules on the chart,
 * per meter usage against limits with warning states, a spend alerts editor, invoice history with
 * downloads, and a plan card that grows into an upgrade confirm sheet. The app runs the upgrade and the
 * downloads; the block shows their progress and the plan it is given.
 */
export declare function UsageBilling({ period, daily, budget, meters, plan: currentPlan, upgrade, alerts: alertsProp, defaultAlerts, onAlertsChange, invoices, payment, onUpgrade, onDownloadInvoice, currency, className, }: UsageBillingProps): import("react").JSX.Element;
