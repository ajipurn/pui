import "./button.css";
import "./pui-foundation.css";
import { jsxs as x, jsx as c } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import { c as w } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
import { c as _ } from "./chunks/control.module-Cw6XsFy9.js";
const y = "_action_rwfpx_1", g = "_content_rwfpx_18", b = "_primary_rwfpx_27", h = "_danger_rwfpx_32", B = "_secondary_rwfpx_43", N = "_ghost_rwfpx_51", j = "_icon_rwfpx_57", v = "_loader_rwfpx_71", k = "_spin_rwfpx_1", C = "_arrive_rwfpx_1", r = {
  action: y,
  content: g,
  primary: b,
  danger: h,
  secondary: B,
  ghost: N,
  "ghost-danger": "_ghost-danger_rwfpx_51",
  icon: j,
  loader: v,
  spin: k,
  arrive: C
};
function d({ size: a = "md", variant: n = "primary", icon: o, className: t } = {}) {
  return [_.control, _.focus, _[a], r.action, r[n], o && r.icon, t].filter(Boolean).join(" ");
}
const I = p(function({ type: n = "button", children: o, size: t, variant: i, className: u, loading: s, onClick: l, ...e }, m) {
  return /* @__PURE__ */ x(
    "button",
    {
      ...e,
      ref: m,
      type: n,
      "data-loading": s || void 0,
      "aria-busy": s || e["aria-busy"],
      "aria-disabled": s || e["aria-disabled"],
      className: d({ size: t, variant: i, className: u }),
      onClick: s ? (f) => {
        f.preventDefault(), f.stopPropagation();
      } : l,
      children: [
        /* @__PURE__ */ c("span", { className: r.content, "data-slot": "content", children: o }),
        s && /* @__PURE__ */ c("span", { "aria-hidden": "true", className: r.loader, "data-slot": "spinner" })
      ]
    }
  );
}), z = p(function({ className: n, ...o }, t) {
  return /* @__PURE__ */ c(I, { ...o, ref: t, className: [r.icon, n].filter(Boolean).join(" ") });
});
function A({ icon: a, variant: n, size: o, className: t, ...i }) {
  return /* @__PURE__ */ c(w, { ...i, className: d({ icon: a, variant: n, size: o, className: t }) });
}
export {
  I as Button,
  A as ButtonLink,
  z as IconButton,
  d as buttonClass,
  I as default
};
