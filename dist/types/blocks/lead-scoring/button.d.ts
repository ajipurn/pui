import { type ComponentPropsWithRef, type ReactNode } from "react";
type Variant = "primary" | "secondary" | "ghost";
interface ButtonProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
    variant: Variant;
    label: ReactNode;
    /** Identity of the label. A new key cross-fades the label and springs the button to its new width. */
    labelKey: string;
    /** Shows a spinner in place of the label; the label keeps its width so the button stays put. */
    loading?: boolean;
    reduced: boolean;
}
/** A button whose label morphs: the old label fades out, the new one rises in, the width springs between them. */
export declare function Button({ variant, label, labelKey, loading, reduced, className, ...rest }: ButtonProps): import("react").JSX.Element;
export {};
