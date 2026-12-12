import "./stat-card.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as a } from "react/jsx-runtime";
import { A as h } from "./chunks/animated-counter-BHkXhAFd.js";
/* empty css                               */
const _ = "_card_2bejb_1", m = "_head_2bejb_20", p = "_icon_2bejb_29", u = "_label_2bejb_37", j = "_value_2bejb_46", v = "_bars_2bejb_53", x = "_axis_2bejb_71", e = {
  card: _,
  head: m,
  icon: p,
  label: u,
  value: j,
  bars: v,
  axis: x
}, N = (n) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0).toFixed(3);
function A({ icon: n, label: t, value: s, bars: r, axis: l, className: c, ...d }) {
  return /* @__PURE__ */ i("div", { role: "group", ...d, className: c ? `${e.card} ${c}` : e.card, children: [
    /* @__PURE__ */ i("div", { className: e.head, children: [
      n ? /* @__PURE__ */ a("span", { className: e.icon, children: n }) : null,
      /* @__PURE__ */ a("span", { className: e.label, children: t }),
      /* @__PURE__ */ a("span", { className: e.value, "aria-live": "polite", children: typeof s == "number" ? /* @__PURE__ */ a(h, { value: String(s) }) : s })
    ] }),
    r?.length ? /* @__PURE__ */ a("div", { className: e.bars, "aria-hidden": "true", children: r.map((o, b) => /* @__PURE__ */ a("span", { style: { "--h": N(o) } }, b)) }) : null,
    l ? /* @__PURE__ */ i("div", { className: e.axis, "aria-hidden": "true", children: [
      /* @__PURE__ */ a("span", { children: l[0] }),
      /* @__PURE__ */ a("span", { children: l[1] })
    ] }) : null
  ] });
}
export {
  A as StatCard
};
