import { useFloating as o, autoUpdate as n, offset as p, flip as d, shift as r, size as s } from "@floating-ui/react-dom";
const f = [
  p(5),
  d({ padding: 8 }),
  r({ padding: 8 }),
  s({ padding: 8, apply({ elements: t, rects: e, availableHeight: i, availableWidth: a }) {
    t.floating.style.width = Math.min(e.reference.width, a) + "px", t.floating.style.setProperty("--_max-height", Math.max(0, i) + "px");
  } })
];
function g(t, e = !0) {
  return o({
    open: t,
    strategy: "fixed",
    placement: "bottom-start",
    middleware: f,
    whileElementsMounted: n,
    transform: e
  });
}
export {
  g as u
};
