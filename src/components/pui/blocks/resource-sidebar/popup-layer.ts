import { createContext } from "react";

/**
 * Where the sidebar's tooltips and flyout portal to: a fixed, empty element at the end of the sidebar's root. Panelo's Base UI adapters
 * portal into a span in place instead, but in place the docked panel's clip-path and the scroll area's mask clip the More flyout to the
 * panel and keep it under the next element on the page. At the root the popups escape both and still inherit the sidebar's tokens and font.
 */
export const PopupLayer = createContext<HTMLElement | null>(null);
