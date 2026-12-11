import "./chip-group.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as H } from "react/jsx-runtime";
import { useId as U, useState as T, useRef as M, useLayoutEffect as R, useEffect as P } from "react";
import { useReducedMotion as J, LayoutGroup as Q, AnimatePresence as B, useMotionValue as E, animate as D, motion as L, useIsPresent as X, useTransform as N } from "motion/react";
import { P as Y } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m } from "./chunks/motion-tokens-CDoU2NWO.js";
const Z = "_frame_1mok5_4", V = "_content_1mok5_7", ee = "_group_1mok5_10", te = "_chip_1mok5_19", ne = "_body_1mok5_38", oe = "_surface_1mok5_53", re = "_check_1mok5_67", se = "_slot_1mok5_82", ae = "_label_1mok5_89", ie = "_more_1mok5_117", ce = "_moreText_1mok5_127", le = "_moreLine_1mok5_133", p = {
  frame: Z,
  content: V,
  group: ee,
  chip: te,
  body: ne,
  surface: oe,
  check: re,
  slot: se,
  label: ae,
  more: ie,
  moreText: ce,
  moreLine: le
}, $ = "\0more", S = [...m.ease.standard], ue = [...m.ease.enter], me = {
  duration: m.duration.fast,
  ease: S
}, F = {
  duration: m.duration.fast,
  ease: S
}, de = {
  duration: m.duration.fast,
  ease: S
}, fe = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, pe = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${m.blur.soft}px)`
}, he = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${m.blur.subtle}px)`,
  transition: de
};
function W(s, t, b) {
  const e = E(0), g = M(null);
  return R(() => {
    const n = s.current;
    if (!n) return;
    const d = n.offsetWidth, f = g.current;
    if (g.current = d, f === null || f === d) return;
    if (b) {
      e.jump(0);
      return;
    }
    const c = e.getVelocity();
    e.jump(e.get() + f - d), D(e, 0, { ...m.spring.morph, velocity: c });
  }, [t, e, s, b]), P(() => {
    const n = s.current;
    if (!n || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver(() => {
      g.current = n.offsetWidth;
    });
    return d.observe(n), () => d.disconnect();
  }, [s]), e;
}
function ge({
  morphKey: s,
  reduce: t,
  children: b
}) {
  const e = M(null), g = M(null), n = E("auto"), d = M(0), f = M(void 0), c = M(!1);
  return R(() => {
    d.current = performance.now();
    const o = e.current;
    if (t || !o || f.current === void 0) return;
    const l = n.get(), y = typeof l == "number" ? l : f.current;
    n.jump(y), Object.assign(o.style, {
      overflow: "clip",
      height: `${y}px`,
      minHeight: `${y}px`
    });
    let i = 0;
    const _ = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        c.current || (n.jump("auto"), e.current && Object.assign(e.current.style, {
          overflow: "",
          height: "auto",
          minHeight: ""
        }));
      });
    });
    return () => {
      cancelAnimationFrame(_), cancelAnimationFrame(i);
    };
  }, [s, t, n]), P(() => {
    const o = g.current;
    if (!o || typeof ResizeObserver > "u") return;
    let l;
    const y = () => {
      c.current = !1, n.jump("auto"), e.current && Object.assign(e.current.style, {
        overflow: "",
        height: "auto",
        minHeight: ""
      });
    }, i = n.on("change", (x) => {
      e.current && (e.current.style.minHeight = typeof x == "number" ? `${x}px` : "");
    }), _ = new ResizeObserver(([x]) => {
      if (!x) return;
      const j = x.borderBoxSize?.[0]?.blockSize ?? o.offsetHeight, w = n.get(), k = typeof w == "number" ? w : f.current;
      if (f.current = j, l?.stop(), t || k === void 0 || Math.abs(k - j) < 0.5 || performance.now() - d.current > 160)
        return y();
      e.current && Object.assign(e.current.style, {
        overflow: "clip",
        height: `${k}px`,
        minHeight: `${k}px`
      }), c.current = !0, l = D(n, [k, j], {
        ...m.spring.smooth,
        onComplete: y
      });
    });
    return _.observe(o), () => {
      _.disconnect(), i(), l?.stop();
    };
  }, [n, t]), /* @__PURE__ */ a(L.div, { ref: e, className: p.frame, style: { height: n }, children: /* @__PURE__ */ a("div", { ref: g, className: p.content, children: b }) });
}
const C = 18;
function ye({
  option: s,
  selected: t,
  tabbable: b,
  reduce: e,
  delay: g,
  onToggle: n,
  onFocusChip: d,
  ref: f
}) {
  const c = X(), o = M(null), l = W(o, String(t), e), y = M(t ? C : 0), i = E(t ? 1 : 0), _ = N(l, (u) => -u), x = N(i, (u) => Math.min(u, 1.1)), j = N(i, (u) => Math.min(1, u * 1.4)), w = N(
    i,
    (u) => u >= 1 ? "none" : `blur(${((1 - u) * m.blur.subtle).toFixed(2)}px)`
  ), k = N(
    i,
    (u) => Math.min(1, Math.max(1e-3, u))
  );
  R(() => {
    y.current = t ? C : 0;
    const u = () => i.set(Math.max(0, (y.current + l.get()) / C));
    return u(), l.on("change", u);
  }, [t, l, i]);
  const O = e ? { layout: { duration: 0 }, default: F } : {
    layout: m.spring.morph,
    default: { ...m.spring.snappy, delay: g },
    opacity: { ...me, delay: g }
  };
  return /* @__PURE__ */ a(
    L.button,
    {
      ref: f,
      type: "button",
      className: p.chip,
      "data-chip": s.value,
      "aria-pressed": t,
      "aria-hidden": c ? void 0 : !0,
      tabIndex: c && b ? 0 : -1,
      onClick: () => n(s.value),
      onFocus: () => d(s.value),
      layout: "position",
      initial: e ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: e ? { opacity: 0, transition: F } : {
        opacity: 0,
        scale: 0.9,
        transition: {
          duration: m.duration.instant,
          ease: S
        }
      },
      transition: O,
      children: /* @__PURE__ */ H("span", { ref: o, className: p.body, "data-selected": t, children: [
        /* @__PURE__ */ a(
          L.span,
          {
            className: p.surface,
            style: { right: _ },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ a(
          L.span,
          {
            className: p.check,
            style: {
              scale: x,
              opacity: j,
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
                  L.path,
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
        /* @__PURE__ */ a(L.span, { className: p.label, style: { x: l }, children: s.label })
      ] })
    }
  );
}
function be({
  hidden: s,
  expanded: t,
  tabbable: b,
  reduce: e,
  onToggle: g,
  onFocusChip: n,
  ref: d
}) {
  const f = M(null), c = t ? "Show less" : `+${s} more`, o = W(f, c, e), l = N(o, (i) => -i), y = N(o, (i) => i / 2);
  return /* @__PURE__ */ a(
    L.button,
    {
      ref: d,
      type: "button",
      className: `${p.chip} ${p.more}`,
      "data-more": "",
      "aria-expanded": t,
      tabIndex: b ? 0 : -1,
      onClick: g,
      onFocus: () => n($),
      layout: "position",
      transition: {
        layout: e ? { duration: 0 } : m.spring.morph
      },
      children: /* @__PURE__ */ H("span", { ref: f, className: p.body, children: [
        /* @__PURE__ */ a(
          L.span,
          {
            className: p.surface,
            style: { right: l },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ a("span", { className: p.moreText, children: /* @__PURE__ */ a(B, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ a(
          Y,
          {
            follow: y,
            className: p.moreLine,
            initial: e ? { opacity: 0 } : pe,
            animate: fe,
            exit: e ? { opacity: 0, transition: F } : he,
            transition: e ? F : {
              duration: m.duration.standard,
              ease: ue
            },
            children: c
          },
          c
        ) }) })
      ] })
    }
  );
}
function je({
  options: s,
  value: t,
  onValueChange: b,
  label: e,
  multiple: g = !0,
  maxVisible: n = 1 / 0,
  className: d
}) {
  const f = U(), c = !!J(), [o, l] = T(!1), [y, i] = T(t), [_, x] = T(null), j = s.length > n, w = !j || o ? s : s.filter(
    (r, v) => v < n || y.includes(r.value) || t.includes(r.value)
  ), k = s.length - w.length, O = j && (o || k > 0), u = [
    ...w.map((r) => r.value),
    ...O ? [$] : []
  ], z = _ !== null && u.includes(_) ? _ : w.find((r) => t.includes(r.value))?.value ?? u[0];
  function q(r) {
    const v = t.includes(r);
    if (!g) return b(v ? [] : [r]);
    b(
      s.filter(
        (h) => h.value === r ? !v : t.includes(h.value)
      ).map((h) => h.value)
    );
  }
  function G() {
    o && i(t), l(!o);
  }
  function K(r) {
    const v = Array.from(
      r.currentTarget.querySelectorAll(
        ":is(button[data-chip], button[data-more]):not([aria-hidden='true'])"
      )
    ), h = v.indexOf(document.activeElement);
    if (h < 0) return;
    const A = v.length - 1, I = {
      ArrowRight: h === A ? 0 : h + 1,
      ArrowDown: h === A ? 0 : h + 1,
      ArrowLeft: h === 0 ? A : h - 1,
      ArrowUp: h === 0 ? A : h - 1,
      Home: 0,
      End: A
    };
    r.key in I && (r.preventDefault(), v[I[r.key]].focus());
  }
  return /* @__PURE__ */ a(Q, { id: f, children: /* @__PURE__ */ a(ge, { morphKey: `${o}|${t.join(",")}`, reduce: c, children: /* @__PURE__ */ a(
    "div",
    {
      className: [p.group, d].filter(Boolean).join(" "),
      role: "group",
      "aria-label": e,
      onKeyDown: K,
      children: /* @__PURE__ */ H(B, { mode: "popLayout", initial: !1, children: [
        w.map((r, v) => /* @__PURE__ */ a(
          ye,
          {
            option: r,
            selected: t.includes(r.value),
            tabbable: z === r.value,
            reduce: c,
            delay: o ? Math.min(
              Math.max(0, v - n) * m.stagger.item,
              0.3
            ) : 0,
            onToggle: q,
            onFocusChip: x
          },
          r.value
        )),
        O ? /* @__PURE__ */ a(
          be,
          {
            hidden: k,
            expanded: o,
            tabbable: z === $,
            reduce: c,
            onToggle: G,
            onFocusChip: x
          },
          $
        ) : null
      ] })
    }
  ) }) });
}
export {
  je as ChipGroup,
  je as default
};
