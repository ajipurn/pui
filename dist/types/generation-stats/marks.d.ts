import { type CSSProperties, type ComponentType } from "react";
import type { GenerationProvider } from "./types";
export interface MarkProps {
    className?: string;
    style?: CSSProperties;
    size?: number;
}
export declare function ClaudeMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function OpenAIMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function GeminiMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function GrokMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function MistralMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function DeepSeekMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function MetaMark({ className, style, size }: MarkProps): import("react").JSX.Element;
export declare function QwenMark({ className, style, size }: MarkProps): import("react").JSX.Element;
/** The mark for each provider, and the brand colour for marks drawn in currentColor. */
export declare const PROVIDER_MARKS: Record<GenerationProvider, {
    Mark: ComponentType<MarkProps>;
    color?: string;
}>;
