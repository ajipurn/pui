import { type AnchorHTMLAttributes, type ComponentType, type ImgHTMLAttributes, type ReactNode, type Ref } from "react";
/** The props Arc passes to a link: an href plus ordinary anchor attributes. */
export interface PuiLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    ref?: Ref<HTMLAnchorElement>;
}
export interface PuiImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height" | "loading" | "srcSet"> {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    /** Fills the nearest positioned parent, like next/image's `fill`. */
    fill?: boolean;
    /** Loads the image eagerly with high priority, like next/image's `priority`. */
    priority?: boolean;
    loading?: "eager" | "lazy";
    ref?: Ref<HTMLImageElement>;
}
export type ArcLinkComponent = ComponentType<PuiLinkProps>;
export type ArcImageComponent = ComponentType<PuiImageProps>;
/** The default link: a plain anchor. */
export declare function ArcAnchor(props: PuiLinkProps): import("react").JSX.Element;
/** The default image: a plain, lazily decoded `<img>` that understands `fill` and `priority`. */
export declare function ArcImg({ alt, fill, priority, loading, style, ...props }: PuiImageProps): import("react").JSX.Element;
export interface PuiProviderProps {
    /** The link component Arc renders for navigation, such as next/link or your own wrapped Link. Defaults to `<a>`. */
    link?: ArcLinkComponent;
    /** The image component Arc renders for photos, such as next/image. Defaults to `<img>`. */
    image?: ArcImageComponent;
    children: ReactNode;
}
/** Sets the link and image components for every Arc component inside it. Nested providers inherit what they do not set. */
export declare function PuiProvider({ link, image, children }: PuiProviderProps): import("react").JSX.Element;
/** The link component from the nearest PuiProvider, or a plain anchor. */
export declare const useArcLink: () => ArcLinkComponent;
/** The image component from the nearest PuiProvider, or a plain img. */
export declare const useArcImage: () => ArcImageComponent;
/** What Arc components render for a link: the provider's link component, or a plain anchor. */
export declare function ArcLink(props: PuiLinkProps): import("react").ReactElement<PuiLinkProps, string | import("react").JSXElementConstructor<any>>;
/** What Arc components render for an image: the provider's image component, or a plain img. */
export declare function ArcImage(props: PuiImageProps): import("react").ReactElement<PuiImageProps, string | import("react").JSXElementConstructor<any>>;
