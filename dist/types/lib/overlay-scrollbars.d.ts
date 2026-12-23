import "overlayscrollbars/overlayscrollbars.css";
/**
 * A ref that draws the PUI overlay scrollbar for an element that already scrolls inside its parent.
 * Scrolling, focus and the element's children stay native and owned by React: no wrappers are added.
 * Put the padding on the parent. OverlayScrollbars moves it onto the scrolling element and overrides its own.
 */
export declare function overlayScrollbars(viewport: HTMLElement | null): (() => void) | undefined;
/**
 * The same for an element that scrolls sideways, such as a wide table. The parent becomes a flex row, so the element
 * needs `flex: 1` and `min-width: 0` to stay inside it.
 */
export declare function overlayScrollbarsX(viewport: HTMLElement | null): (() => void) | undefined;
