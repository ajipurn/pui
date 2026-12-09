import { type ReactNode } from "react";
export interface SegmentedOption<T extends string> {
    value: T;
    label: ReactNode;
}
interface SegmentedControlProps<T extends string> {
    label: string;
    options: readonly SegmentedOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    reduced: boolean;
    className?: string;
}
/**
 * A row of toggle buttons with one pressed. The highlight glides to the selection on the morph spring,
 * arrows, Home and End move it, and the track scrolls with edge fades when the options do not fit.
 */
export declare function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced, className }: SegmentedControlProps<T>): import("react").JSX.Element;
export {};
