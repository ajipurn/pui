import "../lib/pui-foundation.css";
export interface MultiSelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface MultiSelectProps {
    label: string;
    options: MultiSelectOption[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    description?: string;
    maxVisible?: number;
    disabled?: boolean;
    className?: string;
}
export declare function MultiSelect({ label, options, value, defaultValue, onValueChange, placeholder, description, maxVisible, disabled, className, }: MultiSelectProps): import("react").JSX.Element;
