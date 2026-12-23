import "./badge.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as _ } from "react/jsx-runtime";
import { isValidElement as u } from "react";
import { S as y } from "./chunks/swap-BgkkopKK.js";
/* empty css                               */
const g = "_badge_z5i6v_8", f = "_content_z5i6v_76", b = "_layer_z5i6v_77", v = "_label_z5i6v_79", z = "_icon_z5i6v_80", N = "_dot_z5i6v_82", a = {
  badge: g,
  content: f,
  layer: b,
  label: v,
  icon: z,
  dot: N
};
function h(e, o, i) {
  const t = u(o) ? o.type : null, n = t == null ? i ? "dot" : "" : typeof t == "string" ? t : t.displayName ?? t.name ?? "icon", l = typeof e == "string" || typeof e == "number" ? String(e) : "node";
  return n + "|" + l;
}
const w = { omega: 26, eps: 0.15 };
function B({ tone: e = "neutral", size: o = "md", color: i, dot: t, icon: n, outline: l, pill: c, className: m, children: d, ...p }) {
  const r = n != null ? "icon" : t ? "dot" : void 0;
  return /* @__PURE__ */ s(
    "span",
    {
      ...p,
      "data-slot": "badge",
      "data-tone": i ?? e,
      "data-size": o,
      "data-mark": r,
      "data-outline": l || void 0,
      "data-pill": c || void 0,
      className: [a.badge, m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ _(y, { swapKey: h(d, n, t), className: a.content, itemClassName: a.layer, order: "enter-first", width: w, children: [
        r === "icon" ? /* @__PURE__ */ s("span", { "aria-hidden": !0, className: a.icon, children: n }) : r === "dot" && /* @__PURE__ */ s("span", { "aria-hidden": !0, className: a.dot }),
        d != null && /* @__PURE__ */ s("span", { className: a.label, children: d })
      ] })
    }
  );
}
export {
  B as Badge,
  B as default
};
