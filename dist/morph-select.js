import "./morph-select.css";
import "./pui-foundation.css";
import { jsxs as x, jsx as a, Fragment as _t } from "react/jsx-runtime";
import { inputHints as kt, isComposing as xt, isTypeaheadKey as wt } from "@ui-sdk/core";
import { u as Nt } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as Ht } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as $t, useRef as g, useMemo as be, useState as F, useLayoutEffect as ee, useCallback as Oe } from "react";
import { useMotionValue as A, animate as R, motion as T, AnimatePresence as Ze } from "motion/react";
import { IconSearch as Dt, IconX as Rt, IconChevronDown as Tt, IconCheck as Ct } from "@tabler/icons-react";
import { a as Wt } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Mt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { m as h } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
function It(i) {
  const y = [];
  let l;
  return i.forEach((u, p) => {
    "options" in u ? (y.push({ ...u, key: `group-${p}` }), l = void 0) : (l || (l = { key: `loose-${p}`, options: [] }, y.push(l)), l.options.push(u));
  }), y;
}
function et(i, y = "") {
  const l = [], u = [], p = [], N = /* @__PURE__ */ new Map();
  for (const E of i) {
    const C = y ? E.options.filter(({ label: H, meta: xe, keywords: we }) => `${H} ${xe ?? ""} ${we ?? ""}`.toLowerCase().includes(y)) : E.options;
    if (!C.length) continue;
    const L = { ...E, options: C, size: C.length, start: u.length + (E.label ? 1 : 0) };
    l.push(L), L.label && u.push(L);
    for (const H of C)
      N.set(H.value, { row: u.length, at: H.disabled ? -1 : p.length, option: H }), H.disabled || p.push(H), u.push(L);
  }
  return { groups: l, rows: u, enabled: p, byValue: N };
}
function St(i, y) {
  const l = /* @__PURE__ */ new Map();
  for (const u of y) {
    const p = i[u];
    if (u < p.start) continue;
    let N = l.get(p);
    N || (N = [], l.set(p, N)), N.push(p.options[u - p.start]);
  }
  return Array.from(l, ([u, p]) => ({ ...u, options: p }));
}
const At = "_root_yc3bk_4", Et = "_label_yc3bk_7", Lt = "_anchor_yc3bk_9", Ot = "_shape_yc3bk_13", Vt = "_lid_yc3bk_35", zt = "_trigger_yc3bk_37", Pt = "_measure_yc3bk_41", jt = "_slot_yc3bk_45", Ft = "_layer_yc3bk_47", Kt = "_valueText_yc3bk_48", Bt = "_placeholder_yc3bk_49", Gt = "_icon_yc3bk_50", Ut = "_chevron_yc3bk_54", Qt = "_searchRow_yc3bk_57", Yt = "_searchIcon_yc3bk_59", qt = "_input_yc3bk_60", Xt = "_clear_yc3bk_62", Jt = "_closeHit_yc3bk_64", Zt = "_listFace_yc3bk_72", er = "_scroll_yc3bk_76", tr = "_options_yc3bk_78", rr = "_highlight_yc3bk_79", nr = "_group_yc3bk_89", sr = "_groupLabel_yc3bk_93", ar = "_option_yc3bk_78", or = "_optionValue_yc3bk_100", ir = "_meta_yc3bk_101", lr = "_check_yc3bk_102", cr = "_empty_yc3bk_114", ur = "_srOnly_yc3bk_116", n = {
  root: At,
  label: Et,
  anchor: Lt,
  shape: Ot,
  lid: Vt,
  trigger: zt,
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
  scroll: er,
  options: tr,
  highlight: rr,
  group: nr,
  groupLabel: sr,
  option: ar,
  optionValue: or,
  meta: ir,
  check: lr,
  empty: cr,
  srOnly: ur
}, { blur: ke } = h, K = [...h.ease.enter], _e = [...h.ease.standard], B = (i, y) => {
  const l = 2 * Math.PI / (i * 1.2);
  return {
    type: "spring",
    stiffness: l * l,
    damping: 2 * (1 - y) * l,
    mass: 1
  };
}, tt = B(0.28, 0), dr = B(0.24, 0), te = B(0.18, 0), rt = B(0.26, 0), nt = B(0.26, 0), st = B(0.22, 0), pr = 600, at = 8, fr = {
  enter: (i) => i.fly ? { opacity: 1, x: i.fly.x, y: i.fly.y, filter: "blur(0px)" } : {
    opacity: 0,
    x: 0,
    y: `${i.dir * 0.4}em`,
    filter: `blur(${ke.subtle}px)`
  },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: (i) => ({
    opacity: 0,
    x: 0,
    y: i.fly ? "-0.3em" : `${i.dir * -0.45}em`,
    filter: `blur(${ke.subtle}px)`,
    transition: { duration: h.duration.instant, ease: _e }
  })
}, hr = {
  enter: { opacity: 0 },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, transition: { duration: h.duration.instant } }
}, ve = (i) => {
  const y = i.getBoundingClientRect().width, l = i.offsetWidth;
  return Math.abs(y - l) <= 0.5 ? Math.ceil(y - 0.01) : l + 1;
};
function $r({
  label: i,
  hideLabel: y = !1,
  items: l,
  value: u,
  defaultValue: p = null,
  onValueChange: N,
  placeholder: E = "Select",
  searchable: C = "auto",
  searchPlaceholder: L,
  panelWidth: H = 272,
  maxListHeight: xe = 296,
  align: we = "start",
  name: Ve,
  disabled: Ne = !1,
  className: ot
}) {
  const d = Mt(), G = $t(), He = `${G}-label`, $e = `${G}-list`, De = (e) => `${G}-option-${e}`, re = g(null), Re = g(null), Te = g(null), U = g(null), ze = g(null), Ce = g(null), Pe = g(null), W = g(/* @__PURE__ */ new Map()), ne = be(() => It(l), [l]), k = be(() => et(ne), [ne]), M = C === "auto" ? k.byValue.size > 8 : C, [it, lt] = F(p), _ = u !== void 0 ? u : it, We = _ === null ? void 0 : k.byValue.get(_)?.option, [o, je] = F(!1), [ct, Me] = F(!1), se = o || ct, [Q, Fe] = F(""), [Ke, ae] = F(null), [Ie, ut] = F({
    key: 0,
    value: null,
    dir: 1,
    fly: null
  }), Y = se ? Q.trim().toLowerCase() : "", q = be(() => Y ? et(ne, Y) : k, [ne, Y, k]), { enabled: v, byValue: oe } = q, ie = oe.size, D = Math.max(0, Ke === null ? 0 : oe.get(Ke)?.at ?? 0), b = v[D]?.value ?? null, Se = b === null ? -1 : oe.get(b).row, { virtual: Be, indices: dt, height: le, listStyle: pt, styleAt: Ge } = Wt(U, se ? q.rows.length : 0, Se, Y, 2), ft = se ? Be ? St(q.rows, dt) : q.groups : [], ht = o && Y ? ie ? `${ie} ${ie === 1 ? "option" : "options"}` : "No matches" : "", O = A("auto"), V = A("100%"), z = A("100%"), ce = A(0), ue = g({ trigger: 0, lid: 0, listW: 0, listH: 0 }), $ = g({ open: !1, reduced: !1, measured: !1 });
  ee(() => {
    $.current.reduced = d;
  }, [d]);
  const de = Oe(
    (e) => {
      const { trigger: r, lid: t, listW: c, listH: f } = ue.current;
      if (!r || !t) return;
      const m = $.current.open, s = m ? { w: Math.max(r, c), h: t + f, open: 1 } : { w: r, h: t, open: 0 };
      if (!e || $.current.reduced || !$.current.measured) {
        O.jump(r), V.jump(s.w), z.jump(s.h), ce.jump(s.open), $.current.measured = !0;
        return;
      }
      const w = typeof V.get() == "number" ? V.get() : s.w, Z = typeof z.get() == "number" ? z.get() : s.h, vt = typeof O.get() == "number" ? O.get() : r, Le = s.w * s.h >= w * Z ? tt : dr;
      R(O, r, r < vt ? nt : rt), R(
        V,
        s.w,
        m ? Le : s.w < w ? nt : rt
      ), R(z, s.h, Le), R(ce, s.open, Le);
    },
    [O, ce, z, V]
  );
  ee(() => {
    const e = Re.current, r = Te.current, t = re.current;
    if (!e || !r || !t) return;
    const c = () => {
      const m = ue.current;
      t.style.setProperty("--ms-trigger-w", `${ve(e)}px`);
      const s = {
        trigger: ve(e),
        lid: e.offsetHeight,
        listW: r.offsetWidth,
        listH: r.offsetHeight
      }, w = s.trigger !== m.trigger || s.lid !== m.lid || $.current.open && (s.listW !== m.listW || s.listH !== m.listH);
      ue.current = s, w && de($.current.measured);
    };
    if (c(), t.dataset.ready = "", typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(c);
    return f.observe(e), f.observe(r), () => f.disconnect();
  }, [de]), ee(() => {
    if ($.current.open === o) return;
    $.current.open = o;
    const e = Te.current, r = Re.current;
    e && r && (re.current?.style.setProperty(
      "--ms-trigger-w",
      `${ve(r)}px`
    ), ue.current = {
      trigger: ve(r),
      lid: r.offsetHeight,
      listW: e.offsetWidth,
      listH: e.offsetHeight
    }), de(!0);
  }, [o, de]);
  const pe = A(0), fe = A(0), X = A(0), P = g(!1), Ae = Oe((e) => {
    const r = U.current;
    if (!r) return;
    const t = e.offsetTop, c = t + e.offsetHeight + 4;
    t < r.scrollTop ? r.scrollTop = t : c > r.scrollTop + r.clientHeight && (r.scrollTop = c - r.clientHeight);
  }, []), Ue = g(le), he = g(!1);
  ee(() => {
    const e = o && b !== null ? W.current.get(b) : void 0;
    if (!e) {
      R(X, 0, {
        duration: d || !o ? 0 : h.duration.instant,
        ease: _e
      });
      return;
    }
    const r = e.offsetTop, t = e.offsetHeight, c = le !== Ue.current;
    Ue.current = le;
    const f = he.current || c;
    he.current = !1, X.get() < 0.05 || d || f ? (pe.jump(r), fe.jump(t)) : (R(pe, r, te), R(fe, t, te)), R(X, 1, {
      duration: d ? 0 : h.duration.instant,
      ease: K
    }), (P.current || c) && Ae(e), P.current = !1;
  }, [b, fe, X, pe, o, d, q, le, Ae]);
  const ye = g(null);
  ee(() => {
    const e = ye.current;
    ye.current = null, e === "input" && Ce.current?.focus({ preventScroll: !0 }), e === "trigger" && ze.current?.focus({ preventScroll: !0 });
  }, [o]);
  const Qe = Nt(o, pr), yt = be(() => M ? [] : k.enabled.map((e) => e.label), [M, k]), me = g(!1), J = (e, r = "") => {
    Ne || o || (Fe(r), ae(e !== void 0 ? e : _), P.current = !0, ye.current = M ? "input" : "trigger", Me(!1), je(!0));
  }, I = Oe((e) => {
    e && (ye.current = "trigger"), Me(!0), je(!1);
  }, []), ge = (e, r) => {
    if (!(!e || e.disabled)) {
      if (e.value !== _) {
        let t = null;
        const c = Pe.current, f = r?.querySelector("[data-part='value']");
        if (!d && f && c) {
          const w = f.getBoundingClientRect(), Z = c.getBoundingClientRect();
          t = {
            x: w.left - Z.left,
            y: w.top + w.height / 2 - (Z.top + Z.height / 2)
          };
        }
        const m = _ === null ? -1 : k.byValue.get(_)?.row ?? -1, s = k.byValue.get(e.value)?.row ?? 0;
        ut((w) => ({
          key: w.key + 1,
          value: e.value,
          dir: m < 0 ? 1 : Math.sign(s - m) || 1,
          fly: t
        })), u === void 0 && lt(e.value), N?.(e.value, e);
      }
      I(!0);
    }
  }, Ye = (e) => {
    const r = o ? b : _, t = r === null ? -1 : k.byValue.get(r)?.at ?? -1;
    return k.enabled[Qe(e, yt, t)];
  }, S = (e) => {
    if (e != null) {
      if (e === b) {
        const r = W.current.get(e);
        r && Ae(r), P.current = !1;
        return;
      }
      P.current = !0, he.current = !0, ae(e);
    }
  }, qe = (e, r) => {
    if (xt(e)) return;
    const { key: t } = e;
    t === " " && !r && (me.current = !0);
    const c = wt(e.nativeEvent), f = Qe.active();
    if (!o) {
      if (t === "ArrowDown" || t === "ArrowUp" || t === "Enter" || t === " " && !f) {
        e.preventDefault(), J();
        return;
      }
      if (t === "Home" || t === "End") {
        e.preventDefault();
        const s = k.enabled;
        J(
          (t === "Home" ? s[0] : s[s.length - 1])?.value ?? null
        );
        return;
      }
      if (c)
        if (e.preventDefault(), M) J(void 0, t);
        else {
          const s = Ye(t);
          J(s?.value ?? _);
        }
      return;
    }
    const m = r && Q.length > 0;
    switch (t) {
      case "ArrowDown":
        e.preventDefault(), S(v[Math.min(v.length - 1, D + 1)]?.value);
        return;
      case "ArrowUp":
        if (e.preventDefault(), e.altKey) {
          ge(v[D], W.current.get(b ?? ""));
          return;
        }
        S(v[Math.max(0, D - 1)]?.value);
        return;
      case "PageDown":
        e.preventDefault(), S(v[Math.min(v.length - 1, D + at)]?.value);
        return;
      case "PageUp":
        e.preventDefault(), S(v[Math.max(0, D - at)]?.value);
        return;
      case "Home":
        if (m) return;
        e.preventDefault(), S(v[0]?.value);
        return;
      case "End":
        if (m) return;
        e.preventDefault(), S(v[v.length - 1]?.value);
        return;
      case "Enter":
        e.preventDefault(), ge(v[D], W.current.get(b ?? ""));
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), I(!0);
        return;
      case "Tab":
        I(!1);
        return;
    }
    if (!r) {
      if (t === " " && !f) {
        e.preventDefault(), ge(v[D], W.current.get(b ?? ""));
        return;
      }
      c && (e.preventDefault(), S(Ye(t)?.value));
    }
  };
  Ht(o, re, I);
  const mt = (e) => {
    const r = e.relatedTarget;
    o && r && !e.currentTarget.contains(r) && I(!1);
  }, Xe = (e) => {
    Fe(e), he.current = !0, ae(null), P.current = !0, U.current && (U.current.scrollTop = 0);
  }, Je = (e) => e ? /* @__PURE__ */ x(_t, { children: [
    e.icon && /* @__PURE__ */ a("span", { className: n.icon, "aria-hidden": "true", children: e.icon }),
    /* @__PURE__ */ a("span", { className: n.valueText, children: e.label })
  ] }) : /* @__PURE__ */ a("span", { className: n.placeholder, children: E }), j = o && M, gt = _ ?? "__empty", Ee = Ie.value === _ ? Ie : { ...Ie, fly: null }, bt = {
    "--ms-panel-w": `${H}px`,
    "--ms-list-max": `${xe}px`
  };
  return /* @__PURE__ */ x(
    "div",
    {
      ref: re,
      className: [n.root, ot].filter(Boolean).join(" "),
      style: bt,
      "data-open": o || void 0,
      "data-align": we,
      "data-disabled": Ne || void 0,
      onBlur: mt,
      children: [
        /* @__PURE__ */ a("span", { id: He, className: y ? n.srOnly : n.label, children: i }),
        /* @__PURE__ */ x(T.div, { className: n.anchor, style: { width: O }, children: [
          /* @__PURE__ */ a(
            "span",
            {
              ref: Re,
              className: `${n.trigger} ${n.measure}`,
              "aria-hidden": "true",
              children: Je(We)
            }
          ),
          /* @__PURE__ */ x(
            T.div,
            {
              className: n.shape,
              style: { width: V, height: z, "--ms-open": ce },
              children: [
                /* @__PURE__ */ x("div", { className: n.lid, children: [
                  /* @__PURE__ */ a(
                    "button",
                    {
                      ref: ze,
                      type: "button",
                      className: n.trigger,
                      role: "combobox",
                      "aria-labelledby": He,
                      "aria-haspopup": "listbox",
                      "aria-expanded": o,
                      "aria-controls": $e,
                      "aria-activedescendant": o && !M && b !== null ? De(Se) : void 0,
                      disabled: Ne,
                      inert: j || void 0,
                      tabIndex: j ? -1 : 0,
                      onClick: () => {
                        if (me.current) {
                          me.current = !1;
                          return;
                        }
                        o ? I(!0) : J();
                      },
                      onKeyDown: (e) => qe(e, !1),
                      onKeyUp: (e) => {
                        e.key === " " && window.setTimeout(() => {
                          me.current = !1;
                        });
                      },
                      children: /* @__PURE__ */ a(
                        "span",
                        {
                          ref: Pe,
                          className: n.slot,
                          "data-hidden": j || void 0,
                          children: /* @__PURE__ */ a(Ze, { initial: !1, custom: Ee, children: /* @__PURE__ */ a(
                            T.span,
                            {
                              className: n.layer,
                              custom: Ee,
                              variants: d ? hr : fr,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              transition: d ? { duration: h.duration.instant } : Ee.fly ? { x: st, y: st, opacity: { duration: 0 } } : {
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
                              children: Je(We)
                            },
                            gt
                          ) })
                        }
                      )
                    }
                  ),
                  M && /* @__PURE__ */ x(
                    T.div,
                    {
                      className: n.searchRow,
                      inert: !j || void 0,
                      initial: !1,
                      animate: j ? { opacity: 1, filter: "blur(0px)" } : {
                        opacity: 0,
                        filter: d ? "blur(0px)" : `blur(${ke.subtle}px)`
                      },
                      transition: j ? {
                        duration: h.duration.fast,
                        ease: K,
                        delay: d ? 0 : 0.02
                      } : {
                        duration: h.duration.instant,
                        ease: _e
                      },
                      children: [
                        /* @__PURE__ */ a(
                          Dt,
                          {
                            className: n.searchIcon,
                            size: "var(--pui-icon-md)",
                            strokeWidth: "var(--pui-icon-stroke, 2)",
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ a(
                          "input",
                          {
                            ref: Ce,
                            className: n.input,
                            type: "text",
                            role: "combobox",
                            "aria-label": `Search ${i.toLowerCase()}`,
                            "aria-expanded": o,
                            "aria-controls": $e,
                            "aria-autocomplete": "list",
                            "aria-activedescendant": o && b !== null ? De(Se) : void 0,
                            placeholder: L ?? We?.label ?? "Search",
                            value: Q,
                            ...kt("search"),
                            spellCheck: !1,
                            onChange: (e) => Xe(e.target.value),
                            onKeyDown: (e) => qe(e, !0)
                          }
                        ),
                        /* @__PURE__ */ a(Ze, { initial: !1, children: Q && /* @__PURE__ */ a(
                          T.button,
                          {
                            type: "button",
                            className: n.clear,
                            "aria-label": "Clear search",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => {
                              Xe(""), Ce.current?.focus();
                            },
                            initial: { opacity: 0, scale: 0.7 },
                            animate: { opacity: 1, scale: 1 },
                            exit: {
                              opacity: 0,
                              scale: 0.7,
                              transition: { duration: h.duration.instant }
                            },
                            transition: d ? { duration: 0 } : te,
                            children: /* @__PURE__ */ a(Rt, { size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                          },
                          "clear"
                        ) }),
                        /* @__PURE__ */ a(
                          "button",
                          {
                            type: "button",
                            className: n.closeHit,
                            "aria-label": `Close ${i.toLowerCase()}`,
                            onClick: () => I(!0)
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ a(
                    T.span,
                    {
                      className: n.chevron,
                      "aria-hidden": "true",
                      initial: !1,
                      animate: { rotate: o ? 180 : 0 },
                      transition: d ? { duration: 0 } : te,
                      children: /* @__PURE__ */ a(Tt, { "aria-hidden": "true", size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" })
                    }
                  )
                ] }),
                /* @__PURE__ */ a(
                  T.div,
                  {
                    ref: Te,
                    onAnimationComplete: () => {
                      o || Me(!1);
                    },
                    className: n.listFace,
                    inert: !o || void 0,
                    "aria-hidden": !o || void 0,
                    initial: !1,
                    animate: o ? { opacity: 1, y: 0, filter: "blur(0px)" } : {
                      opacity: 0,
                      y: d ? 0 : -4,
                      filter: d ? "blur(0px)" : `blur(${ke.subtle}px)`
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
                    } : { duration: h.duration.instant, ease: _e },
                    children: /* @__PURE__ */ a(
                      "div",
                      {
                        ref: U,
                        className: n.scroll,
                        "data-slot": "morph-select-viewport",
                        id: $e,
                        role: "listbox",
                        "aria-labelledby": He,
                        children: /* @__PURE__ */ x(
                          "div",
                          {
                            className: n.options,
                            style: pt,
                            "data-virtual": Be ? "" : void 0,
                            children: [
                              /* @__PURE__ */ a(
                                T.span,
                                {
                                  className: n.highlight,
                                  style: { y: pe, height: fe, opacity: X },
                                  "aria-hidden": "true"
                                }
                              ),
                              ft.map((e) => {
                                const r = e.options.map((t) => {
                                  const c = oe.get(t.value).row, f = t.value === _, m = t.value === b;
                                  return /* @__PURE__ */ x(
                                    "div",
                                    {
                                      id: De(c),
                                      style: Ge(c),
                                      "aria-posinset": c - e.start + 1,
                                      "aria-setsize": e.size,
                                      role: "option",
                                      "aria-selected": f,
                                      "aria-disabled": t.disabled || void 0,
                                      className: n.option,
                                      "data-active": m || void 0,
                                      ref: (s) => {
                                        s ? W.current.set(t.value, s) : W.current.delete(t.value);
                                      },
                                      onPointerMove: (s) => {
                                        s.pointerType === "mouse" && !t.disabled && t.value !== b && ae(t.value);
                                      },
                                      onPointerDown: (s) => s.preventDefault(),
                                      onClick: (s) => ge(t, s.currentTarget),
                                      children: [
                                        /* @__PURE__ */ x("span", { className: n.optionValue, "data-part": "value", children: [
                                          t.icon && /* @__PURE__ */ a("span", { className: n.icon, "aria-hidden": "true", children: t.icon }),
                                          /* @__PURE__ */ a("span", { className: n.valueText, children: t.label })
                                        ] }),
                                        t.meta && /* @__PURE__ */ a("span", { className: n.meta, children: t.meta }),
                                        /* @__PURE__ */ a(
                                          "span",
                                          {
                                            className: n.check,
                                            "data-on": f || void 0,
                                            "aria-hidden": "true",
                                            children: /* @__PURE__ */ a(Ct, { "aria-hidden": "true", size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" })
                                          }
                                        )
                                      ]
                                    },
                                    t.value
                                  );
                                });
                                return e.label ? /* @__PURE__ */ x(
                                  "div",
                                  {
                                    role: "group",
                                    "aria-labelledby": `${G}-${e.key}`,
                                    className: n.group,
                                    children: [
                                      /* @__PURE__ */ a(
                                        "div",
                                        {
                                          id: `${G}-${e.key}`,
                                          className: n.groupLabel,
                                          style: Ge(e.start - 1),
                                          role: "presentation",
                                          children: e.label
                                        }
                                      ),
                                      r
                                    ]
                                  },
                                  e.key
                                ) : /* @__PURE__ */ a(
                                  "div",
                                  {
                                    role: "presentation",
                                    className: n.group,
                                    children: r
                                  },
                                  e.key
                                );
                              }),
                              se && ie === 0 && /* @__PURE__ */ x("p", { className: n.empty, children: [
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
        Ve && /* @__PURE__ */ a("input", { type: "hidden", name: Ve, value: _ ?? "" }),
        /* @__PURE__ */ a("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: ht })
      ]
    }
  );
}
export {
  $r as MorphSelect,
  $r as default
};
