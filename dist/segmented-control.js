import "./segmented-control.css";
import "./pui-foundation.css";
import { jsx as S, jsxs as _ } from "react/jsx-runtime";
import { g as j } from "./chunks/keyboard-CWo-RCLL.js";
import { u as y } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as h } from "./chunks/control.module-Cw6XsFy9.js";
const D = "_strip_1fij1_1", I = "_option_1fij1_21", u = {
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
  const i = y(), t = s.filter((e) => !e.disabled), v = t.find((e) => e.value === r) ?? t[0];
  function p(e, a) {
    const g = t.findIndex((x) => x.value === a), l = j(e, g, t.length, !0);
    if (l < 0) return;
    e.preventDefault();
    const d = t[l];
    i.current?.querySelectorAll("button:enabled")[l]?.focus({ preventScroll: !0 }), d.value !== r && n(d.value);
  }
  return /* @__PURE__ */ S(
    "div",
    {
      ref: i,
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
          tabIndex: v === e ? 0 : -1,
          onPointerEnter: () => {
            e.disabled || o?.(e.value);
          },
          onFocus: () => o?.(e.value),
          onKeyDown: (a) => p(a, e.value),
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
