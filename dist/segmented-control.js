import "./segmented-control.css";
import "./pui-foundation.css";
import { jsx as S, jsxs as _ } from "react/jsx-runtime";
import { g as y } from "./chunks/keyboard-CWo-RCLL.js";
import "react";
import { u as j } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as h } from "./chunks/control.module-Dnxrmv0v.js";
const D = "_strip_1poll_1", I = "_option_1poll_20", u = {
  strip: D,
  option: I
};
function C({
  options: s,
  value: r,
  onValueChange: o,
  label: c,
  onOptionIntent: n,
  size: f = "md",
  fullWidth: m,
  className: p
}) {
  const i = j(), t = s.filter((e) => !e.disabled), b = t.find((e) => e.value === r) ?? t[0];
  function v(e, l) {
    const g = t.findIndex((x) => x.value === l), a = y(e, g, t.length, !0);
    if (a < 0) return;
    e.preventDefault();
    const d = t[a];
    i.current?.querySelectorAll("button:enabled")[a]?.focus({ preventScroll: !0 }), d.value !== r && o(d.value);
  }
  return /* @__PURE__ */ S(
    "div",
    {
      ref: i,
      role: "group",
      "aria-label": c,
      "data-slot": "segments",
      "data-full": m || void 0,
      className: [u.strip, h[f], p].filter(Boolean).join(" "),
      children: s.map((e) => /* @__PURE__ */ _(
        "button",
        {
          type: "button",
          disabled: e.disabled,
          className: u.option,
          "data-slot": "segment",
          "aria-pressed": e.value === r,
          tabIndex: b === e ? 0 : -1,
          onPointerEnter: () => {
            e.disabled || n?.(e.value);
          },
          onFocus: () => n?.(e.value),
          onKeyDown: (l) => v(l, e.value),
          onClick: () => {
            r !== e.value && o(e.value);
          },
          children: [
            e.label,
            e.accessory
          ]
        },
        e.value
      ))
    }
  );
}
export {
  C as SegmentedControl,
  C as default
};
