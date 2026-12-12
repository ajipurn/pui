import "overlayscrollbars/overlayscrollbars.css";
/**
 * A ref that draws the PUI overlay scrollbar for an element that already scrolls inside its parent.
 * Scrolling, focus and the element's children stay native and owned by React: no wrappers are added.
 * Put the padding on the parent. OverlayScrollbars moves it onto the scrolling element and overrides its own.
 */
export declare function overlayScrollbars(viewport: HTMLElement | null): (() => void) | undefined;
