import "../../lib/pui-foundation.css";
interface CheckboxProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: string;
}
/** The demo list's checkbox: an 18px box in a 40px target. Space toggles it; Enter does not, as for a native checkbox. */
export declare function Checkbox({ checked, onCheckedChange, label }: CheckboxProps): import("react").JSX.Element;
export {};
