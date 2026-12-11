import { jsx as s } from "react/jsx-runtime";
import { useLayoutEffect as u } from "react";
import { useIsPresent as d, useMotionValue as c, motion as o, useReducedMotion as m, AnimatePresence as p } from "motion/react";
import { m as t } from "./motion-tokens-CDoU2NWO.js";
function b({ follow: e, style: n, ...i }) {
  const a = d(), r = c(0);
  return u(() => {
    !a && e && r.jump(e.get());
  }, [a, e, r]), /* @__PURE__ */ s(o.span, { ...i, style: e ? { ...n, x: a ? e : r } : n, "aria-hidden": a ? i["aria-hidden"] : !0 });
}
function h({ text: e, className: n }) {
  const i = m();
  return /* @__PURE__ */ s(p, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ s(
    o.span,
    {
      className: n,
      initial: i ? !1 : { opacity: 0, y: "0.3em", filter: `blur(${t.blur.soft}px)` },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: i ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${t.blur.subtle}px)`, transition: { duration: t.duration.fast, ease: [...t.ease.standard] } },
      transition: { duration: t.duration.standard, ease: [...t.ease.enter] },
      children: e
    },
    e
  ) });
}
export {
  b as P,
  h as a
};
