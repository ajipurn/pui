import "./breadcrumb.css";
import "./pui-foundation.css";
import { jsx as l, jsxs as d } from "react/jsx-runtime";
import { ChevronRight as u } from "lucide-react";
import { useReducedMotion as p, AnimatePresence as b, motion as h } from "motion/react";
import { c as f } from "./chunks/pui-provider-I59CZoQA.js";
/* empty css                               */
import { m as t } from "./chunks/motion-tokens-CDoU2NWO.js";
const y = "_list_16l6h_4", m = {
  list: y
};
function v({
  items: n,
  ariaLabel: s = "Breadcrumb"
}) {
  const r = p() ?? !1, i = { duration: 0 }, c = n.map((a) => a.label).join("/");
  return /* @__PURE__ */ l("nav", { "aria-label": s, children: /* @__PURE__ */ l("ol", { className: m.list, children: /* @__PURE__ */ l(b, { mode: "popLayout", initial: !1, children: n.map((a, o) => {
    const e = o === n.length - 1;
    return /* @__PURE__ */ d(
      h.li,
      {
        layout: r ? !1 : "position",
        layoutDependency: c,
        initial: r ? !1 : {
          opacity: 0,
          x: -8,
          filter: `blur(${t.blur.subtle}px)`
        },
        animate: { opacity: 1, x: 0, filter: "blur(0px)" },
        exit: r ? { opacity: 0, transition: i } : {
          opacity: 0,
          x: -4,
          filter: `blur(${t.blur.subtle}px)`,
          transition: {
            duration: t.duration.instant,
            ease: [...t.ease.standard]
          }
        },
        transition: r ? i : {
          duration: t.duration.standard,
          ease: [...t.ease.enter],
          layout: t.spring.smooth
        },
        children: [
          o > 0 && /* @__PURE__ */ l(u, { width: 14, height: 14, "aria-hidden": "true" }),
          !e && a.href ? /* @__PURE__ */ l(
            f,
            {
              href: a.href,
              "data-label": a.label,
              onClick: a.onClick,
              children: a.label
            }
          ) : !e && a.onClick ? /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              "data-label": a.label,
              onClick: a.onClick,
              children: a.label
            }
          ) : /* @__PURE__ */ l(
            "span",
            {
              "aria-current": e ? "page" : void 0,
              "data-label": a.label,
              children: a.label
            }
          )
        ]
      },
      `${a.label}-${o}`
    );
  }) }) }) });
}
export {
  v as Breadcrumb
};
