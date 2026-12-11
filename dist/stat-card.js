import "./stat-card.css";
import "./pui-foundation.css";
import { jsxs as n, jsx as a } from "react/jsx-runtime";
import { A as h } from "./chunks/animated-counter-DY0HqEAo.js";
/* empty css                               */
const m = "_card_19ilr_3", p = "_head_19ilr_17", u = "_icon_19ilr_26", b = "_label_19ilr_34", v = "_value_19ilr_43", x = "_bars_19ilr_52", N = "_axis_19ilr_72", e = {
  card: m,
  head: p,
  icon: u,
  label: b,
  value: v,
  bars: x,
  axis: N
}, f = (l) => (Number.isFinite(l) ? Math.min(1, Math.max(0, l)) : 0).toFixed(3);
function j({ icon: l, label: t, value: r, bars: s, axis: i, className: c, ...d }) {
  return /* @__PURE__ */ n("div", { role: "group", ...d, className: c ? `${e.card} ${c}` : e.card, children: [
    /* @__PURE__ */ n("div", { className: e.head, children: [
      l ? /* @__PURE__ */ a("span", { className: e.icon, children: l }) : null,
      /* @__PURE__ */ a("span", { className: e.label, children: t }),
      /* @__PURE__ */ a("span", { className: e.value, "aria-live": "polite", children: typeof r == "number" ? /* @__PURE__ */ a(h, { value: String(r) }) : r })
    ] }),
    s?.length ? /* @__PURE__ */ a("div", { className: e.bars, "aria-hidden": "true", children: s.map((o, _) => /* @__PURE__ */ a("span", { style: { transform: `scaleY(${f(o)})` } }, _)) }) : null,
    i ? /* @__PURE__ */ n("div", { className: e.axis, "aria-hidden": "true", children: [
      /* @__PURE__ */ a("span", { children: i[0] }),
      /* @__PURE__ */ a("span", { children: i[1] })
    ] }) : null
  ] });
}
export {
  j as StatCard
};
