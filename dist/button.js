import "./button.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as c } from "react/jsx-runtime";
import { forwardRef as d } from "react";
import { c as k } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
import { c as u } from "./chunks/control.module-Dnxrmv0v.js";
const x = "_action_1xguk_1", y = "_content_1xguk_18", b = "_primary_1xguk_27", h = "_danger_1xguk_32", B = "_secondary_1xguk_45", N = "_ghost_1xguk_53", j = "_icon_1xguk_59", v = "_loader_1xguk_81", C = "_spin_1xguk_1", I = "_arrive_1xguk_1", a = {
  action: x,
  content: y,
  primary: b,
  danger: h,
  secondary: B,
  ghost: N,
  "ghost-danger": "_ghost-danger_1xguk_53",
  icon: j,
  loader: v,
  spin: C,
  arrive: I
};
function l({ size: r = "md", variant: n = "primary", icon: o, className: t } = {}) {
  return [u.control, u.focus, u[r], a.action, a[n], o && a.icon, t].filter(Boolean).join(" ");
}
const L = d(function({ type: n = "button", children: o, size: t, variant: i, className: g, loading: s, onClick: m, ...e }, f) {
  return /* @__PURE__ */ p(
    "button",
    {
      ...e,
      ref: f,
      type: n,
      "data-loading": s || void 0,
      "aria-busy": s || e["aria-busy"],
      "aria-disabled": s || e["aria-disabled"],
      className: l({ size: t, variant: i, className: g }),
      onClick: s ? (_) => {
        _.preventDefault(), _.stopPropagation();
      } : m,
      children: [
        /* @__PURE__ */ c("span", { className: a.content, "data-slot": "content", children: o }),
        s && /* @__PURE__ */ c("span", { "aria-hidden": "true", className: a.loader, "data-slot": "spinner" })
      ]
    }
  );
}), z = d(function({ className: n, ...o }, t) {
  return /* @__PURE__ */ c(L, { ...o, ref: t, className: [a.icon, n].filter(Boolean).join(" ") });
});
function A({ icon: r, variant: n, size: o, className: t, ...i }) {
  return /* @__PURE__ */ c(k, { ...i, className: l({ icon: r, variant: n, size: o, className: t }) });
}
export {
  L as Button,
  A as ButtonLink,
  z as IconButton,
  l as buttonClass,
  L as default
};
