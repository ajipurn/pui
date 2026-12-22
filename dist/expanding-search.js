import "./expanding-search.css";
import "./pui-foundation.css";
import { jsxs as T, jsx as o, Fragment as gt } from "react/jsx-runtime";
import { inputHints as _t, isComposing as vt } from "@ui-sdk/core";
import { useId as bt, useRef as x, useState as Q, useCallback as xt, useLayoutEffect as ot, useMemo as pt } from "react";
import { flushSync as dt } from "react-dom";
import { u as wt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as X, useMotionValueEvent as Nt, motion as R, AnimatePresence as F, animate as P } from "motion/react";
import { IconSearch as kt, IconX as Mt } from "@tabler/icons-react";
import { m as n } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Lt = "_root_yogoa_4", Ct = "_shell_yogoa_10", $t = "_panel_yogoa_27", It = "_trigger_yogoa_30", Tt = "_input_yogoa_30", Rt = "_clear_yogoa_34", Dt = "_icon_yogoa_41", Ot = "_body_yogoa_53", jt = "_view_yogoa_54", Ht = "_listbox_yogoa_56", St = "_group_yogoa_57", Et = "_groupLabel_yogoa_58", At = "_option_yogoa_61", zt = "_highlight_yogoa_62", Ft = "_optionIcon_yogoa_70", Pt = "_optionMeta_yogoa_72", Bt = "_optionText_yogoa_73", Kt = "_optionTitle_yogoa_74", Vt = "_mark_yogoa_77", Wt = "_empty_yogoa_78", Qt = "_emptyTitle_yogoa_79", Ut = "_emptyHint_yogoa_80", Xt = "_srOnly_yogoa_81", r = {
  root: Lt,
  shell: Ct,
  panel: $t,
  trigger: It,
  input: Tt,
  clear: Rt,
  icon: Dt,
  body: Ot,
  view: jt,
  listbox: Ht,
  group: St,
  groupLabel: Et,
  option: At,
  highlight: zt,
  optionIcon: Ft,
  optionMeta: Pt,
  optionText: Bt,
  optionTitle: Kt,
  mark: Vt,
  empty: Wt,
  emptyTitle: Qt,
  emptyHint: Ut,
  srOnly: Xt
}, E = [...n.ease.enter], U = [...n.ease.standard], et = 40;
function Zt(c, i, a) {
  const s = i.toLocaleLowerCase(), p = [];
  return c.forEach((e, u) => {
    const d = e.title.toLocaleLowerCase(), g = d.indexOf(s), C = [e.meta ?? "", ...e.keywords ?? []].some(
      (O) => O.toLocaleLowerCase().includes(s)
    ), D = g === 0 ? 0 : g > 0 && /[\s\-/]/.test(d[g - 1]) ? 1 : g > 0 ? 2 : C ? 3 : -1;
    D >= 0 && p.push({ item: e, score: D, order: u });
  }), p.sort((e, u) => e.score - u.score || e.order - u.order).slice(0, a).map((e) => e.item);
}
function qt(c, i) {
  const a = /* @__PURE__ */ new Map();
  i.forEach((p, e) => {
    const u = p.group ?? "";
    a.has(u) || a.set(u, e);
  });
  const s = /* @__PURE__ */ new Map();
  return c.forEach((p) => {
    const e = p.group ?? "";
    s.set(e, [...s.get(e) ?? [], p]);
  }), [...s].sort((p, e) => (a.get(p[0]) ?? 0) - (a.get(e[0]) ?? 0)).map(([p, e]) => ({ name: p, items: e }));
}
function Gt({ text: c, query: i }) {
  const a = i ? c.toLocaleLowerCase().indexOf(i.toLocaleLowerCase()) : -1;
  return a < 0 ? c : /* @__PURE__ */ T(gt, { children: [
    c.slice(0, a),
    /* @__PURE__ */ o("mark", { className: r.mark, children: c.slice(a, a + i.length) }),
    c.slice(a + i.length)
  ] });
}
function Jt({
  width: c,
  reduced: i,
  children: a
}) {
  const s = x(null), p = x(null), e = X(0);
  return ot(() => {
    const u = s.current, d = p.current;
    if (!u || !d || typeof ResizeObserver > "u") return;
    const g = new ResizeObserver(() => {
      const C = d.offsetHeight + u.offsetHeight - u.clientHeight;
      i ? e.jump(C) : P(e, C, n.spring.smooth);
    });
    return g.observe(d), () => g.disconnect();
  }, [e, i]), /* @__PURE__ */ o(
    R.div,
    {
      ref: s,
      className: r.panel,
      style: { width: c, height: i ? "auto" : e },
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          duration: i ? 0.15 : n.duration.fast,
          ease: E
        }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: i ? 0.1 : n.duration.instant,
          ease: U
        }
      },
      children: /* @__PURE__ */ o("div", { ref: p, className: r.body, children: a })
    }
  );
}
function Yt(c, i) {
  let a = 0, s = c;
  for (; s && s !== i; )
    a += s.offsetTop, s = s.offsetParent;
  return a;
}
function te({
  id: c,
  label: i,
  groups: a,
  query: s,
  activeIndex: p,
  optionId: e,
  reduced: u,
  keyboard: d,
  onHover: g,
  onChoose: C
}) {
  const D = x(null), O = a.flatMap((l) => l.items), M = O.map((l) => l.id).join("|"), f = O[p], $ = f ? e(f) : "", _ = X(0), w = X(1), j = x(null);
  return ot(() => {
    const l = D.current, L = $ ? document.getElementById($) : null;
    if (!l || !L) {
      j.current = null;
      return;
    }
    const m = Yt(L, l), y = j.current;
    if (j.current = { id: $, set: M, top: m }, y?.id !== $) {
      if (y && y.set === M && !u && !d.current) {
        const N = _.getVelocity();
        _.jump(y.top + _.get() - m), P(_, 0, { ...n.spring.snappy, velocity: N });
      } else
        _.jump(0), u || y && y.set === M ? w.jump(1) : (w.jump(0), P(w, 1, {
          duration: n.duration.instant,
          ease: E
        }));
      d.current && L.scrollIntoView({ block: "nearest" });
    }
  }, [$, M, u, _, w, d]), /* @__PURE__ */ o(
    "div",
    {
      ref: D,
      id: c,
      role: "listbox",
      "aria-label": i,
      className: r.listbox,
      children: /* @__PURE__ */ o(F, { mode: "popLayout", initial: !1, children: a.map((l) => {
        const L = `${c}-${l.name || "results"}`.replace(
          /\s+/g,
          "-"
        );
        return /* @__PURE__ */ T(
          R.div,
          {
            role: "group",
            "aria-labelledby": l.name ? L : void 0,
            className: r.group,
            layout: u ? !1 : "position",
            layoutDependency: M,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: {
              opacity: 0,
              transition: { duration: n.duration.instant }
            },
            transition: {
              opacity: { duration: n.duration.fast, ease: E },
              layout: n.spring.smooth
            },
            children: [
              l.name && /* @__PURE__ */ o(
                "div",
                {
                  id: L,
                  className: r.groupLabel,
                  role: "presentation",
                  children: l.name
                }
              ),
              /* @__PURE__ */ o(F, { mode: "popLayout", initial: !1, children: l.items.map((m) => {
                const y = O.indexOf(m), N = y === p;
                return /* @__PURE__ */ T(
                  R.div,
                  {
                    id: e(m),
                    role: "option",
                    "aria-selected": N,
                    "data-active": N || void 0,
                    className: r.option,
                    layout: u ? !1 : "position",
                    layoutDependency: M,
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: {
                      opacity: 0,
                      transition: { duration: n.duration.instant }
                    },
                    transition: {
                      opacity: {
                        duration: n.duration.fast,
                        ease: E
                      },
                      layout: n.spring.smooth
                    },
                    onPointerMove: () => {
                      N || (d.current = !1, g(y));
                    },
                    onMouseDown: (A) => A.preventDefault(),
                    onClick: () => C(m),
                    children: [
                      N && /* @__PURE__ */ o(
                        R.span,
                        {
                          className: r.highlight,
                          style: { y: _, opacity: w },
                          "aria-hidden": "true"
                        }
                      ),
                      m.icon && /* @__PURE__ */ o("span", { className: r.optionIcon, "aria-hidden": "true", children: m.icon }),
                      /* @__PURE__ */ T("span", { className: r.optionText, children: [
                        /* @__PURE__ */ o("span", { className: r.optionTitle, children: /* @__PURE__ */ o(Gt, { text: m.title, query: s }) }),
                        m.meta && /* @__PURE__ */ o("span", { className: r.optionMeta, children: m.meta })
                      ] })
                    ]
                  },
                  m.id
                );
              }) })
            ]
          },
          l.name
        );
      }) })
    }
  );
}
function ue({
  label: c,
  items: i,
  suggestions: a = [],
  suggestionsLabel: s = "Recent",
  placeholder: p,
  onSelect: e,
  onExpandedChange: u,
  expandedWidth: d = 360,
  maxResults: g = 6,
  anchor: C = "end",
  emptyHint: D = "Try a shorter word or check the spelling.",
  className: O
}) {
  const M = bt(), f = wt(), $ = x(null), _ = x(null), w = x(null), j = x(null), [l, L] = Q(!1), [m, y] = Q(!1), [N, A] = Q(""), [ft, z] = Q(-1), H = x(!1), B = x({ collapsed: et, expanded: d }), v = X(et), Z = x(!1), q = xt((t) => {
    const { collapsed: b, expanded: W } = B.current;
    _.current?.style.setProperty(
      "--es-open",
      String(
        Math.min(
          1,
          Math.max(0, (t - b) / Math.max(1, W - b))
        )
      )
    );
  }, []);
  Nt(v, "change", q), ot(() => {
    const t = $.current, b = _.current;
    if (!t || !b) return;
    const W = () => {
      const Y = parseFloat(getComputedStyle(b).height) || et, tt = Math.max(
        Y,
        Math.min(d, t.clientWidth)
      );
      B.current = { collapsed: Y, expanded: tt }, t.style.setProperty("--es-width", `${tt}px`);
      const ut = H.current ? tt : Y;
      v.isAnimating() ? P(v, ut, n.spring.morph) : v.jump(ut), q(v.get());
    };
    if (W(), typeof ResizeObserver > "u") return;
    const ct = new ResizeObserver(W);
    return ct.observe(t), () => ct.disconnect();
  }, [d, v, q]);
  const nt = (t) => {
    f ? v.jump(t) : P(
      v,
      t,
      t >= v.get() ? n.spring.morph : n.spring.smooth
    );
  };
  function mt() {
    H.current || (H.current = !0, dt(() => {
      L(!0), y(!0);
    }), w.current?.focus({ preventScroll: !0 }), nt(B.current.expanded), u?.(!0));
  }
  function G(t) {
    H.current && (H.current = !1, dt(() => {
      L(!1), y(!1), A(""), z(-1);
    }), t && j.current?.focus({ preventScroll: !0 }), nt(B.current.collapsed), u?.(!1));
  }
  const I = N.trim(), J = pt(
    () => I ? Zt(i, I, g) : [],
    [i, I, g]
  ), h = I ? J.length ? "results" : "empty" : a.length ? "suggestions" : null, at = pt(
    () => h === "suggestions" ? [{ name: s, items: a }] : h === "results" ? qt(J, i) : [],
    [h, a, s, J, i]
  ), k = at.flatMap((t) => t.items), K = Math.min(ft, k.length - 1), V = k[K], it = (t) => `${M}-${h}-${t.id}`, rt = `${M}-${h}-listbox`, S = l && m && h !== null, yt = S ? h === "empty" ? `No results for ${I}` : h === "results" ? `${k.length} ${k.length === 1 ? "result" : "results"}` : `${k.length} ${s.toLocaleLowerCase()} ${k.length === 1 ? "item" : "items"}` : "";
  function st(t) {
    G(!0), e?.(t);
  }
  function ht(t) {
    if (!vt(t)) {
      if (t.key === "Escape") {
        t.preventDefault(), G(!0);
        return;
      }
      if (!(!S || !k.length))
        if (t.key === "ArrowDown" || t.key === "ArrowUp") {
          t.preventDefault();
          const b = t.key === "ArrowDown" ? 1 : -1;
          Z.current = !0, z(
            K < 0 ? b > 0 ? 0 : k.length - 1 : (K + b + k.length) % k.length
          );
        } else t.key === "Enter" && V && (t.preventDefault(), st(V));
    }
  }
  const lt = f ? { opacity: 0 } : { opacity: 0, scale: 0.7, filter: `blur(${n.blur.subtle}px)` };
  return /* @__PURE__ */ T(
    "div",
    {
      ref: $,
      className: [r.root, O].filter(Boolean).join(" "),
      "data-anchor": C,
      children: [
        /* @__PURE__ */ T(
          R.div,
          {
            ref: _,
            className: r.shell,
            "data-expanded": l || void 0,
            style: { width: v },
            children: [
              /* @__PURE__ */ o(
                "button",
                {
                  ref: j,
                  type: "button",
                  className: r.trigger,
                  "aria-label": c,
                  hidden: l,
                  onClick: mt
                }
              ),
              /* @__PURE__ */ o(
                kt,
                {
                  className: r.icon,
                  size: "var(--pui-icon-lg)",
                  strokeWidth: "var(--pui-icon-stroke, 2)",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ o(
                R.input,
                {
                  ref: w,
                  className: r.input,
                  type: "text",
                  role: "combobox",
                  inert: !l,
                  value: N,
                  placeholder: p ?? c,
                  "aria-label": c,
                  "aria-expanded": S,
                  "aria-controls": S && h !== "empty" ? rt : void 0,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": S && V ? it(V) : void 0,
                  ..._t("search"),
                  autoCorrect: "off",
                  spellCheck: !1,
                  enterKeyHint: "search",
                  initial: !1,
                  animate: { opacity: l ? 1 : 0 },
                  transition: l ? {
                    duration: f ? 0.15 : 0.2,
                    ease: E,
                    delay: f ? 0 : 0.08
                  } : { duration: f ? 0.1 : 0.08, ease: U },
                  onChange: (t) => {
                    const b = t.target.value;
                    A(b), z(b.trim() ? 0 : -1), Z.current = !1;
                  },
                  onFocus: () => y(!0),
                  onBlur: () => {
                    typeof document < "u" && !document.hasFocus() || (y(!1), H.current && !w.current?.value.trim() && G(!1));
                  },
                  onKeyDown: ht
                }
              ),
              /* @__PURE__ */ o(F, { initial: !1, children: l && N && /* @__PURE__ */ o(
                R.button,
                {
                  type: "button",
                  tabIndex: -1,
                  className: r.clear,
                  "aria-label": "Clear search",
                  onMouseDown: (t) => t.preventDefault(),
                  onClick: () => {
                    A(""), z(-1), w.current?.focus({ preventScroll: !0 });
                  },
                  initial: lt,
                  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
                  exit: {
                    ...lt,
                    transition: {
                      duration: f ? 0.1 : n.duration.instant,
                      ease: U
                    }
                  },
                  transition: f ? { duration: n.duration.fast } : {
                    ...n.spring.snappy,
                    opacity: { duration: n.duration.fast },
                    filter: { duration: n.duration.fast }
                  },
                  children: /* @__PURE__ */ o(Mt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                },
                "clear"
              ) })
            ]
          }
        ),
        /* @__PURE__ */ o(F, { children: S && /* @__PURE__ */ o(Jt, { width: v, reduced: f, children: /* @__PURE__ */ o(F, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ o(
          R.div,
          {
            className: r.view,
            initial: f ? { opacity: 0 } : {
              opacity: 0,
              filter: `blur(${n.blur.subtle}px)`
            },
            animate: { opacity: 1, filter: "blur(0px)" },
            exit: {
              opacity: 0,
              transition: {
                duration: n.duration.instant,
                ease: U
              }
            },
            transition: {
              duration: f ? 0.15 : n.duration.fast,
              ease: E
            },
            children: h === "empty" ? /* @__PURE__ */ T("div", { className: r.empty, children: [
              /* @__PURE__ */ T("p", { className: r.emptyTitle, children: [
                "No results for “",
                I,
                "”"
              ] }),
              /* @__PURE__ */ o("p", { className: r.emptyHint, children: D })
            ] }) : /* @__PURE__ */ o(
              te,
              {
                id: rt,
                label: h === "suggestions" ? s : `Results for ${I}`,
                groups: at,
                query: h === "results" ? I : "",
                activeIndex: K,
                optionId: it,
                reduced: f,
                keyboard: Z,
                onHover: z,
                onChoose: st
              }
            )
          },
          h
        ) }) }, "panel") }),
        /* @__PURE__ */ o("span", { className: r.srOnly, role: "status", "aria-live": "polite", children: yt })
      ]
    }
  );
}
export {
  ue as ExpandingSearch,
  ue as default
};
