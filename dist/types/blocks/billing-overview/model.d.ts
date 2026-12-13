export type BillingPeriod = "monthly" | "yearly";
export interface Plan {
    id: string;
    name: string;
    /** Price per month billed monthly, in whole units of the block's currency. */
    monthly: number;
    /** Price per month when billed yearly. */
    yearlyPerMonth: number;
    /** What the plan includes, on one line: "15 seats · 1M API calls · 100 GB". */
    limits: string;
    /** Why the plan cannot be picked right now, shown in place of its limits: "12 seats in use, Starter allows 5". */
    unavailable?: string;
}
export interface Subscription {
    planId: string;
    period: BillingPeriod;
    /** When the current period renews. Dates are read in UTC. */
    renews: Date;
}
export interface UsageMeter {
    id: string;
    label: string;
    used: number;
    limit: number;
    /** Shown after the used figure: "38.4 GB". */
    unit?: string;
    /** The figures as shown. Default: the numbers with digit grouping, and the unit after the limit. */
    usedText?: string;
    limitText?: string;
    /** What is left, after the share in the caption: "3 seats left". Default: the difference and the unit, then "left". */
    remaining?: string;
}
export interface PaymentCard {
    last4: string;
    /** "MM/YY". */
    expiry: string;
    /** A small word on the card face: "Business". */
    label?: string;
}
export type InvoiceStatus = "paid" | "failed" | "due";
export interface Invoice {
    id: string;
    date: Date;
    title: string;
    /** One line under the title: the period it covers, or why it failed. */
    detail: string;
    /** Amount in minor units (cents). */
    cents: number;
    status: InvoiceStatus;
}
export interface Recipient {
    name: string;
    /** Image URL for the avatar. */
    avatar?: string;
}
/** What a plan change costs, from the app's billing provider. */
export interface PlanQuote {
    /** Minor units. Positive is due today, negative is credited to the next invoice. */
    cents: number;
    /** One line under the amount: "Prorated for 22 days". */
    detail: string;
}
/** A confirmed pick in the plan picker. */
export interface PlanChange {
    plan: Plan;
    period: BillingPeriod;
    quote: PlanQuote;
}
/** The new card as typed, formatted: "4242 4242 4242 4242", "08/29", "123". */
export interface CardDraft {
    number: string;
    expiry: string;
    code: string;
}
export type CardErrors = Partial<Record<keyof CardDraft, string>>;
export declare const shortDate: (d: Date) => string;
export declare const longDate: (d: Date) => string;
/** Whole units ("$199") and exact amounts from minor units ("$36.00") in one currency. */
export declare function moneyFormat(currency: string): {
    whole: (n: number) => string;
    exact: (cents: number) => string;
};
export type Money = ReturnType<typeof moneyFormat>;
export declare const pricePerMonth: (plan: Plan, period: BillingPeriod) => number;
export declare const billedLabel: (plan: Plan, period: BillingPeriod, money: Money) => string;
export declare const subscriptionNote: (plan: Plan, period: BillingPeriod, money: Money) => string;
/** The largest share any plan saves when billed yearly, as a whole percent. */
export declare const yearlySaving: (plans: readonly Plan[]) => number;
/** The plan the picker opens on: the next one up that can be picked, or the current plan. */
export declare function suggestedPlan(plans: readonly Plan[], current: string): string;
export type Change = "none" | "upgrade" | "downgrade" | "switch";
/** Plans are ordered from smallest to largest, so a pick further down the list is an upgrade. */
export declare function changeOf(plans: readonly Plan[], sub: Subscription, target: string, period: BillingPeriod): Change;
export declare function actionLabel(change: Change, plan: Plan, period: BillingPeriod): string;
/** What the notice says once the app has made the change. */
export declare function confirmation(change: Change, { plan, period, quote }: PlanChange, card: PaymentCard, money: Money): string;
export interface MeterView {
    usedText: string;
    limitText: string;
    unit: string | null;
    valueText: string;
    caption: string;
    near: boolean;
}
export declare function meterView(m: UsageMeter): MeterView;
export declare const digits: (s: string) => string;
export declare const formatNumber: (s: string) => string;
export declare const formatExpiry: (s: string) => string;
export declare const formatCode: (s: string) => string;
/** Checks the draft's shape; the expiry is compared with `now`'s month. */
export declare function validateCard(draft: CardDraft, now: Date): CardErrors;
