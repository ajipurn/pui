/** A pressed-button group with roving focus; the selection pill slides to the pressed option. */
export declare function SegmentedControl<T extends string>({ label, options, value, onChange, }: {
    label: string;
    options: {
        value: T;
        label: string;
    }[];
    value: T;
    onChange: (value: T) => void;
}): import("react").JSX.Element;
