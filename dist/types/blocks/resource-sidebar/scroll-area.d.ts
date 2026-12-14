import { type ReactNode } from "react";
/**
 * `fade` turns on the top-edge scroll fade: pass the enclosing surface's colour. Each layer ramps 0→1 over the first 24px of
 * scroll; opacity sits on the layers, never the overlay, so the backdrop blur keeps working. Under a sticky header, set
 * `--scroll-fade-top` on the root to its height so the fade starts below it.
 */
declare function ScrollArea({ className, fade, children }: {
    className?: string;
    fade?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export { ScrollArea };
