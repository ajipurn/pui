interface Option<T extends string> {
    value: T;
    label: string;
}
/**
 * A row of toggle buttons where exactly one is pressed, the selection gliding between them. Arrow keys move and
 * select with wrap-around, Home and End jump to the ends; one tab stop for the whole group.
 */
export declare function SegmentedControl<T extends string>({ id, label, options, value, onChange, className, }: {
    id: string;
    label: string;
    options: Option<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
}): import("react").JSX.Element;
export {};
