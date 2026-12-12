import "./input.css";
import "./pui-foundation.css";
import { jsx as l, jsxs as g } from "react/jsx-runtime";
import { forwardRef as b } from "react";
import { u as N } from "./chunks/field-mVbGGT5m.js";
/* empty css                               */
import { c as t } from "./chunks/control.module-Cw6XsFy9.js";
const h = "_input_1jdwj_1", v = "_group_1jdwj_7", x = "_start_1jdwj_17", y = "_end_1jdwj_17", n = {
  input: h,
  group: v,
  start: x,
  end: y
}, z = b(function({
  label: p,
  hideLabel: d,
  description: e,
  error: c,
  rootClassName: j,
  id: m,
  className: _,
  size: i = "md",
  htmlSize: f,
  startAdornment: s,
  endAdornment: r,
  ...o
}, w) {
  const a = N(m, { label: p, hideLabel: d, description: e, error: c, rootClassName: j }, o["aria-describedby"]), u = /* @__PURE__ */ l(
    "input",
    {
      ...o,
      ...a.attributes,
      size: f,
      "aria-invalid": a.attributes["aria-invalid"] ?? o["aria-invalid"],
      ref: w,
      "data-slot": "input",
      "data-size": i,
      className: [t.control, t.focus, t.input, t[i], n.input, _].filter(Boolean).join(" ")
    }
  );
  return s == null && r == null ? a.wrap(u) : a.wrap(
    /* @__PURE__ */ g("span", { className: [n.group, t[i]].join(" "), "data-slot": "input-group", children: [
      s != null && /* @__PURE__ */ l("span", { className: n.start, "data-slot": "start-adornment", children: s }),
      u,
      r != null && /* @__PURE__ */ l("span", { className: n.end, "data-slot": "end-adornment", children: r })
    ] })
  );
});
export {
  z as Input
};
