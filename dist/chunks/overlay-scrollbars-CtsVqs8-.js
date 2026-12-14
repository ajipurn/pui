import "../overlay-scrollbars.css";
import { OverlayScrollbars as l } from "overlayscrollbars";
import "overlayscrollbars/overlayscrollbars.css";
const a = "_scrollbar_y5ksn_2", s = {
  scrollbar: a
};
function b(r) {
  return n(r, "y");
}
function d(r) {
  return n(r, "x");
}
function n(r, o) {
  const e = r?.parentElement;
  if (!r || !e) return;
  const t = l({ target: e, elements: { viewport: r, padding: !1, content: !1 } }, {
    overflow: o === "y" ? { x: "hidden" } : { y: "hidden" },
    scrollbars: { theme: s.scrollbar, autoHide: "never" }
  });
  return () => t.destroy();
}
export {
  d as a,
  b as o
};
