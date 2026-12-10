import "./expanding-search.css";
import { jsxs as I, jsx as n, Fragment as _t } from "react/jsx-runtime";
import { useId as gt, useRef as k, useState as Q, useCallback as vt, useLayoutEffect as nt, useMemo as pt } from "react";
import { flushSync as dt } from "react-dom";
import { useReducedMotion as bt, useMotionValue as X, useMotionValueEvent as kt, motion as R, AnimatePresence as z, animate as B } from "motion/react";
import { Search as xt, X as wt } from "lucide-react";
import { m as o } from "./chunks/pui-foundation-BrmobllZ.js";
const Nt = "_root_7ka9d_4", Mt = "_shell_7ka9d_6", Lt = "_panel_7ka9d_9", $t = "_trigger_7ka9d_11", Ct = "_input_7ka9d_11", Tt = "_clear_7ka9d_15", It = "_icon_7ka9d_22", Rt = "_body_7ka9d_33", Dt = "_view_7ka9d_34", Ot = "_listbox_7ka9d_36", jt = "_group_7ka9d_37", Ht = "_groupLabel_7ka9d_38", Et = "_option_7ka9d_40", St = "_highlight_7ka9d_41", At = "_optionIcon_7ka9d_42", Pt = "_optionText_7ka9d_44", zt = "_optionTitle_7ka9d_45", Bt = "_optionMeta_7ka9d_45", Ft = "_mark_7ka9d_48", Kt = "_empty_7ka9d_49", Vt = "_emptyTitle_7ka9d_50", Wt = "_emptyHint_7ka9d_51", Qt = "_srOnly_7ka9d_52", s = {
  root: Nt,
  shell: Mt,
  panel: Lt,
  trigger: $t,
  input: Ct,
  clear: Tt,
  icon: It,
  body: Rt,
  view: Dt,
  listbox: Ot,
  group: jt,
  groupLabel: Ht,
  option: Et,
  highlight: St,
  optionIcon: At,
  optionText: Pt,
  optionTitle: zt,
  optionMeta: Bt,
  mark: Ft,
  empty: Kt,
  emptyTitle: Vt,
  emptyHint: Wt,
  srOnly: Qt
}, S = [...o.ease.enter], U = [...o.ease.standard], et = 44;
function Ut(c, i, a) {
  const r = i.toLocaleLowerCase(), p = [];
  return c.forEach((e, u) => {
    const d = e.title.toLocaleLowerCase(), _ = d.indexOf(r), $ = [e.meta ?? "", ...e.keywords ?? []].some(
      (O) => O.toLocaleLowerCase().includes(r)
    ), D = _ === 0 ? 0 : _ > 0 && /[\s\-/]/.test(d[_ - 1]) ? 1 : _ > 0 ? 2 : $ ? 3 : -1;
    D >= 0 && p.push({ item: e, score: D, order: u });
  }), p.sort((e, u) => e.score - u.score || e.order - u.order).slice(0, a).map((e) => e.item);
}
function Xt(c, i) {
  const a = /* @__PURE__ */ new Map();
  i.forEach((p, e) => {
    const u = p.group ?? "";
    a.has(u) || a.set(u, e);
  });
  const r = /* @__PURE__ */ new Map();
  return c.forEach((p) => {
    const e = p.group ?? "";
    r.set(e, [...r.get(e) ?? [], p]);
  }), [...r].sort((p, e) => (a.get(p[0]) ?? 0) - (a.get(e[0]) ?? 0)).map(([p, e]) => ({ name: p, items: e }));
}
function Zt({ text: c, query: i }) {
  const a = i ? c.toLocaleLowerCase().indexOf(i.toLocaleLowerCase()) : -1;
  return a < 0 ? c : /* @__PURE__ */ I(_t, { children: [
    c.slice(0, a),
    /* @__PURE__ */ n("mark", { className: s.mark, children: c.slice(a, a + i.length) }),
    c.slice(a + i.length)
  ] });
}
function qt({
  width: c,
  reduced: i,
  children: a
}) {
  const r = k(null), p = k(null), e = X(0);
  return nt(() => {
    const u = r.current, d = p.current;
    if (!u || !d || typeof ResizeObserver > "u") return;
    const _ = new ResizeObserver(() => {
      const $ = d.offsetHeight + u.offsetHeight - u.clientHeight;
      i ? e.jump($) : B(e, $, o.spring.smooth);
    });
    return _.observe(d), () => _.disconnect();
  }, [e, i]), /* @__PURE__ */ n(
    R.div,
    {
      ref: r,
      className: s.panel,
      style: { width: c, height: i ? "auto" : e },
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          duration: i ? 0.15 : o.duration.fast,
          ease: S
        }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: i ? 0.1 : o.duration.instant,
          ease: U
        }
      },
      children: /* @__PURE__ */ n("div", { ref: p, className: s.body, children: a })
    }
  );
}
function Gt(c, i) {
  let a = 0, r = c;
  for (; r && r !== i; )
    a += r.offsetTop, r = r.offsetParent;
  return a;
}
function Jt({
  id: c,
  label: i,
  groups: a,
  query: r,
  activeIndex: p,
  optionId: e,
  reduced: u,
  keyboard: d,
  onHover: _,
  onChoose: $
}) {
  const D = k(null), O = a.flatMap((l) => l.items), M = O.map((l) => l.id).join("|"), f = O[p], C = f ? e(f) : "", g = X(0), x = X(1), j = k(null);
  return nt(() => {
    const l = D.current, L = C ? document.getElementById(C) : null;
    if (!l || !L) {
      j.current = null;
      return;
    }
    const m = Gt(L, l), h = j.current;
    if (j.current = { id: C, set: M, top: m }, h?.id !== C) {
      if (h && h.set === M && !u && !d.current) {
        const w = g.getVelocity();
        g.jump(h.top + g.get() - m), B(g, 0, { ...o.spring.snappy, velocity: w });
      } else
        g.jump(0), u || h && h.set === M ? x.jump(1) : (x.jump(0), B(x, 1, {
          duration: o.duration.instant,
          ease: S
        }));
      d.current && L.scrollIntoView({ block: "nearest" });
    }
  }, [C, M, u, g, x, d]), /* @__PURE__ */ n(
    "div",
    {
      ref: D,
      id: c,
      role: "listbox",
      "aria-label": i,
      className: s.listbox,
      children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: a.map((l) => {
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
            layoutDependency: M,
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
                const h = O.indexOf(m), w = h === p;
                return /* @__PURE__ */ I(
                  R.div,
                  {
                    id: e(m),
                    role: "option",
                    "aria-selected": w,
                    "data-active": w || void 0,
                    className: s.option,
                    layout: u ? !1 : "position",
                    layoutDependency: M,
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
                      w || (d.current = !1, _(h));
                    },
                    onMouseDown: (A) => A.preventDefault(),
                    onClick: () => $(m),
                    children: [
                      w && /* @__PURE__ */ n(
                        R.span,
                        {
                          className: s.highlight,
                          style: { y: g, opacity: x },
                          "aria-hidden": "true"
                        }
                      ),
                      m.icon && /* @__PURE__ */ n("span", { className: s.optionIcon, "aria-hidden": "true", children: m.icon }),
                      /* @__PURE__ */ I("span", { className: s.optionText, children: [
                        /* @__PURE__ */ n("span", { className: s.optionTitle, children: /* @__PURE__ */ n(Zt, { text: m.title, query: r }) }),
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
function ie({
  label: c,
  items: i,
  suggestions: a = [],
  suggestionsLabel: r = "Recent",
  placeholder: p,
  onSelect: e,
  onExpandedChange: u,
  expandedWidth: d = 360,
  maxResults: _ = 6,
  anchor: $ = "end",
  emptyHint: D = "Try a shorter word or check the spelling.",
  className: O
}) {
  const M = gt(), f = bt() ?? !1, C = k(null), g = k(null), x = k(null), j = k(null), [l, L] = Q(!1), [m, h] = Q(!1), [w, A] = Q(""), [ft, P] = Q(-1), H = k(!1), F = k({ collapsed: et, expanded: d }), v = X(et), Z = k(!1), q = vt((t) => {
    const { collapsed: b, expanded: W } = F.current;
    g.current?.style.setProperty(
      "--es-open",
      String(
        Math.min(
          1,
          Math.max(0, (t - b) / Math.max(1, W - b))
        )
      )
    );
  }, []);
  kt(v, "change", q), nt(() => {
    const t = C.current, b = g.current;
    if (!t || !b) return;
    const W = () => {
      const Y = b.offsetHeight || et, tt = Math.max(
        Y,
        Math.min(d, t.clientWidth)
      );
      F.current = { collapsed: Y, expanded: tt }, t.style.setProperty("--es-width", `${tt}px`);
      const ut = H.current ? tt : Y;
      v.isAnimating() ? B(v, ut, o.spring.morph) : v.jump(ut), q(v.get());
    };
    if (W(), typeof ResizeObserver > "u") return;
    const ct = new ResizeObserver(W);
    return ct.observe(t), () => ct.disconnect();
  }, [d, v, q]);
  const ot = (t) => {
    f ? v.jump(t) : B(
      v,
      t,
      t >= v.get() ? o.spring.morph : o.spring.smooth
    );
  };
  function mt() {
    H.current || (H.current = !0, dt(() => {
      L(!0), h(!0);
    }), x.current?.focus({ preventScroll: !0 }), ot(F.current.expanded), u?.(!0));
  }
  function G(t) {
    H.current && (H.current = !1, dt(() => {
      L(!1), h(!1), A(""), P(-1);
    }), t && j.current?.focus({ preventScroll: !0 }), ot(F.current.collapsed), u?.(!1));
  }
  const T = w.trim(), J = pt(
    () => T ? Ut(i, T, _) : [],
    [i, T, _]
  ), y = T ? J.length ? "results" : "empty" : a.length ? "suggestions" : null, at = pt(
    () => y === "suggestions" ? [{ name: r, items: a }] : y === "results" ? Xt(J, i) : [],
    [y, a, r, J, i]
  ), N = at.flatMap((t) => t.items), K = Math.min(ft, N.length - 1), V = N[K], it = (t) => `${M}-${y}-${t.id}`, st = `${M}-${y}-listbox`, E = l && m && y !== null, ht = E ? y === "empty" ? `No results for ${T}` : y === "results" ? `${N.length} ${N.length === 1 ? "result" : "results"}` : `${N.length} ${r.toLocaleLowerCase()} ${N.length === 1 ? "item" : "items"}` : "";
  function rt(t) {
    G(!0), e?.(t);
  }
  function yt(t) {
    if (t.key === "Escape") {
      t.preventDefault(), G(!0);
      return;
    }
    if (!(!E || !N.length))
      if (t.key === "ArrowDown" || t.key === "ArrowUp") {
        t.preventDefault();
        const b = t.key === "ArrowDown" ? 1 : -1;
        Z.current = !0, P(
          K < 0 ? b > 0 ? 0 : N.length - 1 : (K + b + N.length) % N.length
        );
      } else t.key === "Enter" && V && (t.preventDefault(), rt(V));
  }
  const lt = f ? { opacity: 0 } : { opacity: 0, scale: 0.7, filter: `blur(${o.blur.subtle}px)` };
  return /* @__PURE__ */ I(
    "div",
    {
      ref: C,
      className: [s.root, O].filter(Boolean).join(" "),
      "data-anchor": $,
      children: [
        /* @__PURE__ */ I(
          R.div,
          {
            ref: g,
            className: s.shell,
            "data-expanded": l || void 0,
            style: { width: v },
            children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: j,
                  type: "button",
                  className: s.trigger,
                  "aria-label": c,
                  hidden: l,
                  onClick: mt
                }
              ),
              /* @__PURE__ */ n(
                xt,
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
                  ref: x,
                  className: s.input,
                  type: "text",
                  role: "combobox",
                  inert: !l,
                  value: w,
                  placeholder: p ?? c,
                  "aria-label": c,
                  "aria-expanded": E,
                  "aria-controls": E && y !== "empty" ? st : void 0,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": E && V ? it(V) : void 0,
                  autoComplete: "off",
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
                    const b = t.target.value;
                    A(b), P(b.trim() ? 0 : -1), Z.current = !1;
                  },
                  onFocus: () => h(!0),
                  onBlur: () => {
                    typeof document < "u" && !document.hasFocus() || (h(!1), H.current && !x.current?.value.trim() && G(!1));
                  },
                  onKeyDown: yt
                }
              ),
              /* @__PURE__ */ n(z, { initial: !1, children: l && w && /* @__PURE__ */ n(
                R.button,
                {
                  type: "button",
                  tabIndex: -1,
                  className: s.clear,
                  "aria-label": "Clear search",
                  onMouseDown: (t) => t.preventDefault(),
                  onClick: () => {
                    A(""), P(-1), x.current?.focus({ preventScroll: !0 });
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
                  children: /* @__PURE__ */ n(wt, { width: 16, height: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                },
                "clear"
              ) })
            ]
          }
        ),
        /* @__PURE__ */ n(z, { children: E && /* @__PURE__ */ n(qt, { width: v, reduced: f, children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(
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
              Jt,
              {
                id: st,
                label: y === "suggestions" ? r : `Results for ${T}`,
                groups: at,
                query: y === "results" ? T : "",
                activeIndex: K,
                optionId: it,
                reduced: f,
                keyboard: Z,
                onHover: P,
                onChoose: rt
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
  ie as ExpandingSearch,
  ie as default
};
