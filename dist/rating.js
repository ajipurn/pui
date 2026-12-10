import "./rating.css";
import { jsxs as A, jsx as r } from "react/jsx-runtime";
import { useId as It, useState as S, useRef as g, useEffect as L } from "react";
import { Star as q } from "lucide-react";
import { useReducedMotion as Dt, useMotionValue as J, useTransform as pt, animate as Q, motion as T, AnimatePresence as Rt } from "motion/react";
import { m } from "./chunks/pui-foundation-BrmobllZ.js";
const Vt = "_field_84x61_3", Tt = "_label_84x61_4", Ct = "_row_84x61_5", jt = "_stars_84x61_7", zt = "_sm_84x61_8", Bt = "_lg_84x61_9", Et = "_cell_84x61_10", Gt = "_hit_84x61_12", Ft = "_half_84x61_14", Wt = "_lift_84x61_17", Kt = "_pop_84x61_17", Ut = "_base_84x61_18", Xt = "_kept_84x61_18", Lt = "_fill_84x61_18", qt = "_value_84x61_26", Jt = "_sizer_84x61_29", Qt = "_description_84x61_30", Yt = "_roll_84x61_31", Zt = "_word_84x61_32", Ot = "_srOnly_84x61_33", s = {
  field: Vt,
  label: Tt,
  row: Ct,
  stars: jt,
  sm: zt,
  lg: Bt,
  cell: Et,
  hit: Gt,
  half: Ft,
  lift: Wt,
  pop: Kt,
  base: Ut,
  kept: Xt,
  fill: Lt,
  value: qt,
  sizer: Jt,
  description: Qt,
  roll: Yt,
  word: Zt,
  srOnly: Ot
}, Ht = ["Poor", "Fair", "Good", "Great", "Excellent"], ft = 2 * Math.PI / (m.spring.snappy.visualDuration * 1.2), te = {
  type: "spring",
  stiffness: ft ** 2,
  damping: 2 * (1 - m.spring.snappy.bounce) * ft,
  mass: 1
}, ee = 9, ne = 260, Y = { duration: 0 }, re = {
  enter: (o) => ({
    opacity: 0,
    y: `${o * 0.3}em`,
    filter: `blur(${m.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: m.duration.standard,
      ease: [...m.ease.enter]
    }
  },
  exit: (o) => ({
    opacity: 0,
    y: `${o * -0.25}em`,
    filter: `blur(${m.blur.subtle}px)`,
    transition: {
      duration: m.duration.instant,
      ease: [...m.ease.standard]
    }
  })
};
function mt({
  text: o,
  direction: d,
  reduced: b
}) {
  const x = o.split(/(\s+)/);
  return /* @__PURE__ */ A("span", { className: s.roll, children: [
    /* @__PURE__ */ r("span", { className: s.srOnly, children: o }),
    /* @__PURE__ */ r("span", { "aria-hidden": "true", children: /* @__PURE__ */ r(Rt, { mode: "popLayout", initial: !1, custom: d, children: x.map((a, u) => /* @__PURE__ */ r(
      T.span,
      {
        className: s.word,
        custom: d,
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
const dt = (o) => `inset(0 ${Math.min(100, Math.max(0, (1 - o) * 100))}% 0 0)`;
function se({
  fill: o,
  kept: d,
  delay: b,
  soft: x,
  pressed: a,
  pop: u,
  reduced: f
}) {
  const M = J(o), I = J(d), D = J(1), k = pt(M, dt), v = pt(I, dt), _ = g({ fill: o, kept: d, pop: u?.key });
  L(() => {
    _.current.fill !== o && (_.current.fill = o, Q(
      M,
      o,
      f ? Y : { ...m.spring.snappy, delay: b }
    ));
  }, [o, b, f, M]), L(() => {
    _.current.kept !== d && (_.current.kept = d, Q(I, d, f ? Y : m.spring.smooth));
  }, [d, f, I]);
  const w = u?.key, R = u?.delay ?? 0;
  return L(() => {
    w === void 0 || _.current.pop === w || (_.current.pop = w, f || Q(D, 1, {
      ...te,
      velocity: ee,
      delay: R
    }));
  }, [w, R, f, D]), /* @__PURE__ */ r(
    T.span,
    {
      className: s.lift,
      initial: !1,
      animate: { scale: a && !f ? 0.86 : x ? 0.9 : 1 },
      transition: f ? Y : m.spring.snappy,
      "aria-hidden": "true",
      children: /* @__PURE__ */ A(T.span, { className: s.pop, style: { scale: D }, children: [
        /* @__PURE__ */ r("span", { className: s.base, children: /* @__PURE__ */ r(q, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ r(T.span, { className: s.kept, style: { clipPath: v }, children: /* @__PURE__ */ r(q, { strokeWidth: 1.75 }) }),
        /* @__PURE__ */ r(T.span, { className: s.fill, style: { clipPath: k }, children: /* @__PURE__ */ r(q, { strokeWidth: 1.75 }) })
      ] })
    }
  );
}
function ue({
  label: o,
  value: d,
  defaultValue: b = 0,
  onChange: x,
  max: a = 5,
  readOnly: u = !1,
  disabled: f = !1,
  description: M,
  size: I = "md",
  className: D,
  allowHalf: k = !1,
  allowClear: v = !0,
  showValue: _ = !0,
  valueLabels: w,
  emptyLabel: R = "Not rated",
  name: Z
}) {
  const B = It(), O = `${B}-label`, H = `${B}-description`, E = Dt() ?? !1, l = k ? 0.5 : 1, G = (t) => Math.max(0, Math.min(a, Math.round(t / l) * l)), [ht, _t] = S(b), [F, N] = S(null), [yt, C] = S(null), [W, gt] = S(null), [bt, Mt] = S(""), i = G(d ?? ht), h = F ?? i, [y, kt] = S({ from: h, to: h });
  y.to !== h && kt({ from: y.to, to: h });
  const tt = y.to >= y.from ? 1 : -1, et = g([]), K = g([]), nt = g(null), $ = g(null), V = g(null), rt = g(0), st = g(0), j = !u && !f, vt = w ?? (a === 5 && !k ? Ht : void 0), ot = (t) => Number.isInteger(t) ? vt?.[t - 1] : void 0, at = (t) => t <= 0 ? R : ot(t) ?? `${t} out of ${a}`, it = (t) => [ot(t), `${t} of ${a} stars`].filter(Boolean).join(", "), wt = Array.from(
    { length: Math.round(a / l) },
    (t, e) => (e + 1) * l
  ), U = (t, e, { toggle: n = !1, announce: p = !0 } = {}) => {
    if (!j) return;
    let c = G(t);
    n && v && c === i && (c = 0), v || (c = Math.max(l, c)), F !== null && (V.current = F), N(null), gt({
      key: e,
      value: c,
      wave: e - st.current > ne
    }), st.current = e, p && Mt(c === 0 ? "Rating cleared" : it(c)), c !== i && (_t(c), x?.(c));
  }, X = (t) => {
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
  }, lt = (t) => t > 0 ? Math.ceil(t) - 1 : null, Nt = (t) => {
    if (!j || t.button !== 0) return;
    const e = X(t.clientX), n = t.pointerType !== "mouse";
    if ($.current = { start: e, last: e, scrub: !1, touch: n }, n) {
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
      }
      N(e);
    }
    C(lt(e));
  }, $t = (t) => {
    if (!j) return;
    const e = X(t.clientX), n = $.current;
    if (n) {
      e !== n.last && (n.last = e, n.scrub = !0), C(lt(e)), (n.touch || n.scrub) && N(e);
      return;
    }
    t.pointerType === "mouse" && V.current !== e && (V.current = null, N(e));
  }, ct = (t, e = !1) => {
    const n = $.current;
    if ($.current = null, C(null), !!n) {
      if (!e && (n.touch || n.scrub)) {
        const p = X(t.clientX);
        rt.current = t.timeStamp + 500, U(p, t.timeStamp, { toggle: !n.scrub }), V.current = n.touch ? null : p, n.scrub && nt.current?.contains(document.activeElement) && K.current[Math.max(0, Math.round(G(p) / l) - 1)]?.focus({ preventScroll: !0 });
      }
      n.touch && N(null);
    }
  }, Pt = (t) => {
    $.current?.touch || ($.current = null, V.current = null, C(null), t.pointerType === "mouse" && N(null));
  }, St = (t, e) => {
    t.detail > 0 && t.timeStamp < rt.current || U(e, t.timeStamp, { toggle: !0 });
  }, At = (t, e) => {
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
    const z = p === 0 ? 0 : Math.max(l, Math.min(a, p));
    U(z, t.timeStamp, { announce: c }), K.current[Math.max(0, Math.round(z / l) - 1)]?.focus();
  }, xt = i > 0 ? i : l, P = W && W.value === i && i > 0 ? W : null, ut = (t, e) => /* @__PURE__ */ r(
    "button",
    {
      ref: (n) => {
        K.current[Math.round(t / l) - 1] = n;
      },
      type: "button",
      role: "radio",
      className: [s.hit, e ? s.half : ""].filter(Boolean).join(" "),
      "aria-checked": i === t,
      "aria-label": it(t),
      tabIndex: j && t === xt ? 0 : -1,
      disabled: f,
      onClick: (n) => St(n, t),
      onKeyDown: (n) => At(n, t)
    },
    t
  );
  return /* @__PURE__ */ A(
    "div",
    {
      className: [s.field, s[I], D].filter(Boolean).join(" "),
      "data-disabled": f || void 0,
      children: [
        /* @__PURE__ */ r("span", { id: O, className: s.label, children: o }),
        /* @__PURE__ */ A("div", { className: s.row, children: [
          /* @__PURE__ */ r(
            "div",
            {
              ref: nt,
              className: s.stars,
              role: u ? "img" : "radiogroup",
              "aria-labelledby": u ? void 0 : O,
              "aria-label": u ? `${o}: ${i > 0 ? `${i} out of ${a}` : R}` : void 0,
              "aria-describedby": M && !u ? H : void 0,
              "aria-disabled": f || void 0,
              "data-rated": h > 0 || void 0,
              onPointerDown: Nt,
              onPointerMove: $t,
              onPointerUp: (t) => ct(t),
              onPointerCancel: (t) => ct(t, !0),
              onPointerLeave: Pt,
              children: Array.from({ length: a }, (t, e) => {
                const n = Math.max(0, Math.min(1, h - e)), p = y.to > y.from ? e - Math.floor(y.from) : Math.ceil(y.from) - 1 - e, c = P && e < Math.ceil(P.value) && (P.wave || e === Math.ceil(P.value) - 1);
                return /* @__PURE__ */ A(
                  "span",
                  {
                    ref: (z) => {
                      et.current[e] = z;
                    },
                    className: s.cell,
                    children: [
                      /* @__PURE__ */ r(
                        se,
                        {
                          fill: n,
                          kept: Math.max(0, Math.min(1, i - e)),
                          delay: Math.max(0, p) * m.stagger.item,
                          soft: h > 0 && n === 0,
                          pressed: yt === e,
                          pop: c ? {
                            key: P.key,
                            delay: P.wave ? e * m.stagger.item : 0
                          } : null,
                          reduced: E
                        }
                      ),
                      !u && k && ut(e + 0.5, !0),
                      !u && ut(e + 1, !1)
                    ]
                  },
                  `${B}-${e}`
                );
              })
            }
          ),
          _ && /* @__PURE__ */ A(
            "span",
            {
              className: s.value,
              "aria-hidden": "true",
              "data-empty": h === 0 || void 0,
              children: [
                [0, ...wt].map((t) => /* @__PURE__ */ r("span", { className: s.sizer, children: at(t) }, t)),
                /* @__PURE__ */ r(
                  mt,
                  {
                    text: at(h),
                    direction: tt,
                    reduced: E
                  }
                )
              ]
            }
          )
        ] }),
        M && /* @__PURE__ */ r("span", { id: H, className: s.description, children: /* @__PURE__ */ r(
          mt,
          {
            text: M,
            direction: tt,
            reduced: E
          }
        ) }),
        !u && /* @__PURE__ */ r("span", { className: s.srOnly, "aria-live": "polite", children: bt }),
        Z && /* @__PURE__ */ r("input", { type: "hidden", name: Z, value: i })
      ]
    }
  );
}
export {
  ue as Rating
};
