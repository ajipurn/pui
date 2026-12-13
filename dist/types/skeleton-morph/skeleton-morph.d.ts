import { type CSSProperties, type ElementType, type ReactNode } from "react";
import "../lib/pui-foundation.css";
export interface SkeletonMorphProps {
    /** While true, blocks show their skeletons and the region is aria-busy. */
    loading: boolean;
    /** The loaded layout, with each visible piece wrapped in a MorphBlock. */
    children: ReactNode;
    /** Seconds between blocks as they resolve in reading order. */
    stagger?: number;
    /** Status text read by screen readers while loading. */
    loadingLabel?: string;
    /** The root element. Style it as the card so its border follows the eased height. */
    as?: ElementType;
    className?: string;
    style?: CSSProperties;
}
/** A loading region whose skeleton blocks become the real content, easing to its new height. */
export declare function SkeletonMorph({ loading, children, stagger, loadingLabel, as: Root, className, style }: SkeletonMorphProps): import("react").JSX.Element;
type BlockTag = "div" | "span" | "p" | "li" | "section" | "article" | "header" | "footer" | "h2" | "h3" | "h4";
export interface MorphBlockProps {
    /** The loaded content. It is not rendered while loading. */
    children?: ReactNode;
    /** Skeleton width. */
    width?: number | string;
    /** Skeleton height. Defaults to 12px, or the lines' height. */
    height?: number | string;
    /** Skeleton corner radius. circle makes a round avatar placeholder. */
    radius?: number | string | "circle";
    /** Shows a text skeleton with this many lines, each a bar centred in its line box; the last of several is shorter. */
    lines?: number;
    /** Line height of the text in px, so the skeleton is exactly as tall as the loaded text. */
    lineHeight?: number;
    /** The block element. */
    as?: BlockTag;
    className?: string;
    style?: CSSProperties;
}
/**
 * One piece of the layout: a size-matched skeleton while loading; on resolve the placeholder stretches to
 * the content's measured box and fades out under the content, in place.
 */
export declare function MorphBlock({ children, width, height, radius, lines, lineHeight, as: Tag, className, style }: MorphBlockProps): import("react").JSX.Element;
export {};
