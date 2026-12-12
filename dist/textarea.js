import "./textarea.css";
import "./pui-foundation.css";
import { jsx as b } from "react/jsx-runtime";
import { forwardRef as p } from "react";
import { u as v } from "./chunks/field-mVbGGT5m.js";
/* empty css                               */
import { c as a } from "./chunks/control.module-Cw6XsFy9.js";
const w = "_area_gwg90_2", _ = {
  area: w
}, N = p(function({
  label: i,
  hideLabel: o,
  description: n,
  error: s,
  rootClassName: l,
  id: c,
  size: e = "md",
  className: d,
  rows: m = 4,
  resize: f = "vertical",
  style: u,
  ...t
}, x) {
  const r = v(c, { label: i, hideLabel: o, description: n, error: s, rootClassName: l }, t["aria-describedby"]);
  return r.wrap(
    /* @__PURE__ */ b(
      "textarea",
      {
        ...t,
        ...r.attributes,
        "aria-invalid": r.attributes["aria-invalid"] ?? t["aria-invalid"],
        ref: x,
        "data-slot": "textarea",
        "data-size": e,
        rows: m,
        style: { resize: f, ...u },
        className: [a.control, a.input, a.focus, a[e], _.area, d].filter(Boolean).join(" ")
      }
    )
  );
});
export {
  N as Textarea
};
