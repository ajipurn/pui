import { jsxs as f, jsx as l } from "react/jsx-runtime";
import { useId as u } from "react";
import { c as e } from "./control.module-Cw6XsFy9.js";
function x(s, d, n) {
  const c = u(), r = s ?? c, { rootClassName: m, label: h, hideLabel: p, description: t, error: o } = d, a = t ? r + "-hint" : void 0, i = o ? r + "-error" : void 0;
  return {
    attributes: {
      id: r,
      "aria-invalid": o ? !0 : void 0,
      "aria-describedby": [n, a, i].filter(Boolean).join(" ") || void 0
    },
    wrap: (b) => /* @__PURE__ */ f("div", { className: [e.field, m].filter(Boolean).join(" "), "data-slot": "field", children: [
      /* @__PURE__ */ l("label", { htmlFor: r, className: p ? e.hidden : e.label, "data-slot": "label", children: h }),
      b,
      a && /* @__PURE__ */ l("span", { id: a, className: e.message, "data-slot": "description", children: t }),
      i && /* @__PURE__ */ l("span", { id: i, role: "alert", className: e.error, "data-slot": "error", children: o })
    ] })
  };
}
export {
  x as u
};
