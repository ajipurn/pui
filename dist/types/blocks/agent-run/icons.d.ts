import type { ReactNode } from "react";
import { BRAND, LINE } from "./icon-paths";
import type { StepMark } from "./types";
export type IconName = keyof typeof LINE;
export declare function Icon({ name, size, stroke, className }: {
    name: IconName;
    size?: number;
    stroke?: number;
    className?: string;
}): import("react").JSX.Element;
export declare function Brand({ name, className }: {
    name: keyof typeof BRAND;
    className?: string;
}): import("react").JSX.Element;
/** A step's icon: the lucide icon for its mark, or the brand mark. */
export declare function MarkIcon({ mark, brandClass }: {
    mark: StepMark;
    brandClass: string;
}): ReactNode;
/** The finished-step check; its stroke draws once when it mounts. */
export declare function DrawnCheck({ className }: {
    className?: string;
}): import("react").JSX.Element;
