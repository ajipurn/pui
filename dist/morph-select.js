import "./morph-select.css";
import "./pui-foundation.css";
import { jsxs as w, jsx as s, Fragment as xt } from "react/jsx-runtime";
import { inputHints as bt, isComposing as wt, isTypeaheadKey as zt } from "@ui-sdk/core";
import { u as Nt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as Ht } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as $t, useRef as y, useMemo as ve, useState as F, useLayoutEffect as ee, useCallback as Oe } from "react";
import { useMotionValue as A, animate as D, motion as R, AnimatePresence as Ze } from "motion/react";
import { Search as kt, X as Dt, ChevronDown as Rt, Check as Tt } from "lucide-react";
import { a as Ct } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Wt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { m as h } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
function Mt(i) {
  const m = [];
  let l;
  return i.forEach((u, p) => {
    "options" in u ? (m.push({ ...u, key: `group-${p}` }), l = void 0) : (l || (l = { key: `loose-${p}`, options: [] }, m.push(l)), l.options.push(u));
  }), m;
}
function et(i, m = "") {
  const l = [], u = [], p = [], N = /* @__PURE__ */ new Map();
  for (const E of i) {
    const T = m ? E.options.filter(({ label: H, meta: we, keywords: ze }) => `${H} ${we ?? ""} ${ze ?? ""}`.toLowerCase().includes(m)) : E.options;
    if (!T.length) continue;
    const L = { ...E, options: T, size: T.length, start: u.length + (E.label ? 1 : 0) };
    l.push(L), L.label && u.push(L);
    for (const H of T)
      N.set(H.value, { row: u.length, at: H.disabled ? -1 : p.length, option: H }), H.disabled || p.push(H), u.push(L);
  }
  return { groups: l, rows: u, enabled: p, byValue: N };
}
function St(i, m) {
  const l = /* @__PURE__ */ new Map();
  for (const u of m) {
    const p = i[u];
    if (u < p.start) continue;
    let N = l.get(p);
    N || (N = [], l.set(p, N)), N.push(p.options[u - p.start]);
  }
  return Array.from(l, ([u, p]) => ({ ...u, options: p }));
}
const At = "_root_4xnza_4", Et = "_label_4xnza_7", Lt = "_anchor_4xnza_9", Ot = "_shape_4xnza_13", Vt = "_lid_4xnza_34", It = "_trigger_4xnza_36", Pt = "_measure_4xnza_40", jt = "_slot_4xnza_44", Ft = "_layer_4xnza_46", Kt = "_valueText_4xnza_47", Bt = "_placeholder_4xnza_48", Gt = "_icon_4xnza_49", Ut = "_chevron_4xnza_53", Qt = "_searchRow_4xnza_56", Yt = "_searchIcon_4xnza_58", qt = "_input_4xnza_59", Xt = "_clear_4xnza_61", Jt = "_closeHit_4xnza_63", Zt = "_listFace_4xnza_71", en = "_scroll_4xnza_75", tn = "_options_4xnza_77", nn = "_highlight_4xnza_78", rn = "_group_4xnza_88", an = "_groupLabel_4xnza_92", sn = "_option_4xnza_77", on = "_optionValue_4xnza_99", ln = "_meta_4xnza_100", cn = "_check_4xnza_101", un = "_empty_4xnza_113", dn = "_srOnly_4xnza_115", r = {
  root: At,
  label: Et,
  anchor: Lt,
  shape: Ot,
  lid: Vt,
  trigger: It,
  measure: Pt,
  slot: jt,
  layer: Ft,
  valueText: Kt,
  placeholder: Bt,
  icon: Gt,
  chevron: Ut,
  searchRow: Qt,
  searchIcon: Yt,
  input: qt,
  clear: Xt,
  closeHit: Jt,
  listFace: Zt,
  scroll: en,
  options: tn,
  highlight: nn,
  group: rn,
  groupLabel: an,
  option: sn,
  optionValue: on,
  meta: ln,
  check: cn,
  empty: un,
  srOnly: dn
}, { blur: be } = h, K = [...h.ease.enter], xe = [...h.ease.standard], B = (i, m) => {
  const l = 2 * Math.PI / (i * 1.2);
  return {
    type: "spring",
    stiffness: l * l,
    damping: 2 * (1 - m) * l,
    mass: 1
  };
}, tt = B(0.28, 0), pn = B(0.24, 0), te = B(0.18, 0), nt = B(0.26, 0), rt = B(0.26, 0), at = B(0.22, 0), fn = 600, st = 8, hn = {
  enter: (i) => i.fly ? { opacity: 1, x: i.fly.x, y: i.fly.y, filter: "blur(0px)" } : {
    opacity: 0,
    x: 0,
    y: `${i.dir * 0.4}em`,
    filter: `blur(${be.subtle}px)`
  },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: (i) => ({
    opacity: 0,
    x: 0,
    y: i.fly ? "-0.3em" : `${i.dir * -0.45}em`,
    filter: `blur(${be.subtle}px)`,
    transition: { duration: h.duration.instant, ease: xe }
  })
}, mn = {
  enter: { opacity: 0 },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, transition: { duration: h.duration.instant } }
}, _e = (i) => {
  const m = i.getBoundingClientRect().width, l = i.offsetWidth;
  return Math.abs(m - l) <= 0.5 ? Math.ceil(m - 0.01) : l + 1;
};
function kn({
  label: i,
  hideLabel: m = !1,
  items: l,
  value: u,
  defaultValue: p = null,
  onValueChange: N,
  placeholder: E = "Select",
  searchable: T = "auto",
  searchPlaceholder: L,
  panelWidth: H = 272,
  maxListHeight: we = 296,
  align: ze = "start",
  name: Ve,
  disabled: Ne = !1,
  className: ot
}) {
  const d = Wt(), G = $t(), He = `${G}-label`, $e = `${G}-list`, ke = (e) => `${G}-option-${e}`, ne = y(null), De = y(null), Re = y(null), U = y(null), Ie = y(null), Te = y(null), Pe = y(null), C = y(/* @__PURE__ */ new Map()), re = ve(() => Mt(l), [l]), b = ve(() => et(re), [re]), W = T === "auto" ? b.byValue.size > 8 : T, [it, lt] = F(p), x = u !== void 0 ? u : it, Ce = x === null ? void 0 : b.byValue.get(x)?.option, [o, je] = F(!1), [ct, We] = F(!1), ae = o || ct, [Q, Fe] = F(""), [Ke, se] = F(null), [Me, ut] = F({
    key: 0,
    value: null,
    dir: 1,
    fly: null
  }), Y = ae ? Q.trim().toLowerCase() : "", q = ve(() => Y ? et(re, Y) : b, [re, Y, b]), { enabled: _, byValue: oe } = q, ie = oe.size, k = Math.max(0, Ke === null ? 0 : oe.get(Ke)?.at ?? 0), v = _[k]?.value ?? null, Se = v === null ? -1 : oe.get(v).row, { virtual: Be, indices: dt, height: le, listStyle: pt, styleAt: Ge } = Ct(U, ae ? q.rows.length : 0, Se, Y, 2), ft = ae ? Be ? St(q.rows, dt) : q.groups : [], ht = o && Y ? ie ? `${ie} ${ie === 1 ? "option" : "options"}` : "No matches" : "", O = A("auto"), V = A("100%"), I = A("100%"), ce = A(0), ue = y({ trigger: 0, lid: 0, listW: 0, listH: 0 }), $ = y({ open: !1, reduced: !1, measured: !1 });
  ee(() => {
    $.current.reduced = d;
  }, [d]);
  const de = Oe(
    (e) => {
      const { trigger: n, lid: t, listW: c, listH: f } = ue.current;
      if (!n || !t) return;
      const g = $.current.open, a = g ? { w: Math.max(n, c), h: t + f, open: 1 } : { w: n, h: t, open: 0 };
      if (!e || $.current.reduced || !$.current.measured) {
        O.jump(n), V.jump(a.w), I.jump(a.h), ce.jump(a.open), $.current.measured = !0;
        return;
      }
      const z = typeof V.get() == "number" ? V.get() : a.w, Z = typeof I.get() == "number" ? I.get() : a.h, _t = typeof O.get() == "number" ? O.get() : n, Le = a.w * a.h >= z * Z ? tt : pn;
      D(O, n, n < _t ? rt : nt), D(
        V,
        a.w,
        g ? Le : a.w < z ? rt : nt
      ), D(I, a.h, Le), D(ce, a.open, Le);
    },
    [O, ce, I, V]
  );
  ee(() => {
    const e = De.current, n = Re.current, t = ne.current;
    if (!e || !n || !t) return;
    const c = () => {
      const g = ue.current;
      t.style.setProperty("--ms-trigger-w", `${_e(e)}px`);
      const a = {
        trigger: _e(e),
        lid: e.offsetHeight,
        listW: n.offsetWidth,
        listH: n.offsetHeight
      }, z = a.trigger !== g.trigger || a.lid !== g.lid || $.current.open && (a.listW !== g.listW || a.listH !== g.listH);
      ue.current = a, z && de($.current.measured);
    };
    if (c(), t.dataset.ready = "", typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(c);
    return f.observe(e), f.observe(n), () => f.disconnect();
  }, [de]), ee(() => {
    if ($.current.open === o) return;
    $.current.open = o;
    const e = Re.current, n = De.current;
    e && n && (ne.current?.style.setProperty(
      "--ms-trigger-w",
      `${_e(n)}px`
    ), ue.current = {
      trigger: _e(n),
      lid: n.offsetHeight,
      listW: e.offsetWidth,
      listH: e.offsetHeight
    }), de(!0);
  }, [o, de]);
  const pe = A(0), fe = A(0), X = A(0), P = y(!1), Ae = Oe((e) => {
    const n = U.current;
    if (!n) return;
    const t = e.offsetTop, c = t + e.offsetHeight + 4;
    t < n.scrollTop ? n.scrollTop = t : c > n.scrollTop + n.clientHeight && (n.scrollTop = c - n.clientHeight);
  }, []), Ue = y(le), he = y(!1);
  ee(() => {
    const e = o && v !== null ? C.current.get(v) : void 0;
    if (!e) {
      D(X, 0, {
        duration: d || !o ? 0 : h.duration.instant,
        ease: xe
      });
      return;
    }
    const n = e.offsetTop, t = e.offsetHeight, c = le !== Ue.current;
    Ue.current = le;
    const f = he.current || c;
    he.current = !1, X.get() < 0.05 || d || f ? (pe.jump(n), fe.jump(t)) : (D(pe, n, te), D(fe, t, te)), D(X, 1, {
      duration: d ? 0 : h.duration.instant,
      ease: K
    }), (P.current || c) && Ae(e), P.current = !1;
  }, [v, fe, X, pe, o, d, q, le, Ae]);
  const me = y(null);
  ee(() => {
    const e = me.current;
    me.current = null, e === "input" && Te.current?.focus({ preventScroll: !0 }), e === "trigger" && Ie.current?.focus({ preventScroll: !0 });
  }, [o]);
  const Qe = Nt(o, fn), mt = ve(() => W ? [] : b.enabled.map((e) => e.label), [W, b]), ge = y(!1), J = (e, n = "") => {
    Ne || o || (Fe(n), se(e !== void 0 ? e : x), P.current = !0, me.current = W ? "input" : "trigger", We(!1), je(!0));
  }, M = Oe((e) => {
    e && (me.current = "trigger"), We(!0), je(!1);
  }, []), ye = (e, n) => {
    if (!(!e || e.disabled)) {
      if (e.value !== x) {
        let t = null;
        const c = Pe.current, f = n?.querySelector("[data-part='value']");
        if (!d && f && c) {
          const z = f.getBoundingClientRect(), Z = c.getBoundingClientRect();
          t = {
            x: z.left - Z.left,
            y: z.top + z.height / 2 - (Z.top + Z.height / 2)
          };
        }
        const g = x === null ? -1 : b.byValue.get(x)?.row ?? -1, a = b.byValue.get(e.value)?.row ?? 0;
        ut((z) => ({
          key: z.key + 1,
          value: e.value,
          dir: g < 0 ? 1 : Math.sign(a - g) || 1,
          fly: t
        })), u === void 0 && lt(e.value), N?.(e.value, e);
      }
      M(!0);
    }
  }, Ye = (e) => {
    const n = o ? v : x, t = n === null ? -1 : b.byValue.get(n)?.at ?? -1;
    return b.enabled[Qe(e, mt, t)];
  }, S = (e) => {
    if (e != null) {
      if (e === v) {
        const n = C.current.get(e);
        n && Ae(n), P.current = !1;
        return;
      }
      P.current = !0, he.current = !0, se(e);
    }
  }, qe = (e, n) => {
    if (wt(e)) return;
    const { key: t } = e;
    t === " " && !n && (ge.current = !0);
    const c = zt(e.nativeEvent), f = Qe.active();
    if (!o) {
      if (t === "ArrowDown" || t === "ArrowUp" || t === "Enter" || t === " " && !f) {
        e.preventDefault(), J();
        return;
      }
      if (t === "Home" || t === "End") {
        e.preventDefault();
        const a = b.enabled;
        J(
          (t === "Home" ? a[0] : a[a.length - 1])?.value ?? null
        );
        return;
      }
      if (c)
        if (e.preventDefault(), W) J(void 0, t);
        else {
          const a = Ye(t);
          J(a?.value ?? x);
        }
      return;
    }
    const g = n && Q.length > 0;
    switch (t) {
      case "ArrowDown":
        e.preventDefault(), S(_[Math.min(_.length - 1, k + 1)]?.value);
        return;
      case "ArrowUp":
        if (e.preventDefault(), e.altKey) {
          ye(_[k], C.current.get(v ?? ""));
          return;
        }
        S(_[Math.max(0, k - 1)]?.value);
        return;
      case "PageDown":
        e.preventDefault(), S(_[Math.min(_.length - 1, k + st)]?.value);
        return;
      case "PageUp":
        e.preventDefault(), S(_[Math.max(0, k - st)]?.value);
        return;
      case "Home":
        if (g) return;
        e.preventDefault(), S(_[0]?.value);
        return;
      case "End":
        if (g) return;
        e.preventDefault(), S(_[_.length - 1]?.value);
        return;
      case "Enter":
        e.preventDefault(), ye(_[k], C.current.get(v ?? ""));
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), M(!0);
        return;
      case "Tab":
        M(!1);
        return;
    }
    if (!n) {
      if (t === " " && !f) {
        e.preventDefault(), ye(_[k], C.current.get(v ?? ""));
        return;
      }
      c && (e.preventDefault(), S(Ye(t)?.value));
    }
  };
  Ht(o, ne, M);
  const gt = (e) => {
    const n = e.relatedTarget;
    o && n && !e.currentTarget.contains(n) && M(!1);
  }, Xe = (e) => {
    Fe(e), he.current = !0, se(null), P.current = !0, U.current && (U.current.scrollTop = 0);
  }, Je = (e) => e ? /* @__PURE__ */ w(xt, { children: [
    e.icon && /* @__PURE__ */ s("span", { className: r.icon, "aria-hidden": "true", children: e.icon }),
    /* @__PURE__ */ s("span", { className: r.valueText, children: e.label })
  ] }) : /* @__PURE__ */ s("span", { className: r.placeholder, children: E }), j = o && W, yt = x ?? "__empty", Ee = Me.value === x ? Me : { ...Me, fly: null }, vt = {
    "--ms-panel-w": `${H}px`,
    "--ms-list-max": `${we}px`
  };
  return /* @__PURE__ */ w(
    "div",
    {
      ref: ne,
      className: [r.root, ot].filter(Boolean).join(" "),
      style: vt,
      "data-open": o || void 0,
      "data-align": ze,
      "data-disabled": Ne || void 0,
      onBlur: gt,
      children: [
        /* @__PURE__ */ s("span", { id: He, className: m ? r.srOnly : r.label, children: i }),
        /* @__PURE__ */ w(R.div, { className: r.anchor, style: { width: O }, children: [
          /* @__PURE__ */ s(
            "span",
            {
              ref: De,
              className: `${r.trigger} ${r.measure}`,
              "aria-hidden": "true",
              children: Je(Ce)
            }
          ),
          /* @__PURE__ */ w(
            R.div,
            {
              className: r.shape,
              style: { width: V, height: I, "--ms-open": ce },
              children: [
                /* @__PURE__ */ w("div", { className: r.lid, children: [
                  /* @__PURE__ */ s(
                    "button",
                    {
                      ref: Ie,
                      type: "button",
                      className: r.trigger,
                      role: "combobox",
                      "aria-labelledby": He,
                      "aria-haspopup": "listbox",
                      "aria-expanded": o,
                      "aria-controls": $e,
                      "aria-activedescendant": o && !W && v !== null ? ke(Se) : void 0,
                      disabled: Ne,
                      inert: j || void 0,
                      tabIndex: j ? -1 : 0,
                      onClick: () => {
                        if (ge.current) {
                          ge.current = !1;
                          return;
                        }
                        o ? M(!0) : J();
                      },
                      onKeyDown: (e) => qe(e, !1),
                      onKeyUp: (e) => {
                        e.key === " " && window.setTimeout(() => {
                          ge.current = !1;
                        });
                      },
                      children: /* @__PURE__ */ s(
                        "span",
                        {
                          ref: Pe,
                          className: r.slot,
                          "data-hidden": j || void 0,
                          children: /* @__PURE__ */ s(Ze, { initial: !1, custom: Ee, children: /* @__PURE__ */ s(
                            R.span,
                            {
                              className: r.layer,
                              custom: Ee,
                              variants: d ? mn : hn,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              transition: d ? { duration: h.duration.instant } : Ee.fly ? { x: at, y: at, opacity: { duration: 0 } } : {
                                y: te,
                                opacity: {
                                  duration: h.duration.fast,
                                  ease: K
                                },
                                filter: {
                                  duration: h.duration.fast,
                                  ease: K
                                }
                              },
                              children: Je(Ce)
                            },
                            yt
                          ) })
                        }
                      )
                    }
                  ),
                  W && /* @__PURE__ */ w(
                    R.div,
                    {
                      className: r.searchRow,
                      inert: !j || void 0,
                      initial: !1,
                      animate: j ? { opacity: 1, filter: "blur(0px)" } : {
                        opacity: 0,
                        filter: d ? "blur(0px)" : `blur(${be.subtle}px)`
                      },
                      transition: j ? {
                        duration: h.duration.fast,
                        ease: K,
                        delay: d ? 0 : 0.02
                      } : {
                        duration: h.duration.instant,
                        ease: xe
                      },
                      children: [
                        /* @__PURE__ */ s(
                          kt,
                          {
                            className: r.searchIcon,
                            size: 16,
                            strokeWidth: 1.75,
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ s(
                          "input",
                          {
                            ref: Te,
                            className: r.input,
                            type: "text",
                            role: "combobox",
                            "aria-label": `Search ${i.toLowerCase()}`,
                            "aria-expanded": o,
                            "aria-controls": $e,
                            "aria-autocomplete": "list",
                            "aria-activedescendant": o && v !== null ? ke(Se) : void 0,
                            placeholder: L ?? Ce?.label ?? "Search",
                            value: Q,
                            ...bt("search"),
                            spellCheck: !1,
                            onChange: (e) => Xe(e.target.value),
                            onKeyDown: (e) => qe(e, !0)
                          }
                        ),
                        /* @__PURE__ */ s(Ze, { initial: !1, children: Q && /* @__PURE__ */ s(
                          R.button,
                          {
                            type: "button",
                            className: r.clear,
                            "aria-label": "Clear search",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => {
                              Xe(""), Te.current?.focus();
                            },
                            initial: { opacity: 0, scale: 0.7 },
                            animate: { opacity: 1, scale: 1 },
                            exit: {
                              opacity: 0,
                              scale: 0.7,
                              transition: { duration: h.duration.instant }
                            },
                            transition: d ? { duration: 0 } : te,
                            children: /* @__PURE__ */ s(Dt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
                          },
                          "clear"
                        ) }),
                        /* @__PURE__ */ s(
                          "button",
                          {
                            type: "button",
                            className: r.closeHit,
                            "aria-label": `Close ${i.toLowerCase()}`,
                            onClick: () => M(!0)
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ s(
                    R.span,
                    {
                      className: r.chevron,
                      "aria-hidden": "true",
                      initial: !1,
                      animate: { rotate: o ? 180 : 0 },
                      transition: d ? { duration: 0 } : te,
                      children: /* @__PURE__ */ s(Rt, { size: 16, strokeWidth: 1.75 })
                    }
                  )
                ] }),
                /* @__PURE__ */ s(
                  R.div,
                  {
                    ref: Re,
                    onAnimationComplete: () => {
                      o || We(!1);
                    },
                    className: r.listFace,
                    inert: !o || void 0,
                    "aria-hidden": !o || void 0,
                    initial: !1,
                    animate: o ? { opacity: 1, y: 0, filter: "blur(0px)" } : {
                      opacity: 0,
                      y: d ? 0 : -4,
                      filter: d ? "blur(0px)" : `blur(${be.subtle}px)`
                    },
                    transition: o ? {
                      y: tt,
                      opacity: {
                        duration: h.duration.fast,
                        ease: K,
                        delay: d ? 0 : 0.03
                      },
                      filter: {
                        duration: h.duration.fast,
                        ease: K,
                        delay: d ? 0 : 0.03
                      }
                    } : { duration: h.duration.instant, ease: xe },
                    children: /* @__PURE__ */ s(
                      "div",
                      {
                        ref: U,
                        className: r.scroll,
                        "data-slot": "morph-select-viewport",
                        id: $e,
                        role: "listbox",
                        "aria-labelledby": He,
                        children: /* @__PURE__ */ w(
                          "div",
                          {
                            className: r.options,
                            style: pt,
                            "data-virtual": Be ? "" : void 0,
                            children: [
                              /* @__PURE__ */ s(
                                R.span,
                                {
                                  className: r.highlight,
                                  style: { y: pe, height: fe, opacity: X },
                                  "aria-hidden": "true"
                                }
                              ),
                              ft.map((e) => {
                                const n = e.options.map((t) => {
                                  const c = oe.get(t.value).row, f = t.value === x, g = t.value === v;
                                  return /* @__PURE__ */ w(
                                    "div",
                                    {
                                      id: ke(c),
                                      style: Ge(c),
                                      "aria-posinset": c - e.start + 1,
                                      "aria-setsize": e.size,
                                      role: "option",
                                      "aria-selected": f,
                                      "aria-disabled": t.disabled || void 0,
                                      className: r.option,
                                      "data-active": g || void 0,
                                      ref: (a) => {
                                        a ? C.current.set(t.value, a) : C.current.delete(t.value);
                                      },
                                      onPointerMove: (a) => {
                                        a.pointerType === "mouse" && !t.disabled && t.value !== v && se(t.value);
                                      },
                                      onPointerDown: (a) => a.preventDefault(),
                                      onClick: (a) => ye(t, a.currentTarget),
                                      children: [
                                        /* @__PURE__ */ w("span", { className: r.optionValue, "data-part": "value", children: [
                                          t.icon && /* @__PURE__ */ s("span", { className: r.icon, "aria-hidden": "true", children: t.icon }),
                                          /* @__PURE__ */ s("span", { className: r.valueText, children: t.label })
                                        ] }),
                                        t.meta && /* @__PURE__ */ s("span", { className: r.meta, children: t.meta }),
                                        /* @__PURE__ */ s(
                                          "span",
                                          {
                                            className: r.check,
                                            "data-on": f || void 0,
                                            "aria-hidden": "true",
                                            children: /* @__PURE__ */ s(Tt, { size: 16, strokeWidth: 1.75 })
                                          }
                                        )
                                      ]
                                    },
                                    t.value
                                  );
                                });
                                return e.label ? /* @__PURE__ */ w(
                                  "div",
                                  {
                                    role: "group",
                                    "aria-labelledby": `${G}-${e.key}`,
                                    className: r.group,
                                    children: [
                                      /* @__PURE__ */ s(
                                        "div",
                                        {
                                          id: `${G}-${e.key}`,
                                          className: r.groupLabel,
                                          style: Ge(e.start - 1),
                                          role: "presentation",
                                          children: e.label
                                        }
                                      ),
                                      n
                                    ]
                                  },
                                  e.key
                                ) : /* @__PURE__ */ s(
                                  "div",
                                  {
                                    role: "presentation",
                                    className: r.group,
                                    children: n
                                  },
                                  e.key
                                );
                              }),
                              ae && ie === 0 && /* @__PURE__ */ w("p", { className: r.empty, children: [
                                "No matches for “",
                                Q.trim(),
                                "”"
                              ] })
                            ]
                          }
                        )
                      }
                    )
                  }
                )
              ]
            }
          )
        ] }),
        Ve && /* @__PURE__ */ s("input", { type: "hidden", name: Ve, value: x ?? "" }),
        /* @__PURE__ */ s("span", { className: r.srOnly, role: "status", "aria-live": "polite", children: ht })
      ]
    }
  );
}
export {
  kn as MorphSelect,
  kn as default
};
