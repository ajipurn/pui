import "./checkbox.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as j } from "react/jsx-runtime";
import { forwardRef as W, useId as A, useRef as z, useImperativeHandle as D, useState as M, useLayoutEffect as G } from "react";
import { flushSync as J } from "react-dom";
import * as K from "@radix-ui/react-checkbox";
import { motion as P } from "motion/react";
import { m as o } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Q } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as U } from "./chunks/control.module-Dnxrmv0v.js";
const V = "_row_zexpq_1", X = "_box_zexpq_10", Y = "_copy_zexpq_65", Z = "_hint_zexpq_67", d = {
  row: V,
  box: X,
  copy: Y,
  hint: Z
}, N = { checked: "M5 12L10 17L20 7", indeterminate: "M5 12L12 12L19 12" }, $ = (r) => r === "indeterminate" ? r : r === !0 ? "checked" : "unchecked", se = W(function({ label: l, description: k, indeterminate: x, onCheckedChange: T, size: q = "md", className: B, id: R, ...i }, F) {
  const I = A(), u = R ?? I, a = k != null ? u + "-hint" : void 0, m = z(null);
  D(F, () => m.current, []);
  const h = Q(), b = z(h);
  b.current = h;
  const [v, y] = M(() => $(x ? "indeterminate" : i.checked ?? i.defaultChecked)), [O, L] = M(!1);
  G(() => {
    const t = m.current;
    if (!t) return;
    const _ = () => {
      const e = t.dataset.state;
      return e === "checked" || e === "indeterminate" ? e : "unchecked";
    };
    let p = _(), c = 0;
    const g = () => {
      clearTimeout(c), L(!1);
    }, H = () => {
      const e = _(), E = p === "unchecked" && e !== "unchecked" && !b.current;
      p = e, y(e), clearTimeout(c), L(E), E && (c = window.setTimeout(g, 1e3));
    }, s = (e) => {
      e.pseudoElement === "::before" && e.propertyName === "scale" && g();
    };
    y(p);
    const C = new MutationObserver(() => J(H));
    return C.observe(t, { attributeFilter: ["data-state"] }), t.addEventListener("transitionend", s), t.addEventListener("transitioncancel", s), () => {
      clearTimeout(c), C.disconnect(), t.removeEventListener("transitionend", s), t.removeEventListener("transitioncancel", s);
    };
  }, []);
  const f = v !== "unchecked", S = { duration: f ? o.duration.instant : o.duration.fast, ease: o.ease.standard }, w = /* @__PURE__ */ n(
    K.Root,
    {
      ...i,
      id: u,
      ref: m,
      "data-size": q,
      "data-slot": "checkbox",
      "data-filling": O || void 0,
      "aria-describedby": [i["aria-describedby"], a].filter(Boolean).join(" ") || void 0,
      ...x && { "aria-checked": "mixed", "data-state": "indeterminate" },
      onCheckedChange: (t) => T?.(t === !0),
      className: [d.box, U.focus, B].filter(Boolean).join(" "),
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
              animate: { d: v === "indeterminate" ? N.indeterminate : N.checked, pathLength: f ? 1 : 0, opacity: f ? 1 : 0 },
              transition: h ? { duration: 0 } : { d: o.spring.morph, pathLength: o.spring.snappy, opacity: S }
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
      a && /* @__PURE__ */ n("span", { className: d.hint, id: a, children: k })
    ] })
  ] });
});
export {
  se as Checkbox
};
