import "./segmented-control.css";
import { jsx as d, jsxs as y } from "react/jsx-runtime";
import { useId as A, useRef as _, useLayoutEffect as E, useEffect as W } from "react";
import { useReducedMotion as N, LayoutGroup as R, motion as k } from "motion/react";
import { m as $ } from "./chunks/pui-foundation-BrmobllZ.js";
const p = "_root_nc22v_3", D = "_track_nc22v_5", z = "_button_nc22v_10", M = "_selection_nc22v_13", j = "_label_nc22v_14", c = {
  root: p,
  track: D,
  button: z,
  selection: M,
  label: j
};
function F({
  options: s,
  value: l,
  onValueChange: m,
  label: L,
  onOptionIntent: a,
  fullWidth: g,
  size: w = "md",
  className: x
}) {
  const v = A(), i = N(), n = _(null);
  E(() => {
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
  W(() => {
    const e = n.current, t = e?.querySelector('[aria-pressed="true"]');
    if (!e || !t || e.scrollWidth <= e.clientWidth) {
      f.current = !1;
      return;
    }
    const r = 20, u = t.offsetLeft - r, b = t.offsetLeft + t.offsetWidth + r - e.clientWidth, h = e.scrollLeft > u ? u : e.scrollLeft < b ? b : e.scrollLeft;
    h !== e.scrollLeft && e.scrollTo({
      left: Math.max(0, h),
      behavior: f.current || i ? "auto" : "smooth"
    }), f.current = !1;
  }, [l, i]);
  const o = Math.max(
    0,
    s.findIndex((e) => e.value === l)
  ), S = (e) => {
    const t = s.length - 1, r = e.key === "ArrowRight" || e.key === "ArrowDown" ? o === t ? 0 : o + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? o === 0 ? t : o - 1 : e.key === "Home" ? 0 : e.key === "End" ? t : -1;
    r < 0 || !s[r] || (e.preventDefault(), m(s[r].value), n.current?.querySelector(
      `[data-value="${CSS.escape(s[r].value)}"]`
    )?.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      className: `${c.root} ${x ?? ""}`,
      role: "group",
      "aria-label": L,
      "data-full-width": g || void 0,
      "data-size": w,
      children: /* @__PURE__ */ d(R, { id: v, children: /* @__PURE__ */ d(k.div, { ref: n, layoutScroll: !0, className: c.track, children: s.map((e, t) => /* @__PURE__ */ y(
        "button",
        {
          id: `${v}-${e.value}`,
          className: c.button,
          type: "button",
          "data-value": e.value,
          "aria-pressed": l === e.value,
          tabIndex: t === o ? 0 : -1,
          onClick: () => m(e.value),
          onKeyDown: S,
          onPointerEnter: a ? () => a(e.value) : void 0,
          onFocus: a ? () => a(e.value) : void 0,
          children: [
            l === e.value && /* @__PURE__ */ d(
              k.span,
              {
                className: c.selection,
                layoutId: "selection",
                layoutDependency: l,
                transition: i ? { duration: 0 } : $.spring.morph,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ y("span", { className: c.label, children: [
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
  F as SegmentedControl,
  F as default
};
