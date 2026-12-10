import type { BillingPeriod, SpendAlert } from "./billing-data";
import { type SpendModel } from "./billing-math";
interface SpendChartProps {
    period: BillingPeriod;
    daily: number[];
    model: SpendModel;
    budget: number;
    alerts: SpendAlert[];
    currency: string;
    reduced: boolean;
}
/**
 * Spend so far as a line with its area, the projection dashed to the end of the period, the budget and
 * one rule per alert. The domain and the rules glide on springs while alerts are edited; a cursor follows
 * the pointer or the arrow keys and a tooltip reads out that day.
 */
export declare function SpendChart({ period, daily, model, budget, alerts, currency, reduced }: SpendChartProps): import("react").JSX.Element;
export {};
