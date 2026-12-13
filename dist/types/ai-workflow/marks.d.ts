import type { ReactNode } from "react";
/** Built-in app marks, keyed by app id. Near-black marks draw in currentColor so they keep contrast in dark mode. */
export declare const APP_MARKS: Record<string, {
    name: string;
    mark: ReactNode;
}>;
type P = {
    className?: string;
};
export declare const Play: ({ className }: P) => import("react").JSX.Element;
export declare const Square: ({ className }: P) => import("react").JSX.Element;
export declare const RotateCcw: ({ className }: P) => import("react").JSX.Element;
export declare const Check: ({ className }: P) => import("react").JSX.Element;
export declare const CircleAlert: ({ className }: P) => import("react").JSX.Element;
export declare const X: ({ className }: P) => import("react").JSX.Element;
export declare const Plus: ({ className }: P) => import("react").JSX.Element;
export declare const Search: ({ className }: P) => import("react").JSX.Element;
export declare const Spinner: ({ className }: P) => import("react").JSX.Element;
export {};
