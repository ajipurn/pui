import type { PartialOptions } from "overlayscrollbars";

/** One scrollbar style for the page, the sidebar and code blocks; `.os-theme-pui` in app.css draws it. */
export const SCROLLBARS: PartialOptions = {
  scrollbars: { theme: "os-theme-pui", autoHide: "scroll", autoHideDelay: 800 },
};
