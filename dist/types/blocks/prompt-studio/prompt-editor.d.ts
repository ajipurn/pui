import { type HTMLAttributes } from "react";
export interface PromptEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit" | "children"> {
    /** The template text, with placeholders written as {{name}}. */
    value: string;
    /** Called with the new text after every edit. */
    onChange: (value: string) => void;
    /** Names offered after typing {{. */
    variables: string[];
    /** Colour slot (1 to 4) for a variable. */
    toneOf: (name: string) => number;
    /** Accessible name of the text box. */
    label: string;
    /** Variables without a value; their chips draw a dashed outline. */
    missing?: string[];
    /** A variable to light up. */
    activeVariable?: string | null;
    /** Flashes every chip of a variable once; a new `at` flashes again. */
    flash?: {
        name: string;
        at: number;
    } | null;
    onChipClick?: (name: string) => void;
    /** Called on Mod+Enter. */
    onSubmit?: () => void;
    placeholder?: string;
    /** Shows the text without letting it change; Mod+Enter still submits. */
    readOnly?: boolean;
}
/**
 * A plain-text contenteditable where {{variables}} are atomic chips. Typing {{ opens a list of known
 * variables; Backspace and Delete take a chip whole; Mod+Z and Shift+Mod+Z undo and redo, with
 * typing inside a short pause kept as one step.
 */
export declare function PromptEditor({ value, onChange, variables, toneOf, label, missing, activeVariable, flash, onChipClick, onSubmit, placeholder, readOnly, className, onKeyDown, ...rest }: PromptEditorProps): import("react").JSX.Element;
