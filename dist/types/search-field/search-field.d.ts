import { type InputProps } from "../input/input";
export interface SearchFieldProps extends Omit<InputProps, "type" | "value" | "defaultValue" | "startAdornment" | "endAdornment"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    clearLabel?: string;
}
export declare const SearchField: import("react").ForwardRefExoticComponent<SearchFieldProps & import("react").RefAttributes<HTMLInputElement>>;
