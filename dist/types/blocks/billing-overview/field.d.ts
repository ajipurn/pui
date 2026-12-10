import { type InputHTMLAttributes, type Ref } from "react";
interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
    label: string;
    error?: string;
    inputRef?: Ref<HTMLInputElement>;
}
/**
 * A labelled input. Its error opens below it, the slot easing open while the words blur in one after
 * another; a cleared error plays out before the slot closes.
 */
export declare function Field({ label, error, inputRef, ...input }: FieldProps): import("react").JSX.Element;
export {};
