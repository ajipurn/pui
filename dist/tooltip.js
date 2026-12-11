import "./tooltip.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as N } from "react/jsx-runtime";
import { useSyncExternalStore as M, useState as v, useRef as b, useEffect as R, useLayoutEffect as W } from "react";
import * as l from "@radix-ui/react-tooltip";
import { useReducedMotion as I, motion as C, AnimatePresence as L } from "motion/react";
/* empty css                               */
import { m as i } from "./chunks/motion-tokens-CDoU2NWO.js";
const j = "_tooltip_7oouw_3", A = "_text_7oouw_14", $ = "_measure_7oouw_15", B = "_line_7oouw_16", w = {
  tooltip: j,
  text: A,
  measure: $,
  line: B
}, E = 250, F = 300;
let S = !1, h = 0, D = 0;
const P = /* @__PURE__ */ new Set(), s = {
  subscribe(e) {
    return P.add(e), () => {
      P.delete(e);
    };
  },
  get: () => S,
  set(e) {
    S !== e && (S = e, P.forEach((r) => r()));
  },
  opened() {
    h += 1, window.clearTimeout(D), s.set(!0);
  },
  closed() {
    h = Math.max(0, h - 1), !h && (window.clearTimeout(D), D = window.setTimeout(() => s.set(!1), F));
  }
};
function H({ text: e }) {
  const r = I(), c = b(null), a = b(null), [u, g] = v(null);
  return W(() => {
    const o = c.current;
    if (!o) return;
    const d = new ResizeObserver(([f]) => {
      if (!f) return;
      const m = f.borderBoxSize?.[0], p = o.textContent, y = a.current !== null && a.current !== p;
      a.current = p, g({ width: Math.ceil(m?.inlineSize ?? o.offsetWidth), height: Math.ceil(m?.blockSize ?? o.offsetHeight), animate: y });
    });
    return d.observe(o), () => d.disconnect();
  }, []), /* @__PURE__ */ N(C.span, { className: w.text, initial: !1, animate: u ? { width: u.width, height: u.height } : void 0, transition: u?.animate && !r ? i.spring.morph : { duration: 0 }, children: [
    /* @__PURE__ */ n("span", { ref: c, className: w.measure, "aria-hidden": "true", children: e }),
    /* @__PURE__ */ n(L, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(C.span, { className: w.line, initial: r ? !1 : { opacity: 0, y: "0.3em", filter: `blur(${i.blur.soft}px)` }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, exit: r ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${i.blur.subtle}px)`, transition: { duration: i.duration.instant, ease: [...i.ease.standard] } }, transition: { duration: i.duration.standard, ease: [...i.ease.enter] }, children: e }, e) })
  ] });
}
function Q({ content: e, children: r, side: c = "top", disabled: a = !1, closeOnClick: u = !0, onPointerDown: g, onClick: o, onFocus: d, ...f }) {
  const m = M(s.subscribe, s.get, () => !1), [p, y] = v(!1), [O, k] = v(!1), T = b(!1), _ = b(!1), x = p && !a;
  R(() => {
    if (x)
      return s.opened(), s.closed;
  }, [x]);
  const z = () => {
    u || (T.current = !0, window.setTimeout(() => {
      T.current = !1;
    }));
  };
  return /* @__PURE__ */ n(l.Provider, { delayDuration: E, skipDelayDuration: 0, children: /* @__PURE__ */ N(l.Root, { open: x, delayDuration: m ? 0 : E, onOpenChange: (t) => {
    t && (a || _.current) || !t && T.current || (t && k(s.get()), y(t));
  }, children: [
    /* @__PURE__ */ n(l.Trigger, { asChild: !0, ...f, onPointerDown: (t) => {
      g?.(t), z();
    }, onClick: (t) => {
      o?.(t), z();
    }, onFocus: (t) => {
      d?.(t), t.relatedTarget === null && (_.current = !0, window.setTimeout(() => {
        _.current = !1;
      }));
    }, children: r }),
    /* @__PURE__ */ n(l.Portal, { children: /* @__PURE__ */ n(l.Content, { className: w.tooltip, "data-instant": O || void 0, side: c, sideOffset: 8, collisionPadding: 12, children: typeof e == "string" || typeof e == "number" ? /* @__PURE__ */ n(H, { text: String(e) }) : e }) })
  ] }) });
}
export {
  Q as Tooltip,
  Q as default
};
