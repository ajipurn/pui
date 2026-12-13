import "./text-morph.css";
import "./pui-foundation.css";
import { jsxs as E, jsx as u } from "react/jsx-runtime";
import { useRef as f, useMemo as h, useState as F, useLayoutEffect as $, useEffect as R } from "react";
import { u as z } from "./chunks/use-reduced-motion-D6botKIT.js";
import { animate as A, AnimatePresence as L, motion as S } from "motion/react";
import { m as s } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const T = "_frame_1354u_5", j = "_track_1354u_7", C = "_glyph_1354u_8", D = "_srOnly_1354u_14", d = {
  frame: T,
  track: j,
  glyph: C,
  srOnly: D
}, G = [...s.ease.enter], H = [...s.ease.standard], x = `blur(${s.blur.soft}px)`, P = 0.05;
function _(e) {
  const c = /* @__PURE__ */ new Map();
  return Array.from(e).map((a) => {
    const l = c.get(a) ?? 0;
    return c.set(a, l + 1), { char: a, key: `${a}-${l}` };
  });
}
const k = (e) => parseFloat(getComputedStyle(e).width);
function U({
  children: e,
  as: c = "span",
  className: a,
  id: l
}) {
  const v = c, o = z(), y = f(null), b = f(null), i = f(0), g = f(null), w = h(() => _(e), [e]), [m, M] = F({
    current: e,
    previous: e
  });
  m.current !== e && M({ current: e, previous: m.current });
  const N = h(
    () => new Set(_(m.previous).map((t) => t.key)),
    [m.previous]
  );
  let O = 0;
  return $(() => {
    const t = y.current, n = b.current;
    if (!t || !n) return;
    const r = k(n);
    Number.isFinite(r) && (i.current && Math.abs(r - i.current) > 0.5 && !o ? g.current = A(
      t,
      { width: r },
      s.spring.morph
    ) : (g.current?.stop(), t.style.width = `${r}px`), i.current = r);
  }, [e, o]), R(() => {
    const t = y.current, n = b.current;
    if (!t || !n || typeof ResizeObserver > "u")
      return;
    const r = new ResizeObserver(() => {
      const p = k(n);
      !Number.isFinite(p) || Math.abs(p - i.current) < 0.5 || (g.current?.stop(), t.style.width = `${p}px`, i.current = p);
    });
    return r.observe(n), () => r.disconnect();
  }, []), /* @__PURE__ */ E(v, { id: l, className: a, children: [
    /* @__PURE__ */ u("span", { className: d.srOnly, children: e }),
    /* @__PURE__ */ u("span", { ref: y, className: d.frame, "aria-hidden": "true", children: /* @__PURE__ */ u("span", { ref: b, className: d.track, children: /* @__PURE__ */ u(L, { mode: "popLayout", initial: !1, children: w.map(({ char: t, key: n }) => {
      const r = N.has(n) ? 0 : O++;
      return /* @__PURE__ */ u(
        S.span,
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
  U as TextMorph,
  U as default
};
