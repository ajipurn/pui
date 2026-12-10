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
/**
 * A row of toggle buttons with one pressed. The thumb springs to the selection, the track scrolls the
 * selection into view when it does not fit, and the overflowing edge fades out.
 */
export declare function SegmentedControl<T extends string>({ label, options, value, onValueChange, reduced }: SegmentedControlProps<T>): import("react").JSX.Element;
export {};
