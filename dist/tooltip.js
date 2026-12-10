import "./tooltip.css";
import { jsx as n, jsxs as T } from "react/jsx-runtime";
import { useSyncExternalStore as D, useState as g, useEffect as P, useRef as _, useLayoutEffect as C } from "react";
import * as u from "@radix-ui/react-tooltip";
import { useReducedMotion as E, motion as z, AnimatePresence as N } from "motion/react";
import { m as r } from "./chunks/pui-foundation-BrmobllZ.js";
const O = "_tooltip_znrdo_2", M = "_text_znrdo_13", R = "_measure_znrdo_14", W = "_line_znrdo_15", f = {
  tooltip: O,
  text: M,
  measure: R,
  line: W
}, S = 250, k = 300;
let h = !1, m = 0, b = 0;
const y = /* @__PURE__ */ new Set(), s = {
  subscribe(e) {
    return y.add(e), () => {
      y.delete(e);
    };
  },
  get: () => h,
  set(e) {
    h !== e && (h = e, y.forEach((i) => i()));
  },
  opened() {
    m += 1, window.clearTimeout(b), s.set(!0);
  },
  closed() {
    m = Math.max(0, m - 1), !m && (window.clearTimeout(b), b = window.setTimeout(() => s.set(!1), k));
  }
};
function I({ text: e }) {
  const i = E(), c = _(null), a = _(null), [t, p] = g(null);
  return C(() => {
    const o = c.current;
    if (!o) return;
    const d = new ResizeObserver(([l]) => {
      if (!l) return;
      const x = l.borderBoxSize?.[0], w = o.textContent, v = a.current !== null && a.current !== w;
      a.current = w, p({ width: Math.ceil(x?.inlineSize ?? o.offsetWidth), height: Math.ceil(x?.blockSize ?? o.offsetHeight), animate: v });
    });
    return d.observe(o), () => d.disconnect();
  }, []), /* @__PURE__ */ T(z.span, { className: f.text, initial: !1, animate: t ? { width: t.width, height: t.height } : void 0, transition: t?.animate && !i ? r.spring.morph : { duration: 0 }, children: [
    /* @__PURE__ */ n("span", { ref: c, className: f.measure, "aria-hidden": "true", children: e }),
    /* @__PURE__ */ n(N, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(z.span, { className: f.line, initial: i ? !1 : { opacity: 0, y: "0.3em", filter: `blur(${r.blur.soft}px)` }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, exit: i ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${r.blur.subtle}px)`, transition: { duration: r.duration.instant, ease: [...r.ease.standard] } }, transition: { duration: r.duration.standard, ease: [...r.ease.enter] }, children: e }, e) })
  ] });
}
function B({ content: e, children: i, side: c = "top" }) {
  const a = D(s.subscribe, s.get, () => !1), [t, p] = g(!1), [o, d] = g(!1);
  return P(() => {
    if (t)
      return s.opened(), s.closed;
  }, [t]), /* @__PURE__ */ n(u.Provider, { delayDuration: S, skipDelayDuration: 0, children: /* @__PURE__ */ T(u.Root, { open: t, delayDuration: a ? 0 : S, onOpenChange: (l) => {
    l && d(s.get()), p(l);
  }, children: [
    /* @__PURE__ */ n(u.Trigger, { asChild: !0, children: i }),
    /* @__PURE__ */ n(u.Portal, { children: /* @__PURE__ */ n(u.Content, { className: f.tooltip, "data-instant": o || void 0, side: c, sideOffset: 8, collisionPadding: 12, children: typeof e == "string" || typeof e == "number" ? /* @__PURE__ */ n(I, { text: String(e) }) : e }) })
  ] }) });
}
export {
  B as Tooltip,
  B as default
};
