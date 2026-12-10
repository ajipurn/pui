import "./search-field.css";
import { jsxs as f, jsx as a } from "react/jsx-runtime";
import { forwardRef as V, useId as $, useState as B, useRef as C } from "react";
import { useReducedMotion as E, AnimatePresence as F, motion as T } from "motion/react";
import { Search as k, X as M } from "lucide-react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const P = "_field_g2va0_3", A = "_shell_g2va0_6", D = "_input_g2va0_12", H = "_clearSlot_g2va0_16", L = "_srOnly_g2va0_26", U = "_hint_g2va0_28", X = "_error_g2va0_28", q = "_xs_g2va0_32", z = "_sm_g2va0_33", G = "_lg_g2va0_34", n = {
  field: P,
  shell: A,
  input: D,
  clearSlot: H,
  srOnly: L,
  hint: U,
  error: X,
  xs: q,
  sm: z,
  lg: G
}, et = V(
  function({
    label: _,
    hideLabel: m = !1,
    description: o,
    error: i,
    size: v = "md",
    value: g,
    defaultValue: b = "",
    onValueChange: y,
    onChange: x,
    id: S,
    className: N,
    ...c
  }, r) {
    const j = $(), l = S ?? j, u = o ? `${l}-description` : void 0, h = i ? `${l}-error` : void 0, [w, I] = B(b), d = g ?? w, s = E(), p = C(null), O = (t) => {
      p.current = t, typeof r == "function" ? r(t) : r && (r.current = t);
    };
    function R() {
      const t = p.current;
      if (!t) return;
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set?.call(t, ""), t.dispatchEvent(new Event("input", { bubbles: !0 })), t.focus();
    }
    return /* @__PURE__ */ f("div", { className: n.field, children: [
      /* @__PURE__ */ a(
        "label",
        {
          htmlFor: l,
          className: m ? n.srOnly : void 0,
          children: _
        }
      ),
      /* @__PURE__ */ f(
        "div",
        {
          className: [n.shell, n[v]].filter(Boolean).join(" "),
          "data-filled": d ? "true" : void 0,
          children: [
            /* @__PURE__ */ a(k, { width: 18, height: 18, "aria-hidden": "true" }),
            /* @__PURE__ */ a(
              "input",
              {
                ...c,
                ref: O,
                id: l,
                type: "search",
                value: d,
                onChange: (t) => {
                  I(t.target.value), x?.(t), y?.(t.target.value);
                },
                className: [n.input, N].filter(Boolean).join(" "),
                "aria-invalid": i ? !0 : c["aria-invalid"],
                "aria-describedby": [c["aria-describedby"], u, h].filter(Boolean).join(" ") || void 0
              }
            ),
            /* @__PURE__ */ a("span", { className: n.clearSlot, children: /* @__PURE__ */ a(F, { initial: !1, children: d ? /* @__PURE__ */ a(
              T.button,
              {
                type: "button",
                tabIndex: 0,
                onClick: R,
                "aria-label": "Clear search",
                initial: s ? { opacity: 0 } : {
                  opacity: 0,
                  scale: 0.8,
                  filter: `blur(${e.blur.subtle}px)`
                },
                animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
                exit: s ? { opacity: 0, transition: { duration: 0 } } : {
                  opacity: 0,
                  scale: 0.8,
                  filter: `blur(${e.blur.subtle}px)`,
                  transition: {
                    duration: e.duration.instant,
                    ease: [...e.ease.standard]
                  }
                },
                whileTap: s ? void 0 : {
                  scale: 0.96,
                  transition: {
                    duration: e.duration.instant,
                    ease: [...e.ease.standard]
                  }
                },
                transition: s ? { duration: e.duration.instant } : {
                  ...e.spring.snappy,
                  opacity: { duration: e.duration.fast },
                  filter: { duration: e.duration.fast }
                },
                children: /* @__PURE__ */ a(M, { width: 16, height: 16, "aria-hidden": "true" })
              },
              "clear"
            ) : null }) })
          ]
        }
      ),
      o && /* @__PURE__ */ a("span", { id: u, className: n.hint, children: o }),
      i && /* @__PURE__ */ a("span", { id: h, className: n.error, role: "alert", children: i })
    ] });
  }
);
export {
  et as SearchField
};
