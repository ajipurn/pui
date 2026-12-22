import { type InputProps } from "../input/input";
import type { ControlSize } from "../lib/field";
export interface PasswordFieldMessages {
    showPassword: string;
    hidePassword: string;
}
export declare const defaultPasswordFieldMessages: PasswordFieldMessages;
export interface PasswordFieldProps extends Omit<InputProps, "type" | "size" | "endAdornment"> {
    size?: ControlSize | number;
    messages?: Partial<PasswordFieldMessages>;
}
export declare const PasswordField: import("react").ForwardRefExoticComponent<PasswordFieldProps & import("react").RefAttributes<HTMLInputElement>>;
