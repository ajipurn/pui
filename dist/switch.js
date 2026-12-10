import "./switch.css";
import { jsxs as M, jsx as u } from "react/jsx-runtime";
import { forwardRef as B, useState as h, useRef as w, useEffect as K } from "react";
import * as O from "@radix-ui/react-switch";
import { useReducedMotion as U, useMotionValue as z, animate as A, motion as E } from "motion/react";
import { m as b } from "./chunks/pui-foundation-BrmobllZ.js";
const L = "_track_1aqra_6", T = "_thumb_1aqra_9", V = "_label_1aqra_13", o = {
  switch: "_switch_1aqra_3",
  track: L,
  thumb: T,
  label: V
}, X = 18, F = 18, G = 5, p = { ...b.spring.smooth }, H = B(function({
  label: r,
  className: _,
  checked: f,
  defaultChecked: y,
  onCheckedChange: k,
  onPointerDown: P,
  onPointerUp: x,
  onPointerLeave: N,
  onPointerCancel: S,
  onKeyDown: g,
  onKeyUp: q,
  onBlur: R,
  ...s
}, j) {
  const a = U(), [v, C] = h(y ?? !1), [i, t] = h(!1), n = f ?? v, c = z(1), m = w(n), l = w(-1 / 0);
  K(() => {
    if (m.current === n) return;
    m.current = n;
    const e = performance.now() - l.current < 250;
    if (a || e) return;
    const I = A(c, [1, 1.16, 1], {
      duration: p.visualDuration,
      times: [0, 0.4, 1],
      ease: ["easeOut", "easeInOut"]
    });
    return () => I.stop();
  }, [n, a, c]);
  const d = i && !a && !s.disabled ? G : 0, D = [o.switch, _].filter(Boolean).join(" ");
  return /* @__PURE__ */ M(
    O.Root,
    {
      ...s,
      ref: j,
      checked: n,
      onCheckedChange: (e) => {
        f === void 0 && C(e), k?.(e);
      },
      onPointerDown: (e) => {
        P?.(e), e.button === 0 && t(!0);
      },
      onPointerUp: (e) => {
        x?.(e), i && !s.disabled && (l.current = performance.now()), t(!1);
      },
      onPointerLeave: (e) => {
        N?.(e), t(!1);
      },
      onPointerCancel: (e) => {
        S?.(e), t(!1);
      },
      onKeyDown: (e) => {
        g?.(e), e.key === " " && t(!0);
      },
      onKeyUp: (e) => {
        q?.(e), i && !s.disabled && (l.current = performance.now()), t(!1);
      },
      onBlur: (e) => {
        R?.(e), t(!1);
      },
      className: D,
      "aria-label": s["aria-label"] ?? r,
      children: [
        /* @__PURE__ */ u("span", { className: o.track, children: /* @__PURE__ */ u(
          E.span,
          {
            className: o.thumb,
            style: { scaleX: c },
            initial: !1,
            animate: { x: n ? F - d : 0, width: X + d },
            transition: a ? { duration: 0 } : { x: p, width: b.spring.snappy }
          }
        ) }),
        r ? /* @__PURE__ */ u("span", { className: o.label, children: r }) : null
      ]
    }
  );
});
H.displayName = "Switch";
export {
  H as Switch,
  H as default
};
