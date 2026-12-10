import { type Projection } from "./forecast";
import { type Metric } from "./usage-data";
export declare function ForecastChart({ metric, projection, budget, onBudget, rules, label, tableId, noteId, reduced, }: {
    metric: Metric;
    projection: Projection;
    budget: number;
    onBudget: (value: number) => void;
    rules: {
        share: number;
        on: boolean;
    }[];
    label: string;
    tableId: string;
    noteId: string;
    reduced: boolean;
}): import("react").JSX.Element;
