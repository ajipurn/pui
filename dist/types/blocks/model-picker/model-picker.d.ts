import { type ReactNode } from "react";
import type { ControlSize } from "../../lib/field";
import { type Effort, type PickerModel, type PickerProvider } from "./model";
import "../../lib/pui-foundation.css";
export type { Effort, MarkProps, PickerMark, PickerModel, PickerProvider } from "./model";
export interface ModelPickerProps {
    /** Every model the picker offers. At least one. */
    models: PickerModel[];
    /** The providers the models belong to; More models groups by them, in this order. */
    providers: PickerProvider[];
    /** Ids of the models listed first, in order. Defaults to the first four models. */
    featured?: string[];
    /** The selected model id (controlled). */
    value?: string;
    /** The model selected at first. Defaults to the first featured model. */
    defaultValue?: string;
    onValueChange?: (id: string, model: PickerModel) => void;
    /** The effort level (controlled). A level the model does not accept shows as the nearest one it does. */
    effort?: Effort;
    /** The effort at first. Defaults to the selected model's default effort. */
    defaultEffort?: Effort;
    onEffortChange?: (effort: Effort) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Shows the selected model's description, context, prices and effort under the trigger. */
    showSummary?: boolean;
    /** The line under the summary's facts. */
    note?: ReactNode;
    /** A search field at the top of the menu that finds any model by name, id or provider. */
    searchable?: boolean;
    /** With `searchable`, a typed id the list doesn't have can be picked as a model of its own. */
    allowCustom?: boolean;
    /**
     * "showcase" centres the picker on a stage of its own; "field" fits it into a form, full width and without the stage;
     * "inline" is the pill alone, as wide as its text, for a row of controls such as a card's header: a quiet secondary
     * button with the model's `shortName` and a short effort word, no summary, and the menu at its end.
     */
    layout?: "showcase" | "field" | "inline";
    /** The pill's height, corners and text on the control ramp. Defaults to "md", and to "sm" with `layout="inline"`. */
    size?: ControlSize;
    /** Names the pill as "<label>: <model>" when no `<label htmlFor>` or `aria-labelledby` names it. */
    label?: string;
    /** The pill's text while `value` is "". */
    placeholder?: string;
    /** The pill's id, for a `<label htmlFor>`, which then names the pill. */
    id?: string;
    /** Names the pill by a label elsewhere on the page, as a form field's label does. */
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    disabled?: boolean;
    className?: string;
}
export declare function ModelPicker({ models, providers, featured: featuredProp, value: valueProp, defaultValue, onValueChange, effort: effortProp, defaultEffort, onEffortChange, open, defaultOpen, onOpenChange, showSummary, note, searchable, allowCustom, layout, size, label: fieldLabel, placeholder, id, "aria-labelledby": labelledBy, "aria-describedby": describedBy, disabled, className, }: ModelPickerProps): import("react").JSX.Element;
