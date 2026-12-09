export type BadgeTone = "neutral" | "info" | "success" | "warning";
/** A small status pill. */
export declare function Badge({ tone, children }: {
    tone: BadgeTone;
    children: string;
}): import("react").JSX.Element;
