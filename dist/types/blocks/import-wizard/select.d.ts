export interface SelectOption {
    value: string;
    label: string;
}
interface SelectProps {
    label: string;
    value: string;
    options: SelectOption[];
    onValueChange: (value: string) => void;
    className?: string;
}
/**
 * A listbox select. Enter, Space or the arrows open it on the chosen option; arrows, Home and End move,
 * typing jumps to a match, Enter or Space picks, Escape closes. Focus returns to the trigger.
 */
export declare function Select({ label, value, options, onValueChange, className }: SelectProps): import("react").JSX.Element;
export {};
