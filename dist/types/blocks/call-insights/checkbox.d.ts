interface CheckboxProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: string;
    reduced: boolean;
}
/** An 18px checkbox inside a 40px target. Space toggles it; Enter does not, as for a native checkbox. */
export declare function Checkbox({ checked, onCheckedChange, label, reduced }: CheckboxProps): import("react").JSX.Element;
export {};
