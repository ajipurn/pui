import type { PartialOptions } from "overlayscrollbars";

/** One scrollbar style for the page, the sidebar and code blocks; `.os-theme-pui` in app.css draws it. */
export const SCROLLBARS: PartialOptions = {
  scrollbars: { theme: "os-theme-pui", autoHide: "scroll", autoHideDelay: 800 },
};

/**
 * The page's own scrollbar. By default OverlayScrollbars measures the page on every DOM change under it, so a demo that
 * writes text or grows would restyle and lay out the whole document several times a frame. The body grows with its
 * content, so its size alone says when the scrollbar is out of date, and a resize that is still moving can wait.
 */
export const PAGE_SCROLLBARS: PartialOptions = {
  ...SCROLLBARS,
  update: { ignoreMutation: () => true, debounce: { mutation: null, resize: [100, 300], event: [33, 99], env: [222, 666, true] } },
};
