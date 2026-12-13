import "./checkbox.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as E } from "react/jsx-runtime";
import { forwardRef as q, useId as A, useRef as M, useImperativeHandle as D, useState as N, useLayoutEffect as G } from "react";
import { flushSync as J } from "react-dom";
import * as K from "@radix-ui/react-checkbox";
import { motion as P } from "motion/react";
import { m as o } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Q } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as U } from "./chunks/control.module-Cw6XsFy9.js";
const V = "_row_1j30w_1", X = "_box_1j30w_10", Y = "_copy_1j30w_65", Z = "_hint_1j30w_67", d = {
  row: V,
  box: X,
  copy: Y,
  hint: Z
}, T = { checked: "M4 12L9 17L20 6", indeterminate: "M5 12L12 12L19 12" }, $ = (r) => r === "indeterminate" ? r : r === !0 ? "checked" : "unchecked", se = q(function({ label: l, description: p, indeterminate: b, onCheckedChange: B, size: R = "md", className: F, id: I, ...i }, O) {
  const S = A(), u = I ?? S, a = p != null ? u + "-hint" : void 0, m = M(null);
  D(O, () => m.current, []);
  const h = Q(), w = M(h);
  w.current = h;
  const [x, v] = N(() => $(b ? "indeterminate" : i.checked ?? i.defaultChecked)), [z, y] = N(!1);
  G(() => {
    const t = m.current;
    if (!t) return;
    const _ = () => {
      const e = t.dataset.state;
      return e === "checked" || e === "indeterminate" ? e : "unchecked";
    };
    let k = _(), c = 0;
    const g = () => {
      clearTimeout(c), y(!1);
    }, W = () => {
      const e = _(), C = k === "unchecked" && e !== "unchecked" && !w.current;
      k = e, v(e), clearTimeout(c), y(C), C && (c = window.setTimeout(g, 1e3));
    }, s = (e) => {
      e.pseudoElement === "::before" && e.propertyName === "scale" && g();
    };
    v(k);
    const j = new MutationObserver(() => J(W));
    return j.observe(t, { attributeFilter: ["data-state"] }), t.addEventListener("transitionend", s), t.addEventListener("transitioncancel", s), () => {
      clearTimeout(c), j.disconnect(), t.removeEventListener("transitionend", s), t.removeEventListener("transitioncancel", s);
    };
  }, []);
  const f = x !== "unchecked", H = { duration: f ? o.duration.instant : o.duration.fast, ease: o.ease.standard }, L = /* @__PURE__ */ n(
    K.Root,
    {
      ...i,
      id: u,
      ref: m,
      "data-size": R,
      "data-slot": "checkbox",
      "data-filling": z || void 0,
      "aria-describedby": [i["aria-describedby"], a].filter(Boolean).join(" ") || void 0,
      ...b && { "aria-checked": "mixed", "data-state": "indeterminate" },
      onCheckedChange: (t) => B?.(t === !0),
      className: [d.box, U.focus, F].filter(Boolean).join(" "),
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
              transition: h ? { duration: 0 } : { d: o.spring.morph, pathLength: o.spring.snappy, opacity: H }
            }
          )
        }
      )
    }
  );
  return l == null && !a ? L : /* @__PURE__ */ E("span", { className: d.row, "data-slot": "checkbox-row", children: [
    L,
    /* @__PURE__ */ E("span", { className: d.copy, children: [
      l != null && /* @__PURE__ */ n("label", { htmlFor: u, children: l }),
      a && /* @__PURE__ */ n("span", { className: d.hint, id: a, children: p })
    ] })
  ] });
});
export {
  se as Checkbox
};
