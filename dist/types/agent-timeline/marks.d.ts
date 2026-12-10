import { type ReactNode, type SVGProps } from "react";
type IconProps = SVGProps<SVGSVGElement>;
export declare const ClaudeMark: () => import("react").JSX.Element;
export declare const OpenAIMark: () => import("react").JSX.Element;
export declare function GeminiMark(): import("react").JSX.Element;
export declare const GitHubMark: () => import("react").JSX.Element;
export declare const GoogleMark: () => import("react").JSX.Element;
export declare const PostgresMark: () => import("react").JSX.Element;
export declare const NotionMark: () => import("react").JSX.Element;
/** The mark for a model name: Claude, GPT and Gemini are built in. */
export declare function modelMark(model: string | undefined): ReactNode;
/** The mark for a tool name: GitHub, Web search, PostgreSQL and Notion are built in. */
export declare function toolMark(name: string): ReactNode;
export declare const CircleCheckIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CircleXIcon: (p: IconProps) => import("react").JSX.Element;
export declare const RotateCwIcon: (p: IconProps) => import("react").JSX.Element;
export declare const RotateCcwIcon: (p: IconProps) => import("react").JSX.Element;
export declare const PlayIcon: (p: IconProps) => import("react").JSX.Element;
export declare const PauseIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CornerDownRightIcon: (p: IconProps) => import("react").JSX.Element;
export declare const CornerUpLeftIcon: (p: IconProps) => import("react").JSX.Element;
export {};
