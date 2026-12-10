import { type ReactNode } from "react";
/**
 * The Run / Stop / Run again button. The label crossfades and the button's width follows the new
 * label instead of jumping.
 */
export declare function RunButton({ id, variant, icon, label, onClick }: {
    id: string;
    variant: "primary" | "secondary";
    icon: ReactNode;
    label: string;
    onClick: () => void;
}): import("react").JSX.Element;
/** Copies the summary as plain text and says so; returns to idle after a moment. */
export declare function CopyButton({ text }: {
    text: string;
}): import("react").JSX.Element;
