import "./breadcrumb.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as u } from "react/jsx-runtime";
import { motion as d } from "motion/react";
import { m as _ } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as p } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconChevronRight as b } from "@tabler/icons-react";
import { c as h } from "./chunks/pui-provider-gvoA7KjG.js";
/* empty css                               */
const f = "_nav_1s884_1", v = "_list_1s884_3", k = "_crumb_1s884_15", N = "_arrow_1s884_26", g = "_link_1s884_29", w = "_label_1s884_29", r = {
  nav: f,
  list: v,
  crumb: k,
  arrow: N,
  link: g,
  label: w
};
function L({ items: o, ariaLabel: l = "Breadcrumb", className: c }) {
  const m = p();
  return o.length === 0 ? null : /* @__PURE__ */ n("nav", { "aria-label": l, className: [r.nav, c].filter(Boolean).join(" "), "data-slot": "breadcrumb", children: /* @__PURE__ */ n("ol", { className: r.list, children: o.map(({ label: a, href: e, onClick: t }, s) => {
    const i = s === o.length - 1 ? "page" : void 0;
    return /* @__PURE__ */ u(
      d.li,
      {
        className: r.crumb,
        layout: m ? !1 : "position",
        transition: _.spring.morph,
        children: [
          s > 0 && /* @__PURE__ */ n(b, { "aria-hidden": !0, size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", className: r.arrow }),
          e != null ? /* @__PURE__ */ n(h, { href: e, "aria-current": i, onClick: t, "data-label": a, className: r.link, children: a }) : t ? /* @__PURE__ */ n("button", { type: "button", "aria-current": i, onClick: t, "data-label": a, className: r.link, children: a }) : /* @__PURE__ */ n("span", { "aria-current": i, "data-label": a, className: r.label, children: a })
        ]
      },
      s
    );
  }) }) });
}
export {
  L as Breadcrumb
};
