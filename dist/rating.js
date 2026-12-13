import "./rating.css";
import "./pui-foundation.css";
import { jsxs as S, jsx as n } from "react/jsx-runtime";
import { isComposing as It } from "@ui-sdk/core";
import { useId as Dt, useState as P, useRef as k, useEffect as q } from "react";
import { Star as J } from "lucide-react";
import { u as Rt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Q, useTransform as pt, animate as Y, motion as C, AnimatePresence as Vt } from "motion/react";
import { m as h } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ct = "_field_fzhk5_4", Tt = "_label_fzhk5_6", jt = "_row_fzhk5_7", Bt = "_stars_fzhk5_10", Et = "_sm_fzhk5_11", Gt = "_lg_fzhk5_12", Ft = "_cell_fzhk5_13", Wt = "_hit_fzhk5_15", Kt = "_half_fzhk5_17", Ut = "_lift_fzhk5_20", Xt = "_pop_fzhk5_20", Lt = "_base_fzhk5_21", qt = "_kept_fzhk5_21", Jt = "_fill_fzhk5_21", Qt = "_value_fzhk5_35", Yt = "_sizer_fzhk5_38", Zt = "_description_fzhk5_39", Ot = "_roll_fzhk5_40", Ht = "_word_fzhk5_41", xt = "_srOnly_fzhk5_42", s = {
  field: Ct,
  label: Tt,
  row: jt,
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
}, te = ["Poor", "Fair", "Good", "Great", "Excellent"], ft = 2 * Math.PI / (h.spring.snappy.visualDuration * 1.2), ee = {
  type: "spring",
  stiffness: ft ** 2,
  damping: 2 * (1 - h.spring.snappy.bounce) * ft,
  mass: 1
}, re = 9, ne = 260, Z = { duration: 0 }, se = {
  enter: (o) => ({
    opacity: 0,
    y: `${o * 0.3}em`,
    filter: `blur(${h.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: h.duration.standard,
      ease: [...h.ease.enter]
    }
  },
  exit: (o) => ({
    opacity: 0,
    y: `${o * -0.25}em`,
    filter: `blur(${h.blur.subtle}px)`,
    transition: {
      duration: h.duration.instant,
      ease: [...h.ease.standard]
    }
  })
};
function ht({
  text: o,
  direction: m,
  reduced: g
}) {
  const A = o.split(/(\s+)/);
  return /* @__PURE__ */ S("span", { className: s.roll, children: [
    /* @__PURE__ */ n("span", { className: s.srOnly, children: o }),
    /* @__PURE__ */ n("span", { "aria-hidden": "true", children: /* @__PURE__ */ n(Vt, { mode: "popLayout", initial: !1, custom: m, children: A.map((i, u) => /* @__PURE__ */ n(
      C.span,
      {
        className: s.word,
        custom: m,
        variants: se,
        initial: g ? !1 : "enter",
        animate: "center",
        exit: g ? void 0 : "exit",
        children: i
      },
      `${u}:${i}`
    )) }) })
  ] });
}
const mt = (o) => `inset(0 ${Math.min(100, Math.max(0, (1 - o) * 100))}% 0 0)`;
function oe({
  fill: o,
  kept: m,
  delay: g,
  soft: A,
  pressed: i,
  pop: u,
  reduced: f
}) {
  const b = Q(o), I = Q(m), D = Q(1), M = pt(b, mt), v = pt(I, mt), _ = k({ fill: o, kept: m, pop: u?.key });
  q(() => {
    _.current.fill !== o && (_.current.fill = o, Y(
      b,
      o,
      f ? Z : { ...h.spring.snappy, delay: g }
    ));
  }, [o, g, f, b]), q(() => {
    _.current.kept !== m && (_.current.kept = m, Y(I, m, f ? Z : h.spring.smooth));
  }, [m, f, I]);
  const z = u?.key, R = u?.delay ?? 0;
  return q(() => {
    z === void 0 || _.current.pop === z || (_.current.pop = z, f || Y(D, 1, {
      ...ee,
      velocity: re,
      delay: R
    }));
  }, [z, R, f, D]), /* @__PURE__ */ n(
    C.span,
    {
      className: s.lift,
      initial: !1,
      animate: { scale: i && !f ? 0.86 : A ? 0.9 : 1 },
      transition: f ? Z : h.spring.snappy,
      "aria-hidden": "true",
      children: /* @__PURE__ */ S(C.span, { className: s.pop, style: { scale: D }, children: [
        /* @__PURE__ */ n("span", { className: s.base, children: /* @__PURE__ */ n(J, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ n(C.span, { className: s.kept, style: { clipPath: v }, children: /* @__PURE__ */ n(J, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ n(C.span, { className: s.fill, style: { clipPath: M }, children: /* @__PURE__ */ n(J, { strokeWidth: 1.75 }) })
      ] })
    }
  );
}
function me({
  label: o,
  value: m,
  defaultValue: g = 0,
  onChange: A,
  max: i = 5,
  readOnly: u = !1,
  disabled: f = !1,
  description: b,
  size: I = "md",
  className: D,
  allowHalf: M = !1,
  allowClear: v = !0,
  showValue: _ = !0,
  valueLabels: z,
  emptyLabel: R = "Not rated",
  name: O
}) {
  const E = Dt(), H = `${E}-label`, x = `${E}-description`, G = Rt(), l = M ? 0.5 : 1, F = (t) => Math.max(0, Math.min(i, Math.round(t / l) * l)), [dt, _t] = P(g), [W, w] = P(null), [yt, T] = P(null), [K, kt] = P(null), [gt, bt] = P(""), a = F(m ?? dt), d = W ?? a, [y, Mt] = P({ from: d, to: d });
  y.to !== d && Mt({ from: y.to, to: d });
  const tt = y.to >= y.from ? 1 : -1, et = k([]), U = k([]), rt = k(null), N = k(null), V = k(null), nt = k(0), st = k(0), j = !u && !f, vt = z ?? (i === 5 && !M ? te : void 0), ot = (t) => Number.isInteger(t) ? vt?.[t - 1] : void 0, it = (t) => t <= 0 ? R : ot(t) ?? `${t} out of ${i}`, at = (t) => [ot(t), `${t} of ${i} stars`].filter(Boolean).join(", "), zt = Array.from(
    { length: Math.round(i / l) },
    (t, e) => (e + 1) * l
  ), X = (t, e, { toggle: r = !1, announce: p = !0 } = {}) => {
    if (!j) return;
    let c = F(t);
    r && v && c === a && (c = 0), v || (c = Math.max(l, c)), W !== null && (V.current = W), w(null), kt({
      key: e,
      value: c,
      wave: e - st.current > ne
    }), st.current = e, p && bt(c === 0 ? "Rating cleared" : at(c)), c !== a && (_t(c), A?.(c));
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
  }, lt = (t) => t > 0 ? Math.ceil(t) - 1 : null, wt = (t) => {
    if (!j || t.button !== 0) return;
    const e = L(t.clientX), r = t.pointerType !== "mouse";
    if (N.current = { start: e, last: e, scrub: !1, touch: r }, r) {
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
      }
      w(e);
    }
    T(lt(e));
  }, Nt = (t) => {
    if (!j) return;
    const e = L(t.clientX), r = N.current;
    if (r) {
      e !== r.last && (r.last = e, r.scrub = !0), T(lt(e)), (r.touch || r.scrub) && w(e);
      return;
    }
    t.pointerType === "mouse" && V.current !== e && (V.current = null, w(e));
  }, ct = (t, e = !1) => {
    const r = N.current;
    if (N.current = null, T(null), !!r) {
      if (!e && (r.touch || r.scrub)) {
        const p = L(t.clientX);
        nt.current = t.timeStamp + 500, X(p, t.timeStamp, { toggle: !r.scrub }), V.current = r.touch ? null : p, r.scrub && rt.current?.contains(document.activeElement) && U.current[Math.max(0, Math.round(F(p) / l) - 1)]?.focus({ preventScroll: !0 });
      }
      r.touch && w(null);
    }
  }, $t = (t) => {
    N.current?.touch || (N.current = null, V.current = null, T(null), t.pointerType === "mouse" && w(null));
  }, Pt = (t, e) => {
    t.detail > 0 && t.timeStamp < nt.current || X(e, t.timeStamp, { toggle: !0 });
  }, St = (t, e) => {
    if (It(t)) return;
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
  }, At = a > 0 ? a : l, $ = K && K.value === a && a > 0 ? K : null, ut = (t, e) => /* @__PURE__ */ n(
    "button",
    {
      ref: (r) => {
        U.current[Math.round(t / l) - 1] = r;
      },
      type: "button",
      role: "radio",
      className: [s.hit, e ? s.half : ""].filter(Boolean).join(" "),
      "aria-checked": a === t,
      "aria-label": at(t),
      tabIndex: j && t === At ? 0 : -1,
      disabled: f,
      onClick: (r) => Pt(r, t),
      onKeyDown: (r) => St(r, t)
    },
    t
  );
  return /* @__PURE__ */ S(
    "div",
    {
      className: [s.field, s[I], D].filter(Boolean).join(" "),
      "data-disabled": f || void 0,
      children: [
        /* @__PURE__ */ n("span", { id: H, className: s.label, children: o }),
        /* @__PURE__ */ S("div", { className: s.row, children: [
          /* @__PURE__ */ n(
            "div",
            {
              ref: rt,
              className: s.stars,
              role: u ? "img" : "radiogroup",
              "aria-labelledby": u ? void 0 : H,
              "aria-label": u ? `${o}: ${a > 0 ? `${a} out of ${i}` : R}` : void 0,
              "aria-describedby": b && !u ? x : void 0,
              "aria-disabled": f || void 0,
              "data-rated": d > 0 || void 0,
              onPointerDown: wt,
              onPointerMove: Nt,
              onPointerUp: (t) => ct(t),
              onPointerCancel: (t) => ct(t, !0),
              onPointerLeave: $t,
              children: Array.from({ length: i }, (t, e) => {
                const r = Math.max(0, Math.min(1, d - e)), p = y.to > y.from ? e - Math.floor(y.from) : Math.ceil(y.from) - 1 - e, c = $ && e < Math.ceil($.value) && ($.wave || e === Math.ceil($.value) - 1);
                return /* @__PURE__ */ S(
                  "span",
                  {
                    ref: (B) => {
                      et.current[e] = B;
                    },
                    className: s.cell,
                    children: [
                      /* @__PURE__ */ n(
                        oe,
                        {
                          fill: r,
                          kept: Math.max(0, Math.min(1, a - e)),
                          delay: Math.max(0, p) * h.stagger.item,
                          soft: d > 0 && r === 0,
                          pressed: yt === e,
                          pop: c ? {
                            key: $.key,
                            delay: $.wave ? e * h.stagger.item : 0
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
          _ && /* @__PURE__ */ S(
            "span",
            {
              className: s.value,
              "aria-hidden": "true",
              "data-empty": d === 0 || void 0,
              children: [
                [0, ...zt].map((t) => /* @__PURE__ */ n("span", { className: s.sizer, children: it(t) }, t)),
                /* @__PURE__ */ n(
                  ht,
                  {
                    text: it(d),
                    direction: tt,
                    reduced: G
                  }
                )
              ]
            }
          )
        ] }),
        b && /* @__PURE__ */ n("span", { id: x, className: s.description, children: /* @__PURE__ */ n(
          ht,
          {
            text: b,
            direction: tt,
            reduced: G
          }
        ) }),
        !u && /* @__PURE__ */ n("span", { className: s.srOnly, "aria-live": "polite", children: gt }),
        O && /* @__PURE__ */ n("input", { type: "hidden", name: O, value: a })
      ]
    }
  );
}
export {
  me as Rating
};
