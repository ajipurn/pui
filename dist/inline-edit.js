import "./inline-edit.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as n, Fragment as Ce } from "react/jsx-runtime";
import { isComposing as Xe } from "@ui-sdk/core";
import { useId as qe, useState as p, useRef as d, useEffect as te, useEffectEvent as Ie, useLayoutEffect as Ee, useSyncExternalStore as Ve } from "react";
import { useMotionValue as ne, animate as we, motion as b, AnimatePresence as se, useReducedMotion as Ye } from "motion/react";
import { Check as Ge, X as Je, CircleAlert as ee, Pencil as Qe } from "lucide-react";
import { buttonClass as $e } from "./button.js";
import { m as a } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ue = "_root_1510g_3", Ze = "_line_1510g_11", et = "_box_1510g_13", tt = "_display_1510g_17", nt = "_control_1510g_17", st = "_layer_1510g_24", rt = "_text_1510g_28", ot = "_frame_1510g_37", at = "_pencil_1510g_41", it = "_slot_1510g_52", ct = "_slotItem_1510g_54", lt = "_actions_1510g_55", dt = "_action_1510g_55", ut = "_spinner_1510g_64", ft = "_saved_1510g_65", pt = "_failedIcon_1510g_66", ht = "_reveal_1510g_69", yt = "_revealInner_1510g_70", mt = "_message_1510g_71", gt = "_messageIcon_1510g_73", _t = "_retry_1510g_74", bt = "_srOnly_1510g_76", s = {
  root: Ue,
  line: Ze,
  box: et,
  display: tt,
  control: nt,
  layer: st,
  text: rt,
  frame: ot,
  pencil: at,
  slot: it,
  slotItem: ct,
  actions: lt,
  action: dt,
  spinner: ut,
  saved: ft,
  failedIcon: pt,
  reveal: ht,
  revealInner: yt,
  message: mt,
  messageIcon: gt,
  retry: _t,
  srOnly: bt
}, B = [...a.ease.enter], ze = [...a.ease.standard], L = (r) => `blur(${r}px)`, vt = () => () => {
}, kt = {
  ...a.spring.snappy,
  visualDuration: a.duration.fast,
  bounce: 0
};
function xt() {
  const r = Ve(
    vt,
    () => !0,
    () => !1
  ), g = Ye() ?? !1;
  return r && g;
}
const Se = {
  enter: (r) => ({
    opacity: 0,
    y: `${r * 0.3}em`,
    filter: L(a.blur.soft)
  }),
  rest: {
    opacity: 1,
    y: "0em",
    filter: L(0),
    transition: { duration: a.duration.standard, ease: B }
  },
  exit: (r) => ({
    opacity: 0,
    y: `${r * -0.3}em`,
    filter: L(a.blur.subtle),
    transition: { duration: a.duration.fast, ease: ze }
  })
}, Oe = {
  enter: { opacity: 0 },
  rest: { opacity: 1, transition: { duration: a.duration.fast } },
  exit: { opacity: 0, transition: { duration: a.duration.instant } }
}, Nt = { opacity: 1, scale: 1, filter: L(0) }, De = {
  opacity: 0,
  scale: 0.6,
  filter: L(a.blur.subtle)
}, Ct = {
  ...De,
  transition: { duration: a.duration.fast, ease: ze }
}, It = { opacity: 0 }, Et = {
  opacity: 0,
  transition: { duration: a.duration.instant }
}, $t = {
  ...a.spring.snappy,
  opacity: { duration: a.duration.fast, ease: B },
  filter: { duration: a.duration.fast, ease: B }
};
function wt({ reduced: r }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      width: 16,
      height: 16,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2.25,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ n(
        b.path,
        {
          d: "M4 12.5l5 5L20 6.5",
          initial: r ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: {
              duration: a.duration.standard,
              ease: B,
              delay: 0.06
            },
            opacity: { duration: 0.05, delay: 0.06 }
          }
        }
      )
    }
  );
}
function zt({
  id: r,
  message: g,
  reduced: h
}) {
  const C = d(null), y = ne(0);
  return te(() => {
    const o = C.current;
    if (!o || typeof ResizeObserver > "u") return;
    let I = !1;
    const R = new ResizeObserver(([P]) => {
      if (!P) return;
      const u = P.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight;
      if (!I || h) {
        I = !0, y.jump(u);
        return;
      }
      we(y, u, a.spring.smooth);
    });
    return R.observe(o, { box: "border-box" }), () => {
      R.disconnect(), y.stop();
    };
  }, [y, h]), /* @__PURE__ */ n(b.span, { className: s.reveal, style: { height: y }, children: /* @__PURE__ */ n(
    "span",
    {
      ref: C,
      id: r,
      className: s.revealInner,
      "aria-live": "polite",
      children: /* @__PURE__ */ n(se, { mode: "popLayout", initial: !1, custom: 1, children: g && /* @__PURE__ */ n(
        b.span,
        {
          className: s.message,
          "data-tone": g.tone,
          custom: 1,
          variants: h ? Oe : Se,
          initial: "enter",
          animate: "rest",
          exit: "exit",
          children: g.node
        },
        g.key
      ) })
    }
  ) });
}
function Tt({
  value: r,
  onSave: g,
  label: h,
  validate: C,
  placeholder: y = "",
  multiline: o = !1,
  variant: I = "title",
  as: R = "span",
  className: P
}) {
  const u = xt(), H = qe(), re = `${H}-display`, oe = `${H}-edit`, ae = `${H}-message`, [ie, ce] = p(r), [l, A] = p(r), [Le, Re] = p(r), [E, F] = p({ key: 0, direction: 1 }), [c, K] = p(!1), [$, le] = p(r), [w, z] = p("idle"), [v, S] = p(null), [k, de] = p(null), [Pe, M] = p(null), [Fe, X] = p(""), ue = d(null), O = d(null), x = d(null), T = d(null), W = d(!1), q = d(0), fe = d([]), pe = d(null), he = d(null), V = ne("100%"), Y = ne("auto"), j = d(0), ye = d(!1);
  r !== Le && (Re(r), r !== ie && (ce(r), !c && w !== "saving" && r !== l && (A(r), F((e) => ({ key: e.key + 1, direction: 1 })))));
  const G = c ? $ : l, J = w === "saving", Q = (e, t) => {
    fe.current.push(setTimeout(e, t));
  };
  te(() => () => fe.current.forEach(clearTimeout), []);
  const me = () => {
    const e = O.current;
    return e ? parseFloat(getComputedStyle(e)[o ? "height" : "width"]) : 0;
  }, ge = (e) => {
    const t = x.current;
    o && t && (t.style.height = `${e}px`, t.scrollTop = 0);
    const f = o ? he.current : pe.current;
    f && (f.style[o ? "height" : "width"] = `${e}px`), (o ? Y : V).jump(e);
  }, Me = Ie(() => {
    const e = me(), t = j.current, f = c && ye.current;
    if (j.current = e, ye.current = c, !e) return;
    const _ = x.current;
    o && _ && (_.style.height = `${e}px`, _.scrollTop = 0);
    const m = o ? Y : V;
    if (!t || u || typeof m.get() != "number") {
      ge(e);
      return;
    }
    Math.abs(e - t) < 0.1 || we(
      m,
      e,
      o ? a.spring.smooth : f ? kt : a.spring.morph
    );
  });
  Ee(() => {
    Me();
  }, [G, c, o, u]);
  const Te = Ie(() => {
    const e = me();
    !e || Math.abs(e - j.current) < 0.1 || (j.current = e, ge(e));
  });
  te(() => {
    const e = O.current;
    if (!e || typeof ResizeObserver > "u") return;
    const t = new ResizeObserver(() => Te());
    return t.observe(e, { box: "border-box" }), () => t.disconnect();
  }, []), Ee(() => {
    const e = x.current;
    if (c && e && T.current !== null) {
      const t = T.current;
      T.current = null, e.focus({ preventScroll: !0 }), t === "all" ? e.select() : e.setSelectionRange(t, t);
    }
    !c && W.current && (W.current = !1, O.current?.focus({ preventScroll: !0 }));
  });
  function U(e, t = l) {
    c || J || (le(t), K(!0), S(null), de(null), M(null), w !== "idle" && z("idle"), T.current = e);
  }
  function We(e, t) {
    const f = O.current?.querySelector(
      `[data-layer="${E.key}"]`
    )?.firstChild;
    if (!f || !l) return l.length;
    const _ = document, m = _.caretPositionFromPoint?.(e, t);
    if (m)
      return m.offsetNode === f ? Math.min(m.offset, l.length) : l.length;
    const i = _.caretRangeFromPoint?.(e, t);
    return i && i.startContainer === f ? Math.min(i.startOffset, l.length) : l.length;
  }
  function je(e) {
    J || U(
      e.detail === 0 ? "all" : We(e.clientX, e.clientY)
    );
  }
  const _e = (e) => o ? e.trim() : e.replace(/\s+/g, " ").trim();
  function Z(e) {
    const t = _e($), f = C?.(t) || null;
    if (f) {
      S(f), e !== "blur" && x.current?.focus();
      return;
    }
    if (K(!1), S(null), e !== "blur" && (W.current = !0), t !== $ && F((i) => ({ key: i.key + 1, direction: 1 })), t === l) return;
    const _ = ie, m = ++q.current;
    A(t), z("saving"), X(`Saving ${h.toLowerCase()}`), Promise.resolve().then(() => g(t)).then(
      () => {
        m === q.current && (ce(t), z("saved"), X(`${h} saved`), Q(
          () => z((i) => i === "saved" ? "idle" : i),
          1800
        ));
      },
      () => {
        m === q.current && (A(_), F((i) => ({ key: i.key + 1, direction: -1 })), z("failed"), de(t), M("on"), X(""), Q(
          () => M((i) => i === "on" ? "off" : i),
          1400
        ), Q(
          () => M((i) => i === "off" ? null : i),
          2e3
        ));
      }
    );
  }
  function be() {
    K(!1), S(null), W.current = !0, $ !== l && F((e) => ({ key: e.key + 1, direction: -1 }));
  }
  function Be() {
    k && U(k.length, k);
  }
  function He(e) {
    const t = e.target.value;
    le(t), v && S(C?.(_e(t)) || null);
  }
  function Ae(e) {
    if (!Xe(e)) {
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), be();
        return;
      }
      e.key === "Enter" && !(o && e.shiftKey) && (e.preventDefault(), Z("key"));
    }
  }
  function Ke(e) {
    if (!c) return;
    const t = e.relatedTarget;
    t && ue.current?.contains(t) || !t && !document.hasFocus() || Z("blur");
  }
  const ve = h.toLowerCase(), ke = v ? {
    key: `error:${v}`,
    tone: "error",
    node: /* @__PURE__ */ N(Ce, { children: [
      /* @__PURE__ */ n(
        ee,
        {
          className: s.messageIcon,
          size: 14,
          strokeWidth: 2,
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ n("span", { children: v })
    ] })
  } : k && !c ? {
    key: `failed:${k}`,
    tone: "failed",
    node: /* @__PURE__ */ N(Ce, { children: [
      /* @__PURE__ */ n(
        ee,
        {
          className: s.messageIcon,
          size: 14,
          strokeWidth: 2,
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ N("span", { children: [
        `Couldn’t save “${k}”, so the last saved ${ve} is back.`,
        " ",
        /* @__PURE__ */ n("button", { type: "button", className: s.retry, onClick: Be, children: "Try again" })
      ] })
    ] })
  } : null, D = c ? "edit" : w, xe = (e) => [e, ke ? ae : null].filter(Boolean).join(" "), Ne = {
    className: s.control,
    value: $,
    onChange: He,
    onKeyDown: Ae,
    placeholder: y,
    "aria-label": h,
    "aria-invalid": v ? !0 : void 0,
    "aria-describedby": xe(oe),
    autoComplete: "off",
    spellCheck: I === "body"
  };
  return /* @__PURE__ */ N(
    "div",
    {
      ref: ue,
      className: [s.root, P].filter(Boolean).join(" "),
      "data-variant": I,
      "data-multiline": o || void 0,
      "data-editing": c || void 0,
      "data-phase": w,
      "data-invalid": v ? "" : void 0,
      "data-flash": Pe ?? void 0,
      onBlur: Ke,
      children: [
        /* @__PURE__ */ n(R, { className: s.line, children: /* @__PURE__ */ N(
          b.span,
          {
            ref: he,
            className: s.box,
            style: o ? { height: Y } : void 0,
            children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: O,
                  type: "button",
                  className: s.display,
                  onClick: je,
                  tabIndex: c ? -1 : void 0,
                  "aria-label": `${h}: ${l || y}`,
                  "aria-describedby": xe(re),
                  "aria-disabled": J || void 0,
                  children: /* @__PURE__ */ n(
                    "span",
                    {
                      className: s.layer,
                      "data-empty": G ? void 0 : "",
                      children: /* @__PURE__ */ n(
                        se,
                        {
                          mode: "popLayout",
                          initial: !1,
                          custom: E.direction,
                          children: /* @__PURE__ */ n(
                            b.span,
                            {
                              "data-layer": E.key,
                              className: s.text,
                              custom: E.direction,
                              variants: u ? Oe : Se,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              children: (G || y || "​") + (o && c ? "​" : "")
                            },
                            E.key
                          )
                        }
                      )
                    }
                  )
                }
              ),
              c && (o ? /* @__PURE__ */ n(
                "textarea",
                {
                  ref: (e) => {
                    x.current = e;
                  },
                  ...Ne,
                  rows: 1,
                  enterKeyHint: "done"
                }
              ) : /* @__PURE__ */ n(
                "input",
                {
                  ref: (e) => {
                    x.current = e;
                  },
                  ...Ne,
                  type: "text",
                  enterKeyHint: "done"
                }
              )),
              /* @__PURE__ */ n(
                b.span,
                {
                  ref: pe,
                  className: s.frame,
                  style: o ? void 0 : { width: V },
                  children: /* @__PURE__ */ n("span", { className: s.slot, children: /* @__PURE__ */ n(se, { initial: !1, children: /* @__PURE__ */ n(
                    b.span,
                    {
                      className: s.slotItem,
                      initial: u ? It : De,
                      animate: Nt,
                      exit: u ? Et : Ct,
                      transition: u ? { duration: a.duration.fast } : $t,
                      children: D === "edit" ? /* @__PURE__ */ N("span", { className: s.actions, children: [
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: $e({ size: "sm", icon: !0, className: s.action }),
                            "aria-label": `Save ${ve}`,
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => Z("button"),
                            children: /* @__PURE__ */ n(Ge, { size: 16, strokeWidth: 2, "aria-hidden": "true" })
                          }
                        ),
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: $e({ variant: "secondary", size: "sm", icon: !0, className: s.action }),
                            "aria-label": "Cancel editing",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: be,
                            children: /* @__PURE__ */ n(Je, { size: 16, strokeWidth: 2, "aria-hidden": "true" })
                          }
                        )
                      ] }) : D === "saving" ? /* @__PURE__ */ n("span", { className: s.spinner, "aria-hidden": "true" }) : D === "saved" ? /* @__PURE__ */ n("span", { className: s.saved, "aria-hidden": "true", children: /* @__PURE__ */ n(wt, { reduced: u }) }) : D === "failed" ? /* @__PURE__ */ n(
                        ee,
                        {
                          className: s.failedIcon,
                          size: 16,
                          strokeWidth: 1.75,
                          "aria-hidden": "true"
                        }
                      ) : /* @__PURE__ */ n(
                        Qe,
                        {
                          className: s.pencil,
                          size: 14,
                          strokeWidth: 1.75,
                          "aria-hidden": "true",
                          onClick: () => U(l.length)
                        }
                      )
                    },
                    D
                  ) }) })
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ n(zt, { id: ae, message: ke, reduced: u }),
        /* @__PURE__ */ n("span", { id: re, className: s.srOnly, children: "Activate to edit." }),
        /* @__PURE__ */ n("span", { id: oe, className: s.srOnly, children: o ? "Enter saves, Shift+Enter adds a line break, Escape cancels." : "Enter saves, Escape cancels." }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", children: Fe })
      ]
    }
  );
}
export {
  Tt as InlineEdit,
  Tt as default
};
