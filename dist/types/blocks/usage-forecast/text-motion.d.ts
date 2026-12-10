/** Text that rises out as its replacement rises in. */
export declare function Rise({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;
/** A sentence whose words lift in one after another when it changes. Screen readers get it elsewhere. */
export declare function Words({ text }: {
    text: string;
}): import("react").JSX.Element;
/** A number whose digits roll to their new value. Columns are keyed from the right so units stay put. */
export declare function Counter({ value }: {
    value: string;
}): import("react").JSX.Element;
/** Text whose changed letters blur in place; letters that stay the same do not move. */
export declare function TextMorph({ text }: {
    text: string;
}): import("react").JSX.Element;
