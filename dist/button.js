import "./button.css";
import "./pui-foundation.css";
import { jsxs as v, jsx as c } from "react/jsx-runtime";
import { forwardRef as u } from "react";
import { c as y } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
import { c as _ } from "./chunks/control.module-Cw6XsFy9.js";
const g = "_action_t8n2v_1", b = "_content_t8n2v_18", h = "_primary_t8n2v_27", B = "_danger_t8n2v_32", N = "_secondary_t8n2v_45", j = "_ghost_t8n2v_53", k = "_icon_t8n2v_59", x = "_loader_t8n2v_73", C = "_spin_t8n2v_1", I = "_arrive_t8n2v_1", a = {
  action: g,
  content: b,
  primary: h,
  danger: B,
  secondary: N,
  ghost: j,
  "ghost-danger": "_ghost-danger_t8n2v_53",
  icon: k,
  loader: x,
  spin: C,
  arrive: I
};
function l({ size: r = "md", variant: n = "primary", icon: t, className: o } = {}) {
  return [_.control, _.focus, _[r], a.action, a[n], t && a.icon, o].filter(Boolean).join(" ");
}
const L = u(function({ type: n = "button", children: t, size: o, variant: i, className: m, loading: s, onClick: f, ...e }, p) {
  return /* @__PURE__ */ v(
    "button",
    {
      ...e,
      ref: p,
      type: n,
      "data-loading": s || void 0,
      "aria-busy": s || e["aria-busy"],
      "aria-disabled": s || e["aria-disabled"],
      className: l({ size: o, variant: i, className: m }),
      onClick: s ? (d) => {
        d.preventDefault(), d.stopPropagation();
      } : f,
      children: [
        /* @__PURE__ */ c("span", { className: a.content, "data-slot": "content", children: t }),
        s && /* @__PURE__ */ c("span", { "aria-hidden": "true", className: a.loader, "data-slot": "spinner" })
      ]
    }
  );
}), z = u(function({ className: n, ...t }, o) {
  return /* @__PURE__ */ c(L, { ...t, ref: o, className: [a.icon, n].filter(Boolean).join(" ") });
});
function A({ icon: r, variant: n, size: t, className: o, ...i }) {
  return /* @__PURE__ */ c(y, { ...i, className: l({ icon: r, variant: n, size: t, className: o }) });
}
export {
  L as Button,
  A as ButtonLink,
  z as IconButton,
  l as buttonClass,
  L as default
};
