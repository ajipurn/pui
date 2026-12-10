import "./search-field.css";
import { jsxs as d, jsx as e } from "react/jsx-runtime";
import { forwardRef as y, useId as x, useRef as S } from "react";
import { useReducedMotion as g, AnimatePresence as R, motion as w } from "motion/react";
import { Search as N, X as j } from "lucide-react";
import { m as t } from "./chunks/pui-foundation-BrmobllZ.js";
const v = "_field_1datf_3", F = "_shell_1datf_6", I = "_input_1datf_12", k = "_clearSlot_1datf_16", r = {
  field: v,
  shell: F,
  input: I,
  clearSlot: k
}, P = y(
  function({ label: u, value: l, onValueChange: o, id: f, className: p, ...h }, a) {
    const m = x(), s = f ?? m, n = g(), c = S(null), b = (i) => {
      c.current = i, typeof a == "function" ? a(i) : a && (a.current = i);
    };
    function _() {
      o(""), c.current?.focus();
    }
    return /* @__PURE__ */ d("div", { className: r.field, children: [
      /* @__PURE__ */ e("label", { htmlFor: s, children: u }),
      /* @__PURE__ */ d("div", { className: r.shell, "data-filled": l ? "true" : void 0, children: [
        /* @__PURE__ */ e(N, { width: 18, height: 18, "aria-hidden": "true" }),
        /* @__PURE__ */ e(
          "input",
          {
            ...h,
            ref: b,
            id: s,
            type: "search",
            value: l,
            onChange: (i) => o(i.target.value),
            className: [r.input, p].filter(Boolean).join(" ")
          }
        ),
        /* @__PURE__ */ e("span", { className: r.clearSlot, children: /* @__PURE__ */ e(R, { initial: !1, children: l ? /* @__PURE__ */ e(
          w.button,
          {
            type: "button",
            tabIndex: 0,
            onClick: _,
            "aria-label": "Clear search",
            initial: n ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.8,
              filter: `blur(${t.blur.subtle}px)`
            },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: n ? { opacity: 0, transition: { duration: 0 } } : {
              opacity: 0,
              scale: 0.8,
              filter: `blur(${t.blur.subtle}px)`,
              transition: {
                duration: t.duration.instant,
                ease: [...t.ease.standard]
              }
            },
            whileTap: n ? void 0 : {
              scale: 0.96,
              transition: {
                duration: t.duration.instant,
                ease: [...t.ease.standard]
              }
            },
            transition: n ? { duration: t.duration.instant } : {
              ...t.spring.snappy,
              opacity: { duration: t.duration.fast },
              filter: { duration: t.duration.fast }
            },
            children: /* @__PURE__ */ e(j, { width: 16, height: 16, "aria-hidden": "true" })
          },
          "clear"
        ) : null }) })
      ] })
    ] });
  }
);
export {
  P as SearchField
};
