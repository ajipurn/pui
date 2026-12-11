import "./expanding-search.css";
import "./pui-foundation.css";
import { jsxs as C, jsx as n, Fragment as _t } from "react/jsx-runtime";
import { useId as gt, useRef as x, useState as W, useCallback as vt, useLayoutEffect as nt, useMemo as pt } from "react";
import { flushSync as dt } from "react-dom";
import { useReducedMotion as bt, useMotionValue as U, useMotionValueEvent as xt, motion as T, AnimatePresence as P, animate as z } from "motion/react";
import { Search as jt, X as wt } from "lucide-react";
/* empty css                               */
import { m as o } from "./chunks/motion-tokens-CDoU2NWO.js";
const Nt = "_root_1q59j_4", qt = "_shell_1q59j_6", Mt = "_panel_1q59j_9", kt = "_trigger_1q59j_11", Lt = "_input_1q59j_11", $t = "_clear_1q59j_15", Ct = "_icon_1q59j_22", Tt = "_body_1q59j_33", It = "_view_1q59j_34", Rt = "_listbox_1q59j_36", Dt = "_group_1q59j_37", Ot = "_groupLabel_1q59j_38", Ht = "_option_1q59j_41", Et = "_highlight_1q59j_42", St = "_optionIcon_1q59j_43", At = "_optionMeta_1q59j_45", Pt = "_optionText_1q59j_46", zt = "_optionTitle_1q59j_47", Bt = "_mark_1q59j_50", Ft = "_empty_1q59j_51", Kt = "_emptyTitle_1q59j_52", Vt = "_emptyHint_1q59j_53", Wt = "_srOnly_1q59j_54", r = {
  root: Nt,
  shell: qt,
  panel: Mt,
  trigger: kt,
  input: Lt,
  clear: $t,
  icon: Ct,
  body: Tt,
  view: It,
  listbox: Rt,
  group: Dt,
  groupLabel: Ot,
  option: Ht,
  highlight: Et,
  optionIcon: St,
  optionMeta: At,
  optionText: Pt,
  optionTitle: zt,
  mark: Bt,
  empty: Ft,
  emptyTitle: Kt,
  emptyHint: Vt,
  srOnly: Wt
}, E = [...o.ease.enter], Q = [...o.ease.standard], et = 40;
function Qt(c, s, i) {
  const a = s.toLocaleLowerCase(), p = [];
  return c.forEach((e, u) => {
    const d = e.title.toLocaleLowerCase(), _ = d.indexOf(a), k = [e.meta ?? "", ...e.keywords ?? []].some(
      (R) => R.toLocaleLowerCase().includes(a)
    ), I = _ === 0 ? 0 : _ > 0 && /[\s\-/]/.test(d[_ - 1]) ? 1 : _ > 0 ? 2 : k ? 3 : -1;
    I >= 0 && p.push({ item: e, score: I, order: u });
  }), p.sort((e, u) => e.score - u.score || e.order - u.order).slice(0, i).map((e) => e.item);
}
function Ut(c, s) {
  const i = /* @__PURE__ */ new Map();
  s.forEach((p, e) => {
    const u = p.group ?? "";
    i.has(u) || i.set(u, e);
  });
  const a = /* @__PURE__ */ new Map();
  return c.forEach((p) => {
    const e = p.group ?? "";
    a.set(e, [...a.get(e) ?? [], p]);
  }), [...a].sort((p, e) => (i.get(p[0]) ?? 0) - (i.get(e[0]) ?? 0)).map(([p, e]) => ({ name: p, items: e }));
}
function Xt({ text: c, query: s }) {
  const i = s ? c.toLocaleLowerCase().indexOf(s.toLocaleLowerCase()) : -1;
  return i < 0 ? c : /* @__PURE__ */ C(_t, { children: [
    c.slice(0, i),
    /* @__PURE__ */ n("mark", { className: r.mark, children: c.slice(i, i + s.length) }),
    c.slice(i + s.length)
  ] });
}
function Zt({
  width: c,
  reduced: s,
  children: i
}) {
  const a = x(null), p = x(null), e = U(0);
  return nt(() => {
    const u = a.current, d = p.current;
    if (!u || !d || typeof ResizeObserver > "u") return;
    const _ = new ResizeObserver(() => {
      const k = d.offsetHeight + u.offsetHeight - u.clientHeight;
      s ? e.jump(k) : z(e, k, o.spring.smooth);
    });
    return _.observe(d), () => _.disconnect();
  }, [e, s]), /* @__PURE__ */ n(
    T.div,
    {
      ref: a,
      className: r.panel,
      style: { width: c, height: s ? "auto" : e },
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          duration: s ? 0.15 : o.duration.fast,
          ease: E
        }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: s ? 0.1 : o.duration.instant,
          ease: Q
        }
      },
      children: /* @__PURE__ */ n("div", { ref: p, className: r.body, children: i })
    }
  );
}
function Gt(c, s) {
  let i = 0, a = c;
  for (; a && a !== s; )
    i += a.offsetTop, a = a.offsetParent;
  return i;
}
function Jt({
  id: c,
  label: s,
  groups: i,
  query: a,
  activeIndex: p,
  optionId: e,
  reduced: u,
  keyboard: d,
  onHover: _,
  onChoose: k
}) {
  const I = x(null), R = i.flatMap((l) => l.items), q = R.map((l) => l.id).join("|"), f = R[p], L = f ? e(f) : "", g = U(0), j = U(1), D = x(null);
  return nt(() => {
    const l = I.current, M = L ? document.getElementById(L) : null;
    if (!l || !M) {
      D.current = null;
      return;
    }
    const m = Gt(M, l), h = D.current;
    if (D.current = { id: L, set: q, top: m }, h?.id !== L) {
      if (h && h.set === q && !u && !d.current) {
        const w = g.getVelocity();
        g.jump(h.top + g.get() - m), z(g, 0, { ...o.spring.snappy, velocity: w });
      } else
        g.jump(0), u || h && h.set === q ? j.jump(1) : (j.jump(0), z(j, 1, {
          duration: o.duration.instant,
          ease: E
        }));
      d.current && M.scrollIntoView({ block: "nearest" });
    }
  }, [L, q, u, g, j, d]), /* @__PURE__ */ n(
    "div",
    {
      ref: I,
      id: c,
      role: "listbox",
      "aria-label": s,
      className: r.listbox,
      children: /* @__PURE__ */ n(P, { mode: "popLayout", initial: !1, children: i.map((l) => {
        const M = `${c}-${l.name || "results"}`.replace(
          /\s+/g,
          "-"
        );
        return /* @__PURE__ */ C(
          T.div,
          {
            role: "group",
            "aria-labelledby": l.name ? M : void 0,
            className: r.group,
            layout: u ? !1 : "position",
            layoutDependency: q,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: {
              opacity: 0,
              transition: { duration: o.duration.instant }
            },
            transition: {
              opacity: { duration: o.duration.fast, ease: E },
              layout: o.spring.smooth
            },
            children: [
              l.name && /* @__PURE__ */ n(
                "div",
                {
                  id: M,
                  className: r.groupLabel,
                  role: "presentation",
                  children: l.name
                }
              ),
              /* @__PURE__ */ n(P, { mode: "popLayout", initial: !1, children: l.items.map((m) => {
                const h = R.indexOf(m), w = h === p;
                return /* @__PURE__ */ C(
                  T.div,
                  {
                    id: e(m),
                    role: "option",
                    "aria-selected": w,
                    "data-active": w || void 0,
                    className: r.option,
                    layout: u ? !1 : "position",
                    layoutDependency: q,
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: {
                      opacity: 0,
                      transition: { duration: o.duration.instant }
                    },
                    transition: {
                      opacity: {
                        duration: o.duration.fast,
                        ease: E
                      },
                      layout: o.spring.smooth
                    },
                    onPointerMove: () => {
                      w || (d.current = !1, _(h));
                    },
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => k(m),
                    children: [
                      w && /* @__PURE__ */ n(
                        T.span,
                        {
                          className: r.highlight,
                          style: { y: g, opacity: j },
                          "aria-hidden": "true"
                        }
                      ),
                      m.icon && /* @__PURE__ */ n("span", { className: r.optionIcon, "aria-hidden": "true", children: m.icon }),
                      /* @__PURE__ */ C("span", { className: r.optionText, children: [
                        /* @__PURE__ */ n("span", { className: r.optionTitle, children: /* @__PURE__ */ n(Xt, { text: m.title, query: a }) }),
                        m.meta && /* @__PURE__ */ n("span", { className: r.optionMeta, children: m.meta })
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
function re({
  label: c,
  items: s,
  suggestions: i = [],
  suggestionsLabel: a = "Recent",
  placeholder: p,
  onSelect: e,
  onExpandedChange: u,
  expandedWidth: d = 360,
  maxResults: _ = 6,
  anchor: k = "end",
  emptyHint: I = "Try a shorter word or check the spelling.",
  className: R
}) {
  const q = gt(), f = bt() ?? !1, L = x(null), g = x(null), j = x(null), D = x(null), [l, M] = W(!1), [m, h] = W(!1), [w, S] = W(""), [ft, A] = W(-1), O = x(!1), B = x({ collapsed: et, expanded: d }), v = U(et), X = x(!1), Z = vt((t) => {
    const { collapsed: b, expanded: V } = B.current;
    g.current?.style.setProperty(
      "--es-open",
      String(
        Math.min(
          1,
          Math.max(0, (t - b) / Math.max(1, V - b))
        )
      )
    );
  }, []);
  xt(v, "change", Z), nt(() => {
    const t = L.current, b = g.current;
    if (!t || !b) return;
    const V = () => {
      const Y = b.offsetHeight || et, tt = Math.max(
        Y,
        Math.min(d, t.clientWidth)
      );
      B.current = { collapsed: Y, expanded: tt }, t.style.setProperty("--es-width", `${tt}px`);
      const ut = O.current ? tt : Y;
      v.isAnimating() ? z(v, ut, o.spring.morph) : v.jump(ut), Z(v.get());
    };
    if (V(), typeof ResizeObserver > "u") return;
    const ct = new ResizeObserver(V);
    return ct.observe(t), () => ct.disconnect();
  }, [d, v, Z]);
  const ot = (t) => {
    f ? v.jump(t) : z(
      v,
      t,
      t >= v.get() ? o.spring.morph : o.spring.smooth
    );
  };
  function mt() {
    O.current || (O.current = !0, dt(() => {
      M(!0), h(!0);
    }), j.current?.focus({ preventScroll: !0 }), ot(B.current.expanded), u?.(!0));
  }
  function G(t) {
    O.current && (O.current = !1, dt(() => {
      M(!1), h(!1), S(""), A(-1);
    }), t && D.current?.focus({ preventScroll: !0 }), ot(B.current.collapsed), u?.(!1));
  }
  const $ = w.trim(), J = pt(
    () => $ ? Qt(s, $, _) : [],
    [s, $, _]
  ), y = $ ? J.length ? "results" : "empty" : i.length ? "suggestions" : null, it = pt(
    () => y === "suggestions" ? [{ name: a, items: i }] : y === "results" ? Ut(J, s) : [],
    [y, i, a, J, s]
  ), N = it.flatMap((t) => t.items), F = Math.min(ft, N.length - 1), K = N[F], st = (t) => `${q}-${y}-${t.id}`, rt = `${q}-${y}-listbox`, H = l && m && y !== null, ht = H ? y === "empty" ? `No results for ${$}` : y === "results" ? `${N.length} ${N.length === 1 ? "result" : "results"}` : `${N.length} ${a.toLocaleLowerCase()} ${N.length === 1 ? "item" : "items"}` : "";
  function at(t) {
    G(!0), e?.(t);
  }
  function yt(t) {
    if (t.key === "Escape") {
      t.preventDefault(), G(!0);
      return;
    }
    if (!(!H || !N.length))
      if (t.key === "ArrowDown" || t.key === "ArrowUp") {
        t.preventDefault();
        const b = t.key === "ArrowDown" ? 1 : -1;
        X.current = !0, A(
          F < 0 ? b > 0 ? 0 : N.length - 1 : (F + b + N.length) % N.length
        );
      } else t.key === "Enter" && K && (t.preventDefault(), at(K));
  }
  const lt = f ? { opacity: 0 } : { opacity: 0, scale: 0.7, filter: `blur(${o.blur.subtle}px)` };
  return /* @__PURE__ */ C(
    "div",
    {
      ref: L,
      className: [r.root, R].filter(Boolean).join(" "),
      "data-anchor": k,
      children: [
        /* @__PURE__ */ C(
          T.div,
          {
            ref: g,
            className: r.shell,
            "data-expanded": l || void 0,
            style: { width: v },
            children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: D,
                  type: "button",
                  className: r.trigger,
                  "aria-label": c,
                  hidden: l,
                  onClick: mt
                }
              ),
              /* @__PURE__ */ n(
                jt,
                {
                  className: r.icon,
                  width: 18,
                  height: 18,
                  strokeWidth: 1.75,
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ n(
                T.input,
                {
                  ref: j,
                  className: r.input,
                  type: "text",
                  role: "combobox",
                  inert: !l,
                  value: w,
                  placeholder: p ?? c,
                  "aria-label": c,
                  "aria-expanded": H,
                  "aria-controls": H && y !== "empty" ? rt : void 0,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": H && K ? st(K) : void 0,
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  enterKeyHint: "search",
                  initial: !1,
                  animate: { opacity: l ? 1 : 0 },
                  transition: l ? {
                    duration: f ? 0.15 : 0.2,
                    ease: E,
                    delay: f ? 0 : 0.08
                  } : { duration: f ? 0.1 : 0.08, ease: Q },
                  onChange: (t) => {
                    const b = t.target.value;
                    S(b), A(b.trim() ? 0 : -1), X.current = !1;
                  },
                  onFocus: () => h(!0),
                  onBlur: () => {
                    typeof document < "u" && !document.hasFocus() || (h(!1), O.current && !j.current?.value.trim() && G(!1));
                  },
                  onKeyDown: yt
                }
              ),
              /* @__PURE__ */ n(P, { initial: !1, children: l && w && /* @__PURE__ */ n(
                T.button,
                {
                  type: "button",
                  tabIndex: -1,
                  className: r.clear,
                  "aria-label": "Clear search",
                  onMouseDown: (t) => t.preventDefault(),
                  onClick: () => {
                    S(""), A(-1), j.current?.focus({ preventScroll: !0 });
                  },
                  initial: lt,
                  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
                  exit: {
                    ...lt,
                    transition: {
                      duration: f ? 0.1 : o.duration.instant,
                      ease: Q
                    }
                  },
                  transition: f ? { duration: o.duration.fast } : {
                    ...o.spring.snappy,
                    opacity: { duration: o.duration.fast },
                    filter: { duration: o.duration.fast }
                  },
                  children: /* @__PURE__ */ n(wt, { width: 16, height: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                },
                "clear"
              ) })
            ]
          }
        ),
        /* @__PURE__ */ n(P, { children: H && /* @__PURE__ */ n(Zt, { width: v, reduced: f, children: /* @__PURE__ */ n(P, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(
          T.div,
          {
            className: r.view,
            initial: f ? { opacity: 0 } : {
              opacity: 0,
              filter: `blur(${o.blur.subtle}px)`
            },
            animate: { opacity: 1, filter: "blur(0px)" },
            exit: {
              opacity: 0,
              transition: {
                duration: o.duration.instant,
                ease: Q
              }
            },
            transition: {
              duration: f ? 0.15 : o.duration.fast,
              ease: E
            },
            children: y === "empty" ? /* @__PURE__ */ C("div", { className: r.empty, children: [
              /* @__PURE__ */ C("p", { className: r.emptyTitle, children: [
                "No results for “",
                $,
                "”"
              ] }),
              /* @__PURE__ */ n("p", { className: r.emptyHint, children: I })
            ] }) : /* @__PURE__ */ n(
              Jt,
              {
                id: rt,
                label: y === "suggestions" ? a : `Results for ${$}`,
                groups: it,
                query: y === "results" ? $ : "",
                activeIndex: F,
                optionId: st,
                reduced: f,
                keyboard: X,
                onHover: A,
                onChoose: at
              }
            )
          },
          y
        ) }) }, "panel") }),
        /* @__PURE__ */ n("span", { className: r.srOnly, role: "status", "aria-live": "polite", children: ht })
      ]
    }
  );
}
export {
  re as ExpandingSearch,
  re as default
};
