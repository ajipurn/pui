import { useRef as y, useLayoutEffect as x } from "react";
import { m as p } from "./motion-tokens-BnCD0Kfo.js";
import { u as b } from "./use-reduced-motion-D6botKIT.js";
function h(o) {
  const r = getComputedStyle(o, "::after"), t = o.getBoundingClientRect(), e = (n, s) => Number.isFinite(parseFloat(n)) ? parseFloat(n) : s;
  return {
    x: t.left + e(r.left, 0),
    y: t.top + e(r.top, 0),
    w: e(r.width, t.width),
    h: e(r.height, t.height),
    transform: r.transform
  };
}
function v(o, r) {
  if (!o.isConnected || !r.offsetWidth || !r.offsetHeight || typeof KeyframeEffect > "u" || !("pseudoElement" in KeyframeEffect.prototype)) return;
  const t = h(o), e = h(r), n = t.transform === "none" ? new DOMMatrix() : new DOMMatrix(t.transform), s = t.x - e.x + n.e, i = t.y - e.y + n.f, a = e.w ? t.w * n.a / e.w : 1, f = e.h ? t.h * n.d / e.h : 1;
  return r.animate([
    { transform: `translate(${s}px, ${i}px) scale(${a}, ${f})` },
    { transform: "none" }
  ], {
    pseudoElement: "::after",
    duration: p.spring.morph.visualDuration * 1e3,
    easing: `cubic-bezier(${p.ease.enter})`
  });
}
function R(o = !0) {
  const r = b(), t = y(null);
  return x(() => {
    const e = t.current;
    if (!o || !e) return;
    let n, s = null;
    function i() {
      if (!e) return;
      const g = e.querySelector(":focus"), u = e.querySelector('[aria-selected="true"], [aria-pressed="true"]');
      if (s !== u) {
        const c = n;
        n = !r && s && u ? v(s, u) : void 0, c?.cancel(), s = u;
      }
      const d = g ?? u ?? e.querySelector('[aria-current="page"]');
      if (d && e.scrollWidth > e.clientWidth) {
        const c = e.getBoundingClientRect(), l = d.getBoundingClientRect(), m = l.left < c.left ? l.left - c.left - 4 : l.right > c.right ? l.right - c.right + 4 : 0;
        m && (e.scrollLeft += m);
      }
    }
    i();
    const a = typeof ResizeObserver > "u" ? null : new ResizeObserver(i);
    a?.observe(e);
    const f = new MutationObserver(i);
    return f.observe(e, { subtree: !0, childList: !0, attributeFilter: ["aria-selected", "aria-pressed", "aria-current"] }), e.addEventListener("focusin", i), () => {
      n?.cancel(), a?.disconnect(), f.disconnect(), e.removeEventListener("focusin", i);
    };
  }, [o, r]), t;
}
export {
  R as u
};
