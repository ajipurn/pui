import { type ComponentPropsWithRef, type ComponentType, type ReactNode } from "react";
import { type PuiThemeOptions } from "../theme/theme";
export type PuiLinkProps = ComponentPropsWithRef<"a"> & {
    href: string;
};
export type PuiImageProps = Omit<ComponentPropsWithRef<"img">, "src" | "alt" | "width" | "height" | "srcSet"> & {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    priority?: boolean;
    fill?: boolean;
};
export type PuiLinkComponent = ComponentType<PuiLinkProps>;
export type PuiImageComponent = ComponentType<PuiImageProps>;
export declare function PuiAnchor(props: PuiLinkProps): import("react").JSX.Element;
export declare function PuiImg({ priority, fill, style, loading, decoding, ...image }: PuiImageProps): import("react").JSX.Element;
export declare function usePuiLink(): PuiLinkComponent;
export declare function usePuiImage(): PuiImageComponent;
export declare function PuiLink(props: PuiLinkProps): import("react").JSX.Element;
export declare function PuiImage(props: PuiImageProps): import("react").JSX.Element;
export interface PuiProviderProps {
    children: ReactNode;
    image?: PuiImageComponent;
    link?: PuiLinkComponent;
    theme?: PuiThemeOptions;
}
/** Adapter-only providers leave the DOM untouched. */
export declare function PuiProvider({ children, link, image, theme }: PuiProviderProps): import("react").JSX.Element;
