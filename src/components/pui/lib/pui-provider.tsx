// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
"use client";
import {
  createContext,
  createElement,
  useContext,
  useMemo,
  type AnchorHTMLAttributes,
  type ComponentType,
  type ImgHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";

/** The props Arc passes to a link: an href plus ordinary anchor attributes. */
export interface PuiLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
}

export interface PuiImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "width" | "height" | "loading" | "srcSet"
> {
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
export function ArcAnchor(props: PuiLinkProps) {
  return <a {...props} />;
}

const fillStyle = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
} as const;

/** The default image: a plain, lazily decoded `<img>` that understands `fill` and `priority`. */
export function ArcImg({
  alt,
  fill,
  priority,
  loading,
  style,
  ...props
}: PuiImageProps) {
  // eslint-disable-next-line @next/next/no-img-element -- the framework-free default; pass next/image through PuiProvider instead.
  return (
    <img
      alt={alt}
      decoding="async"
      {...props}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : props.fetchPriority}
      style={fill ? { ...fillStyle, ...style } : style}
    />
  );
}

interface ArcComponents {
  link: ArcLinkComponent;
  image: ArcImageComponent;
}

const ArcContext = createContext<ArcComponents>({
  link: ArcAnchor,
  image: ArcImg,
});

export interface PuiProviderProps {
  /** The link component Arc renders for navigation, such as next/link or your own wrapped Link. Defaults to `<a>`. */
  link?: ArcLinkComponent;
  /** The image component Arc renders for photos, such as next/image. Defaults to `<img>`. */
  image?: ArcImageComponent;
  children: ReactNode;
}

/** Sets the link and image components for every Arc component inside it. Nested providers inherit what they do not set. */
export function PuiProvider({ link, image, children }: PuiProviderProps) {
  const parent = useContext(ArcContext);
  const value = useMemo(
    () => ({ link: link ?? parent.link, image: image ?? parent.image }),
    [link, image, parent],
  );
  return <ArcContext.Provider value={value}>{children}</ArcContext.Provider>;
}

/** The link component from the nearest PuiProvider, or a plain anchor. */
export const useArcLink = () => useContext(ArcContext).link;
/** The image component from the nearest PuiProvider, or a plain img. */
export const useArcImage = () => useContext(ArcContext).image;

/** What Arc components render for a link: the provider's link component, or a plain anchor. */
export function ArcLink(props: PuiLinkProps) {
  return createElement(useArcLink(), props);
}

/** What Arc components render for an image: the provider's image component, or a plain img. */
export function ArcImage(props: PuiImageProps) {
  return createElement(useArcImage(), props);
}
