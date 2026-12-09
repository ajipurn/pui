export interface SegmentedOption<T extends string> {
    value: T;
    label: string;
}
interface SegmentedControlProps<T extends string> {
    label: string;
    options: readonly SegmentedOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    reduced: boolean;
}
/** A row of toggle buttons with one pressed; the selection slides to it and the arrow keys move it. */
export declare function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced }: SegmentedControlProps<T>): import("react").JSX.Element;
export {};
