import "./search-field.css";
import { jsx as c } from "react/jsx-runtime";
import { isComposing as v, inputHints as w } from "@ui-sdk/core";
import { forwardRef as x, useRef as I, useImperativeHandle as T, useState as _, useEffect as S } from "react";
import { IconX as C, IconSearch as D } from "@tabler/icons-react";
import { Input as j } from "./input.js";
import { IconButton as H } from "./button.js";
const L = "_search_6opq5_1", O = "_clear_6opq5_3", f = {
  search: L,
  clear: O
}, R = x(function({ value: r, defaultValue: i, onChange: p, onValueChange: h, onKeyDown: b, className: g, clearLabel: y = "Clear search", ...n }, E) {
  const o = I(null);
  T(E, () => o.current, []);
  const [l, u] = _(i ?? ""), a = !!(r ?? l) && !n.disabled && !n.readOnly;
  S(() => {
    const e = o.current, t = e?.form;
    if (!e || !t || r !== void 0) return;
    let s;
    const d = () => {
      clearTimeout(s), s = setTimeout(() => u(e.value), 0);
    };
    return t.addEventListener("reset", d), () => {
      clearTimeout(s), t.removeEventListener("reset", d);
    };
  }, [r, n.form]);
  function m() {
    const e = o.current;
    if (!e || !a) return;
    e.focus({ preventScroll: !0 }), e.value = r ?? l;
    const t = e.ownerDocument.defaultView.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(t, "value").set.call(e, ""), e.dispatchEvent(new Event("input", { bubbles: !0 }));
  }
  return /* @__PURE__ */ c(
    j,
    {
      ...w("search"),
      ...n,
      type: "search",
      ref: o,
      value: r,
      defaultValue: i,
      className: [f.search, g].filter(Boolean).join(" "),
      onChange: (e) => {
        const t = e.currentTarget.value;
        u(t), p?.(e), h?.(t);
      },
      onKeyDown: (e) => {
        b?.(e), e.key === "Escape" && a && !e.defaultPrevented && !v(e) && (e.preventDefault(), e.stopPropagation(), m());
      },
      startAdornment: /* @__PURE__ */ c(D, { "aria-hidden": !0 }),
      endAdornment: a ? /* @__PURE__ */ c(H, { size: "xs", variant: "ghost", "aria-label": y, onClick: m, className: f.clear, children: /* @__PURE__ */ c(C, { "aria-hidden": !0 }) }) : void 0
    }
  );
});
export {
  R as SearchField
};
