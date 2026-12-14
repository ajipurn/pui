import "./rating.css";
import "./pui-foundation.css";
import { jsxs as A, jsx as n } from "react/jsx-runtime";
import { isComposing as Dt } from "@ui-sdk/core";
import { useId as Rt, useState as S, useRef as y, useEffect as q } from "react";
import { IconStar as J } from "@tabler/icons-react";
import { u as Vt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Q, useTransform as pt, animate as Y, motion as T, AnimatePresence as Ct } from "motion/react";
import { m as d } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Tt = "_field_k3bmd_4", jt = "_label_k3bmd_6", zt = "_row_k3bmd_7", Bt = "_stars_k3bmd_10", Et = "_sm_k3bmd_11", Gt = "_lg_k3bmd_12", Ft = "_cell_k3bmd_13", Wt = "_hit_k3bmd_15", Kt = "_half_k3bmd_17", Ut = "_lift_k3bmd_20", Xt = "_pop_k3bmd_20", Lt = "_base_k3bmd_21", qt = "_kept_k3bmd_21", Jt = "_fill_k3bmd_21", Qt = "_value_k3bmd_35", Yt = "_sizer_k3bmd_38", Zt = "_description_k3bmd_39", Ot = "_roll_k3bmd_40", Ht = "_word_k3bmd_41", xt = "_srOnly_k3bmd_42", o = {
  field: Tt,
  label: jt,
  row: zt,
  stars: Bt,
  sm: Et,
  lg: Gt,
  cell: Ft,
  hit: Wt,
  half: Kt,
  lift: Ut,
  pop: Xt,
  base: Lt,
  kept: qt,
  fill: Jt,
  value: Qt,
  sizer: Yt,
  description: Zt,
  roll: Ot,
  word: Ht,
  srOnly: xt
}, te = ["Poor", "Fair", "Good", "Great", "Excellent"], mt = 2 * Math.PI / (d.spring.snappy.visualDuration * 1.2), ee = {
  type: "spring",
  stiffness: mt ** 2,
  damping: 2 * (1 - d.spring.snappy.bounce) * mt,
  mass: 1
}, re = 9, ne = 260, Z = { duration: 0 }, oe = {
  enter: (s) => ({
    opacity: 0,
    y: `${s * 0.3}em`,
    filter: `blur(${d.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: d.duration.standard,
      ease: [...d.ease.enter]
    }
  },
  exit: (s) => ({
    opacity: 0,
    y: `${s * -0.25}em`,
    filter: `blur(${d.blur.subtle}px)`,
    transition: {
      duration: d.duration.instant,
      ease: [...d.ease.standard]
    }
  })
};
function dt({
  text: s,
  direction: f,
  reduced: k
}) {
  const I = s.split(/(\s+)/);
  return /* @__PURE__ */ A("span", { className: o.roll, children: [
    /* @__PURE__ */ n("span", { className: o.srOnly, children: s }),
    /* @__PURE__ */ n("span", { "aria-hidden": "true", children: /* @__PURE__ */ n(Ct, { mode: "popLayout", initial: !1, custom: f, children: I.map((i, u) => /* @__PURE__ */ n(
      T.span,
      {
        className: o.word,
        custom: f,
        variants: oe,
        initial: k ? !1 : "enter",
        animate: "center",
        exit: k ? void 0 : "exit",
        children: i
      },
      `${u}:${i}`
    )) }) })
  ] });
}
const ft = (s) => `inset(0 ${Math.min(100, Math.max(0, (1 - s) * 100))}% 0 0)`;
function se({
  fill: s,
  kept: f,
  delay: k,
  soft: I,
  pressed: i,
  pop: u,
  reduced: m
}) {
  const g = Q(s), D = Q(f), R = Q(1), M = pt(g, ft), v = pt(D, ft), _ = y({ fill: s, kept: f, pop: u?.key });
  q(() => {
    _.current.fill !== s && (_.current.fill = s, Y(
      g,
      s,
      m ? Z : { ...d.spring.snappy, delay: k }
    ));
  }, [s, k, m, g]), q(() => {
    _.current.kept !== f && (_.current.kept = f, Y(D, f, m ? Z : d.spring.smooth));
  }, [f, m, D]);
  const w = u?.key, V = u?.delay ?? 0;
  return q(() => {
    w === void 0 || _.current.pop === w || (_.current.pop = w, m || Y(R, 1, {
      ...ee,
      velocity: re,
      delay: V
    }));
  }, [w, V, m, R]), /* @__PURE__ */ n(
    T.span,
    {
      className: o.lift,
      initial: !1,
      animate: { scale: i && !m ? 0.86 : I ? 0.9 : 1 },
      transition: m ? Z : d.spring.snappy,
      "aria-hidden": "true",
      children: /* @__PURE__ */ A(T.span, { className: o.pop, style: { scale: R }, children: [
        /* @__PURE__ */ n("span", { className: o.base, children: /* @__PURE__ */ n(J, { "aria-hidden": "true", strokeWidth: 1.75 }) }),
        /* @__PURE__ */ n(T.span, { className: o.kept, style: { clipPath: v }, children: /* @__PURE__ */ n(J, { "aria-hidden": "true", strokeWidth: 1.75 }) }),
        /* @__PURE__ */ n(T.span, { className: o.fill, style: { clipPath: M }, children: /* @__PURE__ */ n(J, { "aria-hidden": "true", strokeWidth: 1.75 }) })
      ] })
    }
  );
}
function fe({
  label: s,
  value: f,
  defaultValue: k = 0,
  onChange: I,
  max: i = 5,
  readOnly: u = !1,
  disabled: m = !1,
  description: g,
  size: D = "md",
  className: R,
  allowHalf: M = !1,
  allowClear: v = !0,
  showValue: _ = !0,
  valueLabels: w,
  emptyLabel: V = "Not rated",
  name: O
}) {
  const E = Rt(), H = `${E}-label`, x = `${E}-description`, G = Vt(), l = M ? 0.5 : 1, F = (t) => Math.max(0, Math.min(i, Math.round(t / l) * l)), [ht, _t] = S(k), [W, N] = S(null), [bt, j] = S(null), [K, yt] = S(null), [kt, gt] = S(""), a = F(f ?? ht), h = W ?? a, [b, Mt] = S({ from: h, to: h });
  b.to !== h && Mt({ from: b.to, to: h });
  const tt = b.to >= b.from ? 1 : -1, et = y([]), U = y([]), rt = y(null), $ = y(null), C = y(null), nt = y(0), ot = y(0), z = !u && !m, vt = w ?? (i === 5 && !M ? te : void 0), st = (t) => Number.isInteger(t) ? vt?.[t - 1] : void 0, it = (t) => t <= 0 ? V : st(t) ?? `${t} out of ${i}`, at = (t) => [st(t), `${t} of ${i} stars`].filter(Boolean).join(", "), wt = Array.from(
    { length: Math.round(i / l) },
    (t, e) => (e + 1) * l
  ), X = (t, e, { toggle: r = !1, announce: p = !0 } = {}) => {
    if (!z) return;
    let c = F(t);
    r && v && c === a && (c = 0), v || (c = Math.max(l, c)), W !== null && (C.current = W), N(null), yt({
      key: e,
      value: c,
      wave: e - ot.current > ne
    }), ot.current = e, p && gt(c === 0 ? "Rating cleared" : at(c)), c !== a && (_t(c), I?.(c));
  }, L = (t) => {
    for (let e = 0; e < i; e += 1) {
      const r = et.current[e]?.getBoundingClientRect();
      if (r) {
        if (e === 0 && t < r.left - r.width / 2)
          return v ? 0 : l;
        if (t <= r.right + 1 || e === i - 1)
          return M && t < r.left + r.width / 2 ? e + 0.5 : e + 1;
      }
    }
    return a;
  }, lt = (t) => t > 0 ? Math.ceil(t) - 1 : null, Nt = (t) => {
    if (!z || t.button !== 0) return;
    const e = L(t.clientX), r = t.pointerType !== "mouse";
    if ($.current = { start: e, last: e, scrub: !1, touch: r }, r) {
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
      }
      N(e);
    }
    j(lt(e));
  }, $t = (t) => {
    if (!z) return;
    const e = L(t.clientX), r = $.current;
    if (r) {
      e !== r.last && (r.last = e, r.scrub = !0), j(lt(e)), (r.touch || r.scrub) && N(e);
      return;
    }
    t.pointerType === "mouse" && C.current !== e && (C.current = null, N(e));
  }, ct = (t, e = !1) => {
    const r = $.current;
    if ($.current = null, j(null), !!r) {
      if (!e && (r.touch || r.scrub)) {
        const p = L(t.clientX);
        nt.current = t.timeStamp + 500, X(p, t.timeStamp, { toggle: !r.scrub }), C.current = r.touch ? null : p, r.scrub && rt.current?.contains(document.activeElement) && U.current[Math.max(0, Math.round(F(p) / l) - 1)]?.focus({ preventScroll: !0 });
      }
      r.touch && N(null);
    }
  }, Pt = (t) => {
    $.current?.touch || ($.current = null, C.current = null, j(null), t.pointerType === "mouse" && N(null));
  }, St = (t, e) => {
    t.detail > 0 && t.timeStamp < nt.current || X(e, t.timeStamp, { toggle: !0 });
  }, At = (t, e) => {
    if (Dt(t)) return;
    let p = {
      ArrowRight: a + l,
      ArrowUp: a + l,
      ArrowLeft: a - l,
      ArrowDown: a - l,
      Home: l,
      End: i
    }[t.key], c = !1;
    if ((t.key === " " || t.key === "Enter") && (p = e), (t.key === "Backspace" || t.key === "Delete") && v && (p = 0, c = !0), /^[1-9]$/.test(t.key) && Number(t.key) <= i && (p = Number(t.key)), p === void 0) return;
    t.preventDefault();
    const B = p === 0 ? 0 : Math.max(l, Math.min(i, p));
    X(B, t.timeStamp, { announce: c }), U.current[Math.max(0, Math.round(B / l) - 1)]?.focus();
  }, It = a > 0 ? a : l, P = K && K.value === a && a > 0 ? K : null, ut = (t, e) => /* @__PURE__ */ n(
    "button",
    {
      ref: (r) => {
        U.current[Math.round(t / l) - 1] = r;
      },
      type: "button",
      role: "radio",
      className: [o.hit, e ? o.half : ""].filter(Boolean).join(" "),
      "aria-checked": a === t,
      "aria-label": at(t),
      tabIndex: z && t === It ? 0 : -1,
      disabled: m,
      onClick: (r) => St(r, t),
      onKeyDown: (r) => At(r, t)
    },
    t
  );
  return /* @__PURE__ */ A(
    "div",
    {
      className: [o.field, o[D], R].filter(Boolean).join(" "),
      "data-disabled": m || void 0,
      children: [
        /* @__PURE__ */ n("span", { id: H, className: o.label, children: s }),
        /* @__PURE__ */ A("div", { className: o.row, children: [
          /* @__PURE__ */ n(
            "div",
            {
              ref: rt,
              className: o.stars,
              role: u ? "img" : "radiogroup",
              "aria-labelledby": u ? void 0 : H,
              "aria-label": u ? `${s}: ${a > 0 ? `${a} out of ${i}` : V}` : void 0,
              "aria-describedby": g && !u ? x : void 0,
              "aria-disabled": m || void 0,
              "data-rated": h > 0 || void 0,
              onPointerDown: Nt,
              onPointerMove: $t,
              onPointerUp: (t) => ct(t),
              onPointerCancel: (t) => ct(t, !0),
              onPointerLeave: Pt,
              children: Array.from({ length: i }, (t, e) => {
                const r = Math.max(0, Math.min(1, h - e)), p = b.to > b.from ? e - Math.floor(b.from) : Math.ceil(b.from) - 1 - e, c = P && e < Math.ceil(P.value) && (P.wave || e === Math.ceil(P.value) - 1);
                return /* @__PURE__ */ A(
                  "span",
                  {
                    ref: (B) => {
                      et.current[e] = B;
                    },
                    className: o.cell,
                    children: [
                      /* @__PURE__ */ n(
                        se,
                        {
                          fill: r,
                          kept: Math.max(0, Math.min(1, a - e)),
                          delay: Math.max(0, p) * d.stagger.item,
                          soft: h > 0 && r === 0,
                          pressed: bt === e,
                          pop: c ? {
                            key: P.key,
                            delay: P.wave ? e * d.stagger.item : 0
                          } : null,
                          reduced: G
                        }
                      ),
                      !u && M && ut(e + 0.5, !0),
                      !u && ut(e + 1, !1)
                    ]
                  },
                  `${E}-${e}`
                );
              })
            }
          ),
          _ && /* @__PURE__ */ A(
            "span",
            {
              className: o.value,
              "aria-hidden": "true",
              "data-empty": h === 0 || void 0,
              children: [
                [0, ...wt].map((t) => /* @__PURE__ */ n("span", { className: o.sizer, children: it(t) }, t)),
                /* @__PURE__ */ n(
                  dt,
                  {
                    text: it(h),
                    direction: tt,
                    reduced: G
                  }
                )
              ]
            }
          )
        ] }),
        g && /* @__PURE__ */ n("span", { id: x, className: o.description, children: /* @__PURE__ */ n(
          dt,
          {
            text: g,
            direction: tt,
            reduced: G
          }
        ) }),
        !u && /* @__PURE__ */ n("span", { className: o.srOnly, "aria-live": "polite", children: kt }),
        O && /* @__PURE__ */ n("input", { type: "hidden", name: O, value: a })
      ]
    }
  );
}
export {
  fe as Rating
};
