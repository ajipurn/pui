import { type Effort, type PickerModel, type PickerProvider } from "./sample-models";
export type { Effort, PickerModel, PickerProvider } from "./sample-models";
export { sampleModels, sampleProviders } from "./sample-models";
export interface ModelPickerProps {
    models?: PickerModel[];
    providers?: PickerProvider[];
    featured?: string[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (id: string, model: PickerModel) => void;
    effort?: Effort;
    defaultEffort?: Effort;
    onEffortChange?: (effort: Effort) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    showSummary?: boolean;
    className?: string;
}
export declare function ModelPicker({ models, providers, featured: featuredProp, value: valueProp, defaultValue, onValueChange, effort: effortProp, defaultEffort, onEffortChange, open: openProp, defaultOpen, onOpenChange, showSummary, className, }: ModelPickerProps): import("react").JSX.Element;
