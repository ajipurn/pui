import "./text-morph.css";
import "./pui-foundation.css";
import { jsxs as O, jsx as c } from "react/jsx-runtime";
import { useRef as f, useMemo as g, useState as j, useLayoutEffect as E, useEffect as F } from "react";
import { useReducedMotion as $, animate as R, AnimatePresence as A, motion as L } from "motion/react";
/* empty css                               */
import { m as s } from "./chunks/motion-tokens-CDoU2NWO.js";
const S = "_frame_jaehz_5", T = "_track_jaehz_7", C = "_glyph_jaehz_8", D = "_srOnly_jaehz_9", d = {
  frame: S,
  track: T,
  glyph: C,
  srOnly: D
}, G = [...s.ease.enter], H = [...s.ease.standard], x = `blur(${s.blur.soft}px)`, P = 0.05;
function _(e) {
  const u = /* @__PURE__ */ new Map();
  return Array.from(e).map((a) => {
    const l = u.get(a) ?? 0;
    return u.set(a, l + 1), { char: a, key: `${a}-${l}` };
  });
}
const k = (e) => parseFloat(getComputedStyle(e).width);
function Q({
  children: e,
  as: u = "span",
  className: a,
  id: l
}) {
  const v = u, o = $(), y = f(null), h = f(null), i = f(0), b = f(null), w = g(() => _(e), [e]), [p, z] = j({
    current: e,
    previous: e
  });
  p.current !== e && z({ current: e, previous: p.current });
  const M = g(
    () => new Set(_(p.previous).map((t) => t.key)),
    [p.previous]
  );
  let N = 0;
  return E(() => {
    const t = y.current, n = h.current;
    if (!t || !n) return;
    const r = k(n);
    Number.isFinite(r) && (i.current && Math.abs(r - i.current) > 0.5 && !o ? b.current = R(
      t,
      { width: r },
      s.spring.morph
    ) : (b.current?.stop(), t.style.width = `${r}px`), i.current = r);
  }, [e, o]), F(() => {
    const t = y.current, n = h.current;
    if (!t || !n || typeof ResizeObserver > "u")
      return;
    const r = new ResizeObserver(() => {
      const m = k(n);
      !Number.isFinite(m) || Math.abs(m - i.current) < 0.5 || (b.current?.stop(), t.style.width = `${m}px`, i.current = m);
    });
    return r.observe(n), () => r.disconnect();
  }, []), /* @__PURE__ */ O(v, { id: l, className: a, children: [
    /* @__PURE__ */ c("span", { className: d.srOnly, children: e }),
    /* @__PURE__ */ c("span", { ref: y, className: d.frame, "aria-hidden": "true", children: /* @__PURE__ */ c("span", { ref: h, className: d.track, children: /* @__PURE__ */ c(A, { mode: "popLayout", initial: !1, children: w.map(({ char: t, key: n }) => {
      const r = M.has(n) ? 0 : N++;
      return /* @__PURE__ */ c(
        L.span,
        {
          layout: "position",
          className: d.glyph,
          initial: o ? !1 : { opacity: 0, scale: 0.8, y: "0.14em", filter: x },
          animate: {
            opacity: 1,
            scale: 1,
            y: "0em",
            filter: "blur(0px)"
          },
          exit: o ? { opacity: 0, transition: { duration: 0 } } : {
            opacity: 0,
            scale: 0.86,
            y: "-0.1em",
            filter: x,
            transition: {
              duration: s.duration.exit,
              ease: H
            }
          },
          transition: o ? { duration: 0 } : {
            layout: s.spring.morph,
            default: {
              duration: s.duration.standard + 0.04,
              ease: G,
              delay: P + Math.min(r, 8) * s.stagger.char * 2
            }
          },
          children: t === " " ? " " : t
        },
        n
      );
    }) }) }) })
  ] });
}
export {
  Q as TextMorph,
  Q as default
};
