import "./hold-to-confirm.css";
import "./pui-foundation.css";
import { jsxs as F, Fragment as ut, jsx as o } from "react/jsx-runtime";
import { u as dt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as ft, bindHold as pt } from "@ui-sdk/core";
import { useId as mt, useState as S, useRef as g, useEffectEvent as C, useEffect as w } from "react";
import { useMotionValue as E, useTransform as ht, animate as _, motion as b, AnimatePresence as Y } from "motion/react";
import { Trash2 as yt } from "lucide-react";
import { m as n } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const bt = "_button_1195d_4", gt = "_face_1195d_46", _t = "_fill_1195d_48", xt = "_iconSlot_1195d_60", kt = "_iconPhase_1195d_61", Nt = "_labelFrame_1195d_64", Ot = "_label_1195d_64", Pt = "_measure_1195d_66", Ct = "_srOnly_1195d_67", l = {
  button: bt,
  face: gt,
  fill: _t,
  iconSlot: xt,
  iconPhase: kt,
  labelFrame: Nt,
  label: Ot,
  measure: Pt,
  srOnly: Ct
}, L = [...n.ease.enter], G = [...n.ease.standard], A = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)"
}, St = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${n.blur.soft}px)`
}, wt = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${n.blur.subtle}px)`,
  transition: { duration: n.duration.fast, ease: G }
}, J = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${n.blur.subtle}px)`
}, Ft = {
  ...J,
  transition: { duration: n.duration.fast, ease: G }
}, U = { opacity: 0 }, V = {
  opacity: 0,
  transition: { duration: n.duration.instant }
}, Lt = {
  ...n.spring.snappy,
  opacity: { duration: n.duration.fast, ease: L },
  filter: { duration: n.duration.fast, ease: L }
};
function jt({ reduced: f }) {
  return /* @__PURE__ */ o(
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
      children: /* @__PURE__ */ o(
        b.path,
        {
          d: "M4 12.5l5 5L20 6.5",
          initial: f ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: {
              duration: n.duration.considered,
              ease: L,
              delay: 0.08
            },
            opacity: { duration: n.duration.instant / 2, delay: 0.08 }
          }
        }
      )
    }
  );
}
function q({ icon: f, text: s, done: a, width: p, reduced: r, measure: m }) {
  return /* @__PURE__ */ F("span", { className: l.face, children: [
    /* @__PURE__ */ o("span", { className: l.iconSlot, children: /* @__PURE__ */ o(Y, { initial: !1, children: /* @__PURE__ */ o(
      b.span,
      {
        className: l.iconPhase,
        initial: r ? U : J,
        animate: A,
        exit: r ? V : Ft,
        transition: r ? { duration: n.duration.fast } : Lt,
        children: a ? /* @__PURE__ */ o(jt, { reduced: r }) : f
      },
      a ? "done" : "idle"
    ) }) }),
    /* @__PURE__ */ F(b.span, { className: l.labelFrame, style: { width: p }, children: [
      m && /* @__PURE__ */ o("span", { ref: m, className: l.measure, children: s }),
      /* @__PURE__ */ o(Y, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ o(
        b.span,
        {
          className: l.label,
          initial: r ? U : St,
          animate: A,
          exit: r ? V : wt,
          transition: {
            duration: r ? n.duration.fast : n.duration.standard,
            ease: L
          },
          children: s
        },
        s
      ) })
    ] })
  ] });
}
function vt(f) {
  const s = E("auto"), [a, p] = S(null);
  return w(() => {
    if (!a || typeof ResizeObserver > "u") return;
    let r = null, m = null;
    const x = new ResizeObserver(([k]) => {
      const N = k?.borderBoxSize?.[0]?.inlineSize ?? a.offsetWidth, u = a.textContent, j = r !== null && r !== u && !f && typeof s.get() == "number";
      r = u, m?.stop(), j ? m = _(s, N, n.spring.morph) : s.jump(N);
    });
    return x.observe(a), () => {
      x.disconnect(), m?.stop();
    };
  }, [a, f, s]), [s, p];
}
function Rt({
  label: f,
  confirmedLabel: s = "Done",
  onConfirm: a,
  duration: p = 1200,
  icon: r = /* @__PURE__ */ o(yt, { strokeWidth: 1.75 }),
  tone: m = "accent",
  confirmed: x,
  onHoldChange: k,
  className: N,
  disabled: u,
  ...j
}) {
  const y = dt(), W = mt(), [K, Q] = S(!1), [Z, tt] = S(0), e = x ?? K, [nt, z] = S(!1), d = E(0), v = E(1), et = ht(
    d,
    (t) => `inset(0 ${((1 - Math.min(1, Math.max(0, t))) * 100).toFixed(3)}% 0 0)`
  ), [H, ot] = vt(y), c = g(null), R = g("mouse"), h = g(null), I = g(null), O = g(null), T = e ? s : f, rt = (p / 1e3).toLocaleString("en-US", {
    maximumFractionDigits: 1
  });
  function $(t) {
    if (I.current?.stop(), y) {
      v.jump(1);
      return;
    }
    const i = (O.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97;
    I.current = _(
      v,
      t ? i : 1,
      n.spring.snappy
    );
  }
  function B() {
    h.current?.stop(), y ? d.jump(0) : h.current = _(d, 0, {
      ...n.spring.smooth,
      velocity: 0
    });
  }
  function X() {
    c.current = null, z(!1), k?.(!1), $(!1);
  }
  const st = C(() => {
    !c.current || e || u || (X(), R.current === "touch" && navigator.vibrate?.(12), Q(!0), tt((t) => t + 1), a());
  });
  function it(t) {
    e || u || c.current || (c.current = t, z(!0), k?.(!0), $(!0), h.current?.stop(), h.current = _(d, 1, {
      duration: (1 - d.get()) * p / 1e3,
      ease: "linear",
      onComplete: st
    }));
  }
  function M() {
    c.current && (X(), B());
  }
  const at = C(() => {
    e && d.get() < 1 && !c.current && (h.current?.stop(), y ? d.jump(1) : h.current = _(d, 1, n.spring.smooth)), !e && d.get() > 0 && !c.current && B();
  });
  w(() => {
    at();
  }, [e, Z]), w(
    () => () => {
      h.current?.stop(), I.current?.stop();
    },
    []
  );
  const ct = C(({ event: t, input: i }) => {
    if (c.current || u || e) return !1;
    if ("pointerId" in t) O.current?.setPointerCapture(t.pointerId);
    else if (ft(t)) return !1;
    R.current = i, it(i === "keyboard" ? "key" : "pointer");
  }), D = C(M);
  w(() => {
    const t = O.current;
    if (!t || e || u) {
      D();
      return;
    }
    const i = pt(t, {
      delay: p,
      tolerance: 1 / 0,
      // Cancel against the button bounds below, not the initial point.
      onPress: ct,
      onEnd: D
    });
    return () => {
      i(), c.current && D();
    };
  }, [u, e, p]);
  function lt(t) {
    if (c.current !== "pointer") return;
    const i = t.currentTarget.getBoundingClientRect(), P = 24;
    (t.clientX < i.left - P || t.clientX > i.right + P || t.clientY < i.top - P || t.clientY > i.bottom + P) && M();
  }
  return /* @__PURE__ */ F(ut, { children: [
    /* @__PURE__ */ F(
      b.button,
      {
        ...j,
        ref: O,
        type: "button",
        className: [l.button, N].filter(Boolean).join(" "),
        "data-tone": m,
        "data-state": e ? "done" : nt ? "holding" : "idle",
        disabled: u,
        "aria-disabled": e || void 0,
        "aria-label": T,
        "aria-describedby": e ? void 0 : W,
        style: { scale: v },
        onPointerMove: lt,
        onLostPointerCapture: M,
        onContextMenu: (t) => t.preventDefault(),
        children: [
          /* @__PURE__ */ o(
            q,
            {
              icon: r,
              text: T,
              done: e,
              width: H,
              reduced: y,
              measure: ot
            }
          ),
          /* @__PURE__ */ o(
            b.span,
            {
              className: l.fill,
              style: { clipPath: et },
              "aria-hidden": "true",
              children: /* @__PURE__ */ o(
                q,
                {
                  icon: r,
                  text: T,
                  done: e,
                  width: H,
                  reduced: y
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ o(
      "span",
      {
        id: W,
        className: l.srOnly,
        children: `Press and hold for ${rt} seconds to confirm. With a keyboard, hold Space or Enter.`
      }
    ),
    /* @__PURE__ */ o("span", { className: l.srOnly, role: "status", children: e ? s : "" })
  ] });
}
export {
  Rt as HoldToConfirm,
  Rt as default
};
