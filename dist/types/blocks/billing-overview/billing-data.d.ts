export type PlanId = "starter" | "growth" | "scale";
export type Period = "monthly" | "yearly";
export interface Plan {
    id: PlanId;
    name: string;
    /** Price per month, billed monthly and billed yearly. */
    monthly: number;
    yearlyPerMonth: number;
    seats: number;
    apiCalls: number;
    storageGb: number;
}
export declare const PLANS: readonly Plan[];
export declare const planOf: (id: PlanId) => Plan;
export declare const WORKSPACE = "Fieldnote Labs";
export declare const RECIPIENT = "Emma Collins";
export declare const USAGE: {
    seats: number;
    apiCalls: number;
    storageGb: number;
};
/** The demo's "today": every quote and invoice is dated from here. */
export declare const TODAY: Date;
export declare const USAGE_PERIOD: {
    start: Date;
    end: Date;
};
export interface Subscription {
    plan: PlanId;
    period: Period;
    start: Date;
    renews: Date;
}
export declare const INITIAL_SUBSCRIPTION: Subscription;
export interface Card {
    last4: string;
    expiry: string;
}
export declare const INITIAL_CARD: Card;
export type InvoiceStatus = "paid" | "failed" | "due";
export interface Invoice {
    id: string;
    date: Date;
    title: string;
    detail: string;
    cents: number;
    status: InvoiceStatus;
}
export declare const INITIAL_INVOICES: readonly Invoice[];
export declare const shortDate: (d: Date) => string;
export declare const longDate: (d: Date) => string;
export declare const usagePeriodLabel: string;
export declare const dollars: (n: number) => string;
export declare const money: (cents: number) => string;
export declare const count: (n: number) => string;
export declare const pricePerMonth: (plan: Plan, period: Period) => number;
export declare const limitsLabel: (plan: Plan) => string;
export declare const compact: (n: number) => string;
export declare const billedLabel: (plan: Plan, period: Period) => string;
export declare const subscriptionNote: (sub: Subscription) => string;
/** A plan is unavailable when the workspace already uses more seats than it allows. */
export declare const unavailableReason: (plan: Plan) => string | null;
/** The plan the picker suggests: the next one up, or the current plan at the top. */
export declare function suggestedPlan(current: PlanId): PlanId;
export declare const topPlan: (id: PlanId) => boolean;
export type Change = "none" | "upgrade" | "downgrade" | "switch";
export interface Quote {
    change: Change;
    /** Positive is due today, negative is credited to the next invoice. */
    cents: number;
    label: string;
    detail: string;
    action: string;
    /** Set when the change starts a new billing period today. */
    renews: Date | null;
    credit: number;
}
/**
 * A change within the same billing period is prorated for the days left. Switching period starts a new period
 * today and credits the unused part of the current one.
 */
export declare function quote(sub: Subscription, target: PlanId, period: Period): Quote;
export interface Confirmation {
    sub: Subscription;
    invoice: Invoice | null;
    message: string;
}
export declare function confirm(sub: Subscription, target: PlanId, period: Period, q: Quote, card: Card, serial: number): Confirmation;
export interface Meter {
    id: "seats" | "apiCalls" | "storage";
    label: string;
    used: number;
    limit: number;
    /** The counters: what is used, its unit, and the allowance. */
    usedText: string;
    unit: string | null;
    limitText: string;
    valueText: string;
    caption: string;
    near: boolean;
}
export declare function meters(plan: Plan): Meter[];
export declare const formatNumber: (s: string) => string;
export declare const formatExpiry: (s: string) => string;
export declare const formatCode: (s: string) => string;
export interface CardDraft {
    number: string;
    expiry: string;
    code: string;
}
export type CardErrors = Partial<Record<keyof CardDraft, string>>;
export declare function validateCard(draft: CardDraft): CardErrors;
