import "./hold-to-confirm.css";
import "./pui-foundation.css";
import { jsxs as w, Fragment as ut, jsx as o } from "react/jsx-runtime";
import { u as pt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { isComposing as ft, bindHold as dt } from "@ui-sdk/core";
import { useId as mt, useState as S, useRef as g, useEffectEvent as C, useEffect as v } from "react";
import { useMotionValue as E, useTransform as ht, animate as _, motion as b, AnimatePresence as Y } from "motion/react";
import { IconTrash as yt } from "@tabler/icons-react";
import { m as e } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const bt = "_button_kohpe_4", gt = "_face_kohpe_46", _t = "_fill_kohpe_48", kt = "_iconSlot_kohpe_60", xt = "_iconPhase_kohpe_61", Nt = "_labelFrame_kohpe_64", Ot = "_label_kohpe_64", Pt = "_measure_kohpe_66", Ct = "_srOnly_kohpe_67", l = {
  button: bt,
  face: gt,
  fill: _t,
  iconSlot: kt,
  iconPhase: xt,
  labelFrame: Nt,
  label: Ot,
  measure: Pt,
  srOnly: Ct
}, F = [...e.ease.enter], G = [...e.ease.standard], A = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)"
}, St = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${e.blur.soft}px)`
}, vt = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${e.blur.subtle}px)`,
  transition: { duration: e.duration.fast, ease: G }
}, J = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${e.blur.subtle}px)`
}, wt = {
  ...J,
  transition: { duration: e.duration.fast, ease: G }
}, U = { opacity: 0 }, V = {
  opacity: 0,
  transition: { duration: e.duration.instant }
}, Ft = {
  ...e.spring.snappy,
  opacity: { duration: e.duration.fast, ease: F },
  filter: { duration: e.duration.fast, ease: F }
};
function It({ reduced: f }) {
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
              duration: e.duration.considered,
              ease: F,
              delay: 0.08
            },
            opacity: { duration: e.duration.instant / 2, delay: 0.08 }
          }
        }
      )
    }
  );
}
function q({ icon: f, text: s, done: a, width: d, reduced: r, measure: m }) {
  return /* @__PURE__ */ w("span", { className: l.face, children: [
    /* @__PURE__ */ o("span", { className: l.iconSlot, children: /* @__PURE__ */ o(Y, { initial: !1, children: /* @__PURE__ */ o(
      b.span,
      {
        className: l.iconPhase,
        initial: r ? U : J,
        animate: A,
        exit: r ? V : wt,
        transition: r ? { duration: e.duration.fast } : Ft,
        children: a ? /* @__PURE__ */ o(It, { reduced: r }) : f
      },
      a ? "done" : "idle"
    ) }) }),
    /* @__PURE__ */ w(b.span, { className: l.labelFrame, style: { width: d }, children: [
      m && /* @__PURE__ */ o("span", { ref: m, className: l.measure, children: s }),
      /* @__PURE__ */ o(Y, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ o(
        b.span,
        {
          className: l.label,
          initial: r ? U : St,
          animate: A,
          exit: r ? V : vt,
          transition: {
            duration: r ? e.duration.fast : e.duration.standard,
            ease: F
          },
          children: s
        },
        s
      ) })
    ] })
  ] });
}
function Lt(f) {
  const s = E("auto"), [a, d] = S(null);
  return v(() => {
    if (!a || typeof ResizeObserver > "u") return;
    let r = null, m = null;
    const k = new ResizeObserver(([x]) => {
      const N = x?.borderBoxSize?.[0]?.inlineSize ?? a.offsetWidth, u = a.textContent, I = r !== null && r !== u && !f && typeof s.get() == "number";
      r = u, m?.stop(), I ? m = _(s, N, e.spring.morph) : s.jump(N);
    });
    return k.observe(a), () => {
      k.disconnect(), m?.stop();
    };
  }, [a, f, s]), [s, d];
}
function Rt({
  label: f,
  confirmedLabel: s = "Done",
  onConfirm: a,
  duration: d = 1200,
  icon: r = /* @__PURE__ */ o(yt, { "aria-hidden": "true", strokeWidth: "var(--pui-icon-stroke, 2)" }),
  tone: m = "accent",
  confirmed: k,
  onHoldChange: x,
  className: N,
  disabled: u,
  ...I
}) {
  const y = pt(), W = mt(), [K, Q] = S(!1), [Z, tt] = S(0), n = k ?? K, [et, z] = S(!1), p = E(0), L = E(1), nt = ht(
    p,
    (t) => `inset(0 ${((1 - Math.min(1, Math.max(0, t))) * 100).toFixed(3)}% 0 0)`
  ), [H, ot] = Lt(y), c = g(null), R = g("mouse"), h = g(null), j = g(null), O = g(null), T = n ? s : f, rt = (d / 1e3).toLocaleString("en-US", {
    maximumFractionDigits: 1
  });
  function $(t) {
    if (j.current?.stop(), y) {
      L.jump(1);
      return;
    }
    const i = (O.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97;
    j.current = _(
      L,
      t ? i : 1,
      e.spring.snappy
    );
  }
  function B() {
    h.current?.stop(), y ? p.jump(0) : h.current = _(p, 0, {
      ...e.spring.smooth,
      velocity: 0
    });
  }
  function X() {
    c.current = null, z(!1), x?.(!1), $(!1);
  }
  const st = C(() => {
    !c.current || n || u || (X(), R.current === "touch" && navigator.vibrate?.(12), Q(!0), tt((t) => t + 1), a());
  });
  function it(t) {
    n || u || c.current || (c.current = t, z(!0), x?.(!0), $(!0), h.current?.stop(), h.current = _(p, 1, {
      duration: (1 - p.get()) * d / 1e3,
      ease: "linear",
      onComplete: st
    }));
  }
  function M() {
    c.current && (X(), B());
  }
  const at = C(() => {
    n && p.get() < 1 && !c.current && (h.current?.stop(), y ? p.jump(1) : h.current = _(p, 1, e.spring.smooth)), !n && p.get() > 0 && !c.current && B();
  });
  v(() => {
    at();
  }, [n, Z]), v(
    () => () => {
      h.current?.stop(), j.current?.stop();
    },
    []
  );
  const ct = C(({ event: t, input: i }) => {
    if (c.current || u || n) return !1;
    if ("pointerId" in t) O.current?.setPointerCapture(t.pointerId);
    else if (ft(t)) return !1;
    R.current = i, it(i === "keyboard" ? "key" : "pointer");
  }), D = C(M);
  v(() => {
    const t = O.current;
    if (!t || n || u) {
      D();
      return;
    }
    const i = dt(t, {
      delay: d,
      tolerance: 1 / 0,
      // Cancel against the button bounds below, not the initial point.
      onPress: ct,
      onEnd: D
    });
    return () => {
      i(), c.current && D();
    };
  }, [u, n, d]);
  function lt(t) {
    if (c.current !== "pointer") return;
    const i = t.currentTarget.getBoundingClientRect(), P = 24;
    (t.clientX < i.left - P || t.clientX > i.right + P || t.clientY < i.top - P || t.clientY > i.bottom + P) && M();
  }
  return /* @__PURE__ */ w(ut, { children: [
    /* @__PURE__ */ w(
      b.button,
      {
        ...I,
        ref: O,
        type: "button",
        className: [l.button, N].filter(Boolean).join(" "),
        "data-tone": m,
        "data-state": n ? "done" : et ? "holding" : "idle",
        disabled: u,
        "aria-disabled": n || void 0,
        "aria-label": T,
        "aria-describedby": n ? void 0 : W,
        style: { scale: L },
        onPointerMove: lt,
        onLostPointerCapture: M,
        onContextMenu: (t) => t.preventDefault(),
        children: [
          /* @__PURE__ */ o(
            q,
            {
              icon: r,
              text: T,
              done: n,
              width: H,
              reduced: y,
              measure: ot
            }
          ),
          /* @__PURE__ */ o(
            b.span,
            {
              className: l.fill,
              style: { clipPath: nt },
              "aria-hidden": "true",
              children: /* @__PURE__ */ o(
                q,
                {
                  icon: r,
                  text: T,
                  done: n,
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
    /* @__PURE__ */ o("span", { className: l.srOnly, role: "status", children: n ? s : "" })
  ] });
}
export {
  Rt as HoldToConfirm,
  Rt as default
};
