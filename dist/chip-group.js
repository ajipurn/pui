import "./chip-group.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as R } from "react/jsx-runtime";
import { f as K } from "./chunks/keyboard-CWo-RCLL.js";
import { useLayoutEffect as S, useId as J, useState as C, useRef as k, useEffect as I } from "react";
import { useIsPresent as E, useMotionValue as T, motion as j, useReducedMotion as Q, LayoutGroup as U, AnimatePresence as B, animate as P, useTransform as N } from "motion/react";
import { m as d } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
function X({ follow: n, style: t, ...g }) {
  const e = E(), i = T(0);
  return S(() => {
    !e && n && i.jump(n.get());
  }, [e, n, i]), /* @__PURE__ */ s(j.span, { ...g, style: n ? { ...t, x: e ? n : i } : t, "aria-hidden": e ? g["aria-hidden"] : !0 });
}
const Y = "_frame_1um0r_5", Z = "_content_1um0r_8", V = "_group_1um0r_11", ee = "_chip_1um0r_20", te = "_body_1um0r_39", ne = "_surface_1um0r_56", re = "_check_1um0r_71", oe = "_slot_1um0r_86", se = "_label_1um0r_93", ae = "_more_1um0r_121", ie = "_moreText_1um0r_131", ce = "_moreLine_1um0r_137", h = {
  frame: Y,
  content: Z,
  group: V,
  chip: ee,
  body: te,
  surface: ne,
  check: re,
  slot: oe,
  label: se,
  more: ae,
  moreText: ie,
  moreLine: ce
}, F = "\0more", A = [...d.ease.standard], ue = [...d.ease.enter], le = {
  duration: d.duration.fast,
  ease: A
}, O = {
  duration: d.duration.fast,
  ease: A
}, me = {
  duration: d.duration.fast,
  ease: A
}, de = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, pe = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${d.blur.soft}px)`
}, fe = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${d.blur.subtle}px)`,
  transition: me
};
function W(n, t, g) {
  const e = T(0), i = k(null);
  return S(() => {
    const r = n.current;
    if (!r) return;
    const p = r.offsetWidth, f = i.current;
    if (i.current = p, f === null || f === p) return;
    if (g) {
      e.jump(0);
      return;
    }
    const u = e.getVelocity();
    e.jump(e.get() + f - p), P(e, 0, { ...d.spring.morph, velocity: u });
  }, [t, e, n, g]), I(() => {
    const r = n.current;
    if (!r || typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(() => {
      i.current = r.offsetWidth;
    });
    return p.observe(r), () => p.disconnect();
  }, [n]), e;
}
function he({
  morphKey: n,
  reduce: t,
  children: g
}) {
  const e = k(null), i = k(null), r = T("auto"), p = k(0), f = k(void 0), u = k(!1);
  return S(() => {
    p.current = performance.now();
    const o = e.current;
    if (t || !o || f.current === void 0) return;
    const l = r.get(), y = typeof l == "number" ? l : f.current;
    r.jump(y), Object.assign(o.style, {
      overflow: "clip",
      height: `${y}px`,
      minHeight: `${y}px`
    });
    let c = 0;
    const b = requestAnimationFrame(() => {
      c = requestAnimationFrame(() => {
        u.current || (r.jump("auto"), e.current && Object.assign(e.current.style, {
          overflow: "",
          height: "auto",
          minHeight: ""
        }));
      });
    });
    return () => {
      cancelAnimationFrame(b), cancelAnimationFrame(c);
    };
  }, [n, t, r]), I(() => {
    const o = i.current;
    if (!o || typeof ResizeObserver > "u") return;
    let l;
    const y = () => {
      u.current = !1, r.jump("auto"), e.current && Object.assign(e.current.style, {
        overflow: "",
        height: "auto",
        minHeight: ""
      });
    }, c = r.on("change", (_) => {
      e.current && (e.current.style.minHeight = typeof _ == "number" ? `${_}px` : "");
    }), b = new ResizeObserver(([_]) => {
      if (!_) return;
      const w = _.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight, v = r.get(), x = typeof v == "number" ? v : f.current;
      if (f.current = w, l?.stop(), t || x === void 0 || Math.abs(x - w) < 0.5 || performance.now() - p.current > 160)
        return y();
      e.current && Object.assign(e.current.style, {
        overflow: "clip",
        height: `${x}px`,
        minHeight: `${x}px`
      }), u.current = !0, l = P(r, [x, w], {
        ...d.spring.smooth,
        onComplete: y
      });
    });
    return b.observe(o), () => {
      b.disconnect(), c(), l?.stop();
    };
  }, [r, t]), /* @__PURE__ */ s(j.div, { ref: e, className: h.frame, style: { height: r }, children: /* @__PURE__ */ s("div", { ref: i, className: h.content, children: g }) });
}
const H = 18;
function ge({
  option: n,
  selected: t,
  tabbable: g,
  reduce: e,
  delay: i,
  onToggle: r,
  onFocusChip: p,
  ref: f
}) {
  const u = E(), o = k(null), l = W(o, String(t), e), y = k(t ? H : 0), c = T(t ? 1 : 0), b = N(l, (m) => -m), _ = N(c, (m) => Math.min(m, 1.1)), w = N(c, (m) => Math.min(1, m * 1.4)), v = N(
    c,
    (m) => m >= 1 ? "none" : `blur(${((1 - m) * d.blur.subtle).toFixed(2)}px)`
  ), x = N(
    c,
    (m) => Math.min(1, Math.max(1e-3, m))
  );
  S(() => {
    y.current = t ? H : 0;
    const m = () => c.set(Math.max(0, (y.current + l.get()) / H));
    return m(), l.on("change", m);
  }, [t, l, c]);
  const L = e ? { layout: { duration: 0 }, default: O } : {
    layout: d.spring.morph,
    default: { ...d.spring.snappy, delay: i },
    opacity: { ...le, delay: i }
  };
  return /* @__PURE__ */ s(
    j.button,
    {
      ref: f,
      type: "button",
      className: h.chip,
      "data-chip": n.value,
      "aria-pressed": t,
      "aria-hidden": u ? void 0 : !0,
      tabIndex: u && g ? 0 : -1,
      onClick: () => r(n.value),
      onFocus: () => p(n.value),
      layout: "position",
      initial: e ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: e ? { opacity: 0, transition: O } : {
        opacity: 0,
        scale: 0.9,
        transition: {
          duration: d.duration.instant,
          ease: A
        }
      },
      transition: L,
      children: /* @__PURE__ */ R("span", { ref: o, className: h.body, "data-selected": t, children: [
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.surface,
            style: { right: b },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.check,
            style: {
              scale: _,
              opacity: w,
              filter: v
            },
            "aria-hidden": "true",
            children: /* @__PURE__ */ s(
              "svg",
              {
                width: 14,
                height: 14,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2.5,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /* @__PURE__ */ s(
                  j.path,
                  {
                    d: "M4 12.5 9.5 18 20 6.5",
                    style: { pathLength: x }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ s("span", { className: h.slot, "aria-hidden": "true" }),
        /* @__PURE__ */ s(j.span, { className: h.label, style: { x: l }, children: n.label })
      ] })
    }
  );
}
function ye({
  hidden: n,
  expanded: t,
  tabbable: g,
  reduce: e,
  onToggle: i,
  onFocusChip: r,
  ref: p
}) {
  const f = k(null), u = t ? "Show less" : `+${n} more`, o = W(f, u, e), l = N(o, (c) => -c), y = N(o, (c) => c / 2);
  return /* @__PURE__ */ s(
    j.button,
    {
      ref: p,
      type: "button",
      className: `${h.chip} ${h.more}`,
      "data-more": "",
      "aria-expanded": t,
      tabIndex: g ? 0 : -1,
      onClick: i,
      onFocus: () => r(F),
      layout: "position",
      transition: {
        layout: e ? { duration: 0 } : d.spring.morph
      },
      children: /* @__PURE__ */ R("span", { ref: f, className: h.body, children: [
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.surface,
            style: { right: l },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ s("span", { className: h.moreText, children: /* @__PURE__ */ s(B, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ s(
          X,
          {
            follow: y,
            className: h.moreLine,
            initial: e ? { opacity: 0 } : pe,
            animate: de,
            exit: e ? { opacity: 0, transition: O } : fe,
            transition: e ? O : {
              duration: d.duration.standard,
              ease: ue
            },
            children: u
          },
          u
        ) }) })
      ] })
    }
  );
}
function we({
  options: n,
  value: t,
  onValueChange: g,
  label: e,
  multiple: i = !0,
  maxVisible: r = 1 / 0,
  className: p
}) {
  const f = J(), u = !!Q(), [o, l] = C(!1), [y, c] = C(t), [b, _] = C(null), w = n.length > r, v = !w || o ? n : n.filter(
    (a, M) => M < r || y.includes(a.value) || t.includes(a.value)
  ), x = n.length - v.length, L = w && (o || x > 0), m = [
    ...v.map((a) => a.value),
    ...L ? [F] : []
  ], z = b !== null && m.includes(b) ? b : v.find((a) => t.includes(a.value))?.value ?? m[0];
  function q(a) {
    const M = t.includes(a);
    if (!i) return g(M ? [] : [a]);
    g(
      n.filter(
        ($) => $.value === a ? !M : t.includes($.value)
      ).map(($) => $.value)
    );
  }
  function G() {
    o && c(t), l(!o);
  }
  function D(a) {
    const M = Array.from(
      a.currentTarget.querySelectorAll(
        ":is(button[data-chip], button[data-more]):not([aria-hidden='true'])"
      )
    );
    K(a, M);
  }
  return /* @__PURE__ */ s(U, { id: f, children: /* @__PURE__ */ s(he, { morphKey: `${o}|${t.join(",")}`, reduce: u, children: /* @__PURE__ */ s(
    "div",
    {
      className: [h.group, p].filter(Boolean).join(" "),
      role: "group",
      "aria-label": e,
      onKeyDown: D,
      children: /* @__PURE__ */ R(B, { mode: "popLayout", initial: !1, children: [
        v.map((a, M) => /* @__PURE__ */ s(
          ge,
          {
            option: a,
            selected: t.includes(a.value),
            tabbable: z === a.value,
            reduce: u,
            delay: o ? Math.min(
              Math.max(0, M - r) * d.stagger.item,
              0.3
            ) : 0,
            onToggle: q,
            onFocusChip: _
          },
          a.value
        )),
        L ? /* @__PURE__ */ s(
          ye,
          {
            hidden: x,
            expanded: o,
            tabbable: z === F,
            reduce: u,
            onToggle: G,
            onFocusChip: _
          },
          F
        ) : null
      ] })
    }
  ) }) });
}
export {
  we as ChipGroup,
  we as default
};
