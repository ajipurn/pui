import type { SVGProps } from "react";
import type { EvalModel, Outcome } from "./types";
type IconProps = SVGProps<SVGSVGElement>;
export declare const PlayIcon: (p: IconProps) => import("react").JSX.Element;
export declare const SquareIcon: (p: IconProps) => import("react").JSX.Element;
export declare const RotateIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowUpIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowDownIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ArrowRightIcon: (p: IconProps) => import("react").JSX.Element;
export declare const ChevronDownIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CheckIcon: (p: IconProps) => import("react").JSX.Element;
export declare const AlertIcon: (p: IconProps) => import("react").JSX.Element;
/** The outcome glyph drawn inside cells, minis and tags: a tick, a cross or an exclamation mark. */
export declare function Glyph({ outcome, className }: {
    outcome: Outcome;
    className?: string;
}): import("react").JSX.Element;
/** A model's mark: its own SVG, or the built-in Claude or OpenAI mark. */
export declare function ModelMark({ model, className }: {
    model: EvalModel;
    className?: string;
}): import("react").JSX.Element | null;
export declare const LinearMark: ({ className }: {
    className?: string;
}) => import("react").JSX.Element;
export {};
