import "./password-strength.css";
import "./pui-foundation.css";
import { jsxs as v, jsx as t } from "react/jsx-runtime";
import { forwardRef as ge, useId as q, useState as w, useRef as O, useEffect as D, useSyncExternalStore as ve } from "react";
import { useReducedMotion as _e, useMotionValue as ye, animate as be, motion as g, AnimatePresence as k } from "motion/react";
/* empty css                               */
import { m as a } from "./chunks/motion-tokens-CDoU2NWO.js";
const xe = "_field_1l6ao_5", we = "_label_1l6ao_9", ke = "_shell_1l6ao_12", Ne = "_input_1l6ao_15", Le = "_reveal_1l6ao_25", Se = "_errorSlot_1l6ao_30", Me = "_error_1l6ao_30", Re = "_errorText_1l6ao_32", $e = "_meterRow_1l6ao_33", Te = "_meter_1l6ao_33", Pe = "_segment_1l6ao_36", Oe = "_fill_1l6ao_37", Ce = "_word_1l6ao_39", Ie = "_wordText_1l6ao_40", je = "_rules_1l6ao_41", Be = "_rule_1l6ao_41", ze = "_ruleLabel_1l6ao_44", Ae = "_mark_1l6ao_46", Fe = "_markFill_1l6ao_48", Ee = "_tick_1l6ao_49", Ke = "_remaining_1l6ao_50", We = "_remainingText_1l6ao_51", He = "_number_1l6ao_52", Ue = "_place_1l6ao_54", qe = "_digit_1l6ao_55", De = "_srOnly_1l6ao_56", n = {
  field: xe,
  label: we,
  shell: ke,
  input: Ne,
  reveal: Le,
  errorSlot: Se,
  error: Me,
  errorText: Re,
  meterRow: $e,
  meter: Te,
  segment: Pe,
  fill: Oe,
  word: Ce,
  wordText: Ie,
  rules: je,
  rule: Be,
  ruleLabel: ze,
  mark: Ae,
  markFill: Fe,
  tick: Ee,
  remaining: Ke,
  remainingText: We,
  number: He,
  place: Ue,
  digit: qe,
  srOnly: De
}, C = {
  levels: {
    tooShort: "Too short",
    weak: "Weak",
    fair: "Fair",
    good: "Good",
    strong: "Strong"
  },
  showPassword: "Show password",
  meterLabel: "Password strength",
  noPassword: "No password yet",
  rulesLabel: "Password requirements",
  ruleMet: ", met",
  ruleNotMet: ", not met",
  remainingPrefix: "",
  remainingSuffix: "more",
  summary: ({ label: e, met: o, total: i }) => `Strength: ${e}. ${o} of ${i} requirements met.`
}, G = (e) => Array.from(e).length, Ge = {
  length: (e) => `At least ${e} characters`,
  case: "Upper and lowercase letters",
  number: "At least one number",
  symbol: "At least one symbol"
};
function Ve({
  minLength: e = 12,
  labels: o,
  countCharacters: i = G
} = {}) {
  const c = { ...Ge, ...o };
  return [
    {
      id: "length",
      label: c.length(e),
      test: (r) => i(r) >= e,
      remaining: (r) => Math.max(0, e - i(r))
    },
    {
      id: "case",
      label: c.case,
      test: (r) => new RegExp("\\p{Ll}", "u").test(r) && new RegExp("\\p{Lu}", "u").test(r)
    },
    {
      id: "number",
      label: c.number,
      test: (r) => new RegExp("\\p{N}", "u").test(r)
    },
    {
      id: "symbol",
      label: c.symbol,
      test: (r) => /[^\p{L}\p{N}\s]/u.test(r)
    }
  ];
}
const V = Ve();
function U(e, o = V, {
  shortLength: i = 8,
  levels: c,
  countCharacters: r = G
} = {}) {
  if (!e) return { level: 0, label: "", met: [] };
  const h = { ...C.levels, ...c }, u = o.filter((_) => _.test(e)).map((_) => _.id);
  if (r(e) < i)
    return { level: 1, label: h.tooShort, met: u, short: !0 };
  const m = Math.min(
    4,
    Math.max(1, Math.round(u.length / Math.max(o.length, 1) * 4))
  );
  return {
    level: m,
    label: [h.weak, h.fair, h.good, h.strong][m - 1] ?? h.weak,
    met: u
  };
}
const Z = [...a.ease.enter], $ = [...a.ease.standard], Ze = () => () => {
}, Je = () => ve(
  Ze,
  () => !0,
  () => !1
), I = {
  enter: (e) => ({
    opacity: 0,
    y: `${0.3 * e}em`,
    filter: `blur(${a.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: a.duration.standard, ease: Z }
  },
  exit: (e) => ({
    opacity: 0,
    y: `${-0.3 * e}em`,
    filter: `blur(${a.blur.subtle}px)`,
    transition: { duration: a.duration.fast, ease: $ }
  })
}, R = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: a.duration.fast } },
  exit: { opacity: 0, transition: { duration: a.duration.instant } }
}, Qe = {
  enter: (e) => ({
    opacity: 0,
    y: `${0.45 * e}em`,
    filter: `blur(${a.blur.subtle}px)`
  }),
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: {
      y: a.spring.snappy,
      opacity: { duration: a.duration.fast },
      filter: { duration: a.duration.fast }
    }
  },
  exit: (e) => ({
    opacity: 0,
    y: `${-0.45 * e}em`,
    filter: `blur(${a.blur.subtle}px)`,
    transition: { duration: a.duration.fast, ease: $ }
  })
};
function Xe({
  value: e,
  reduced: o
}) {
  const [i, c] = w({ value: e, direction: 1 });
  i.value !== e && c({ value: e, direction: e > i.value ? 1 : -1 });
  const r = String(e).split("");
  return /* @__PURE__ */ t("span", { className: n.number, children: /* @__PURE__ */ t(k, { initial: !1, custom: i.direction, children: r.map((h, u) => /* @__PURE__ */ t(
    g.span,
    {
      className: n.place,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: o ? { duration: 0 } : {
        width: a.spring.morph,
        opacity: { duration: a.duration.fast }
      },
      children: /* @__PURE__ */ t(
        k,
        {
          mode: "popLayout",
          initial: !1,
          custom: i.direction,
          children: /* @__PURE__ */ t(
            g.span,
            {
              className: n.digit,
              custom: i.direction,
              variants: o ? R : Qe,
              initial: "enter",
              animate: "center",
              exit: "exit",
              children: h
            },
            h
          )
        }
      )
    },
    r.length - 1 - u
  )) }) });
}
function Ye({
  slashed: e,
  reduced: o
}) {
  const i = `eye-${q().replace(/[^a-zA-Z0-9_-]/g, "")}`, c = { pathLength: e ? 1 : 0, opacity: e ? 1 : 0 }, r = o ? { duration: 0 } : {
    pathLength: {
      duration: a.duration.standard,
      ease: $
    },
    opacity: { duration: a.duration.instant }
  };
  return /* @__PURE__ */ v(
    "svg",
    {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.75,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ v(
          "mask",
          {
            id: i,
            maskUnits: "userSpaceOnUse",
            x: "0",
            y: "0",
            width: "24",
            height: "24",
            children: [
              /* @__PURE__ */ t("rect", { width: "24", height: "24", fill: "white", stroke: "none" }),
              /* @__PURE__ */ t(
                g.path,
                {
                  d: "M3 3l18 18",
                  stroke: "black",
                  strokeWidth: 5,
                  initial: !1,
                  animate: c,
                  transition: r
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ v("g", { mask: `url(#${i})`, children: [
          /* @__PURE__ */ t("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
          /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "3" })
        ] }),
        /* @__PURE__ */ t(
          g.path,
          {
            d: "M3 3l18 18",
            initial: !1,
            animate: c,
            transition: r
          }
        )
      ]
    }
  );
}
function et({
  met: e,
  delay: o,
  reduced: i
}) {
  return /* @__PURE__ */ v("span", { className: n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t(
      g.span,
      {
        className: n.markFill,
        initial: !1,
        animate: { scale: e ? 1 : 0.7, opacity: e ? 1 : 0 },
        transition: i ? { duration: 0 } : {
          scale: { ...a.spring.snappy, delay: o },
          opacity: {
            duration: e ? a.duration.fast : a.duration.instant,
            delay: o
          }
        }
      }
    ),
    /* @__PURE__ */ t(
      "svg",
      {
        className: n.tick,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.75,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /* @__PURE__ */ t(
          g.path,
          {
            d: "M4.75 8.25 7 10.5l4.25-4.75",
            initial: !1,
            animate: { pathLength: e ? 1 : 0, opacity: e ? 1 : 0 },
            transition: i ? { duration: 0 } : e ? {
              pathLength: {
                duration: a.duration.standard,
                ease: Z,
                delay: o + 0.06
              },
              opacity: { duration: 0.05, delay: o + 0.06 }
            } : {
              pathLength: {
                duration: a.duration.fast,
                ease: $
              },
              opacity: {
                duration: a.duration.fast,
                delay: 0.06
              }
            }
          }
        )
      }
    )
  ] });
}
function tt({
  id: e,
  text: o,
  reduced: i
}) {
  const c = O(null), [r, h] = w("auto");
  return D(() => {
    const u = c.current;
    if (!u || typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(([_]) => {
      _ && h(_.borderBoxSize?.[0]?.blockSize ?? u.offsetHeight);
    });
    return m.observe(u), () => m.disconnect();
  }, []), /* @__PURE__ */ t(
    g.span,
    {
      className: n.errorSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: r, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: i ? { duration: 0 } : {
          height: a.spring.smooth,
          opacity: { duration: a.duration.instant }
        }
      },
      transition: i ? { duration: 0 } : {
        height: a.spring.smooth,
        opacity: { duration: a.duration.fast }
      },
      children: /* @__PURE__ */ t("span", { ref: c, id: e, className: n.error, children: /* @__PURE__ */ t(k, { mode: "popLayout", initial: !1, custom: 1, children: /* @__PURE__ */ t(
        g.span,
        {
          className: n.errorText,
          custom: 1,
          variants: i ? R : I,
          initial: "enter",
          animate: "center",
          exit: "exit",
          children: o
        },
        o
      ) }) })
    }
  );
}
const at = ge(function({
  label: o,
  value: i,
  defaultValue: c = "",
  onValueChange: r,
  onChange: h,
  rules: u = V,
  error: m,
  revealed: _,
  onRevealedChange: J,
  messages: j,
  shortLength: Q,
  countCharacters: X,
  id: Y,
  className: ee,
  ...T
}, te) {
  const p = {
    ...C,
    ...j,
    levels: {
      ...C.levels,
      ...j?.levels
    }
  }, B = {
    shortLength: Q,
    levels: p.levels,
    countCharacters: X
  }, ae = q(), N = Y ?? ae, z = `${N}-rules`, A = `${N}-error`, ne = Je(), ie = _e(), y = ne && !!ie, [re, oe] = w(c), S = i ?? re, [se, le] = w(!1), b = _ ?? se, l = U(S, u, B), F = new Set(l.met), x = l.short ? 0.5 : l.level, L = l.met.join(" "), [d, ce] = w({
    rank: x,
    level: l.level,
    previousLevel: l.level,
    direction: 1,
    metKey: L,
    previousMet: L
  });
  (d.rank !== x || d.metKey !== L) && ce({
    rank: x,
    level: l.level,
    previousLevel: d.rank !== x ? d.level : d.previousLevel,
    direction: d.rank === x ? d.direction : x > d.rank ? 1 : -1,
    metKey: L,
    previousMet: d.metKey !== L ? d.metKey : d.previousMet
  });
  const de = new Set(d.previousMet.split(" ").filter(Boolean)), ue = u.filter((s) => F.has(s.id) !== de.has(s.id)).map((s) => s.id), [E, me] = w({ revealed: b, changed: !1 });
  E.revealed !== b && me({ revealed: b, changed: !0 });
  const P = ye(0), K = O(null), W = O(m);
  D(() => {
    const s = W.current;
    W.current = m, !(!m || m === s || y) && (K.current?.stop(), K.current = be(P, 0, {
      type: "spring",
      velocity: -240,
      stiffness: 900,
      damping: 57,
      restDelta: 0.1
    }));
  }, [m, y, P]);
  function he() {
    _ === void 0 && le(!b), J?.(!b);
  }
  const pe = l.level ? p.summary({
    label: l.label,
    met: l.met.length,
    total: u.length
  }) : "", fe = [
    T["aria-describedby"],
    m ? A : void 0,
    z
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v("div", { className: n.field, "data-level": l.level, children: [
    /* @__PURE__ */ t("label", { className: n.label, htmlFor: N, children: o }),
    /* @__PURE__ */ v(g.div, { className: n.shell, style: { x: P }, children: [
      /* @__PURE__ */ t(
        "input",
        {
          autoComplete: "new-password",
          autoCapitalize: "off",
          autoCorrect: "off",
          spellCheck: !1,
          ...T,
          ref: te,
          id: N,
          type: b ? "text" : "password",
          value: S,
          onChange: (s) => {
            const f = s.target.value;
            i === void 0 && oe(f), h?.(s), r?.(f, U(f, u, B));
          },
          "aria-invalid": m ? !0 : T["aria-invalid"],
          "aria-describedby": fe,
          "data-reveal": E.changed ? b ? "shown" : "hidden" : void 0,
          className: [n.input, ee].filter(Boolean).join(" ")
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: n.reveal,
          onClick: he,
          "aria-label": p.showPassword,
          "aria-pressed": b,
          "aria-controls": N,
          children: /* @__PURE__ */ t(Ye, { slashed: b, reduced: y })
        }
      )
    ] }),
    /* @__PURE__ */ t(k, { initial: !1, children: m ? /* @__PURE__ */ t(tt, { id: A, text: m, reduced: y }, "error") : null }),
    /* @__PURE__ */ v("div", { className: n.meterRow, children: [
      /* @__PURE__ */ t(
        "div",
        {
          className: n.meter,
          role: "meter",
          "aria-label": p.meterLabel,
          "aria-valuemin": 0,
          "aria-valuemax": 4,
          "aria-valuenow": l.level,
          "aria-valuetext": l.level ? l.label : p.noPassword,
          children: [0, 1, 2, 3].map((s) => {
            const f = s < l.level, M = f ? s - d.previousLevel : d.previousLevel - 1 - s;
            return /* @__PURE__ */ t("span", { className: n.segment, children: /* @__PURE__ */ t(
              g.span,
              {
                className: n.fill,
                initial: !1,
                animate: { x: f ? "0%" : "-101%" },
                transition: y ? { duration: 0 } : {
                  ...a.spring.smooth,
                  delay: Math.max(0, M) * (f ? 0.05 : 0.03)
                }
              }
            ) }, s);
          })
        }
      ),
      /* @__PURE__ */ t("span", { className: n.word, "aria-hidden": "true", children: /* @__PURE__ */ t(
        k,
        {
          mode: "popLayout",
          initial: !1,
          custom: d.direction,
          children: l.level ? /* @__PURE__ */ t(
            g.span,
            {
              className: n.wordText,
              custom: d.direction,
              variants: y ? R : I,
              initial: "enter",
              animate: "center",
              exit: "exit",
              children: l.label
            },
            l.label
          ) : null
        }
      ) })
    ] }),
    /* @__PURE__ */ t(
      "ul",
      {
        id: z,
        className: n.rules,
        "aria-label": p.rulesLabel,
        children: u.map((s) => {
          const f = F.has(s.id), M = S && !f ? s.remaining?.(S) ?? 0 : 0, H = ue.indexOf(s.id);
          return /* @__PURE__ */ v(
            "li",
            {
              className: n.rule,
              "data-met": f || void 0,
              children: [
                /* @__PURE__ */ t(
                  et,
                  {
                    met: f,
                    delay: H > 0 ? H * 0.05 : 0,
                    reduced: y
                  }
                ),
                /* @__PURE__ */ v("span", { className: n.ruleLabel, children: [
                  s.label,
                  /* @__PURE__ */ t("span", { className: n.srOnly, children: f ? p.ruleMet : p.ruleNotMet })
                ] }),
                /* @__PURE__ */ t("span", { className: n.remaining, "aria-hidden": "true", children: /* @__PURE__ */ t(k, { mode: "popLayout", initial: !1, custom: 1, children: M > 0 ? /* @__PURE__ */ v(
                  g.span,
                  {
                    className: n.remainingText,
                    custom: 1,
                    variants: y ? R : I,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: [
                      p.remainingPrefix ? `${p.remainingPrefix} ` : null,
                      /* @__PURE__ */ t(Xe, { value: M, reduced: y }),
                      p.remainingSuffix ? ` ${p.remainingSuffix}` : null
                    ]
                  },
                  "remaining"
                ) : null }) })
              ]
            },
            s.id
          );
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: n.srOnly, role: "status", children: pe })
  ] });
});
at.displayName = "PasswordStrength";
export {
  at as PasswordStrength,
  G as countCodePoints,
  Ve as createPasswordRules,
  at as default,
  V as defaultPasswordRules,
  C as defaultPasswordStrengthMessages,
  U as estimateStrength
};
