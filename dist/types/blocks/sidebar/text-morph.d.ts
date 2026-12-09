/**
 * Text whose letters morph into a new word: the old word blurs away while the new letters rise in one
 * after another, and the frame eases between the two widths. Screen readers get the plain text.
 */
export declare function TextMorph({ text, reduced }: {
    text: string;
    reduced: boolean;
}): import("react").JSX.Element;
