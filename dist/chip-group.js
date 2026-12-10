import "./chip-group.css";
import { jsx as a, jsxs as E } from "react/jsx-runtime";
import { useId as J, useState as H, useRef as j, useLayoutEffect as S, useEffect as B } from "react";
import { useReducedMotion as Q, LayoutGroup as X, AnimatePresence as D, useMotionValue as T, animate as W, motion as M, useIsPresent as q, useTransform as N } from "motion/react";
import { m as d } from "./chunks/pui-foundation-BrmobllZ.js";
const Y = "_frame_1mok5_4", Z = "_content_1mok5_7", V = "_group_1mok5_10", ee = "_chip_1mok5_19", te = "_body_1mok5_38", ne = "_surface_1mok5_53", oe = "_check_1mok5_67", re = "_slot_1mok5_82", se = "_label_1mok5_89", ae = "_more_1mok5_117", ie = "_moreText_1mok5_127", ce = "_moreLine_1mok5_133", p = {
  frame: Y,
  content: Z,
  group: V,
  chip: ee,
  body: te,
  surface: ne,
  check: oe,
  slot: re,
  label: se,
  more: ae,
  moreText: ie,
  moreLine: ce
}, $ = "\0more", C = [...d.ease.standard], ue = [...d.ease.enter], le = {
  duration: d.duration.fast,
  ease: C
}, F = {
  duration: d.duration.fast,
  ease: C
}, me = {
  duration: d.duration.fast,
  ease: C
}, de = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, fe = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${d.blur.soft}px)`
}, he = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${d.blur.subtle}px)`,
  transition: me
};
function P(n, t, g) {
  const e = T(0), i = j(null);
  return S(() => {
    const o = n.current;
    if (!o) return;
    const f = o.offsetWidth, h = i.current;
    if (i.current = f, h === null || h === f) return;
    if (g) {
      e.jump(0);
      return;
    }
    const u = e.getVelocity();
    e.jump(e.get() + h - f), W(e, 0, { ...d.spring.morph, velocity: u });
  }, [t, e, n, g]), B(() => {
    const o = n.current;
    if (!o || typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(() => {
      i.current = o.offsetWidth;
    });
    return f.observe(o), () => f.disconnect();
  }, [n]), e;
}
function pe({
  morphKey: n,
  reduce: t,
  children: g
}) {
  const e = j(null), i = j(null), o = T("auto"), f = j(0), h = j(void 0), u = j(!1);
  return S(() => {
    f.current = performance.now();
    const r = e.current;
    if (t || !r || h.current === void 0) return;
    const l = o.get(), b = typeof l == "number" ? l : h.current;
    o.jump(b), Object.assign(r.style, {
      overflow: "clip",
      height: `${b}px`,
      minHeight: `${b}px`
    });
    let c = 0;
    const _ = requestAnimationFrame(() => {
      c = requestAnimationFrame(() => {
        u.current || (o.jump("auto"), e.current && Object.assign(e.current.style, {
          overflow: "",
          height: "auto",
          minHeight: ""
        }));
      });
    });
    return () => {
      cancelAnimationFrame(_), cancelAnimationFrame(c);
    };
  }, [n, t, o]), B(() => {
    const r = i.current;
    if (!r || typeof ResizeObserver > "u") return;
    let l;
    const b = () => {
      u.current = !1, o.jump("auto"), e.current && Object.assign(e.current.style, {
        overflow: "",
        height: "auto",
        minHeight: ""
      });
    }, c = o.on("change", (x) => {
      e.current && (e.current.style.minHeight = typeof x == "number" ? `${x}px` : "");
    }), _ = new ResizeObserver(([x]) => {
      if (!x) return;
      const L = x.borderBoxSize?.[0]?.blockSize ?? r.offsetHeight, w = o.get(), k = typeof w == "number" ? w : h.current;
      if (h.current = L, l?.stop(), t || k === void 0 || Math.abs(k - L) < 0.5 || performance.now() - f.current > 160)
        return b();
      e.current && Object.assign(e.current.style, {
        overflow: "clip",
        height: `${k}px`,
        minHeight: `${k}px`
      }), u.current = !0, l = W(o, [k, L], {
        ...d.spring.smooth,
        onComplete: b
      });
    });
    return _.observe(r), () => {
      _.disconnect(), c(), l?.stop();
    };
  }, [o, t]), /* @__PURE__ */ a(M.div, { ref: e, className: p.frame, style: { height: o }, children: /* @__PURE__ */ a("div", { ref: i, className: p.content, children: g }) });
}
function ge({
  follow: n,
  style: t,
  ...g
}) {
  const e = q(), i = T(0);
  return S(() => {
    !e && n && i.jump(n.get());
  }, [e, n, i]), /* @__PURE__ */ a(
    M.span,
    {
      ...g,
      style: n ? { ...t, x: e ? n : i } : t,
      "aria-hidden": e ? g["aria-hidden"] : !0
    }
  );
}
const R = 18;
function ye({
  option: n,
  selected: t,
  tabbable: g,
  reduce: e,
  delay: i,
  onToggle: o,
  onFocusChip: f,
  ref: h
}) {
  const u = q(), r = j(null), l = P(r, String(t), e), b = j(t ? R : 0), c = T(t ? 1 : 0), _ = N(l, (m) => -m), x = N(c, (m) => Math.min(m, 1.1)), L = N(c, (m) => Math.min(1, m * 1.4)), w = N(
    c,
    (m) => m >= 1 ? "none" : `blur(${((1 - m) * d.blur.subtle).toFixed(2)}px)`
  ), k = N(
    c,
    (m) => Math.min(1, Math.max(1e-3, m))
  );
  S(() => {
    b.current = t ? R : 0;
    const m = () => c.set(Math.max(0, (b.current + l.get()) / R));
    return m(), l.on("change", m);
  }, [t, l, c]);
  const O = e ? { layout: { duration: 0 }, default: F } : {
    layout: d.spring.morph,
    default: { ...d.spring.snappy, delay: i },
    opacity: { ...le, delay: i }
  };
  return /* @__PURE__ */ a(
    M.button,
    {
      ref: h,
      type: "button",
      className: p.chip,
      "data-chip": n.value,
      "aria-pressed": t,
      "aria-hidden": u ? void 0 : !0,
      tabIndex: u && g ? 0 : -1,
      onClick: () => o(n.value),
      onFocus: () => f(n.value),
      layout: "position",
      initial: e ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: e ? { opacity: 0, transition: F } : {
        opacity: 0,
        scale: 0.9,
        transition: {
          duration: d.duration.instant,
          ease: C
        }
      },
      transition: O,
      children: /* @__PURE__ */ E("span", { ref: r, className: p.body, "data-selected": t, children: [
        /* @__PURE__ */ a(
          M.span,
          {
            className: p.surface,
            style: { right: _ },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ a(
          M.span,
          {
            className: p.check,
            style: {
              scale: x,
              opacity: L,
              filter: w
            },
            "aria-hidden": "true",
            children: /* @__PURE__ */ a(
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
                children: /* @__PURE__ */ a(
                  M.path,
                  {
                    d: "M4 12.5 9.5 18 20 6.5",
                    style: { pathLength: k }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ a("span", { className: p.slot, "aria-hidden": "true" }),
        /* @__PURE__ */ a(M.span, { className: p.label, style: { x: l }, children: n.label })
      ] })
    }
  );
}
function be({
  hidden: n,
  expanded: t,
  tabbable: g,
  reduce: e,
  onToggle: i,
  onFocusChip: o,
  ref: f
}) {
  const h = j(null), u = t ? "Show less" : `+${n} more`, r = P(h, u, e), l = N(r, (c) => -c), b = N(r, (c) => c / 2);
  return /* @__PURE__ */ a(
    M.button,
    {
      ref: f,
      type: "button",
      className: `${p.chip} ${p.more}`,
      "data-more": "",
      "aria-expanded": t,
      tabIndex: g ? 0 : -1,
      onClick: i,
      onFocus: () => o($),
      layout: "position",
      transition: {
        layout: e ? { duration: 0 } : d.spring.morph
      },
      children: /* @__PURE__ */ E("span", { ref: h, className: p.body, children: [
        /* @__PURE__ */ a(
          M.span,
          {
            className: p.surface,
            style: { right: l },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ a("span", { className: p.moreText, children: /* @__PURE__ */ a(D, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
          ge,
          {
            follow: b,
            className: p.moreLine,
            initial: e ? { opacity: 0 } : fe,
            animate: de,
            exit: e ? { opacity: 0, transition: F } : he,
            transition: e ? F : {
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
  maxVisible: o = 1 / 0,
  className: f
}) {
  const h = J(), u = !!Q(), [r, l] = H(!1), [b, c] = H(t), [_, x] = H(null), L = n.length > o, w = !L || r ? n : n.filter(
    (s, v) => v < o || b.includes(s.value) || t.includes(s.value)
  ), k = n.length - w.length, O = L && (r || k > 0), m = [
    ...w.map((s) => s.value),
    ...O ? [$] : []
  ], z = _ !== null && m.includes(_) ? _ : w.find((s) => t.includes(s.value))?.value ?? m[0];
  function G(s) {
    const v = t.includes(s);
    if (!i) return g(v ? [] : [s]);
    g(
      n.filter(
        (y) => y.value === s ? !v : t.includes(y.value)
      ).map((y) => y.value)
    );
  }
  function K() {
    r && c(t), l(!r);
  }
  function U(s) {
    const v = Array.from(
      s.currentTarget.querySelectorAll(
        ":is(button[data-chip], button[data-more]):not([aria-hidden='true'])"
      )
    ), y = v.indexOf(document.activeElement);
    if (y < 0) return;
    const A = v.length - 1, I = {
      ArrowRight: y === A ? 0 : y + 1,
      ArrowDown: y === A ? 0 : y + 1,
      ArrowLeft: y === 0 ? A : y - 1,
      ArrowUp: y === 0 ? A : y - 1,
      Home: 0,
      End: A
    };
    s.key in I && (s.preventDefault(), v[I[s.key]].focus());
  }
  return /* @__PURE__ */ a(X, { id: h, children: /* @__PURE__ */ a(pe, { morphKey: `${r}|${t.join(",")}`, reduce: u, children: /* @__PURE__ */ a(
    "div",
    {
      className: [p.group, f].filter(Boolean).join(" "),
      role: "group",
      "aria-label": e,
      onKeyDown: U,
      children: /* @__PURE__ */ E(D, { mode: "popLayout", initial: !1, children: [
        w.map((s, v) => /* @__PURE__ */ a(
          ye,
          {
            option: s,
            selected: t.includes(s.value),
            tabbable: z === s.value,
            reduce: u,
            delay: r ? Math.min(
              Math.max(0, v - o) * d.stagger.item,
              0.3
            ) : 0,
            onToggle: G,
            onFocusChip: x
          },
          s.value
        )),
        O ? /* @__PURE__ */ a(
          be,
          {
            hidden: k,
            expanded: r,
            tabbable: z === $,
            reduce: u,
            onToggle: K,
            onFocusChip: x
          },
          $
        ) : null
      ] })
    }
  ) }) });
}
export {
  we as ChipGroup,
  we as default
};
