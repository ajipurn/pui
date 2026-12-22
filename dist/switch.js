import "./switch.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as u } from "react/jsx-runtime";
import { forwardRef as f, useId as w } from "react";
import * as n from "@radix-ui/react-switch";
/* empty css                               */
import { c as e } from "./chunks/control.module-Dnxrmv0v.js";
const _ = "_row_1j1sz_1", j = "_track_1j1sz_10", p = "_thumb_1j1sz_39", o = {
  row: _,
  track: j,
  thumb: p
}, N = f(function({ label: r, id: m, size: s = "md", className: i, ...l }, h) {
  const d = w(), a = m ?? d, c = /* @__PURE__ */ t(
    n.Root,
    {
      ...l,
      ref: h,
      id: a,
      "data-size": s,
      "data-slot": "switch",
      className: [e.focus, o.track, i].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(n.Thumb, { className: o.thumb, "data-slot": "thumb" })
    }
  );
  return r == null ? c : /* @__PURE__ */ u("span", { "data-slot": "switch-row", className: [e[s], o.row].join(" "), children: [
    c,
    /* @__PURE__ */ t("label", { htmlFor: a, children: r })
  ] });
});
export {
  N as Switch,
  N as default
};
