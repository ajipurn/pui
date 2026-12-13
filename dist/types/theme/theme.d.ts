import { type ComponentPropsWithRef, type CSSProperties } from "react";
import "../lib/pui-foundation.css";
export type PuiTokens = {
    [key: `--pui-${string}`]: string | number | undefined;
};
export interface PuiThemeOptions {
    appearance?: "system" | "light" | "dark";
    accent?: "iris" | "blue" | "jade" | "amber" | "rose" | "graphite";
    /** Multiplier, clamped to the range 0.8–1.2. */
    scale?: number;
    density?: "compact" | "default" | "comfortable";
    radius?: "none" | "small" | "medium" | "large" | "full";
    motion?: "system" | "reduced";
    tokens?: PuiTokens;
}
export type PuiThemeProps = PuiThemeOptions & ComponentPropsWithRef<"div">;
export declare function usePuiTheme(): PuiThemeOptions;
declare function attributes(options: PuiThemeOptions): {
    "data-pui-theme": string;
    "data-pui-appearance": "system" | "light" | "dark" | undefined;
    "data-pui-accent": "iris" | "blue" | "jade" | "amber" | "rose" | "graphite" | undefined;
    "data-pui-density": "compact" | "default" | "comfortable" | undefined;
    "data-pui-radius": "small" | "none" | "medium" | "large" | "full" | undefined;
    "data-pui-motion": "system" | "reduced" | undefined;
    style: CSSProperties;
};
export declare function usePuiPortalProps(): Partial<ReturnType<typeof attributes>>;
export declare function PuiTheme({ appearance, accent, scale, density, radius, motion, tokens, style, ...div }: PuiThemeProps): import("react").JSX.Element;
export {};
