import "./inline-edit.css";
import "./pui-foundation.css";
import { jsxs as N, jsx as n, Fragment as Ie } from "react/jsx-runtime";
import { useId as Ke, useState as p, useRef as d, useEffect as te, useEffectEvent as Ce, useLayoutEffect as Ee, useSyncExternalStore as Xe } from "react";
import { useMotionValue as ne, animate as $e, motion as _, AnimatePresence as se, useReducedMotion as qe } from "motion/react";
import { Check as Ve, X as Ye, CircleAlert as ee, Pencil as Ge } from "lucide-react";
/* empty css                               */
import { m as a } from "./chunks/motion-tokens-CDoU2NWO.js";
const Je = "_root_gbfuy_3", Qe = "_line_gbfuy_10", Ue = "_box_gbfuy_12", Ze = "_display_gbfuy_16", et = "_control_gbfuy_16", tt = "_layer_gbfuy_23", nt = "_text_gbfuy_27", st = "_frame_gbfuy_36", rt = "_pencil_gbfuy_40", ot = "_slot_gbfuy_50", at = "_slotItem_gbfuy_52", it = "_actions_gbfuy_53", ct = "_save_gbfuy_55", lt = "_cancel_gbfuy_55", dt = "_spinner_gbfuy_61", ut = "_saved_gbfuy_62", ft = "_failedIcon_gbfuy_63", pt = "_reveal_gbfuy_66", yt = "_revealInner_gbfuy_67", ht = "_message_gbfuy_68", mt = "_messageIcon_gbfuy_70", gt = "_retry_gbfuy_71", bt = "_srOnly_gbfuy_73", s = {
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
  slotItem: at,
  actions: it,
  save: ct,
  cancel: lt,
  spinner: dt,
  saved: ut,
  failedIcon: ft,
  reveal: pt,
  revealInner: yt,
  message: ht,
  messageIcon: mt,
  retry: gt,
  srOnly: bt
}, B = [...a.ease.enter], we = [...a.ease.standard], L = (r) => `blur(${r}px)`, _t = () => () => {
}, vt = {
  ...a.spring.snappy,
  visualDuration: a.duration.fast,
  bounce: 0
};
function kt() {
  const r = Xe(
    _t,
    () => !0,
    () => !1
  ), g = qe() ?? !1;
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
    transition: { duration: a.duration.fast, ease: we }
  })
}, ze = {
  enter: { opacity: 0 },
  rest: { opacity: 1, transition: { duration: a.duration.fast } },
  exit: { opacity: 0, transition: { duration: a.duration.instant } }
}, xt = { opacity: 1, scale: 1, filter: L(0) }, Oe = {
  opacity: 0,
  scale: 0.6,
  filter: L(a.blur.subtle)
}, Nt = {
  ...Oe,
  transition: { duration: a.duration.fast, ease: we }
}, It = { opacity: 0 }, Ct = {
  opacity: 0,
  transition: { duration: a.duration.instant }
}, Et = {
  ...a.spring.snappy,
  opacity: { duration: a.duration.fast, ease: B },
  filter: { duration: a.duration.fast, ease: B }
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
        _.path,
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
function wt({
  id: r,
  message: g,
  reduced: y
}) {
  const I = d(null), h = ne(0);
  return te(() => {
    const o = I.current;
    if (!o || typeof ResizeObserver > "u") return;
    let C = !1;
    const R = new ResizeObserver(([P]) => {
      if (!P) return;
      const u = P.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight;
      if (!C || y) {
        C = !0, h.jump(u);
        return;
      }
      $e(h, u, a.spring.smooth);
    });
    return R.observe(o, { box: "border-box" }), () => {
      R.disconnect(), h.stop();
    };
  }, [h, y]), /* @__PURE__ */ n(_.span, { className: s.reveal, style: { height: h }, children: /* @__PURE__ */ n(
    "span",
    {
      ref: I,
      id: r,
      className: s.revealInner,
      "aria-live": "polite",
      children: /* @__PURE__ */ n(se, { mode: "popLayout", initial: !1, custom: 1, children: g && /* @__PURE__ */ n(
        _.span,
        {
          className: s.message,
          "data-tone": g.tone,
          custom: 1,
          variants: y ? ze : Se,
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
function Pt({
  value: r,
  onSave: g,
  label: y,
  validate: I,
  placeholder: h = "",
  multiline: o = !1,
  variant: C = "title",
  as: R = "span",
  className: P
}) {
  const u = kt(), H = Ke(), re = `${H}-display`, oe = `${H}-edit`, ae = `${H}-message`, [ie, ce] = p(r), [l, A] = p(r), [De, Le] = p(r), [E, F] = p({ key: 0, direction: 1 }), [c, K] = p(!1), [$, le] = p(r), [w, S] = p("idle"), [v, z] = p(null), [k, de] = p(null), [Re, M] = p(null), [Pe, X] = p(""), ue = d(null), O = d(null), x = d(null), T = d(null), W = d(!1), q = d(0), fe = d([]), pe = d(null), ye = d(null), V = ne("100%"), Y = ne("auto"), j = d(0), he = d(!1);
  r !== De && (Le(r), r !== ie && (ce(r), !c && w !== "saving" && r !== l && (A(r), F((e) => ({ key: e.key + 1, direction: 1 })))));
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
    const f = o ? ye.current : pe.current;
    f && (f.style[o ? "height" : "width"] = `${e}px`), (o ? Y : V).jump(e);
  }, Fe = Ce(() => {
    const e = me(), t = j.current, f = c && he.current;
    if (j.current = e, he.current = c, !e) return;
    const b = x.current;
    o && b && (b.style.height = `${e}px`, b.scrollTop = 0);
    const m = o ? Y : V;
    if (!t || u || typeof m.get() != "number") {
      ge(e);
      return;
    }
    Math.abs(e - t) < 0.1 || $e(
      m,
      e,
      o ? a.spring.smooth : f ? vt : a.spring.morph
    );
  });
  Ee(() => {
    Fe();
  }, [G, c, o, u]);
  const Me = Ce(() => {
    const e = me();
    !e || Math.abs(e - j.current) < 0.1 || (j.current = e, ge(e));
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
    const b = document, m = b.caretPositionFromPoint?.(e, t);
    if (m)
      return m.offsetNode === f ? Math.min(m.offset, l.length) : l.length;
    const i = b.caretRangeFromPoint?.(e, t);
    return i && i.startContainer === f ? Math.min(i.startOffset, l.length) : l.length;
  }
  function We(e) {
    J || U(
      e.detail === 0 ? "all" : Te(e.clientX, e.clientY)
    );
  }
  const be = (e) => o ? e.trim() : e.replace(/\s+/g, " ").trim();
  function Z(e) {
    const t = be($), f = I?.(t) || null;
    if (f) {
      z(f), e !== "blur" && x.current?.focus();
      return;
    }
    if (K(!1), z(null), e !== "blur" && (W.current = !0), t !== $ && F((i) => ({ key: i.key + 1, direction: 1 })), t === l) return;
    const b = ie, m = ++q.current;
    A(t), S("saving"), X(`Saving ${y.toLowerCase()}`), Promise.resolve().then(() => g(t)).then(
      () => {
        m === q.current && (ce(t), S("saved"), X(`${y} saved`), Q(
          () => S((i) => i === "saved" ? "idle" : i),
          1800
        ));
      },
      () => {
        m === q.current && (A(b), F((i) => ({ key: i.key + 1, direction: -1 })), S("failed"), de(t), M("on"), X(""), Q(
          () => M((i) => i === "on" ? "off" : i),
          1400
        ), Q(
          () => M((i) => i === "off" ? null : i),
          2e3
        ));
      }
    );
  }
  function _e() {
    K(!1), z(null), W.current = !0, $ !== l && F((e) => ({ key: e.key + 1, direction: -1 }));
  }
  function je() {
    k && U(k.length, k);
  }
  function Be(e) {
    const t = e.target.value;
    le(t), v && z(I?.(be(t)) || null);
  }
  function He(e) {
    if (e.key === "Escape") {
      e.preventDefault(), e.stopPropagation(), _e();
      return;
    }
    e.key === "Enter" && !e.nativeEvent.isComposing && !(o && e.shiftKey) && (e.preventDefault(), Z("key"));
  }
  function Ae(e) {
    if (!c) return;
    const t = e.relatedTarget;
    t && ue.current?.contains(t) || !t && !document.hasFocus() || Z("blur");
  }
  const ve = y.toLowerCase(), ke = v ? {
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
  } : null, D = c ? "edit" : w, xe = (e) => [e, ke ? ae : null].filter(Boolean).join(" "), Ne = {
    className: s.control,
    value: $,
    onChange: Be,
    onKeyDown: He,
    placeholder: h,
    "aria-label": y,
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
          _.span,
          {
            ref: ye,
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
                  "aria-label": `${y}: ${l || h}`,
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
                            _.span,
                            {
                              "data-layer": E.key,
                              className: s.text,
                              custom: E.direction,
                              variants: u ? ze : Se,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              children: (G || h || "​") + (o && c ? "​" : "")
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
                _.span,
                {
                  ref: pe,
                  className: s.frame,
                  style: o ? void 0 : { width: V },
                  children: /* @__PURE__ */ n("span", { className: s.slot, children: /* @__PURE__ */ n(se, { initial: !1, children: /* @__PURE__ */ n(
                    _.span,
                    {
                      className: s.slotItem,
                      initial: u ? It : Oe,
                      animate: xt,
                      exit: u ? Ct : Nt,
                      transition: u ? { duration: a.duration.fast } : Et,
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
                            onClick: _e,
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
        /* @__PURE__ */ n(wt, { id: ae, message: ke, reduced: u }),
        /* @__PURE__ */ n("span", { id: re, className: s.srOnly, children: "Activate to edit." }),
        /* @__PURE__ */ n("span", { id: oe, className: s.srOnly, children: o ? "Enter saves, Shift+Enter adds a line break, Escape cancels." : "Enter saves, Escape cancels." }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", children: Pe })
      ]
    }
  );
}
export {
  Pt as InlineEdit,
  Pt as default
};
