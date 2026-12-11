import "./rating.css";
import "./pui-foundation.css";
import { jsxs as S, jsx as r } from "react/jsx-runtime";
import { useId as It, useState as P, useRef as g, useEffect as q } from "react";
import { Star as J } from "lucide-react";
import { useReducedMotion as Dt, useMotionValue as Q, useTransform as pt, animate as Y, motion as T, AnimatePresence as Rt } from "motion/react";
/* empty css                               */
import { m as h } from "./chunks/motion-tokens-CDoU2NWO.js";
const Vt = "_field_1uz3h_4", Tt = "_label_1uz3h_5", Ct = "_row_1uz3h_6", jt = "_stars_1uz3h_9", Bt = "_sm_1uz3h_10", Et = "_lg_1uz3h_11", Gt = "_cell_1uz3h_12", Ft = "_hit_1uz3h_14", Wt = "_half_1uz3h_16", Kt = "_lift_1uz3h_19", Ut = "_pop_1uz3h_19", Xt = "_base_1uz3h_20", Lt = "_kept_1uz3h_20", qt = "_fill_1uz3h_20", Jt = "_value_1uz3h_28", Qt = "_sizer_1uz3h_31", Yt = "_description_1uz3h_32", Zt = "_roll_1uz3h_33", Ot = "_word_1uz3h_34", Ht = "_srOnly_1uz3h_35", s = {
  field: Vt,
  label: Tt,
  row: Ct,
  stars: jt,
  sm: Bt,
  lg: Et,
  cell: Gt,
  hit: Ft,
  half: Wt,
  lift: Kt,
  pop: Ut,
  base: Xt,
  kept: Lt,
  fill: qt,
  value: Jt,
  sizer: Qt,
  description: Yt,
  roll: Zt,
  word: Ot,
  srOnly: Ht
}, xt = ["Poor", "Fair", "Good", "Great", "Excellent"], ft = 2 * Math.PI / (h.spring.snappy.visualDuration * 1.2), te = {
  type: "spring",
  stiffness: ft ** 2,
  damping: 2 * (1 - h.spring.snappy.bounce) * ft,
  mass: 1
}, ee = 9, ne = 260, Z = { duration: 0 }, re = {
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
  reduced: b
}) {
  const A = o.split(/(\s+)/);
  return /* @__PURE__ */ S("span", { className: s.roll, children: [
    /* @__PURE__ */ r("span", { className: s.srOnly, children: o }),
    /* @__PURE__ */ r("span", { "aria-hidden": "true", children: /* @__PURE__ */ r(Rt, { mode: "popLayout", initial: !1, custom: m, children: A.map((a, u) => /* @__PURE__ */ r(
      T.span,
      {
        className: s.word,
        custom: m,
        variants: re,
        initial: b ? !1 : "enter",
        animate: "center",
        exit: b ? void 0 : "exit",
        children: a
      },
      `${u}:${a}`
    )) }) })
  ] });
}
const mt = (o) => `inset(0 ${Math.min(100, Math.max(0, (1 - o) * 100))}% 0 0)`;
function se({
  fill: o,
  kept: m,
  delay: b,
  soft: A,
  pressed: a,
  pop: u,
  reduced: f
}) {
  const M = Q(o), I = Q(m), D = Q(1), k = pt(M, mt), v = pt(I, mt), _ = g({ fill: o, kept: m, pop: u?.key });
  q(() => {
    _.current.fill !== o && (_.current.fill = o, Y(
      M,
      o,
      f ? Z : { ...h.spring.snappy, delay: b }
    ));
  }, [o, b, f, M]), q(() => {
    _.current.kept !== m && (_.current.kept = m, Y(I, m, f ? Z : h.spring.smooth));
  }, [m, f, I]);
  const z = u?.key, R = u?.delay ?? 0;
  return q(() => {
    z === void 0 || _.current.pop === z || (_.current.pop = z, f || Y(D, 1, {
      ...te,
      velocity: ee,
      delay: R
    }));
  }, [z, R, f, D]), /* @__PURE__ */ r(
    T.span,
    {
      className: s.lift,
      initial: !1,
      animate: { scale: a && !f ? 0.86 : A ? 0.9 : 1 },
      transition: f ? Z : h.spring.snappy,
      "aria-hidden": "true",
      children: /* @__PURE__ */ S(T.span, { className: s.pop, style: { scale: D }, children: [
        /* @__PURE__ */ r("span", { className: s.base, children: /* @__PURE__ */ r(J, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ r(T.span, { className: s.kept, style: { clipPath: v }, children: /* @__PURE__ */ r(J, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ r(T.span, { className: s.fill, style: { clipPath: k }, children: /* @__PURE__ */ r(J, { strokeWidth: 1.75 }) })
      ] })
    }
  );
}
function pe({
  label: o,
  value: m,
  defaultValue: b = 0,
  onChange: A,
  max: a = 5,
  readOnly: u = !1,
  disabled: f = !1,
  description: M,
  size: I = "md",
  className: D,
  allowHalf: k = !1,
  allowClear: v = !0,
  showValue: _ = !0,
  valueLabels: z,
  emptyLabel: R = "Not rated",
  name: O
}) {
  const E = It(), H = `${E}-label`, x = `${E}-description`, G = Dt() ?? !1, l = k ? 0.5 : 1, F = (t) => Math.max(0, Math.min(a, Math.round(t / l) * l)), [dt, _t] = P(b), [W, w] = P(null), [yt, C] = P(null), [K, gt] = P(null), [bt, Mt] = P(""), i = F(m ?? dt), d = W ?? i, [y, kt] = P({ from: d, to: d });
  y.to !== d && kt({ from: y.to, to: d });
  const tt = y.to >= y.from ? 1 : -1, et = g([]), U = g([]), nt = g(null), N = g(null), V = g(null), rt = g(0), st = g(0), j = !u && !f, vt = z ?? (a === 5 && !k ? xt : void 0), ot = (t) => Number.isInteger(t) ? vt?.[t - 1] : void 0, at = (t) => t <= 0 ? R : ot(t) ?? `${t} out of ${a}`, it = (t) => [ot(t), `${t} of ${a} stars`].filter(Boolean).join(", "), zt = Array.from(
    { length: Math.round(a / l) },
    (t, e) => (e + 1) * l
  ), X = (t, e, { toggle: n = !1, announce: p = !0 } = {}) => {
    if (!j) return;
    let c = F(t);
    n && v && c === i && (c = 0), v || (c = Math.max(l, c)), W !== null && (V.current = W), w(null), gt({
      key: e,
      value: c,
      wave: e - st.current > ne
    }), st.current = e, p && Mt(c === 0 ? "Rating cleared" : it(c)), c !== i && (_t(c), A?.(c));
  }, L = (t) => {
    for (let e = 0; e < a; e += 1) {
      const n = et.current[e]?.getBoundingClientRect();
      if (n) {
        if (e === 0 && t < n.left - n.width / 2)
          return v ? 0 : l;
        if (t <= n.right + 1 || e === a - 1)
          return k && t < n.left + n.width / 2 ? e + 0.5 : e + 1;
      }
    }
    return i;
  }, lt = (t) => t > 0 ? Math.ceil(t) - 1 : null, wt = (t) => {
    if (!j || t.button !== 0) return;
    const e = L(t.clientX), n = t.pointerType !== "mouse";
    if (N.current = { start: e, last: e, scrub: !1, touch: n }, n) {
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
      }
      w(e);
    }
    C(lt(e));
  }, Nt = (t) => {
    if (!j) return;
    const e = L(t.clientX), n = N.current;
    if (n) {
      e !== n.last && (n.last = e, n.scrub = !0), C(lt(e)), (n.touch || n.scrub) && w(e);
      return;
    }
    t.pointerType === "mouse" && V.current !== e && (V.current = null, w(e));
  }, ct = (t, e = !1) => {
    const n = N.current;
    if (N.current = null, C(null), !!n) {
      if (!e && (n.touch || n.scrub)) {
        const p = L(t.clientX);
        rt.current = t.timeStamp + 500, X(p, t.timeStamp, { toggle: !n.scrub }), V.current = n.touch ? null : p, n.scrub && nt.current?.contains(document.activeElement) && U.current[Math.max(0, Math.round(F(p) / l) - 1)]?.focus({ preventScroll: !0 });
      }
      n.touch && w(null);
    }
  }, $t = (t) => {
    N.current?.touch || (N.current = null, V.current = null, C(null), t.pointerType === "mouse" && w(null));
  }, Pt = (t, e) => {
    t.detail > 0 && t.timeStamp < rt.current || X(e, t.timeStamp, { toggle: !0 });
  }, St = (t, e) => {
    let p = {
      ArrowRight: i + l,
      ArrowUp: i + l,
      ArrowLeft: i - l,
      ArrowDown: i - l,
      Home: l,
      End: a
    }[t.key], c = !1;
    if ((t.key === " " || t.key === "Enter") && (p = e), (t.key === "Backspace" || t.key === "Delete") && v && (p = 0, c = !0), /^[1-9]$/.test(t.key) && Number(t.key) <= a && (p = Number(t.key)), p === void 0) return;
    t.preventDefault();
    const B = p === 0 ? 0 : Math.max(l, Math.min(a, p));
    X(B, t.timeStamp, { announce: c }), U.current[Math.max(0, Math.round(B / l) - 1)]?.focus();
  }, At = i > 0 ? i : l, $ = K && K.value === i && i > 0 ? K : null, ut = (t, e) => /* @__PURE__ */ r(
    "button",
    {
      ref: (n) => {
        U.current[Math.round(t / l) - 1] = n;
      },
      type: "button",
      role: "radio",
      className: [s.hit, e ? s.half : ""].filter(Boolean).join(" "),
      "aria-checked": i === t,
      "aria-label": it(t),
      tabIndex: j && t === At ? 0 : -1,
      disabled: f,
      onClick: (n) => Pt(n, t),
      onKeyDown: (n) => St(n, t)
    },
    t
  );
  return /* @__PURE__ */ S(
    "div",
    {
      className: [s.field, s[I], D].filter(Boolean).join(" "),
      "data-disabled": f || void 0,
      children: [
        /* @__PURE__ */ r("span", { id: H, className: s.label, children: o }),
        /* @__PURE__ */ S("div", { className: s.row, children: [
          /* @__PURE__ */ r(
            "div",
            {
              ref: nt,
              className: s.stars,
              role: u ? "img" : "radiogroup",
              "aria-labelledby": u ? void 0 : H,
              "aria-label": u ? `${o}: ${i > 0 ? `${i} out of ${a}` : R}` : void 0,
              "aria-describedby": M && !u ? x : void 0,
              "aria-disabled": f || void 0,
              "data-rated": d > 0 || void 0,
              onPointerDown: wt,
              onPointerMove: Nt,
              onPointerUp: (t) => ct(t),
              onPointerCancel: (t) => ct(t, !0),
              onPointerLeave: $t,
              children: Array.from({ length: a }, (t, e) => {
                const n = Math.max(0, Math.min(1, d - e)), p = y.to > y.from ? e - Math.floor(y.from) : Math.ceil(y.from) - 1 - e, c = $ && e < Math.ceil($.value) && ($.wave || e === Math.ceil($.value) - 1);
                return /* @__PURE__ */ S(
                  "span",
                  {
                    ref: (B) => {
                      et.current[e] = B;
                    },
                    className: s.cell,
                    children: [
                      /* @__PURE__ */ r(
                        se,
                        {
                          fill: n,
                          kept: Math.max(0, Math.min(1, i - e)),
                          delay: Math.max(0, p) * h.stagger.item,
                          soft: d > 0 && n === 0,
                          pressed: yt === e,
                          pop: c ? {
                            key: $.key,
                            delay: $.wave ? e * h.stagger.item : 0
                          } : null,
                          reduced: G
                        }
                      ),
                      !u && k && ut(e + 0.5, !0),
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
                [0, ...zt].map((t) => /* @__PURE__ */ r("span", { className: s.sizer, children: at(t) }, t)),
                /* @__PURE__ */ r(
                  ht,
                  {
                    text: at(d),
                    direction: tt,
                    reduced: G
                  }
                )
              ]
            }
          )
        ] }),
        M && /* @__PURE__ */ r("span", { id: x, className: s.description, children: /* @__PURE__ */ r(
          ht,
          {
            text: M,
            direction: tt,
            reduced: G
          }
        ) }),
        !u && /* @__PURE__ */ r("span", { className: s.srOnly, "aria-live": "polite", children: bt }),
        O && /* @__PURE__ */ r("input", { type: "hidden", name: O, value: i })
      ]
    }
  );
}
export {
  pe as Rating
};
