import "./stat-card.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as a } from "react/jsx-runtime";
import { A as _ } from "./chunks/animated-counter-BHkXhAFd.js";
/* empty css                               */
const m = "_card_da8dd_1", p = "_head_da8dd_20", u = "_icon_da8dd_30", b = "_label_da8dd_38", v = "_value_da8dd_47", x = "_bars_da8dd_55", N = "_axis_da8dd_73", d = {
  card: m,
  head: p,
  icon: u,
  label: b,
  value: v,
  bars: x,
  axis: N
}, f = (e) => (Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0).toFixed(3);
function A({ icon: e, label: c, value: n, bars: i, axis: s, className: r, ...t }) {
  return /* @__PURE__ */ l("div", { role: "group", ...t, className: r ? `${d.card} ${r}` : d.card, children: [
    /* @__PURE__ */ l("div", { className: d.head, children: [
      e ? /* @__PURE__ */ a("span", { className: d.icon, children: e }) : null,
      /* @__PURE__ */ a("span", { className: d.label, children: c }),
      /* @__PURE__ */ a("span", { className: d.value, "aria-live": "polite", children: typeof n == "number" ? /* @__PURE__ */ a(_, { value: String(n) }) : n })
    ] }),
    i?.length ? /* @__PURE__ */ a("div", { className: d.bars, "aria-hidden": "true", children: i.map((o, h) => /* @__PURE__ */ a("span", { style: { "--h": f(o) } }, h)) }) : null,
    s ? /* @__PURE__ */ l("div", { className: d.axis, "aria-hidden": "true", children: [
      /* @__PURE__ */ a("span", { children: s[0] }),
      /* @__PURE__ */ a("span", { children: s[1] })
    ] }) : null
  ] });
}
export {
  A as StatCard
};
