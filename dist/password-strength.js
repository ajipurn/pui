import "./password-strength.css";
import { jsxs as g, jsx as t } from "react/jsx-runtime";
import { forwardRef as ye, useId as q, useState as w, useRef as O, useEffect as D, useSyncExternalStore as ge } from "react";
import { useReducedMotion as ve, useMotionValue as _e, animate as be, motion as y, AnimatePresence as k } from "motion/react";
import { m as a } from "./chunks/pui-foundation-BrmobllZ.js";
const xe = "_field_5cyu0_4", we = "_label_5cyu0_8", ke = "_shell_5cyu0_10", Ne = "_input_5cyu0_13", Le = "_reveal_5cyu0_23", Se = "_errorSlot_5cyu0_28", Me = "_error_5cyu0_28", Re = "_errorText_5cyu0_30", $e = "_meterRow_5cyu0_31", Te = "_meter_5cyu0_31", Pe = "_segment_5cyu0_34", Oe = "_fill_5cyu0_35", Ce = "_word_5cyu0_37", Ie = "_wordText_5cyu0_38", je = "_rules_5cyu0_39", Be = "_rule_5cyu0_39", ze = "_ruleLabel_5cyu0_42", Ae = "_mark_5cyu0_44", Fe = "_markFill_5cyu0_46", Ee = "_tick_5cyu0_47", Ke = "_remaining_5cyu0_48", We = "_remainingText_5cyu0_49", He = "_number_5cyu0_50", Ue = "_place_5cyu0_52", qe = "_digit_5cyu0_53", De = "_srOnly_5cyu0_54", n = {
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
  summary: ({ label: e, met: s, total: i }) => `Strength: ${e}. ${s} of ${i} requirements met.`
}, G = (e) => Array.from(e).length, Ge = {
  length: (e) => `At least ${e} characters`,
  case: "Upper and lowercase letters",
  number: "At least one number",
  symbol: "At least one symbol"
};
function Ve({
  minLength: e = 12,
  labels: s,
  countCharacters: i = G
} = {}) {
  const c = { ...Ge, ...s };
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
function U(e, s = V, {
  shortLength: i = 8,
  levels: c,
  countCharacters: r = G
} = {}) {
  if (!e) return { level: 0, label: "", met: [] };
  const h = { ...C.levels, ...c }, u = s.filter((v) => v.test(e)).map((v) => v.id);
  if (r(e) < i)
    return { level: 1, label: h.tooShort, met: u, short: !0 };
  const m = Math.min(
    4,
    Math.max(1, Math.round(u.length / Math.max(s.length, 1) * 4))
  );
  return {
    level: m,
    label: [h.weak, h.fair, h.good, h.strong][m - 1] ?? h.weak,
    met: u
  };
}
const Z = [...a.ease.enter], $ = [...a.ease.standard], Ze = () => () => {
}, Je = () => ge(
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
  reduced: s
}) {
  const [i, c] = w({ value: e, direction: 1 });
  i.value !== e && c({ value: e, direction: e > i.value ? 1 : -1 });
  const r = String(e).split("");
  return /* @__PURE__ */ t("span", { className: n.number, children: /* @__PURE__ */ t(k, { initial: !1, custom: i.direction, children: r.map((h, u) => /* @__PURE__ */ t(
    y.span,
    {
      className: n.place,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: s ? { duration: 0 } : {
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
            y.span,
            {
              className: n.digit,
              custom: i.direction,
              variants: s ? R : Qe,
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
  reduced: s
}) {
  const i = `eye-${q().replace(/[^a-zA-Z0-9_-]/g, "")}`, c = { pathLength: e ? 1 : 0, opacity: e ? 1 : 0 }, r = s ? { duration: 0 } : {
    pathLength: {
      duration: a.duration.standard,
      ease: $
    },
    opacity: { duration: a.duration.instant }
  };
  return /* @__PURE__ */ g(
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
        /* @__PURE__ */ g(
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
                y.path,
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
        /* @__PURE__ */ g("g", { mask: `url(#${i})`, children: [
          /* @__PURE__ */ t("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
          /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "3" })
        ] }),
        /* @__PURE__ */ t(
          y.path,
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
  delay: s,
  reduced: i
}) {
  return /* @__PURE__ */ g("span", { className: n.mark, "aria-hidden": "true", children: [
    /* @__PURE__ */ t(
      y.span,
      {
        className: n.markFill,
        initial: !1,
        animate: { scale: e ? 1 : 0.7, opacity: e ? 1 : 0 },
        transition: i ? { duration: 0 } : {
          scale: { ...a.spring.snappy, delay: s },
          opacity: {
            duration: e ? a.duration.fast : a.duration.instant,
            delay: s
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
          y.path,
          {
            d: "M4.75 8.25 7 10.5l4.25-4.75",
            initial: !1,
            animate: { pathLength: e ? 1 : 0, opacity: e ? 1 : 0 },
            transition: i ? { duration: 0 } : e ? {
              pathLength: {
                duration: a.duration.standard,
                ease: Z,
                delay: s + 0.06
              },
              opacity: { duration: 0.05, delay: s + 0.06 }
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
  text: s,
  reduced: i
}) {
  const c = O(null), [r, h] = w("auto");
  return D(() => {
    const u = c.current;
    if (!u || typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(([v]) => {
      v && h(v.borderBoxSize?.[0]?.blockSize ?? u.offsetHeight);
    });
    return m.observe(u), () => m.disconnect();
  }, []), /* @__PURE__ */ t(
    y.span,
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
        y.span,
        {
          className: n.errorText,
          custom: 1,
          variants: i ? R : I,
          initial: "enter",
          animate: "center",
          exit: "exit",
          children: s
        },
        s
      ) }) })
    }
  );
}
const at = ye(function({
  label: s,
  value: i,
  defaultValue: c = "",
  onValueChange: r,
  onChange: h,
  rules: u = V,
  error: m,
  revealed: v,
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
  }, ae = q(), N = Y ?? ae, z = `${N}-rules`, A = `${N}-error`, ne = Je(), ie = ve(), _ = ne && !!ie, [re, se] = w(c), S = i ?? re, [oe, le] = w(!1), b = v ?? oe, l = U(S, u, B), F = new Set(l.met), x = l.short ? 0.5 : l.level, L = l.met.join(" "), [d, ce] = w({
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
  const de = new Set(d.previousMet.split(" ").filter(Boolean)), ue = u.filter((o) => F.has(o.id) !== de.has(o.id)).map((o) => o.id), [E, me] = w({ revealed: b, changed: !1 });
  E.revealed !== b && me({ revealed: b, changed: !0 });
  const P = _e(0), K = O(null), W = O(m);
  D(() => {
    const o = W.current;
    W.current = m, !(!m || m === o || _) && (K.current?.stop(), K.current = be(P, 0, {
      type: "spring",
      velocity: -240,
      stiffness: 900,
      damping: 57,
      restDelta: 0.1
    }));
  }, [m, _, P]);
  function he() {
    v === void 0 && le(!b), J?.(!b);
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
  return /* @__PURE__ */ g("div", { className: n.field, "data-level": l.level, children: [
    /* @__PURE__ */ t("label", { className: n.label, htmlFor: N, children: s }),
    /* @__PURE__ */ g(y.div, { className: n.shell, style: { x: P }, children: [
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
          onChange: (o) => {
            const f = o.target.value;
            i === void 0 && se(f), h?.(o), r?.(f, U(f, u, B));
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
          children: /* @__PURE__ */ t(Ye, { slashed: b, reduced: _ })
        }
      )
    ] }),
    /* @__PURE__ */ t(k, { initial: !1, children: m ? /* @__PURE__ */ t(tt, { id: A, text: m, reduced: _ }, "error") : null }),
    /* @__PURE__ */ g("div", { className: n.meterRow, children: [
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
          children: [0, 1, 2, 3].map((o) => {
            const f = o < l.level, M = f ? o - d.previousLevel : d.previousLevel - 1 - o;
            return /* @__PURE__ */ t("span", { className: n.segment, children: /* @__PURE__ */ t(
              y.span,
              {
                className: n.fill,
                initial: !1,
                animate: { x: f ? "0%" : "-101%" },
                transition: _ ? { duration: 0 } : {
                  ...a.spring.smooth,
                  delay: Math.max(0, M) * (f ? 0.05 : 0.03)
                }
              }
            ) }, o);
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
            y.span,
            {
              className: n.wordText,
              custom: d.direction,
              variants: _ ? R : I,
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
        children: u.map((o) => {
          const f = F.has(o.id), M = S && !f ? o.remaining?.(S) ?? 0 : 0, H = ue.indexOf(o.id);
          return /* @__PURE__ */ g(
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
                    reduced: _
                  }
                ),
                /* @__PURE__ */ g("span", { className: n.ruleLabel, children: [
                  o.label,
                  /* @__PURE__ */ t("span", { className: n.srOnly, children: f ? p.ruleMet : p.ruleNotMet })
                ] }),
                /* @__PURE__ */ t("span", { className: n.remaining, "aria-hidden": "true", children: /* @__PURE__ */ t(k, { mode: "popLayout", initial: !1, custom: 1, children: M > 0 ? /* @__PURE__ */ g(
                  y.span,
                  {
                    className: n.remainingText,
                    custom: 1,
                    variants: _ ? R : I,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: [
                      p.remainingPrefix ? `${p.remainingPrefix} ` : null,
                      /* @__PURE__ */ t(Xe, { value: M, reduced: _ }),
                      p.remainingSuffix ? ` ${p.remainingSuffix}` : null
                    ]
                  },
                  "remaining"
                ) : null }) })
              ]
            },
            o.id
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
