import { type CSSProperties, type ReactNode, type Ref } from "react";
import "../lib/pui-foundation.css";
export interface BlackHoleOptions {
    /** Where the hole opens, in viewport coordinates. Defaults to the centre of the targets. */
    origin?: {
        x: number;
        y: number;
    };
    /** Length of the effect in seconds. The reverse runs a little faster. */
    duration?: number;
}
export interface BlackHoleHandle {
    /** Pulls the elements in. They stay hidden afterwards; remove them from your data when the promise resolves. */
    swallow: (targets: Element[], options?: BlackHoleOptions) => Promise<void>;
    /** The reverse: hides the elements at once, waits for the list to make room, then spirals them out into place. */
    release: (targets: Element[], options?: BlackHoleOptions) => Promise<void>;
}
export interface BlackHoleProps {
    /** The content that holds the items you remove. It is painted to a texture for the length of the effect. */
    children: ReactNode;
    /** Gives access to `swallow` and `release`. */
    ref?: Ref<BlackHoleHandle>;
    /** Extra class on the root. */
    className?: string;
    /** Inline styles on the root. */
    style?: CSSProperties;
}
/**
 * Wraps a list or grid. `swallow` paints the content to two textures, hides the real DOM under a canvas and plays
 * a WebGL2 transition: the targets spiral into a tiny singularity while everything else is lensed around it, then
 * the hole collapses with a soft shockwave. `release` plays it backwards. Calls queue. Without WebGL2 the targets
 * fade out (and back in) over 200 ms; with reduced motion they are hidden and shown at once.
 */
export declare function BlackHole({ children, ref, className, style }: BlackHoleProps): import("react").JSX.Element;
