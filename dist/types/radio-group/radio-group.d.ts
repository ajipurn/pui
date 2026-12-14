import "../lib/pui-foundation.css";
export interface RadioGroupProps {
    label: string;
    options: {
        value: string;
        label: string;
        description?: string;
        disabled?: boolean;
    }[];
    value: string;
    onValueChange: (value: string) => void;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    className?: string;
}
export declare function RadioGroup({ label, options, value, onValueChange, name, disabled, required, className }: RadioGroupProps): import("react").JSX.Element;
