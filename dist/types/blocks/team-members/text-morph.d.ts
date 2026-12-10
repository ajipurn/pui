/**
 * Text that morphs letter by letter into a new word: letters the two words share slide to their new place, the
 * old word's other letters blur away where they stood, and the new ones rise in one after another while the
 * frame eases between the two widths. Screen readers get the plain text.
 */
export declare function TextMorph({ text, reduced }: {
    text: string;
    reduced: boolean;
}): import("react").JSX.Element;
