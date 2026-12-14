import "./password-strength.css";
import "./pui-foundation.css";
import { jsxs as v, jsx as t } from "react/jsx-runtime";
import { inputHints as ge } from "@ui-sdk/core";
import { forwardRef as ve, useId as U, useState as w, useRef as P, useEffect as D, useSyncExternalStore as _e } from "react";
import { u as ye } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as be, animate as xe, motion as g, AnimatePresence as k } from "motion/react";
import { buttonClass as we } from "./button.js";
import { m as a } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const ke = "_field_q813l_5", Ne = "_label_q813l_9", qe = "_shell_q813l_12", Le = "_input_q813l_26", Se = "_reveal_q813l_41", Me = "_errorSlot_q813l_46", Re = "_error_q813l_46", $e = "_errorText_q813l_48", Te = "_meterRow_q813l_49", Pe = "_meter_q813l_49", Oe = "_segment_q813l_52", Ce = "_fill_q813l_60", Ie = "_word_q813l_62", je = "_wordText_q813l_63", ze = "_rules_q813l_64", Be = "_rule_q813l_64", Ae = "_ruleLabel_q813l_67", Fe = "_mark_q813l_69", Ee = "_markFill_q813l_83", He = "_tick_q813l_84", Ke = "_remaining_q813l_85", We = "_remainingText_q813l_86", Ue = "_number_q813l_87", De = "_place_q813l_89", Ge = "_digit_q813l_90", Ve = "_srOnly_q813l_91", n = {
  field: ke,
  label: Ne,
  shell: qe,
  input: Le,
  reveal: Se,
  errorSlot: Me,
  error: Re,
  errorText: $e,
  meterRow: Te,
  meter: Pe,
  segment: Oe,
  fill: Ce,
  word: Ie,
  wordText: je,
  rules: ze,
  rule: Be,
  ruleLabel: Ae,
  mark: Fe,
  markFill: Ee,
  tick: He,
  remaining: Ke,
  remainingText: We,
  number: Ue,
  place: De,
  digit: Ge,
  srOnly: Ve
}, O = {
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
}, G = (e) => Array.from(e).length, Ze = {
  length: (e) => `At least ${e} characters`,
  case: "Upper and lowercase letters",
  number: "At least one number",
  symbol: "At least one symbol"
};
function Je({
  minLength: e = 12,
  labels: s,
  countCharacters: i = G
} = {}) {
  const c = { ...Ze, ...s };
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
const V = Je();
function W(e, s = V, {
  shortLength: i = 8,
  levels: c,
  countCharacters: r = G
} = {}) {
  if (!e) return { level: 0, label: "", met: [] };
  const p = { ...O.levels, ...c }, u = s.filter((_) => _.test(e)).map((_) => _.id);
  if (r(e) < i)
    return { level: 1, label: p.tooShort, met: u, short: !0 };
  const m = Math.min(
    4,
    Math.max(1, Math.round(u.length / Math.max(s.length, 1) * 4))
  );
  return {
    level: m,
    label: [p.weak, p.fair, p.good, p.strong][m - 1] ?? p.weak,
    met: u
  };
}
const Z = [...a.ease.enter], R = [...a.ease.standard], Qe = () => () => {
}, Xe = () => _e(
  Qe,
  () => !0,
  () => !1
), C = {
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
    transition: { duration: a.duration.fast, ease: R }
  })
}, M = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: a.duration.fast } },
  exit: { opacity: 0, transition: { duration: a.duration.instant } }
}, Ye = {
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
    transition: { duration: a.duration.fast, ease: R }
  })
};
function et({
  value: e,
  reduced: s
}) {
  const [i, c] = w({ value: e, direction: 1 });
  i.value !== e && c({ value: e, direction: e > i.value ? 1 : -1 });
  const r = String(e).split("");
  return /* @__PURE__ */ t("span", { className: n.number, children: /* @__PURE__ */ t(k, { initial: !1, custom: i.direction, children: r.map((p, u) => /* @__PURE__ */ t(
    g.span,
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
            g.span,
            {
              className: n.digit,
              custom: i.direction,
              variants: s ? M : Ye,
              initial: "enter",
              animate: "center",
              exit: "exit",
              children: p
            },
            p
          )
        }
      )
    },
    r.length - 1 - u
  )) }) });
}
function tt({
  slashed: e,
  reduced: s
}) {
  const i = `eye-${U().replace(/[^a-zA-Z0-9_-]/g, "")}`, c = { pathLength: e ? 1 : 0, opacity: e ? 1 : 0 }, r = s ? { duration: 0 } : {
    pathLength: {
      duration: a.duration.standard,
      ease: R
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
      strokeWidth: "var(--pui-icon-stroke, 2)",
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
          /* @__PURE__ */ t("path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }),
          /* @__PURE__ */ t("path", { d: "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" })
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
function at({
  met: e,
  delay: s,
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
        strokeWidth: "var(--pui-icon-stroke, 2)",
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
                delay: s + 0.06
              },
              opacity: { duration: 0.05, delay: s + 0.06 }
            } : {
              pathLength: {
                duration: a.duration.fast,
                ease: R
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
function nt({
  id: e,
  text: s,
  reduced: i
}) {
  const c = P(null), [r, p] = w("auto");
  return D(() => {
    const u = c.current;
    if (!u || typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(([_]) => {
      _ && p(_.borderBoxSize?.[0]?.blockSize ?? u.offsetHeight);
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
          variants: i ? M : C,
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
const it = ve(function({
  label: s,
  value: i,
  defaultValue: c = "",
  onValueChange: r,
  onChange: p,
  rules: u = V,
  error: m,
  revealed: _,
  onRevealedChange: J,
  messages: I,
  shortLength: Q,
  countCharacters: X,
  id: Y,
  className: ee,
  ...$
}, te) {
  const h = {
    ...O,
    ...I,
    levels: {
      ...O.levels,
      ...I?.levels
    }
  }, j = {
    shortLength: Q,
    levels: h.levels,
    countCharacters: X
  }, ae = U(), N = Y ?? ae, z = `${N}-rules`, B = `${N}-error`, ne = Xe(), ie = ye(), y = ne && !!ie, [re, se] = w(c), L = i ?? re, [oe, le] = w(!1), b = _ ?? oe, l = W(L, u, j), A = new Set(l.met), x = l.short ? 0.5 : l.level, q = l.met.join(" "), [d, ce] = w({
    rank: x,
    level: l.level,
    previousLevel: l.level,
    direction: 1,
    metKey: q,
    previousMet: q
  });
  (d.rank !== x || d.metKey !== q) && ce({
    rank: x,
    level: l.level,
    previousLevel: d.rank !== x ? d.level : d.previousLevel,
    direction: d.rank === x ? d.direction : x > d.rank ? 1 : -1,
    metKey: q,
    previousMet: d.metKey !== q ? d.metKey : d.previousMet
  });
  const de = new Set(d.previousMet.split(" ").filter(Boolean)), ue = u.filter((o) => A.has(o.id) !== de.has(o.id)).map((o) => o.id), [F, me] = w({ revealed: b, changed: !1 });
  F.revealed !== b && me({ revealed: b, changed: !0 });
  const T = be(0), E = P(null), H = P(m);
  D(() => {
    const o = H.current;
    H.current = m, !(!m || m === o || y) && (E.current?.stop(), E.current = xe(T, 0, {
      type: "spring",
      velocity: -240,
      stiffness: 900,
      damping: 57,
      restDelta: 0.1
    }));
  }, [m, y, T]);
  function pe() {
    _ === void 0 && le(!b), J?.(!b);
  }
  const he = l.level ? h.summary({
    label: l.label,
    met: l.met.length,
    total: u.length
  }) : "", fe = [
    $["aria-describedby"],
    m ? B : void 0,
    z
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v("div", { className: n.field, "data-level": l.level, children: [
    /* @__PURE__ */ t("label", { className: n.label, htmlFor: N, children: s }),
    /* @__PURE__ */ v(g.div, { className: n.shell, style: { x: T }, children: [
      /* @__PURE__ */ t(
        "input",
        {
          ...ge("new-password"),
          autoCapitalize: "off",
          autoCorrect: "off",
          spellCheck: !1,
          ...$,
          ref: te,
          id: N,
          type: b ? "text" : "password",
          value: L,
          onChange: (o) => {
            const f = o.target.value;
            i === void 0 && se(f), p?.(o), r?.(f, W(f, u, j));
          },
          "aria-invalid": m ? !0 : $["aria-invalid"],
          "aria-describedby": fe,
          "data-reveal": F.changed ? b ? "shown" : "hidden" : void 0,
          className: [n.input, ee].filter(Boolean).join(" ")
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: we({ variant: "ghost", size: "xs", icon: !0, className: n.reveal }),
          onClick: pe,
          "aria-label": h.showPassword,
          "aria-pressed": b,
          "aria-controls": N,
          children: /* @__PURE__ */ t(tt, { slashed: b, reduced: y })
        }
      )
    ] }),
    /* @__PURE__ */ t(k, { initial: !1, children: m ? /* @__PURE__ */ t(nt, { id: B, text: m, reduced: y }, "error") : null }),
    /* @__PURE__ */ v("div", { className: n.meterRow, children: [
      /* @__PURE__ */ t(
        "div",
        {
          className: n.meter,
          role: "meter",
          "aria-label": h.meterLabel,
          "aria-valuemin": 0,
          "aria-valuemax": 4,
          "aria-valuenow": l.level,
          "aria-valuetext": l.level ? l.label : h.noPassword,
          children: [0, 1, 2, 3].map((o) => {
            const f = o < l.level, S = f ? o - d.previousLevel : d.previousLevel - 1 - o;
            return /* @__PURE__ */ t("span", { className: n.segment, children: /* @__PURE__ */ t(
              g.span,
              {
                className: n.fill,
                initial: !1,
                animate: { x: f ? "0%" : "-101%" },
                transition: y ? { duration: 0 } : {
                  ...a.spring.smooth,
                  delay: Math.max(0, S) * (f ? 0.05 : 0.03)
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
            g.span,
            {
              className: n.wordText,
              custom: d.direction,
              variants: y ? M : C,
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
        "aria-label": h.rulesLabel,
        children: u.map((o) => {
          const f = A.has(o.id), S = L && !f ? o.remaining?.(L) ?? 0 : 0, K = ue.indexOf(o.id);
          return /* @__PURE__ */ v(
            "li",
            {
              className: n.rule,
              "data-met": f || void 0,
              children: [
                /* @__PURE__ */ t(
                  at,
                  {
                    met: f,
                    delay: K > 0 ? K * 0.05 : 0,
                    reduced: y
                  }
                ),
                /* @__PURE__ */ v("span", { className: n.ruleLabel, children: [
                  o.label,
                  /* @__PURE__ */ t("span", { className: n.srOnly, children: f ? h.ruleMet : h.ruleNotMet })
                ] }),
                /* @__PURE__ */ t("span", { className: n.remaining, "aria-hidden": "true", children: /* @__PURE__ */ t(k, { mode: "popLayout", initial: !1, custom: 1, children: S > 0 ? /* @__PURE__ */ v(
                  g.span,
                  {
                    className: n.remainingText,
                    custom: 1,
                    variants: y ? M : C,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: [
                      h.remainingPrefix ? `${h.remainingPrefix} ` : null,
                      /* @__PURE__ */ t(et, { value: S, reduced: y }),
                      h.remainingSuffix ? ` ${h.remainingSuffix}` : null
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
    /* @__PURE__ */ t("span", { className: n.srOnly, role: "status", children: he })
  ] });
});
it.displayName = "PasswordStrength";
export {
  it as PasswordStrength,
  G as countCodePoints,
  Je as createPasswordRules,
  it as default,
  V as defaultPasswordRules,
  O as defaultPasswordStrengthMessages,
  W as estimateStrength
};
