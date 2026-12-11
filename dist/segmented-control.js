import "./segmented-control.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as _ } from "react/jsx-runtime";
import { useId as A, useRef as k, useLayoutEffect as E, useEffect as p } from "react";
import { useReducedMotion as N, LayoutGroup as W, motion as L } from "motion/react";
/* empty css                               */
import { m as $ } from "./chunks/motion-tokens-CDoU2NWO.js";
const C = "_root_1nyjr_3", D = "_track_1nyjr_5", z = "_button_1nyjr_10", M = "_selection_1nyjr_13", q = "_label_1nyjr_14", c = {
  root: C,
  track: D,
  button: z,
  selection: M,
  label: q
};
function H({
  options: l,
  value: s,
  onValueChange: m,
  label: x,
  onOptionIntent: a,
  fullWidth: w,
  size: j = "md",
  className: R
}) {
  const y = A(), i = N(), n = k(null);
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
  }, [l.length]);
  const f = k(!0);
  p(() => {
    const e = n.current, t = e?.querySelector('[aria-pressed="true"]');
    if (!e || !t || e.scrollWidth <= e.clientWidth) {
      f.current = !1;
      return;
    }
    const r = t.getBoundingClientRect(), u = r.left - e.getBoundingClientRect().left - e.clientLeft + e.scrollLeft, b = 20, h = u - b, v = u + r.width + b - e.clientWidth, g = e.scrollLeft > h ? h : e.scrollLeft < v ? v : e.scrollLeft;
    g !== e.scrollLeft && e.scrollTo({
      left: Math.max(0, g),
      behavior: f.current || i ? "auto" : "smooth"
    }), f.current = !1;
  }, [s, i]);
  const o = Math.max(
    0,
    l.findIndex((e) => e.value === s)
  ), S = (e) => {
    const t = l.length - 1, r = e.key === "ArrowRight" || e.key === "ArrowDown" ? o === t ? 0 : o + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? o === 0 ? t : o - 1 : e.key === "Home" ? 0 : e.key === "End" ? t : -1;
    r < 0 || !l[r] || (e.preventDefault(), m(l[r].value), n.current?.querySelector(
      `[data-value="${CSS.escape(l[r].value)}"]`
    )?.focus({ preventScroll: !0 }));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      className: `${c.root} ${R ?? ""}`,
      role: "group",
      "aria-label": x,
      "data-full-width": w || void 0,
      "data-size": j,
      children: /* @__PURE__ */ d(W, { id: y, children: /* @__PURE__ */ d(L.div, { ref: n, layoutScroll: !0, className: c.track, children: l.map((e, t) => /* @__PURE__ */ _(
        "button",
        {
          id: `${y}-${e.value}`,
          className: c.button,
          type: "button",
          "data-value": e.value,
          "aria-pressed": s === e.value,
          tabIndex: t === o ? 0 : -1,
          onClick: () => m(e.value),
          onKeyDown: S,
          onPointerEnter: a ? () => a(e.value) : void 0,
          onFocus: a ? () => a(e.value) : void 0,
          children: [
            s === e.value && /* @__PURE__ */ d(
              L.span,
              {
                className: c.selection,
                layoutId: "selection",
                layoutDependency: s,
                transition: i ? { duration: 0 } : $.spring.morph,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ _("span", { className: c.label, children: [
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
  H as SegmentedControl,
  H as default
};
