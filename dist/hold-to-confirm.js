import "./hold-to-confirm.css";
import "./pui-foundation.css";
import { jsxs as C, Fragment as ut, jsx as e } from "react/jsx-runtime";
import { useId as ft, useState as O, useRef as _, useEffectEvent as pt, useEffect as j } from "react";
import { useReducedMotion as dt, useMotionValue as E, useTransform as mt, animate as x, motion as b, AnimatePresence as H } from "motion/react";
import { Trash2 as ht } from "lucide-react";
/* empty css                               */
import { m as n } from "./chunks/motion-tokens-CDoU2NWO.js";
const yt = "_button_1to9h_5", bt = "_face_1to9h_11", gt = "_fill_1to9h_13", _t = "_iconSlot_1to9h_14", xt = "_iconPhase_1to9h_15", kt = "_labelFrame_1to9h_18", Pt = "_label_1to9h_18", wt = "_measure_1to9h_20", Nt = "_srOnly_1to9h_21", a = {
  button: yt,
  face: bt,
  fill: gt,
  iconSlot: _t,
  iconPhase: xt,
  labelFrame: kt,
  label: Pt,
  measure: wt,
  srOnly: Nt
}, D = [...n.ease.enter], V = [...n.ease.standard], K = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)"
}, Ot = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${n.blur.soft}px)`
}, Ct = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${n.blur.subtle}px)`,
  transition: { duration: n.duration.fast, ease: V }
}, q = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${n.blur.subtle}px)`
}, Dt = {
  ...q,
  transition: { duration: n.duration.fast, ease: V }
}, X = { opacity: 0 }, Y = {
  opacity: 0,
  transition: { duration: n.duration.instant }
}, St = {
  ...n.spring.snappy,
  opacity: { duration: n.duration.fast, ease: D },
  filter: { duration: n.duration.fast, ease: D }
};
function Tt({ reduced: u }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ e(
        b.path,
        {
          d: "M4 12.5l5 5L20 6.5",
          initial: u ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: {
              duration: n.duration.considered,
              ease: D,
              delay: 0.08
            },
            opacity: { duration: n.duration.instant / 2, delay: 0.08 }
          }
        }
      )
    }
  );
}
function A({ icon: u, text: r, done: s, width: d, reduced: o, measure: f }) {
  return /* @__PURE__ */ C("span", { className: a.face, children: [
    /* @__PURE__ */ e("span", { className: a.iconSlot, children: /* @__PURE__ */ e(H, { initial: !1, children: /* @__PURE__ */ e(
      b.span,
      {
        className: a.iconPhase,
        initial: o ? X : q,
        animate: K,
        exit: o ? Y : Dt,
        transition: o ? { duration: n.duration.fast } : St,
        children: s ? /* @__PURE__ */ e(Tt, { reduced: o }) : u
      },
      s ? "done" : "idle"
    ) }) }),
    /* @__PURE__ */ C(b.span, { className: a.labelFrame, style: { width: d }, children: [
      f && /* @__PURE__ */ e("span", { ref: f, className: a.measure, children: r }),
      /* @__PURE__ */ e(H, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ e(
        b.span,
        {
          className: a.label,
          initial: o ? X : Ot,
          animate: K,
          exit: o ? Y : Ct,
          transition: {
            duration: o ? n.duration.fast : n.duration.standard,
            ease: D
          },
          children: r
        },
        r
      ) })
    ] })
  ] });
}
function Ft(u) {
  const r = E("auto"), [s, d] = O(null);
  return j(() => {
    if (!s || typeof ResizeObserver > "u") return;
    let o = null, f = null;
    const k = new ResizeObserver(([P]) => {
      const w = P?.borderBoxSize?.[0]?.inlineSize ?? s.offsetWidth, g = s.textContent, S = o !== null && o !== g && !u && typeof r.get() == "number";
      o = g, f?.stop(), S ? f = x(r, w, n.spring.morph) : r.jump(w);
    });
    return k.observe(s), () => {
      k.disconnect(), f?.stop();
    };
  }, [s, u, r]), [r, d];
}
function zt({
  label: u,
  confirmedLabel: r = "Done",
  onConfirm: s,
  duration: d = 1200,
  icon: o = /* @__PURE__ */ e(ht, { strokeWidth: 1.75 }),
  tone: f = "accent",
  confirmed: k,
  onHoldChange: P,
  className: w,
  disabled: g,
  ...S
}) {
  const m = dt() ?? !1, M = ft(), [G, J] = O(!1), [Q, Z] = O(0), i = k ?? G, [tt, I] = O(!1), l = E(0), T = E(1), nt = mt(
    l,
    (t) => `inset(0 ${((1 - Math.min(1, Math.max(0, t))) * 100).toFixed(3)}% 0 0)`
  ), [W, et] = Ft(m), c = _(null), z = _("mouse"), p = _(null), F = _(null), B = _(null), L = i ? r : u, ot = (d / 1e3).toLocaleString("en-US", {
    maximumFractionDigits: 1
  });
  function R(t) {
    if (F.current?.stop(), m) {
      T.jump(1);
      return;
    }
    const y = (B.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97;
    F.current = x(
      T,
      t ? y : 1,
      n.spring.snappy
    );
  }
  function $() {
    p.current?.stop(), m ? l.jump(0) : p.current = x(l, 0, {
      ...n.spring.smooth,
      velocity: 0
    });
  }
  function v() {
    c.current = null, I(!1), P?.(!1), R(!1);
  }
  function rt() {
    c.current && (v(), z.current === "touch" && navigator.vibrate?.(12), J(!0), Z((t) => t + 1), s());
  }
  function U(t) {
    i || g || c.current || (c.current = t, I(!0), P?.(!0), R(!0), p.current?.stop(), p.current = x(l, 1, {
      duration: (1 - l.get()) * d / 1e3,
      ease: "linear",
      onComplete: rt
    }));
  }
  function h() {
    c.current && (v(), $());
  }
  const it = pt(() => {
    i && l.get() < 1 && !c.current && (p.current?.stop(), m ? l.jump(1) : p.current = x(l, 1, n.spring.smooth)), !i && l.get() > 0 && !c.current && $();
  });
  j(() => {
    it();
  }, [i, Q]), j(
    () => () => {
      p.current?.stop(), F.current?.stop();
    },
    []
  );
  function st(t) {
    !t.isPrimary || t.button !== 0 || (z.current = t.pointerType, t.currentTarget.setPointerCapture(t.pointerId), U("pointer"));
  }
  function at(t) {
    if (c.current !== "pointer") return;
    const y = t.currentTarget.getBoundingClientRect(), N = 24;
    (t.clientX < y.left - N || t.clientX > y.right + N || t.clientY < y.top - N || t.clientY > y.bottom + N) && h();
  }
  function lt(t) {
    t.key !== " " && t.key !== "Enter" || (t.preventDefault(), t.repeat || U("key"));
  }
  function ct(t) {
    t.key !== " " && t.key !== "Enter" || (t.preventDefault(), c.current === "key" && h());
  }
  return /* @__PURE__ */ C(ut, { children: [
    /* @__PURE__ */ C(
      b.button,
      {
        ...S,
        ref: B,
        type: "button",
        className: [a.button, w].filter(Boolean).join(" "),
        "data-tone": f,
        "data-state": i ? "done" : tt ? "holding" : "idle",
        disabled: g,
        "aria-disabled": i || void 0,
        "aria-label": L,
        "aria-describedby": i ? void 0 : M,
        style: { scale: T },
        onPointerDown: st,
        onPointerMove: at,
        onPointerUp: h,
        onPointerCancel: h,
        onLostPointerCapture: h,
        onKeyDown: lt,
        onKeyUp: ct,
        onBlur: h,
        onContextMenu: (t) => t.preventDefault(),
        children: [
          /* @__PURE__ */ e(
            A,
            {
              icon: o,
              text: L,
              done: i,
              width: W,
              reduced: m,
              measure: et
            }
          ),
          /* @__PURE__ */ e(
            b.span,
            {
              className: a.fill,
              style: { clipPath: nt },
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(
                A,
                {
                  icon: o,
                  text: L,
                  done: i,
                  width: W,
                  reduced: m
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      "span",
      {
        id: M,
        className: a.srOnly,
        children: `Press and hold for ${ot} seconds to confirm. With a keyboard, hold Space or Enter.`
      }
    ),
    /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", children: i ? r : "" })
  ] });
}
export {
  zt as HoldToConfirm,
  zt as default
};
