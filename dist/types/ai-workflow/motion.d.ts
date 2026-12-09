import { type ReactNode } from "react";
export declare const cx: (...c: (string | false | undefined | null)[]) => string;
export declare const prefersReducedMotion: () => boolean;
/**
 * Content that crossfades when `id` changes: the old copy fades out in 100ms while the new one fades in
 * over 160ms, both in one grid cell so nothing shifts.
 */
export declare function Swap({ id, children, className, itemClassName }: {
    id: string;
    children: ReactNode;
    className?: string;
    itemClassName?: string;
}): import("react").JSX.Element;
/**
 * Follows its content's measured height on a critically damped spring, writing heights straight to the
 * element. `open={false}` springs to zero and unmounts the children once closed. Content that mounts open
 * takes its height at once unless `appear` is set.
 */
export declare function Fold({ open, appear, children, className }: {
    open?: boolean;
    appear?: boolean;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element | null;
/**
 * Streams text five words every 34ms. The whole text renders from the first frame so the layout is
 * reserved; each chunk only fades in.
 */
export declare function Stream({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;
