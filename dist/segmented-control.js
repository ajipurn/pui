import "./segmented-control.css";
import "./pui-foundation.css";
import { jsx as S, jsxs as _ } from "react/jsx-runtime";
import { g as y } from "./chunks/keyboard-CWo-RCLL.js";
import { u as j } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as h } from "./chunks/control.module-Dnxrmv0v.js";
const D = "_strip_1poll_1", I = "_option_1poll_20", u = {
  strip: D,
  option: I
};
function B({
  options: s,
  value: r,
  onValueChange: n,
  label: c,
  onOptionIntent: o,
  size: f = "md",
  fullWidth: m,
  className: b
}) {
  const d = j(), t = s.filter((e) => !e.disabled), p = t.find((e) => e.value === r) ?? t[0];
  function v(e, l) {
    const g = t.findIndex((x) => x.value === l), a = y(e, g, t.length, !0);
    if (a < 0) return;
    e.preventDefault();
    const i = t[a];
    d.current?.querySelectorAll("button:enabled")[a]?.focus({ preventScroll: !0 }), i.value !== r && n(i.value);
  }
  return /* @__PURE__ */ S(
    "div",
    {
      ref: d,
      role: "group",
      "aria-label": c,
      "data-slot": "segments",
      "data-full": m || void 0,
      className: [u.strip, h[f], b].filter(Boolean).join(" "),
      children: s.map((e) => /* @__PURE__ */ _(
        "button",
        {
          type: "button",
          disabled: e.disabled,
          className: u.option,
          "data-slot": "segment",
          "aria-pressed": e.value === r,
          tabIndex: p === e ? 0 : -1,
          onPointerEnter: () => {
            e.disabled || o?.(e.value);
          },
          onFocus: () => o?.(e.value),
          onKeyDown: (l) => v(l, e.value),
          onClick: () => {
            r !== e.value && n(e.value);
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
  B as SegmentedControl,
  B as default
};
