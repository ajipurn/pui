import { type BillingPeriod, type Invoice, type Meter, type PaymentMethod, type Plan, type SpendAlert } from "./billing-data";
export type { BillingPeriod, Invoice, Meter, PaymentMethod, Plan, SpendAlert } from "./billing-data";
export interface UsageBillingProps {
    /** The current billing period and which day it is. */
    period?: BillingPeriod;
    /** Usage charges per day so far. Its length is the number of days elapsed. */
    daily?: number[];
    /** Monthly budget drawn on the chart. */
    budget?: number;
    /** Metered resources: id, name, unit, used, limit, and an overage price label. */
    meters?: Meter[];
    /** The current plan: name, monthly price, limits keyed by meter id, and perks. */
    plan?: Plan;
    /** The plan offered in the upgrade card. Pass null to hide the offer. */
    upgrade?: Plan | null;
    /** Initial alerts: amount, email, and slack. */
    defaultAlerts?: SpendAlert[];
    /** Called whenever alerts are added, edited, or removed. */
    onAlertsChange?: (alerts: SpendAlert[]) => void;
    /** Past invoices with number, period, issue date, amount, and status. */
    invoices?: Invoice[];
    /** Card shown on the plan card, the invoices header, and the confirm sheet. */
    payment?: PaymentMethod;
    /** Runs the upgrade. Resolve to switch plans, reject to show a declined message. Without it the upgrade is simulated. */
    onUpgrade?: (plan: Plan) => Promise<void> | void;
    /** Fetches an invoice PDF. Without it the download is simulated. */
    onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
    /** ISO currency code for every amount. */
    currency?: string;
    className?: string;
}
/**
 * A usage based billing dashboard: spend so far with a projected line and live alert rules on the chart,
 * per meter usage against limits with warning states, a spend alerts editor, invoice history with
 * downloads, and a plan card that grows into an upgrade confirm sheet.
 */
export declare function UsageBilling({ period, daily, budget, meters, plan: initialPlan, upgrade: initialUpgrade, defaultAlerts, onAlertsChange, invoices, payment, onUpgrade, onDownloadInvoice, currency, className, }: UsageBillingProps): import("react").JSX.Element;
