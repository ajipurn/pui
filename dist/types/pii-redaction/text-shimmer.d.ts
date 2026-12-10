/**
 * A light band in the text's own color sweeps across a muted copy of it, 1.8s a pass with a short rest between
 * passes. It only runs while on screen and while the page is visible, and resumes where it stopped.
 */
export declare function TextShimmer({ children, active, className, truncate }: {
    children: string;
    active?: boolean;
    className?: string;
    truncate?: boolean;
}): import("react").JSX.Element;
