import "./search-field.css";
import "./pui-foundation.css";
import { jsxs as f, jsx as n } from "react/jsx-runtime";
import { forwardRef as V, useId as $, useState as C, useRef as E } from "react";
import { useReducedMotion as F, AnimatePresence as T, motion as k } from "motion/react";
import { Search as M, X as P } from "lucide-react";
/* empty css                               */
import { m as t } from "./chunks/motion-tokens-CDoU2NWO.js";
const A = "_field_aex4n_4", D = "_shell_aex4n_7", H = "_input_aex4n_13", L = "_clearSlot_aex4n_17", U = "_srOnly_aex4n_27", X = "_hint_aex4n_29", q = "_error_aex4n_29", z = "_xs_aex4n_33", G = "_sm_aex4n_34", J = "_lg_aex4n_35", a = {
  field: A,
  shell: D,
  input: H,
  clearSlot: L,
  srOnly: U,
  hint: X,
  error: q,
  xs: z,
  sm: G,
  lg: J
}, ae = V(
  function({
    label: _,
    hideLabel: m = !1,
    description: s,
    error: i,
    size: x = "md",
    value: b,
    defaultValue: y = "",
    onValueChange: v,
    onChange: g,
    id: S,
    className: j,
    rootClassName: N,
    ...c
  }, r) {
    const w = $(), l = S ?? w, u = s ? `${l}-description` : void 0, p = i ? `${l}-error` : void 0, [I, O] = C(y), d = b ?? I, o = F(), h = E(null), R = (e) => {
      h.current = e, typeof r == "function" ? r(e) : r && (r.current = e);
    };
    function B() {
      const e = h.current;
      if (!e) return;
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set?.call(e, ""), e.dispatchEvent(new Event("input", { bubbles: !0 })), e.focus();
    }
    return /* @__PURE__ */ f("div", { className: [a.field, N].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ n(
        "label",
        {
          htmlFor: l,
          className: m ? a.srOnly : void 0,
          children: _
        }
      ),
      /* @__PURE__ */ f(
        "div",
        {
          className: [a.shell, a[x]].filter(Boolean).join(" "),
          "data-filled": d ? "true" : void 0,
          children: [
            /* @__PURE__ */ n(M, { width: 18, height: 18, "aria-hidden": "true" }),
            /* @__PURE__ */ n(
              "input",
              {
                ...c,
                ref: R,
                id: l,
                type: "search",
                value: d,
                onChange: (e) => {
                  O(e.target.value), g?.(e), v?.(e.target.value);
                },
                className: [a.input, j].filter(Boolean).join(" "),
                "aria-invalid": i ? !0 : c["aria-invalid"],
                "aria-describedby": [c["aria-describedby"], u, p].filter(Boolean).join(" ") || void 0
              }
            ),
            /* @__PURE__ */ n("span", { className: a.clearSlot, children: /* @__PURE__ */ n(T, { initial: !1, children: d ? /* @__PURE__ */ n(
              k.button,
              {
                type: "button",
                tabIndex: 0,
                onClick: B,
                "aria-label": "Clear search",
                initial: o ? { opacity: 0 } : {
                  opacity: 0,
                  scale: 0.8,
                  filter: `blur(${t.blur.subtle}px)`
                },
                animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
                exit: o ? { opacity: 0, transition: { duration: 0 } } : {
                  opacity: 0,
                  scale: 0.8,
                  filter: `blur(${t.blur.subtle}px)`,
                  transition: {
                    duration: t.duration.instant,
                    ease: [...t.ease.standard]
                  }
                },
                whileTap: o ? void 0 : {
                  scale: 0.96,
                  transition: {
                    duration: t.duration.instant,
                    ease: [...t.ease.standard]
                  }
                },
                transition: o ? { duration: t.duration.instant } : {
                  ...t.spring.snappy,
                  opacity: { duration: t.duration.fast },
                  filter: { duration: t.duration.fast }
                },
                children: /* @__PURE__ */ n(P, { width: 16, height: 16, "aria-hidden": "true" })
              },
              "clear"
            ) : null }) })
          ]
        }
      ),
      s && /* @__PURE__ */ n("span", { id: u, className: a.hint, children: s }),
      i && /* @__PURE__ */ n("span", { id: p, className: a.error, role: "alert", children: i })
    ] });
  }
);
export {
  ae as SearchField
};
