import "../../lib/pui-foundation.css";
import { type ForecastPeriod, type ForecastRule, type Metric } from "./forecast";
export type { ForecastPeriod, ForecastRule, Metric } from "./forecast";
export interface UsageForecastProps {
    /** Metered resources, in the order of the metric switch. Each has its readings up to today and its expected pace. */
    metrics: Metric[];
    /** The billing period the readings cover. */
    period: ForecastPeriod;
    /** One line under the title, such as the account, plan and renewal date. */
    subtitle?: string;
    /** The metric on show. Controlled with `onMetricIdChange`; leave it out to let the block keep it. */
    metricId?: string;
    /** The metric shown first when `metricId` is not set. Defaults to the first metric. */
    defaultMetricId?: string;
    onMetricIdChange?: (metricId: string) => void;
    /** Budget per metric id, in the metric's unit. Controlled with `onBudgetsChange`. */
    budgets?: Record<string, number>;
    /** Starting budgets when `budgets` is not set. A metric without one starts at its `budget.max`. */
    defaultBudgets?: Record<string, number>;
    /** Called as the budget line is dragged or stepped, with every metric's budget. */
    onBudgetsChange?: (budgets: Record<string, number>) => void;
    /** Alert thresholds as shares of the budget, and which are on. Controlled with `onRulesChange`. */
    rules?: ForecastRule[];
    /** Starting alerts when `rules` is not set. Defaults to 50% (off), 80% and 100% (on). */
    defaultRules?: ForecastRule[];
    /** Called when an alert is switched on or off, with every rule. */
    onRulesChange?: (rules: ForecastRule[]) => void;
    /** ISO currency code for the cost above budget. */
    currency?: string;
    className?: string;
}
/**
 * A billing period usage chart with a forecast cone, a draggable budget line that dates the
 * crossing, and alert rules. The block projects each metric's readings to the end of the period
 * from its pace; budgets and alert rules are the app's to keep through the change callbacks.
 */
export declare function UsageForecast({ metrics, period, subtitle, metricId: metricIdProp, defaultMetricId, onMetricIdChange, budgets: budgetsProp, defaultBudgets, onBudgetsChange, rules: rulesProp, defaultRules, onRulesChange, currency, className, }: UsageForecastProps): import("react").JSX.Element;
