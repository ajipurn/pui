import "./checkbox.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as j } from "react/jsx-runtime";
import { forwardRef as W, useId as A, useRef as M, useImperativeHandle as D, useState as N, useLayoutEffect as G } from "react";
import { flushSync as J } from "react-dom";
import * as K from "@radix-ui/react-checkbox";
import { motion as P } from "motion/react";
import { m as o } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Q } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as U } from "./chunks/control.module-Dnxrmv0v.js";
const V = "_row_qyoh0_1", X = "_box_qyoh0_10", Y = "_copy_qyoh0_65", Z = "_hint_qyoh0_67", d = {
  row: V,
  box: X,
  copy: Y,
  hint: Z
}, T = { checked: "M5 12L10 17L20 7", indeterminate: "M5 12L12 12L19 12" }, $ = (r) => r === "indeterminate" ? r : r === !0 ? "checked" : "unchecked", se = W(function({ label: l, description: p, indeterminate: b, onCheckedChange: q, size: B = "md", className: R, id: F, ...i }, I) {
  const O = A(), u = F ?? O, a = p != null ? u + "-hint" : void 0, m = M(null);
  D(I, () => m.current, []);
  const h = Q(), y = M(h);
  y.current = h;
  const [x, v] = N(() => $(b ? "indeterminate" : i.checked ?? i.defaultChecked)), [S, L] = N(!1);
  G(() => {
    const t = m.current;
    if (!t) return;
    const _ = () => {
      const e = t.dataset.state;
      return e === "checked" || e === "indeterminate" ? e : "unchecked";
    };
    let k = _(), c = 0;
    const g = () => {
      clearTimeout(c), L(!1);
    }, H = () => {
      const e = _(), E = k === "unchecked" && e !== "unchecked" && !y.current;
      k = e, v(e), clearTimeout(c), L(E), E && (c = window.setTimeout(g, 1e3));
    }, s = (e) => {
      e.pseudoElement === "::before" && e.propertyName === "scale" && g();
    };
    v(k);
    const C = new MutationObserver(() => J(H));
    return C.observe(t, { attributeFilter: ["data-state"] }), t.addEventListener("transitionend", s), t.addEventListener("transitioncancel", s), () => {
      clearTimeout(c), C.disconnect(), t.removeEventListener("transitionend", s), t.removeEventListener("transitioncancel", s);
    };
  }, []);
  const f = x !== "unchecked", z = { duration: f ? o.duration.instant : o.duration.fast, ease: o.ease.standard }, w = /* @__PURE__ */ n(
    K.Root,
    {
      ...i,
      id: u,
      ref: m,
      "data-size": B,
      "data-slot": "checkbox",
      "data-filling": S || void 0,
      "aria-describedby": [i["aria-describedby"], a].filter(Boolean).join(" ") || void 0,
      ...b && { "aria-checked": "mixed", "data-state": "indeterminate" },
      onCheckedChange: (t) => q?.(t === !0),
      className: [d.box, U.focus, R].filter(Boolean).join(" "),
      children: /* @__PURE__ */ n(
        "svg",
        {
          "aria-hidden": !0,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 3,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: /* @__PURE__ */ n(
            P.path,
            {
              initial: !1,
              animate: { d: x === "indeterminate" ? T.indeterminate : T.checked, pathLength: f ? 1 : 0, opacity: f ? 1 : 0 },
              transition: h ? { duration: 0 } : { d: o.spring.morph, pathLength: o.spring.snappy, opacity: z }
            }
          )
        }
      )
    }
  );
  return l == null && !a ? w : /* @__PURE__ */ j("span", { className: d.row, "data-slot": "checkbox-row", children: [
    w,
    /* @__PURE__ */ j("span", { className: d.copy, children: [
      l != null && /* @__PURE__ */ n("label", { htmlFor: u, children: l }),
      a && /* @__PURE__ */ n("span", { className: d.hint, id: a, children: p })
    ] })
  ] });
});
export {
  se as Checkbox
};
