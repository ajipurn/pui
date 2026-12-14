import { type Calendar, type Metric, type Projection } from "./forecast";
export declare function ForecastChart({ metric, projection, budget, onBudget, rules, calendar, label, tableId, noteId, reduced, }: {
    metric: Metric;
    projection: Projection;
    budget: number;
    onBudget: (value: number) => void;
    rules: {
        share: number;
        on: boolean;
    }[];
    calendar: Calendar;
    label: string;
    tableId: string;
    noteId: string;
    reduced: boolean;
}): import("react").JSX.Element;
