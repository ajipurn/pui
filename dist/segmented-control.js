import "./segmented-control.css";
import { jsx as d, jsxs as y } from "react/jsx-runtime";
import { useId as x, useRef as _, useLayoutEffect as S, useEffect as A } from "react";
import { useReducedMotion as E, LayoutGroup as W, motion as k } from "motion/react";
import { m as N } from "./chunks/pui-foundation-BrmobllZ.js";
const R = "_root_1pbua_3", $ = "_track_1pbua_5", D = "_button_1pbua_10", M = "_selection_1pbua_13", j = "_label_1pbua_14", a = {
  root: R,
  track: $,
  button: D,
  selection: M,
  label: j
};
function T({
  options: s,
  value: l,
  onValueChange: b,
  label: L,
  onOptionIntent: c,
  fullWidth: g,
  className: p
}) {
  const m = x(), i = E(), n = _(null);
  S(() => {
    const e = n.current;
    if (!e) return;
    const t = () => {
      const u = e.scrollWidth - e.clientWidth - e.scrollLeft;
      e.toggleAttribute("data-fade-start", e.scrollLeft > 1), e.toggleAttribute("data-fade-end", u > 1);
    };
    t(), e.addEventListener("scroll", t, { passive: !0 });
    const r = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
    return r?.observe(e), () => {
      e.removeEventListener("scroll", t), r?.disconnect();
    };
  }, [s.length]);
  const f = _(!0);
  A(() => {
    const e = n.current, t = e?.querySelector('[aria-pressed="true"]');
    if (!e || !t || e.scrollWidth <= e.clientWidth) {
      f.current = !1;
      return;
    }
    const r = 20, u = t.offsetLeft - r, h = t.offsetLeft + t.offsetWidth + r - e.clientWidth, v = e.scrollLeft > u ? u : e.scrollLeft < h ? h : e.scrollLeft;
    v !== e.scrollLeft && e.scrollTo({
      left: Math.max(0, v),
      behavior: f.current || i ? "auto" : "smooth"
    }), f.current = !1;
  }, [l, i]);
  const o = Math.max(
    0,
    s.findIndex((e) => e.value === l)
  ), w = (e) => {
    const t = s.length - 1, r = e.key === "ArrowRight" || e.key === "ArrowDown" ? o === t ? 0 : o + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? o === 0 ? t : o - 1 : e.key === "Home" ? 0 : e.key === "End" ? t : -1;
    r < 0 || !s[r] || (e.preventDefault(), b(s[r].value), n.current?.querySelector(
      `[data-value="${CSS.escape(s[r].value)}"]`
    )?.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      className: `${a.root} ${p ?? ""}`,
      role: "group",
      "aria-label": L,
      "data-full-width": g || void 0,
      children: /* @__PURE__ */ d(W, { id: m, children: /* @__PURE__ */ d(k.div, { ref: n, layoutScroll: !0, className: a.track, children: s.map((e, t) => /* @__PURE__ */ y(
        "button",
        {
          id: `${m}-${e.value}`,
          className: a.button,
          type: "button",
          "data-value": e.value,
          "aria-pressed": l === e.value,
          tabIndex: t === o ? 0 : -1,
          onClick: () => b(e.value),
          onKeyDown: w,
          onPointerEnter: c ? () => c(e.value) : void 0,
          onFocus: c ? () => c(e.value) : void 0,
          children: [
            l === e.value && /* @__PURE__ */ d(
              k.span,
              {
                className: a.selection,
                layoutId: "selection",
                layoutDependency: l,
                transition: i ? { duration: 0 } : N.spring.morph,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ y("span", { className: a.label, children: [
              e.label,
              e.accessory
            ] })
          ]
        },
        e.value
      )) }) })
    }
  );
}
export {
  T as SegmentedControl,
  T as default
};
