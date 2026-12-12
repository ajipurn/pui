import { OverlayScrollbars } from "overlayscrollbars";
import "overlayscrollbars/overlayscrollbars.css";
import s from "./overlay-scrollbars.module.css";

/**
 * A ref that draws the PUI overlay scrollbar for an element that already scrolls inside its parent.
 * Scrolling, focus and the element's children stay native and owned by React: no wrappers are added.
 * Put the padding on the parent. OverlayScrollbars moves it onto the scrolling element and overrides its own.
 */
export function overlayScrollbars(viewport: HTMLElement | null) {
  const target = viewport?.parentElement;
  if (!viewport || !target) return;
  const instance = OverlayScrollbars({ target, elements: { viewport, padding: false, content: false } }, {
    overflow: { x: "hidden" },
    scrollbars: { theme: s.scrollbar, autoHide: "never" },
  });
  return () => instance.destroy();
}
