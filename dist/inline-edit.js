import "./inline-edit.css";
import "./pui-foundation.css";
import { jsxs as I, jsx as n, Fragment as Ne } from "react/jsx-runtime";
import { isComposing as Xe } from "@ui-sdk/core";
import { useId as qe, useState as p, useRef as d, useEffect as te, useEffectEvent as Ce, useLayoutEffect as Ee, useSyncExternalStore as Ve } from "react";
import { u as Ye } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as ne, animate as we, motion as v, AnimatePresence as re } from "motion/react";
import { IconCheck as Ge, IconX as Je, IconAlertCircle as ee, IconPencil as Qe } from "@tabler/icons-react";
import { buttonClass as $e } from "./button.js";
import { m as i } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ue = "_root_1510g_3", Ze = "_line_1510g_11", et = "_box_1510g_13", tt = "_display_1510g_17", nt = "_control_1510g_17", rt = "_layer_1510g_24", st = "_text_1510g_28", ot = "_frame_1510g_37", it = "_pencil_1510g_41", at = "_slot_1510g_52", ct = "_slotItem_1510g_54", lt = "_actions_1510g_55", dt = "_action_1510g_55", ut = "_spinner_1510g_64", ft = "_saved_1510g_65", pt = "_failedIcon_1510g_66", ht = "_reveal_1510g_69", mt = "_revealInner_1510g_70", yt = "_message_1510g_71", gt = "_messageIcon_1510g_73", _t = "_retry_1510g_74", vt = "_srOnly_1510g_76", r = {
  root: Ue,
  line: Ze,
  box: et,
  display: tt,
  control: nt,
  layer: rt,
  text: st,
  frame: ot,
  pencil: it,
  slot: at,
  slotItem: ct,
  actions: lt,
  action: dt,
  spinner: ut,
  saved: ft,
  failedIcon: pt,
  reveal: ht,
  revealInner: mt,
  message: yt,
  messageIcon: gt,
  retry: _t,
  srOnly: vt
}, B = [...i.ease.enter], ze = [...i.ease.standard], L = (s) => `blur(${s}px)`, bt = () => () => {
}, kt = {
  ...i.spring.snappy,
  visualDuration: i.duration.fast,
  bounce: 0
};
function xt() {
  const s = Ve(
    bt,
    () => !0,
    () => !1
  ), g = Ye();
  return s && g;
}
const Se = {
  enter: (s) => ({
    opacity: 0,
    y: `${s * 0.3}em`,
    filter: L(i.blur.soft)
  }),
  rest: {
    opacity: 1,
    y: "0em",
    filter: L(0),
    transition: { duration: i.duration.standard, ease: B }
  },
  exit: (s) => ({
    opacity: 0,
    y: `${s * -0.3}em`,
    filter: L(i.blur.subtle),
    transition: { duration: i.duration.fast, ease: ze }
  })
}, Oe = {
  enter: { opacity: 0 },
  rest: { opacity: 1, transition: { duration: i.duration.fast } },
  exit: { opacity: 0, transition: { duration: i.duration.instant } }
}, It = { opacity: 1, scale: 1, filter: L(0) }, De = {
  opacity: 0,
  scale: 0.6,
  filter: L(i.blur.subtle)
}, Nt = {
  ...De,
  transition: { duration: i.duration.fast, ease: ze }
}, Ct = { opacity: 0 }, Et = {
  opacity: 0,
  transition: { duration: i.duration.instant }
}, $t = {
  ...i.spring.snappy,
  opacity: { duration: i.duration.fast, ease: B },
  filter: { duration: i.duration.fast, ease: B }
};
function wt({ reduced: s }) {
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
        v.path,
        {
          d: "M4 12.5l5 5L20 6.5",
          initial: s ? !1 : { pathLength: 0, opacity: 0 },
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
function zt({
  id: s,
  message: g,
  reduced: h
}) {
  const N = d(null), m = ne(0);
  return te(() => {
    const o = N.current;
    if (!o || typeof ResizeObserver > "u") return;
    let C = !1;
    const R = new ResizeObserver(([P]) => {
      if (!P) return;
      const u = P.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight;
      if (!C || h) {
        C = !0, m.jump(u);
        return;
      }
      we(m, u, i.spring.smooth);
    });
    return R.observe(o, { box: "border-box" }), () => {
      R.disconnect(), m.stop();
    };
  }, [m, h]), /* @__PURE__ */ n(v.span, { className: r.reveal, style: { height: m }, children: /* @__PURE__ */ n(
    "span",
    {
      ref: N,
      id: s,
      className: r.revealInner,
      "aria-live": "polite",
      children: /* @__PURE__ */ n(re, { mode: "popLayout", initial: !1, custom: 1, children: g && /* @__PURE__ */ n(
        v.span,
        {
          className: r.message,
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
function Wt({
  value: s,
  onSave: g,
  label: h,
  validate: N,
  placeholder: m = "",
  multiline: o = !1,
  variant: C = "title",
  as: R = "span",
  className: P
}) {
  const u = xt(), H = qe(), se = `${H}-display`, oe = `${H}-edit`, ie = `${H}-message`, [ae, ce] = p(s), [l, A] = p(s), [Le, Re] = p(s), [E, F] = p({ key: 0, direction: 1 }), [c, K] = p(!1), [$, le] = p(s), [w, z] = p("idle"), [b, S] = p(null), [k, de] = p(null), [Pe, M] = p(null), [Fe, X] = p(""), ue = d(null), O = d(null), x = d(null), T = d(null), W = d(!1), q = d(0), fe = d([]), pe = d(null), he = d(null), V = ne("100%"), Y = ne("auto"), j = d(0), me = d(!1);
  s !== Le && (Re(s), s !== ae && (ce(s), !c && w !== "saving" && s !== l && (A(s), F((e) => ({ key: e.key + 1, direction: 1 })))));
  const G = c ? $ : l, J = w === "saving", Q = (e, t) => {
    fe.current.push(setTimeout(e, t));
  };
  te(() => () => fe.current.forEach(clearTimeout), []);
  const ye = () => {
    const e = O.current;
    return e ? parseFloat(getComputedStyle(e)[o ? "height" : "width"]) : 0;
  }, ge = (e) => {
    const t = x.current;
    o && t && (t.style.height = `${e}px`, t.scrollTop = 0);
    const f = o ? he.current : pe.current;
    f && (f.style[o ? "height" : "width"] = `${e}px`), (o ? Y : V).jump(e);
  }, Me = Ce(() => {
    const e = ye(), t = j.current, f = c && me.current;
    if (j.current = e, me.current = c, !e) return;
    const _ = x.current;
    o && _ && (_.style.height = `${e}px`, _.scrollTop = 0);
    const y = o ? Y : V;
    if (!t || u || typeof y.get() != "number") {
      ge(e);
      return;
    }
    Math.abs(e - t) < 0.1 || we(
      y,
      e,
      o ? i.spring.smooth : f ? kt : i.spring.morph
    );
  });
  Ee(() => {
    Me();
  }, [G, c, o, u]);
  const Te = Ce(() => {
    const e = ye();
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
    const _ = document, y = _.caretPositionFromPoint?.(e, t);
    if (y)
      return y.offsetNode === f ? Math.min(y.offset, l.length) : l.length;
    const a = _.caretRangeFromPoint?.(e, t);
    return a && a.startContainer === f ? Math.min(a.startOffset, l.length) : l.length;
  }
  function je(e) {
    J || U(
      e.detail === 0 ? "all" : We(e.clientX, e.clientY)
    );
  }
  const _e = (e) => o ? e.trim() : e.replace(/\s+/g, " ").trim();
  function Z(e) {
    const t = _e($), f = N?.(t) || null;
    if (f) {
      S(f), e !== "blur" && x.current?.focus();
      return;
    }
    if (K(!1), S(null), e !== "blur" && (W.current = !0), t !== $ && F((a) => ({ key: a.key + 1, direction: 1 })), t === l) return;
    const _ = ae, y = ++q.current;
    A(t), z("saving"), X(`Saving ${h.toLowerCase()}`), Promise.resolve().then(() => g(t)).then(
      () => {
        y === q.current && (ce(t), z("saved"), X(`${h} saved`), Q(
          () => z((a) => a === "saved" ? "idle" : a),
          1800
        ));
      },
      () => {
        y === q.current && (A(_), F((a) => ({ key: a.key + 1, direction: -1 })), z("failed"), de(t), M("on"), X(""), Q(
          () => M((a) => a === "on" ? "off" : a),
          1400
        ), Q(
          () => M((a) => a === "off" ? null : a),
          2e3
        ));
      }
    );
  }
  function ve() {
    K(!1), S(null), W.current = !0, $ !== l && F((e) => ({ key: e.key + 1, direction: -1 }));
  }
  function Be() {
    k && U(k.length, k);
  }
  function He(e) {
    const t = e.target.value;
    le(t), b && S(N?.(_e(t)) || null);
  }
  function Ae(e) {
    if (!Xe(e)) {
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), ve();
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
  const be = h.toLowerCase(), ke = b ? {
    key: `error:${b}`,
    tone: "error",
    node: /* @__PURE__ */ I(Ne, { children: [
      /* @__PURE__ */ n(
        ee,
        {
          className: r.messageIcon,
          size: "var(--pui-icon-xs)",
          strokeWidth: "var(--pui-icon-stroke, 2)",
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ n("span", { children: b })
    ] })
  } : k && !c ? {
    key: `failed:${k}`,
    tone: "failed",
    node: /* @__PURE__ */ I(Ne, { children: [
      /* @__PURE__ */ n(
        ee,
        {
          className: r.messageIcon,
          size: "var(--pui-icon-xs)",
          strokeWidth: "var(--pui-icon-stroke, 2)",
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ I("span", { children: [
        `Couldn’t save “${k}”, so the last saved ${be} is back.`,
        " ",
        /* @__PURE__ */ n("button", { type: "button", className: r.retry, onClick: Be, children: "Try again" })
      ] })
    ] })
  } : null, D = c ? "edit" : w, xe = (e) => [e, ke ? ie : null].filter(Boolean).join(" "), Ie = {
    className: r.control,
    value: $,
    onChange: He,
    onKeyDown: Ae,
    placeholder: m,
    "aria-label": h,
    "aria-invalid": b ? !0 : void 0,
    "aria-describedby": xe(oe),
    autoComplete: "off",
    spellCheck: C === "body"
  };
  return /* @__PURE__ */ I(
    "div",
    {
      ref: ue,
      className: [r.root, P].filter(Boolean).join(" "),
      "data-variant": C,
      "data-multiline": o || void 0,
      "data-editing": c || void 0,
      "data-phase": w,
      "data-invalid": b ? "" : void 0,
      "data-flash": Pe ?? void 0,
      onBlur: Ke,
      children: [
        /* @__PURE__ */ n(R, { className: r.line, children: /* @__PURE__ */ I(
          v.span,
          {
            ref: he,
            className: r.box,
            style: o ? { height: Y } : void 0,
            children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: O,
                  type: "button",
                  className: r.display,
                  onClick: je,
                  tabIndex: c ? -1 : void 0,
                  "aria-label": `${h}: ${l || m}`,
                  "aria-describedby": xe(se),
                  "aria-disabled": J || void 0,
                  children: /* @__PURE__ */ n(
                    "span",
                    {
                      className: r.layer,
                      "data-empty": G ? void 0 : "",
                      children: /* @__PURE__ */ n(
                        re,
                        {
                          mode: "popLayout",
                          initial: !1,
                          custom: E.direction,
                          children: /* @__PURE__ */ n(
                            v.span,
                            {
                              "data-layer": E.key,
                              className: r.text,
                              custom: E.direction,
                              variants: u ? Oe : Se,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              children: (G || m || "​") + (o && c ? "​" : "")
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
                  ...Ie,
                  rows: 1,
                  enterKeyHint: "done"
                }
              ) : /* @__PURE__ */ n(
                "input",
                {
                  ref: (e) => {
                    x.current = e;
                  },
                  ...Ie,
                  type: "text",
                  enterKeyHint: "done"
                }
              )),
              /* @__PURE__ */ n(
                v.span,
                {
                  ref: pe,
                  className: r.frame,
                  style: o ? void 0 : { width: V },
                  children: /* @__PURE__ */ n("span", { className: r.slot, children: /* @__PURE__ */ n(re, { initial: !1, children: /* @__PURE__ */ n(
                    v.span,
                    {
                      className: r.slotItem,
                      initial: u ? Ct : De,
                      animate: It,
                      exit: u ? Et : Nt,
                      transition: u ? { duration: i.duration.fast } : $t,
                      children: D === "edit" ? /* @__PURE__ */ I("span", { className: r.actions, children: [
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: $e({ size: "sm", icon: !0, className: r.action }),
                            "aria-label": `Save ${be}`,
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => Z("button"),
                            children: /* @__PURE__ */ n(Ge, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                          }
                        ),
                        /* @__PURE__ */ n(
                          "button",
                          {
                            type: "button",
                            className: $e({ variant: "secondary", size: "sm", icon: !0, className: r.action }),
                            "aria-label": "Cancel editing",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: ve,
                            children: /* @__PURE__ */ n(Je, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                          }
                        )
                      ] }) : D === "saving" ? /* @__PURE__ */ n("span", { className: r.spinner, "aria-hidden": "true" }) : D === "saved" ? /* @__PURE__ */ n("span", { className: r.saved, "aria-hidden": "true", children: /* @__PURE__ */ n(wt, { reduced: u }) }) : D === "failed" ? /* @__PURE__ */ n(
                        ee,
                        {
                          className: r.failedIcon,
                          size: "var(--pui-icon-md)",
                          strokeWidth: "var(--pui-icon-stroke, 2)",
                          "aria-hidden": "true"
                        }
                      ) : /* @__PURE__ */ n(
                        Qe,
                        {
                          className: r.pencil,
                          size: "var(--pui-icon-xs)",
                          strokeWidth: "var(--pui-icon-stroke, 2)",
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
        /* @__PURE__ */ n(zt, { id: ie, message: ke, reduced: u }),
        /* @__PURE__ */ n("span", { id: se, className: r.srOnly, children: "Activate to edit." }),
        /* @__PURE__ */ n("span", { id: oe, className: r.srOnly, children: o ? "Enter saves, Shift+Enter adds a line break, Escape cancels." : "Enter saves, Escape cancels." }),
        /* @__PURE__ */ n("span", { className: r.srOnly, role: "status", children: Fe })
      ]
    }
  );
}
export {
  Wt as InlineEdit,
  Wt as default
};
