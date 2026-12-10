import type { BillingPeriod, SpendAlert } from "./billing-data";
import { type SpendModel } from "./billing-math";
interface AlertsProps {
    alerts: SpendAlert[];
    onChange: (alerts: SpendAlert[]) => void;
    model: SpendModel;
    period: BillingPeriod;
    budget: number;
    currency: string;
    reduced: boolean;
    announce: (message: string) => void;
}
/**
 * Spend alerts: an amount, where it is sent, and what it means against the period so far. Amounts take
 * effect as you type (the chart's rules glide along); rows re-sort by amount once the field loses focus.
 */
export declare function AlertsEditor({ alerts, onChange, model, period, budget, currency, reduced, announce }: AlertsProps): import("react").JSX.Element;
export {};
