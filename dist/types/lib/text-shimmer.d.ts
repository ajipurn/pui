export interface TextShimmerProps {
    children: string;
    className?: string;
    /** Sweeps while true. An inactive label shows in its own colour. */
    active?: boolean;
    /** Ends in an ellipsis instead of overflowing its slot. */
    truncate?: boolean;
    /** How the label sits in its line. */
    display?: "block" | "inline" | "inline-block";
    /** Milliseconds a pass takes. */
    sweep?: number;
    /** Milliseconds of rest between passes. */
    pause?: number;
    /** Milliseconds before the first pass, so a label that rises in settles first. */
    delay?: number;
    /** Milliseconds over which the band fades in on the first pass; 0 starts it at full brightness. */
    ramp?: number;
    /** Under reduced motion: "plain" shows the label in its own colour, "muted" parks the band so it reads in the muted base. */
    reducedTone?: "plain" | "muted";
}
/**
 * A working label: a light band in the text's own colour sweeps across a muted copy of it, with a short rest between
 * passes. It only runs while on screen and while the page is visible, and resumes where it stopped.
 */
export declare function TextShimmer({ children, className, active, truncate, display, sweep, pause, delay, ramp, reducedTone, }: TextShimmerProps): import("react").JSX.Element;
