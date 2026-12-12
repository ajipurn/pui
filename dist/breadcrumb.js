import "./breadcrumb.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as u } from "react/jsx-runtime";
import { motion as d } from "motion/react";
import { m as _ } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as p } from "./chunks/use-reduced-motion-D6botKIT.js";
import { ChevronRight as b } from "lucide-react";
import { c as h } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
const f = "_nav_1s884_1", v = "_list_1s884_3", N = "_crumb_1s884_15", k = "_arrow_1s884_26", g = "_link_1s884_29", w = "_label_1s884_29", r = {
  nav: f,
  list: v,
  crumb: N,
  arrow: k,
  link: g,
  label: w
};
function M({ items: n, ariaLabel: l = "Breadcrumb", className: c }) {
  const m = p();
  return n.length === 0 ? null : /* @__PURE__ */ t("nav", { "aria-label": l, className: [r.nav, c].filter(Boolean).join(" "), "data-slot": "breadcrumb", children: /* @__PURE__ */ t("ol", { className: r.list, children: n.map(({ label: a, href: e, onClick: o }, s) => {
    const i = s === n.length - 1 ? "page" : void 0;
    return /* @__PURE__ */ u(
      d.li,
      {
        className: r.crumb,
        layout: m ? !1 : "position",
        transition: _.spring.morph,
        children: [
          s > 0 && /* @__PURE__ */ t(b, { "aria-hidden": !0, size: 16, strokeWidth: 1.75, className: r.arrow }),
          e != null ? /* @__PURE__ */ t(h, { href: e, "aria-current": i, onClick: o, "data-label": a, className: r.link, children: a }) : o ? /* @__PURE__ */ t("button", { type: "button", "aria-current": i, onClick: o, "data-label": a, className: r.link, children: a }) : /* @__PURE__ */ t("span", { "aria-current": i, "data-label": a, className: r.label, children: a })
        ]
      },
      s
    );
  }) }) });
}
export {
  M as Breadcrumb
};
