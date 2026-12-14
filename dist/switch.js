import "./switch.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as u } from "react/jsx-runtime";
import { forwardRef as w, useId as f } from "react";
import * as e from "@radix-ui/react-switch";
/* empty css                               */
import { c as n } from "./chunks/control.module-Dnxrmv0v.js";
const p = "_row_1pewl_1", _ = "_track_1pewl_10", b = "_thumb_1pewl_39", o = {
  row: p,
  track: _,
  thumb: b
}, y = w(function({ label: r, id: l, size: s = "md", className: m, ...i }, h) {
  const d = f(), a = l ?? d, c = /* @__PURE__ */ t(
    e.Root,
    {
      ...i,
      ref: h,
      id: a,
      "data-size": s,
      "data-slot": "switch",
      className: [n.focus, o.track, m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(e.Thumb, { className: o.thumb, "data-slot": "thumb" })
    }
  );
  return r == null ? c : /* @__PURE__ */ u("span", { "data-slot": "switch-row", className: [n[s], o.row].join(" "), children: [
    c,
    /* @__PURE__ */ t("label", { htmlFor: a, children: r })
  ] });
});
export {
  y as Switch,
  y as default
};
