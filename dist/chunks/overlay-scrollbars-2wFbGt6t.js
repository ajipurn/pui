import "../overlay-scrollbars.css";
import { OverlayScrollbars as o } from "overlayscrollbars";
import "overlayscrollbars/overlayscrollbars.css";
const s = "_scrollbar_y5ksn_2", n = {
  scrollbar: s
};
function c(r) {
  const e = r?.parentElement;
  if (!r || !e) return;
  const l = o({ target: e, elements: { viewport: r, padding: !1, content: !1 } }, {
    overflow: { x: "hidden" },
    scrollbars: { theme: n.scrollbar, autoHide: "never" }
  });
  return () => l.destroy();
}
export {
  c as o
};
