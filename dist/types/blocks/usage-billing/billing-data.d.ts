/** The billing period: its first day (ISO date), its length in days and which day it is now (1-based). */
export interface BillingPeriod {
    label: string;
    start: string;
    days: number;
    today: number;
}
export type MeterUnit = "requests" | "gigabytes" | "minutes" | "invocations" | "seats";
export interface Meter {
    id: string;
    name: string;
    unit: MeterUnit;
    used: number;
    limit: number;
    /** Shown beside the projection, for example "€2 per extra million". */
    overage: string;
}
export interface Plan {
    id: string;
    name: string;
    /** Monthly price in the block's currency. */
    price: number;
    /** Limits keyed by meter id; an upgrade recomputes every bar from these. */
    limits: Record<string, number>;
    perks: string[];
}
export interface SpendAlert {
    id: string;
    amount: number;
    email: boolean;
    slack: boolean;
}
export type InvoiceStatus = "paid" | "open" | "refunded" | "failed";
export interface Invoice {
    id: string;
    number: string;
    /** The usage month the invoice covers, for example "August 2026". */
    period: string;
    /** ISO date the invoice was issued. */
    issued: string;
    amount: number;
    status: InvoiceStatus;
}
export interface PaymentMethod {
    brand: string;
    last4: string;
    expires: string;
}
export declare const billingPeriod: BillingPeriod;
/** Usage charges for Sep 1 to Sep 24, read off the original's chart cursor one day at a time. */
export declare const dailySpend: number[];
export declare const meters: Meter[];
export declare const currentPlan: Plan;
export declare const upgradePlan: Plan;
export declare const spendAlerts: SpendAlert[];
export declare const invoices: Invoice[];
export declare const paymentMethod: PaymentMethod;
