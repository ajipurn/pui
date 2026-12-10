interface SearchFieldProps {
    label: string;
    placeholder: string;
    value: string;
    onValueChange: (value: string) => void;
    reduced: boolean;
}
/** A search input with a visually hidden label; Escape or the clear button empties it. */
export declare function SearchField({ label, placeholder, value, onValueChange, reduced }: SearchFieldProps): import("react").JSX.Element;
export {};
