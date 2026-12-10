import { type SVGProps } from "react";
import type { PromptModel } from "./prompt-data";
type IconProps = SVGProps<SVGSVGElement>;
export declare const ChevronDown: (p: IconProps) => import("react").JSX.Element;
export declare const Play: (p: IconProps) => import("react").JSX.Element;
export declare const Square: (p: IconProps) => import("react").JSX.Element;
export declare const Check: (p: IconProps) => import("react").JSX.Element;
export declare const CircleAlert: (p: IconProps) => import("react").JSX.Element;
export declare const CompareArrows: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowUpFromLine: (p: IconProps) => import("react").JSX.Element;
export declare const Plus: (p: IconProps) => import("react").JSX.Element;
export declare const Copy: (p: IconProps) => import("react").JSX.Element;
/** The provider's mark; Gemini's gradients need ids unique to each copy. */
export declare function ModelMark({ mark, className }: {
    mark: PromptModel["mark"];
    className?: string;
}): import("react").JSX.Element;
export {};
