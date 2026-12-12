import "./switch.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as u } from "react/jsx-runtime";
import { forwardRef as f, useId as w } from "react";
import * as e from "@radix-ui/react-switch";
/* empty css                               */
import { c as n } from "./chunks/control.module-Cw6XsFy9.js";
const _ = "_row_1let5_3", p = "_track_1let5_12", b = "_thumb_1let5_40", o = {
  row: _,
  track: p,
  thumb: b
}, y = f(function({ label: r, id: l, size: s = "md", className: m, ...i }, h) {
  const d = w(), a = l ?? d, c = /* @__PURE__ */ t(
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
