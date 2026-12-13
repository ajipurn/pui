import "./search-field.css";
import { jsx as c } from "react/jsx-runtime";
import { isComposing as v, inputHints as w } from "@ui-sdk/core";
import { forwardRef as x, useRef as T, useImperativeHandle as _, useState as j, useEffect as S } from "react";
import { X as C, Search as D } from "lucide-react";
import { Input as I } from "./input.js";
import { IconButton as H } from "./button.js";
const L = "_search_1j4ec_1", O = "_clear_1j4ec_4", f = {
  search: L,
  clear: O
}, z = x(function({ value: r, defaultValue: i, onChange: p, onValueChange: h, onKeyDown: b, className: g, clearLabel: y = "Clear search", ...n }, E) {
  const o = T(null);
  _(E, () => o.current, []);
  const [l, u] = j(i ?? ""), a = !!(r ?? l) && !n.disabled && !n.readOnly;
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
    I,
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
  z as SearchField
};
