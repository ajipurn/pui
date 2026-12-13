import "./switch.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as d } from "react/jsx-runtime";
import { forwardRef as f, useId as w } from "react";
import * as e from "@radix-ui/react-switch";
/* empty css                               */
import { c as n } from "./chunks/control.module-Cw6XsFy9.js";
const k = "_row_jku5e_1", _ = "_track_jku5e_10", j = "_thumb_jku5e_39", o = {
  row: k,
  track: _,
  thumb: j
}, y = f(function({ label: r, id: m, size: s = "md", className: i, ...l }, u) {
  const h = w(), a = m ?? h, c = /* @__PURE__ */ t(
    e.Root,
    {
      ...l,
      ref: u,
      id: a,
      "data-size": s,
      "data-slot": "switch",
      className: [n.focus, o.track, i].filter(Boolean).join(" "),
      children: /* @__PURE__ */ t(e.Thumb, { className: o.thumb, "data-slot": "thumb" })
    }
  );
  return r == null ? c : /* @__PURE__ */ d("span", { "data-slot": "switch-row", className: [n[s], o.row].join(" "), children: [
    c,
    /* @__PURE__ */ t("label", { htmlFor: a, children: r })
  ] });
});
export {
  y as Switch,
  y as default
};
