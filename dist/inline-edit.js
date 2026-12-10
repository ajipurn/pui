import "./inline-edit.css";
import { jsxs as N, jsx as n, Fragment as Ie } from "react/jsx-runtime";
import { useId as Ke, useState as p, useRef as d, useEffect as te, useEffectEvent as Ce, useLayoutEffect as Ee, useSyncExternalStore as Xe } from "react";
import { useMotionValue as ne, animate as $e, motion as g, AnimatePresence as se, useReducedMotion as qe } from "motion/react";
import { Check as Ve, X as Ye, CircleAlert as ee, Pencil as Ge } from "lucide-react";
import { m as i } from "./chunks/pui-foundation-BrmobllZ.js";
const Je = "_root_etbbi_3", Qe = "_line_etbbi_9", Ue = "_box_etbbi_11", Ze = "_display_etbbi_15", et = "_control_etbbi_15", tt = "_layer_etbbi_22", nt = "_text_etbbi_26", st = "_frame_etbbi_35", rt = "_pencil_etbbi_39", ot = "_slot_etbbi_49", it = "_slotItem_etbbi_51", at = "_actions_etbbi_52", ct = "_save_etbbi_54", lt = "_cancel_etbbi_54", dt = "_spinner_etbbi_60", ut = "_saved_etbbi_61", ft = "_failedIcon_etbbi_62", pt = "_reveal_etbbi_65", ht = "_revealInner_etbbi_66", bt = "_message_etbbi_67", yt = "_messageIcon_etbbi_69", mt = "_retry_etbbi_70", _t = "_srOnly_etbbi_72", s = {
  root: Je,
  line: Qe,
  box: Ue,
  display: Ze,
  control: et,
  layer: tt,
  text: nt,
  frame: st,
  pencil: rt,
  slot: ot,
  slotItem: it,
  actions: at,
  save: ct,
  cancel: lt,
  spinner: dt,
  saved: ut,
  failedIcon: ft,
  reveal: pt,
  revealInner: ht,
  message: bt,
  messageIcon: yt,
  retry: mt,
  srOnly: _t
}, B = [...i.ease.enter], we = [...i.ease.standard], L = (r) => `blur(${r}px)`, gt = () => () => {
}, vt = {
  ...i.spring.snappy,
  visualDuration: i.duration.fast,
  bounce: 0
};
function kt() {
  const r = Xe(
    gt,
    () => !0,
    () => !1
  ), m = qe() ?? !1;
  return r && m;
}
const Se = {
  enter: (r) => ({
    opacity: 0,
    y: `${r * 0.3}em`,
    filter: L(i.blur.soft)
  }),
  rest: {
    opacity: 1,
    y: "0em",
    filter: L(0),
    transition: { duration: i.duration.standard, ease: B }
  },
  exit: (r) => ({
    opacity: 0,
    y: `${r * -0.3}em`,
    filter: L(i.blur.subtle),
    transition: { duration: i.duration.fast, ease: we }
  })
}, ze = {
  enter: { opacity: 0 },
  rest: { opacity: 1, transition: { duration: i.duration.fast } },
  exit: { opacity: 0, transition: { duration: i.duration.instant } }
}, xt = { opacity: 1, scale: 1, filter: L(0) }, Oe = {
  opacity: 0,
  scale: 0.6,
  filter: L(i.blur.subtle)
}, Nt = {
  ...Oe,
  transition: { duration: i.duration.fast, ease: we }
}, It = { opacity: 0 }, Ct = {
  opacity: 0,
  transition: { duration: i.duration.instant }
}, Et = {
  ...i.spring.snappy,
  opacity: { duration: i.duration.fast, ease: B },
  filter: { duration: i.duration.fast, ease: B }
};
function $t({ reduced: r }) {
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
        g.path,
        {
          d: "M4 12.5l5 5L20 6.5",
          initial: r ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: {
              duration: i.duration.standard,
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
function wt({
  id: r,
  message: m,
  reduced: h
}) {
  const I = d(null), b = ne(0);
  return te(() => {
    const o = I.current;
    if (!o || typeof ResizeObserver > "u") return;
    let C = !1;
    const R = new ResizeObserver(([P]) => {
      if (!P) return;
      const u = P.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight;
      if (!C || h) {
        C = !0, b.jump(u);
        return;
      }
      $e(b, u, i.spring.smooth);
    });
    return R.observe(o, { box: "border-box" }), () => {
      R.disconnect(), b.stop();
    };
  }, [b, h]), /* @__PURE__ */ n(g.span, { className: s.reveal, style: { height: b }, children: /* @__PURE__ */ n(
    "span",
    {
      ref: I,
      id: r,
      className: s.revealInner,
      "aria-live": "polite",
      children: /* @__PURE__ */ n(se, { mode: "popLayout", initial: !1, custom: 1, children: m && /* @__PURE__ */ n(
        g.span,
        {
          className: s.message,
          "data-tone": m.tone,
          custom: 1,
          variants: h ? ze : Se,
          initial: "enter",
          animate: "rest",
          exit: "exit",
          children: m.node
        },
        m.key
      ) })
    }
  ) });
}
function Rt({
  value: r,
  onSave: m,
  label: h,
  validate: I,
  placeholder: b = "",
  multiline: o = !1,
  variant: C = "title",
  as: R = "span",
  className: P
}) {
  const u = kt(), H = Ke(), re = `${H}-display`, oe = `${H}-edit`, ie = `${H}-message`, [ae, ce] = p(r), [l, A] = p(r), [De, Le] = p(r), [E, F] = p({ key: 0, direction: 1 }), [c, K] = p(!1), [$, le] = p(r), [w, S] = p("idle"), [v, z] = p(null), [k, de] = p(null), [Re, M] = p(null), [Pe, X] = p(""), ue = d(null), O = d(null), x = d(null), T = d(null), W = d(!1), q = d(0), fe = d([]), pe = d(null), he = d(null), V = ne("100%"), Y = ne("auto"), j = d(0), be = d(!1);
  r !== De && (Le(r), r !== ae && (ce(r), !c && w !== "saving" && r !== l && (A(r), F((e) => ({ key: e.key + 1, direction: 1 })))));
  const G = c ? $ : l, J = w === "saving", Q = (e, t) => {
    fe.current.push(setTimeout(e, t));
  };
  te(() => () => fe.current.forEach(clearTimeout), []);
  const ye = () => {
    const e = O.current;
    return e ? parseFloat(getComputedStyle(e)[o ? "height" : "width"]) : 0;
  }, me = (e) => {
    const t = x.current;
    o && t && (t.style.height = `${e}px`, t.scrollTop = 0);
    const f = o ? he.current : pe.current;
    f && (f.style[o ? "height" : "width"] = `${e}px`), (o ? Y : V).jump(e);
  }, Fe = Ce(() => {
    const e = ye(), t = j.current, f = c && be.current;
    if (j.current = e, be.current = c, !e) return;
    const _ = x.current;
    o && _ && (_.style.height = `${e}px`, _.scrollTop = 0);
    const y = o ? Y : V;
    if (!t || u || typeof y.get() != "number") {
      me(e);
      return;
    }
    Math.abs(e - t) < 0.1 || $e(
      y,
      e,
      o ? i.spring.smooth : f ? vt : i.spring.morph
    );
  });
  Ee(() => {
    Fe();
  }, [G, c, o, u]);
  const Me = Ce(() => {
    const e = ye();
    !e || Math.abs(e - j.current) < 0.1 || (j.current = e, me(e));
  });
  te(() => {
    const e = O.current;
    if (!e || typeof ResizeObserver > "u") return;
    const t = new ResizeObserver(() => Me());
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
    c || J || (le(t), K(!0), z(null), de(null), M(null), w !== "idle" && S("idle"), T.current = e);
  }
  function Te(e, t) {
    const f = O.current?.querySelector(
      `[data-layer="${E.key}"]`
    )?.firstChild;
    if (!f || !l) return l.length;
    const _ = document, y = _.caretPositionFromPoint?.(e, t);
    if (y)
      return y.offsetNode === f ? Math.min(y.offset, l.length) : l.length;
    const a = _.caretRangeFromPoint?.(e, t);
    return a && a.startContainer === f ? Math.min(a.startOffset, l.length) : l.length;
  }
  function We(e) {
    J || U(
      e.detail === 0 ? "all" : Te(e.clientX, e.clientY)
    );
  }
  const _e = (e) => o ? e.trim() : e.replace(/\s+/g, " ").trim();
  function Z(e) {
    const t = _e($), f = I?.(t) || null;
    if (f) {
      z(f), e !== "blur" && x.current?.focus();
      return;
    }
    if (K(!1), z(null), e !== "blur" && (W.current = !0), t !== $ && F((a) => ({ key: a.key + 1, direction: 1 })), t === l) return;
    const _ = ae, y = ++q.current;
    A(t), S("saving"), X(`Saving ${h.toLowerCase()}`), Promise.resolve().then(() => m(t)).then(
      () => {
        y === q.current && (ce(t), S("saved"), X(`${h} saved`), Q(
          () => S((a) => a === "saved" ? "idle" : a),
          1800
        ));
      },
      () => {
        y === q.current && (A(_), F((a) => ({ key: a.key + 1, direction: -1 })), S("failed"), de(t), M("on"), X(""), Q(
          () => M((a) => a === "on" ? "off" : a),
          1400
        ), Q(
          () => M((a) => a === "off" ? null : a),
          2e3
        ));
      }
    );
  }
  function ge() {
    K(!1), z(null), W.current = !0, $ !== l && F((e) => ({ key: e.key + 1, direction: -1 }));
  }
  function je() {
    k && U(k.length, k);
  }
  function Be(e) {
    const t = e.target.value;
    le(t), v && z(I?.(_e(t)) || null);
  }
  function He(e) {
    if (e.key === "Escape") {
      e.preventDefault(), e.stopPropagation(), ge();
      return;
    }
    e.key === "Enter" && !e.nativeEvent.isComposing && !(o && e.shiftKey) && (e.preventDefault(), Z("key"));
  }
  function Ae(e) {
    if (!c) return;
    const t = e.relatedTarget;
    t && ue.current?.contains(t) || !t && !document.hasFocus() || Z("blur");
  }
  const ve = h.toLowerCase(), ke = v ? {
    key: `error:${v}`,
    tone: "error",
    node: /* @__PURE__ */ N(Ie, { children: [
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
    node: /* @__PURE__ */ N(Ie, { children: [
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
        /* @__PURE__ */ n("button", { type: "button", className: s.retry, onClick: je, children: "Try again" })
      ] })
    ] })
  } : null, D = c ? "edit" : w, xe = (e) => [e, ke ? ie : null].filter(Boolean).join(" "), Ne = {
    className: s.control,
    value: $,
    onChange: Be,
    onKeyDown: He,
    placeholder: b,
    "aria-label": h,
    "aria-invalid": v ? !0 : void 0,
    "aria-describedby": xe(oe),
    autoComplete: "off",
    spellCheck: C === "body"
  };
  return /* @__PURE__ */ N(
    "div",
    {
      ref: ue,
      className: [s.root, P].filter(Boolean).join(" "),
      "data-variant": C,
      "data-multiline": o || void 0,
      "data-editing": c || void 0,
      "data-phase": w,
      "data-invalid": v ? "" : void 0,
      "data-flash": Re ?? void 0,
      onBlur: Ae,
      children: [
        /* @__PURE__ */ n(R, { className: s.line, children: /* @__PURE__ */ N(
          g.span,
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
                  onClick: We,
                  tabIndex: c ? -1 : void 0,
                  "aria-label": `${h}: ${l || b}`,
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
                            g.span,
                            {
                              "data-layer": E.key,
                              className: s.text,
                              custom: E.direction,
                              variants: u ? ze : Se,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              children: (G || b || "​") + (o && c ? "​" : "")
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
                g.span,
                {
                  ref: pe,
                  className: s.frame,
                  style: o ? void 0 : { width: V },
                  children: /* @__PURE__ */ n("span", { className: s.slot, children: /* @__PURE__ */ n(se, { initial: !1, children: /* @__PURE__ */ n(
                    g.span,
                    {
                      className: s.slotItem,
                      initial: u ? It : Oe,
                      animate: xt,
                      exit: u ? Ct : Nt,
                      transition: u ? { duration: i.duration.fast } : Et,
                      children: D === "edit" ? /* @__PURE__ */ N("span", { className: s.actions, children: [
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: s.save,
                            "aria-label": `Save ${ve}`,
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => Z("button"),
                            children: /* @__PURE__ */ n(Ve, { size: 15, strokeWidth: 2, "aria-hidden": "true" })
                          }
                        ),
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: s.cancel,
                            "aria-label": "Cancel editing",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: ge,
                            children: /* @__PURE__ */ n(Ye, { size: 15, strokeWidth: 2, "aria-hidden": "true" })
                          }
                        )
                      ] }) : D === "saving" ? /* @__PURE__ */ n("span", { className: s.spinner, "aria-hidden": "true" }) : D === "saved" ? /* @__PURE__ */ n("span", { className: s.saved, "aria-hidden": "true", children: /* @__PURE__ */ n($t, { reduced: u }) }) : D === "failed" ? /* @__PURE__ */ n(
                        ee,
                        {
                          className: s.failedIcon,
                          size: 16,
                          strokeWidth: 1.75,
                          "aria-hidden": "true"
                        }
                      ) : /* @__PURE__ */ n(
                        Ge,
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
        /* @__PURE__ */ n(wt, { id: ie, message: ke, reduced: u }),
        /* @__PURE__ */ n("span", { id: re, className: s.srOnly, children: "Activate to edit." }),
        /* @__PURE__ */ n("span", { id: oe, className: s.srOnly, children: o ? "Enter saves, Shift+Enter adds a line break, Escape cancels." : "Enter saves, Escape cancels." }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", children: Pe })
      ]
    }
  );
}
export {
  Rt as InlineEdit,
  Rt as default
};
