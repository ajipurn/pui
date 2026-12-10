interface Option {
    value: number;
    label: string;
}
/**
 * A row of toggle buttons where exactly one is pressed; the thumb glides to the pressed one.
 * Arrow keys pick the neighbour with wrap-around, Home and End the ends; one tab stop.
 */
export declare function SegmentedControl({ label, options, value, onChange, }: {
    label: string;
    options: Option[];
    value: number;
    onChange: (value: number) => void;
}): import("react").JSX.Element;
export {};
