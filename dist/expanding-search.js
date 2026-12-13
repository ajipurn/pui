import "./expanding-search.css";
import "./pui-foundation.css";
import { jsxs as I, jsx as n, Fragment as _t } from "react/jsx-runtime";
import { inputHints as gt, isComposing as xt } from "@ui-sdk/core";
import { useId as vt, useRef as b, useState as Q, useCallback as bt, useLayoutEffect as nt, useMemo as pt } from "react";
import { flushSync as dt } from "react-dom";
import { u as wt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as X, useMotionValueEvent as Nt, motion as R, AnimatePresence as z, animate as B } from "motion/react";
import { Search as Mt, X as kt } from "lucide-react";
import { m as o } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Lt = "_root_1xu60_4", $t = "_shell_1xu60_10", Ct = "_panel_1xu60_26", Tt = "_trigger_1xu60_29", It = "_input_1xu60_29", Rt = "_clear_1xu60_33", Dt = "_icon_1xu60_40", Ht = "_body_1xu60_52", Ot = "_view_1xu60_53", jt = "_listbox_1xu60_55", Et = "_group_1xu60_56", St = "_groupLabel_1xu60_57", At = "_option_1xu60_60", Pt = "_highlight_1xu60_61", zt = "_optionIcon_1xu60_69", Bt = "_optionMeta_1xu60_71", Ft = "_optionText_1xu60_72", Kt = "_optionTitle_1xu60_73", Vt = "_mark_1xu60_76", Wt = "_empty_1xu60_77", Qt = "_emptyTitle_1xu60_78", Ut = "_emptyHint_1xu60_79", Xt = "_srOnly_1xu60_80", s = {
  root: Lt,
  shell: $t,
  panel: Ct,
  trigger: Tt,
  input: It,
  clear: Rt,
  icon: Dt,
  body: Ht,
  view: Ot,
  listbox: jt,
  group: Et,
  groupLabel: St,
  option: At,
  highlight: Pt,
  optionIcon: zt,
  optionMeta: Bt,
  optionText: Ft,
  optionTitle: Kt,
  mark: Vt,
  empty: Wt,
  emptyTitle: Qt,
  emptyHint: Ut,
  srOnly: Xt
}, S = [...o.ease.enter], U = [...o.ease.standard], et = 40;
function Zt(c, r, i) {
  const a = r.toLocaleLowerCase(), p = [];
  return c.forEach((e, u) => {
    const d = e.title.toLocaleLowerCase(), _ = d.indexOf(a), $ = [e.meta ?? "", ...e.keywords ?? []].some(
      (H) => H.toLocaleLowerCase().includes(a)
    ), D = _ === 0 ? 0 : _ > 0 && /[\s\-/]/.test(d[_ - 1]) ? 1 : _ > 0 ? 2 : $ ? 3 : -1;
    D >= 0 && p.push({ item: e, score: D, order: u });
  }), p.sort((e, u) => e.score - u.score || e.order - u.order).slice(0, i).map((e) => e.item);
}
function qt(c, r) {
  const i = /* @__PURE__ */ new Map();
  r.forEach((p, e) => {
    const u = p.group ?? "";
    i.has(u) || i.set(u, e);
  });
  const a = /* @__PURE__ */ new Map();
  return c.forEach((p) => {
    const e = p.group ?? "";
    a.set(e, [...a.get(e) ?? [], p]);
  }), [...a].sort((p, e) => (i.get(p[0]) ?? 0) - (i.get(e[0]) ?? 0)).map(([p, e]) => ({ name: p, items: e }));
}
function Gt({ text: c, query: r }) {
  const i = r ? c.toLocaleLowerCase().indexOf(r.toLocaleLowerCase()) : -1;
  return i < 0 ? c : /* @__PURE__ */ I(_t, { children: [
    c.slice(0, i),
    /* @__PURE__ */ n("mark", { className: s.mark, children: c.slice(i, i + r.length) }),
    c.slice(i + r.length)
  ] });
}
function Jt({
  width: c,
  reduced: r,
  children: i
}) {
  const a = b(null), p = b(null), e = X(0);
  return nt(() => {
    const u = a.current, d = p.current;
    if (!u || !d || typeof ResizeObserver > "u") return;
    const _ = new ResizeObserver(() => {
      const $ = d.offsetHeight + u.offsetHeight - u.clientHeight;
      r ? e.jump($) : B(e, $, o.spring.smooth);
    });
    return _.observe(d), () => _.disconnect();
  }, [e, r]), /* @__PURE__ */ n(
    R.div,
    {
      ref: a,
      className: s.panel,
      style: { width: c, height: r ? "auto" : e },
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          duration: r ? 0.15 : o.duration.fast,
          ease: S
        }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: r ? 0.1 : o.duration.instant,
          ease: U
        }
      },
      children: /* @__PURE__ */ n("div", { ref: p, className: s.body, children: i })
    }
  );
}
function Yt(c, r) {
  let i = 0, a = c;
  for (; a && a !== r; )
    i += a.offsetTop, a = a.offsetParent;
  return i;
}
function te({
  id: c,
  label: r,
  groups: i,
  query: a,
  activeIndex: p,
  optionId: e,
  reduced: u,
  keyboard: d,
  onHover: _,
  onChoose: $
}) {
  const D = b(null), H = i.flatMap((l) => l.items), k = H.map((l) => l.id).join("|"), f = H[p], C = f ? e(f) : "", g = X(0), w = X(1), O = b(null);
  return nt(() => {
    const l = D.current, L = C ? document.getElementById(C) : null;
    if (!l || !L) {
      O.current = null;
      return;
    }
    const m = Yt(L, l), h = O.current;
    if (O.current = { id: C, set: k, top: m }, h?.id !== C) {
      if (h && h.set === k && !u && !d.current) {
        const N = g.getVelocity();
        g.jump(h.top + g.get() - m), B(g, 0, { ...o.spring.snappy, velocity: N });
      } else
        g.jump(0), u || h && h.set === k ? w.jump(1) : (w.jump(0), B(w, 1, {
          duration: o.duration.instant,
          ease: S
        }));
      d.current && L.scrollIntoView({ block: "nearest" });
    }
  }, [C, k, u, g, w, d]), /* @__PURE__ */ n(
    "div",
    {
      ref: D,
      id: c,
      role: "listbox",
      "aria-label": r,
      className: s.listbox,
      children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: i.map((l) => {
        const L = `${c}-${l.name || "results"}`.replace(
          /\s+/g,
          "-"
        );
        return /* @__PURE__ */ I(
          R.div,
          {
            role: "group",
            "aria-labelledby": l.name ? L : void 0,
            className: s.group,
            layout: u ? !1 : "position",
            layoutDependency: k,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: {
              opacity: 0,
              transition: { duration: o.duration.instant }
            },
            transition: {
              opacity: { duration: o.duration.fast, ease: S },
              layout: o.spring.smooth
            },
            children: [
              l.name && /* @__PURE__ */ n(
                "div",
                {
                  id: L,
                  className: s.groupLabel,
                  role: "presentation",
                  children: l.name
                }
              ),
              /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: l.items.map((m) => {
                const h = H.indexOf(m), N = h === p;
                return /* @__PURE__ */ I(
                  R.div,
                  {
                    id: e(m),
                    role: "option",
                    "aria-selected": N,
                    "data-active": N || void 0,
                    className: s.option,
                    layout: u ? !1 : "position",
                    layoutDependency: k,
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: {
                      opacity: 0,
                      transition: { duration: o.duration.instant }
                    },
                    transition: {
                      opacity: {
                        duration: o.duration.fast,
                        ease: S
                      },
                      layout: o.spring.smooth
                    },
                    onPointerMove: () => {
                      N || (d.current = !1, _(h));
                    },
                    onMouseDown: (A) => A.preventDefault(),
                    onClick: () => $(m),
                    children: [
                      N && /* @__PURE__ */ n(
                        R.span,
                        {
                          className: s.highlight,
                          style: { y: g, opacity: w },
                          "aria-hidden": "true"
                        }
                      ),
                      m.icon && /* @__PURE__ */ n("span", { className: s.optionIcon, "aria-hidden": "true", children: m.icon }),
                      /* @__PURE__ */ I("span", { className: s.optionText, children: [
                        /* @__PURE__ */ n("span", { className: s.optionTitle, children: /* @__PURE__ */ n(Gt, { text: m.title, query: a }) }),
                        m.meta && /* @__PURE__ */ n("span", { className: s.optionMeta, children: m.meta })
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
  items: r,
  suggestions: i = [],
  suggestionsLabel: a = "Recent",
  placeholder: p,
  onSelect: e,
  onExpandedChange: u,
  expandedWidth: d = 360,
  maxResults: _ = 6,
  anchor: $ = "end",
  emptyHint: D = "Try a shorter word or check the spelling.",
  className: H
}) {
  const k = vt(), f = wt(), C = b(null), g = b(null), w = b(null), O = b(null), [l, L] = Q(!1), [m, h] = Q(!1), [N, A] = Q(""), [ft, P] = Q(-1), j = b(!1), F = b({ collapsed: et, expanded: d }), x = X(et), Z = b(!1), q = bt((t) => {
    const { collapsed: v, expanded: W } = F.current;
    g.current?.style.setProperty(
      "--es-open",
      String(
        Math.min(
          1,
          Math.max(0, (t - v) / Math.max(1, W - v))
        )
      )
    );
  }, []);
  Nt(x, "change", q), nt(() => {
    const t = C.current, v = g.current;
    if (!t || !v) return;
    const W = () => {
      const Y = v.offsetHeight || et, tt = Math.max(
        Y,
        Math.min(d, t.clientWidth)
      );
      F.current = { collapsed: Y, expanded: tt }, t.style.setProperty("--es-width", `${tt}px`);
      const ut = j.current ? tt : Y;
      x.isAnimating() ? B(x, ut, o.spring.morph) : x.jump(ut), q(x.get());
    };
    if (W(), typeof ResizeObserver > "u") return;
    const ct = new ResizeObserver(W);
    return ct.observe(t), () => ct.disconnect();
  }, [d, x, q]);
  const ot = (t) => {
    f ? x.jump(t) : B(
      x,
      t,
      t >= x.get() ? o.spring.morph : o.spring.smooth
    );
  };
  function mt() {
    j.current || (j.current = !0, dt(() => {
      L(!0), h(!0);
    }), w.current?.focus({ preventScroll: !0 }), ot(F.current.expanded), u?.(!0));
  }
  function G(t) {
    j.current && (j.current = !1, dt(() => {
      L(!1), h(!1), A(""), P(-1);
    }), t && O.current?.focus({ preventScroll: !0 }), ot(F.current.collapsed), u?.(!1));
  }
  const T = N.trim(), J = pt(
    () => T ? Zt(r, T, _) : [],
    [r, T, _]
  ), y = T ? J.length ? "results" : "empty" : i.length ? "suggestions" : null, it = pt(
    () => y === "suggestions" ? [{ name: a, items: i }] : y === "results" ? qt(J, r) : [],
    [y, i, a, J, r]
  ), M = it.flatMap((t) => t.items), K = Math.min(ft, M.length - 1), V = M[K], rt = (t) => `${k}-${y}-${t.id}`, st = `${k}-${y}-listbox`, E = l && m && y !== null, ht = E ? y === "empty" ? `No results for ${T}` : y === "results" ? `${M.length} ${M.length === 1 ? "result" : "results"}` : `${M.length} ${a.toLocaleLowerCase()} ${M.length === 1 ? "item" : "items"}` : "";
  function at(t) {
    G(!0), e?.(t);
  }
  function yt(t) {
    if (!xt(t)) {
      if (t.key === "Escape") {
        t.preventDefault(), G(!0);
        return;
      }
      if (!(!E || !M.length))
        if (t.key === "ArrowDown" || t.key === "ArrowUp") {
          t.preventDefault();
          const v = t.key === "ArrowDown" ? 1 : -1;
          Z.current = !0, P(
            K < 0 ? v > 0 ? 0 : M.length - 1 : (K + v + M.length) % M.length
          );
        } else t.key === "Enter" && V && (t.preventDefault(), at(V));
    }
  }
  const lt = f ? { opacity: 0 } : { opacity: 0, scale: 0.7, filter: `blur(${o.blur.subtle}px)` };
  return /* @__PURE__ */ I(
    "div",
    {
      ref: C,
      className: [s.root, H].filter(Boolean).join(" "),
      "data-anchor": $,
      children: [
        /* @__PURE__ */ I(
          R.div,
          {
            ref: g,
            className: s.shell,
            "data-expanded": l || void 0,
            style: { width: x },
            children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: O,
                  type: "button",
                  className: s.trigger,
                  "aria-label": c,
                  hidden: l,
                  onClick: mt
                }
              ),
              /* @__PURE__ */ n(
                Mt,
                {
                  className: s.icon,
                  width: 18,
                  height: 18,
                  strokeWidth: 1.75,
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ n(
                R.input,
                {
                  ref: w,
                  className: s.input,
                  type: "text",
                  role: "combobox",
                  inert: !l,
                  value: N,
                  placeholder: p ?? c,
                  "aria-label": c,
                  "aria-expanded": E,
                  "aria-controls": E && y !== "empty" ? st : void 0,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": E && V ? rt(V) : void 0,
                  ...gt("search"),
                  autoCorrect: "off",
                  spellCheck: !1,
                  enterKeyHint: "search",
                  initial: !1,
                  animate: { opacity: l ? 1 : 0 },
                  transition: l ? {
                    duration: f ? 0.15 : 0.2,
                    ease: S,
                    delay: f ? 0 : 0.08
                  } : { duration: f ? 0.1 : 0.08, ease: U },
                  onChange: (t) => {
                    const v = t.target.value;
                    A(v), P(v.trim() ? 0 : -1), Z.current = !1;
                  },
                  onFocus: () => h(!0),
                  onBlur: () => {
                    typeof document < "u" && !document.hasFocus() || (h(!1), j.current && !w.current?.value.trim() && G(!1));
                  },
                  onKeyDown: yt
                }
              ),
              /* @__PURE__ */ n(z, { initial: !1, children: l && N && /* @__PURE__ */ n(
                R.button,
                {
                  type: "button",
                  tabIndex: -1,
                  className: s.clear,
                  "aria-label": "Clear search",
                  onMouseDown: (t) => t.preventDefault(),
                  onClick: () => {
                    A(""), P(-1), w.current?.focus({ preventScroll: !0 });
                  },
                  initial: lt,
                  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
                  exit: {
                    ...lt,
                    transition: {
                      duration: f ? 0.1 : o.duration.instant,
                      ease: U
                    }
                  },
                  transition: f ? { duration: o.duration.fast } : {
                    ...o.spring.snappy,
                    opacity: { duration: o.duration.fast },
                    filter: { duration: o.duration.fast }
                  },
                  children: /* @__PURE__ */ n(kt, { width: 16, height: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                },
                "clear"
              ) })
            ]
          }
        ),
        /* @__PURE__ */ n(z, { children: E && /* @__PURE__ */ n(Jt, { width: x, reduced: f, children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(
          R.div,
          {
            className: s.view,
            initial: f ? { opacity: 0 } : {
              opacity: 0,
              filter: `blur(${o.blur.subtle}px)`
            },
            animate: { opacity: 1, filter: "blur(0px)" },
            exit: {
              opacity: 0,
              transition: {
                duration: o.duration.instant,
                ease: U
              }
            },
            transition: {
              duration: f ? 0.15 : o.duration.fast,
              ease: S
            },
            children: y === "empty" ? /* @__PURE__ */ I("div", { className: s.empty, children: [
              /* @__PURE__ */ I("p", { className: s.emptyTitle, children: [
                "No results for “",
                T,
                "”"
              ] }),
              /* @__PURE__ */ n("p", { className: s.emptyHint, children: D })
            ] }) : /* @__PURE__ */ n(
              te,
              {
                id: st,
                label: y === "suggestions" ? a : `Results for ${T}`,
                groups: it,
                query: y === "results" ? T : "",
                activeIndex: K,
                optionId: rt,
                reduced: f,
                keyboard: Z,
                onHover: P,
                onChoose: at
              }
            )
          },
          y
        ) }) }, "panel") }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", "aria-live": "polite", children: ht })
      ]
    }
  );
}
export {
  ue as ExpandingSearch,
  ue as default
};
