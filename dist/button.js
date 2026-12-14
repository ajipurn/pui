import "./button.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as c } from "react/jsx-runtime";
import { forwardRef as u } from "react";
import { c as g } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
import { c as _ } from "./chunks/control.module-Dnxrmv0v.js";
const b = "_action_1343y_1", h = "_content_1343y_18", B = "_primary_1343y_27", N = "_danger_1343y_32", j = "_secondary_1343y_45", v = "_ghost_1343y_53", k = "_icon_1343y_59", x = "_loader_1343y_81", C = "_spin_1343y_1", I = "_arrive_1343y_1", a = {
  action: b,
  content: h,
  primary: B,
  danger: N,
  secondary: j,
  ghost: v,
  "ghost-danger": "_ghost-danger_1343y_53",
  icon: k,
  loader: x,
  spin: C,
  arrive: I
};
function l({ size: r = "md", variant: n = "primary", icon: o, className: t } = {}) {
  return [_.control, _.focus, _[r], a.action, a[n], o && a.icon, t].filter(Boolean).join(" ");
}
const L = u(function({ type: n = "button", children: o, size: t, variant: i, className: y, loading: s, onClick: m, ...e }, f) {
  return /* @__PURE__ */ p(
    "button",
    {
      ...e,
      ref: f,
      type: n,
      "data-loading": s || void 0,
      "aria-busy": s || e["aria-busy"],
      "aria-disabled": s || e["aria-disabled"],
      className: l({ size: t, variant: i, className: y }),
      onClick: s ? (d) => {
        d.preventDefault(), d.stopPropagation();
      } : m,
      children: [
        /* @__PURE__ */ c("span", { className: a.content, "data-slot": "content", children: o }),
        s && /* @__PURE__ */ c("span", { "aria-hidden": "true", className: a.loader, "data-slot": "spinner" })
      ]
    }
  );
}), z = u(function({ className: n, ...o }, t) {
  return /* @__PURE__ */ c(L, { ...o, ref: t, className: [a.icon, n].filter(Boolean).join(" ") });
});
function A({ icon: r, variant: n, size: o, className: t, ...i }) {
  return /* @__PURE__ */ c(g, { ...i, className: l({ icon: r, variant: n, size: o, className: t }) });
}
export {
  L as Button,
  A as ButtonLink,
  z as IconButton,
  l as buttonClass,
  L as default
};
