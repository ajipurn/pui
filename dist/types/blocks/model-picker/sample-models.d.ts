import type { ComponentType } from "react";
import { type MarkProps } from "./marks";
export type Effort = "low" | "medium" | "high" | "xhigh" | "max";
/** Every effort level, lightest first; snapping and labels follow this order. */
export declare const EFFORTS: readonly Effort[];
export declare const EFFORT_INFO: Record<Effort, {
    label: string;
    blurb: string;
}>;
export type PickerMark = ComponentType<MarkProps>;
export interface PickerProvider {
    id: string;
    name: string;
    mark: PickerMark;
    color?: string;
}
export interface PickerModel {
    /** The API id the picker reports. */
    id: string;
    name: string;
    /** A provider id from `providers`. */
    provider: string;
    /** The short menu line under the name. */
    blurb: string;
    /** The longer sentence in the review. */
    description: string;
    /** Context window, in tokens. */
    context: number;
    /** Longest reply, in tokens. */
    maxOutput: number;
    /** USD per 1M tokens. */
    price: {
        input: number;
        output: number;
    };
    /** ISO date. */
    released: string;
    tag?: string;
    effort?: {
        levels: Effort[];
        default: Effort;
    };
    mark?: PickerMark;
    color?: string;
}
export declare const sampleProviders: PickerProvider[];
/**
 * The docs' sample lineup. Ids, names, tags, descriptions, context windows, prices and effort levels
 * are the ones the live preview shows. The preview never shows maxOutput, released, or the blurbs of
 * the models under More models, so those are placeholder values.
 */
export declare const sampleModels: PickerModel[];
export declare const DEFAULT_FEATURED: string[];
