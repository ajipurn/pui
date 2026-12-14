import "./input.css";
import "./pui-foundation.css";
import { jsx as l, jsxs as b } from "react/jsx-runtime";
import { forwardRef as j } from "react";
import { u as k } from "./chunks/field-DCBXwRzM.js";
/* empty css                               */
import { c as t } from "./chunks/control.module-Dnxrmv0v.js";
const N = "_input_1kvo2_1", h = "_group_1kvo2_7", w = "_start_1kvo2_17", x = "_end_1kvo2_17", n = {
  input: N,
  group: h,
  start: w,
  end: x
}, z = j(function({
  label: p,
  hideLabel: e,
  description: c,
  error: d,
  rootClassName: m,
  id: _,
  className: f,
  size: o = "md",
  htmlSize: v,
  startAdornment: i,
  endAdornment: s,
  ...r
}, g) {
  const a = k(_, { label: p, hideLabel: e, description: c, error: d, rootClassName: m }, r["aria-describedby"]), u = /* @__PURE__ */ l(
    "input",
    {
      ...r,
      ...a.attributes,
      size: v,
      "aria-invalid": a.attributes["aria-invalid"] ?? r["aria-invalid"],
      ref: g,
      "data-slot": "input",
      "data-size": o,
      className: [t.control, t.focus, t.input, t[o], n.input, f].filter(Boolean).join(" ")
    }
  );
  return i == null && s == null ? a.wrap(u) : a.wrap(
    /* @__PURE__ */ b("span", { className: [n.group, t[o]].join(" "), "data-slot": "input-group", children: [
      i != null && /* @__PURE__ */ l("span", { className: n.start, "data-slot": "start-adornment", children: i }),
      u,
      s != null && /* @__PURE__ */ l("span", { className: n.end, "data-slot": "end-adornment", children: s })
    ] })
  );
});
export {
  z as Input
};
