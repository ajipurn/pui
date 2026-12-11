import "./switch.css";
import "./pui-foundation.css";
import { jsxs as U, jsx as m } from "react/jsx-runtime";
import { forwardRef as A, useState as w, useRef as b, useEffect as E } from "react";
import * as L from "@radix-ui/react-switch";
import { useReducedMotion as T, useMotionValue as V, animate as X, motion as q } from "motion/react";
/* empty css                               */
import { m as p } from "./chunks/motion-tokens-CDoU2NWO.js";
const F = "_track_16sas_6", G = "_thumb_16sas_9", H = "_label_16sas_13", J = "_sm_16sas_20", o = {
  switch: "_switch_16sas_3",
  track: F,
  thumb: G,
  label: H,
  sm: J
}, Q = { md: { thumb: 18, travel: 18 }, sm: { thumb: 14, travel: 14 } }, W = 5, _ = { ...p.spring.smooth }, Y = A(function({
  label: r,
  size: u = "md",
  className: y,
  checked: f,
  defaultChecked: k,
  onCheckedChange: P,
  onPointerDown: v,
  onPointerUp: x,
  onPointerLeave: N,
  onPointerCancel: S,
  onKeyDown: g,
  onKeyUp: R,
  onBlur: j,
  ...n
}, C) {
  const a = T(), [D, I] = w(k ?? !1), [i, s] = w(!1), e = f ?? D, c = V(1), d = b(e), l = b(-1 / 0);
  E(() => {
    if (d.current === e) return;
    d.current = e;
    const t = performance.now() - l.current < 250;
    if (a || t) return;
    const O = X(c, [1, 1.16, 1], {
      duration: _.visualDuration,
      times: [0, 0.4, 1],
      ease: ["easeOut", "easeInOut"]
    });
    return () => O.stop();
  }, [e, a, c]);
  const h = i && !a && !n.disabled ? W : 0, { thumb: M, travel: B } = Q[u], K = [o.switch, u === "sm" && o.sm, y].filter(Boolean).join(" ");
  return /* @__PURE__ */ U(
    L.Root,
    {
      ...n,
      ref: C,
      checked: e,
      onCheckedChange: (t) => {
        f === void 0 && I(t), P?.(t);
      },
      onPointerDown: (t) => {
        v?.(t), t.button === 0 && s(!0);
      },
      onPointerUp: (t) => {
        x?.(t), i && !n.disabled && (l.current = performance.now()), s(!1);
      },
      onPointerLeave: (t) => {
        N?.(t), s(!1);
      },
      onPointerCancel: (t) => {
        S?.(t), s(!1);
      },
      onKeyDown: (t) => {
        g?.(t), t.key === " " && s(!0);
      },
      onKeyUp: (t) => {
        R?.(t), i && !n.disabled && (l.current = performance.now()), s(!1);
      },
      onBlur: (t) => {
        j?.(t), s(!1);
      },
      className: K,
      "aria-label": n["aria-label"] ?? r,
      children: [
        /* @__PURE__ */ m("span", { className: o.track, children: /* @__PURE__ */ m(
          q.span,
          {
            className: o.thumb,
            style: { scaleX: c },
            initial: !1,
            animate: { x: e ? B - h : 0, width: M + h },
            transition: a ? { duration: 0 } : { x: _, width: p.spring.snappy }
          }
        ) }),
        r ? /* @__PURE__ */ m("span", { className: o.label, children: r }) : null
      ]
    }
  );
});
Y.displayName = "Switch";
export {
  Y as Switch,
  Y as default
};
