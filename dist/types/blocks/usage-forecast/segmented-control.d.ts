interface Option<T extends string> {
    value: T;
    label: string;
}
/**
 * A row of toggle buttons where exactly one is pressed. Arrow keys move and select with
 * wrap-around, Home and End jump to the ends; one tab stop for the whole group.
 */
export declare function SegmentedControl<T extends string>({ label, options, value, onChange, }: {
    label: string;
    options: Option<T>[];
    value: T;
    onChange: (value: T) => void;
}): import("react").JSX.Element;
export {};
