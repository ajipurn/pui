import "./morph-select.css";
import { jsxs as x, jsx as s, Fragment as ct } from "react/jsx-runtime";
import { useId as ut, useRef as y, useMemo as Q, useState as I, useLayoutEffect as Y, useCallback as Pe, useEffect as dt, useSyncExternalStore as ft } from "react";
import { useMotionValue as C, animate as $, motion as D, AnimatePresence as je, useReducedMotion as pt } from "motion/react";
import { Search as ht, X as mt, ChevronDown as gt, Check as yt } from "lucide-react";
import { m as p } from "./chunks/pui-foundation-BrmobllZ.js";
const vt = "_root_cuxd1_4", _t = "_label_cuxd1_7", xt = "_anchor_cuxd1_9", bt = "_shape_cuxd1_12", wt = "_lid_cuxd1_23", Nt = "_trigger_cuxd1_25", kt = "_measure_cuxd1_29", $t = "_slot_cuxd1_33", Dt = "_layer_cuxd1_35", Rt = "_valueText_cuxd1_36", Ht = "_placeholder_cuxd1_37", Ct = "_icon_cuxd1_38", Tt = "_chevron_cuxd1_42", Wt = "_searchRow_cuxd1_45", St = "_searchIcon_cuxd1_47", Et = "_input_cuxd1_48", Lt = "_clear_cuxd1_50", Mt = "_closeHit_cuxd1_52", It = "_listFace_cuxd1_59", At = "_scroll_cuxd1_63", Ot = "_options_cuxd1_64", Pt = "_highlight_cuxd1_65", jt = "_group_cuxd1_67", Ft = "_groupLabel_cuxd1_69", Kt = "_option_cuxd1_64", zt = "_optionValue_cuxd1_75", Vt = "_meta_cuxd1_76", Bt = "_check_cuxd1_77", Ut = "_empty_cuxd1_79", Gt = "_srOnly_cuxd1_81", a = {
  root: vt,
  label: _t,
  anchor: xt,
  shape: bt,
  lid: wt,
  trigger: Nt,
  measure: kt,
  slot: $t,
  layer: Dt,
  valueText: Rt,
  placeholder: Ht,
  icon: Ct,
  chevron: Tt,
  searchRow: Wt,
  searchIcon: St,
  input: Et,
  clear: Lt,
  closeHit: Mt,
  listFace: It,
  scroll: At,
  options: Ot,
  highlight: Pt,
  group: jt,
  groupLabel: Ft,
  option: Kt,
  optionValue: zt,
  meta: Vt,
  check: Bt,
  empty: Ut,
  srOnly: Gt
}, { blur: me } = p, A = [...p.ease.enter], he = [...p.ease.standard], O = (l, v) => {
  const h = 2 * Math.PI / (l * 1.2);
  return {
    type: "spring",
    stiffness: h * h,
    damping: 2 * (1 - v) * h,
    mass: 1
  };
}, Fe = O(0.28, 0), qt = O(0.24, 0), X = O(0.18, 0), Ke = O(0.26, 0), ze = O(0.26, 0), Ve = O(0.22, 0), Qt = 22, Be = 600, Ue = 8, Yt = () => () => {
};
function Xt() {
  const l = ft(
    Yt,
    () => !0,
    () => !1
  );
  return !!pt() && l;
}
const Jt = (l) => "options" in l;
function Zt(l) {
  const v = [];
  return l.forEach((h, T) => {
    if (Jt(h)) {
      v.push({
        key: `group-${T}`,
        label: h.label,
        options: h.options
      });
      return;
    }
    const P = v[v.length - 1];
    P && !P.label ? P.options.push(h) : v.push({ key: `loose-${T}`, options: [h] });
  }), v;
}
function Ge(l, v) {
  return `${l.label} ${l.meta ?? ""} ${l.keywords ?? ""}`.toLowerCase().includes(v);
}
const er = {
  enter: (l) => l.fly ? { opacity: 1, x: l.fly.x, y: l.fly.y, filter: "blur(0px)" } : {
    opacity: 0,
    x: 0,
    y: `${l.dir * 0.4}em`,
    filter: `blur(${me.subtle}px)`
  },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: (l) => ({
    opacity: 0,
    x: 0,
    y: l.fly ? "-0.3em" : `${l.dir * -0.45}em`,
    filter: `blur(${me.subtle}px)`,
    transition: { duration: p.duration.instant, ease: he }
  })
}, tr = {
  enter: { opacity: 0 },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, transition: { duration: p.duration.instant } }
}, pe = (l) => {
  const v = l.getBoundingClientRect().width, h = l.offsetWidth;
  return Math.abs(v - h) <= 0.5 ? Math.ceil(v - 0.01) : h + 1;
};
function lr({
  label: l,
  hideLabel: v = !1,
  items: h,
  value: T,
  defaultValue: P = null,
  onValueChange: qe,
  placeholder: Qe = "Select",
  searchable: He = "auto",
  searchPlaceholder: Ye,
  panelWidth: Xe = 272,
  maxListHeight: Je = 296,
  align: Ze = "start",
  name: Ce,
  disabled: ge = !1,
  className: et
}) {
  const f = Xt(), j = ut(), ye = `${j}-label`, ve = `${j}-list`, _e = (e) => `${j}-option-${e}`, J = y(null), xe = y(null), be = y(null), Z = y(null), Te = y(null), we = y(null), We = y(null), W = y(/* @__PURE__ */ new Map()), F = Q(() => Zt(h), [h]), N = Q(
    () => F.flatMap((e) => e.options),
    [F]
  ), K = Q(
    () => new Map(N.map((e, r) => [e.value, r])),
    [N]
  ), z = He === "auto" ? N.length > 8 : He, [tt, rt] = I(P), _ = T !== void 0 ? T : tt, Ne = _ === null ? void 0 : N.find((e) => e.value === _), [i, Se] = I(!1), [V, Ee] = I(""), [ke, ee] = I(null), [$e, nt] = I({
    key: 0,
    value: null,
    dir: 1,
    fly: null
  }), De = V.trim().toLowerCase(), B = Q(
    () => De ? F.map((e) => ({
      ...e,
      options: e.options.filter(
        (r) => Ge(r, De)
      )
    })).filter((e) => e.options.length) : F,
    [De, F]
  ), m = Q(
    () => B.flatMap((e) => e.options).filter((e) => !e.disabled),
    [B]
  ), g = ke !== null && m.some((e) => e.value === ke) ? ke : m[0]?.value ?? null, at = B.reduce(
    (e, r) => e + r.options.length,
    0
  ), S = C("auto"), E = C("100%"), L = C("100%"), te = C(22), re = y({ trigger: 0, lid: 0, listW: 0, listH: 0 }), w = y({ open: !1, reduced: !1, measured: !1 });
  Y(() => {
    w.current.reduced = f;
  }, [f]);
  const ne = Pe(
    (e) => {
      const { trigger: r, lid: t, listW: u, listH: c } = re.current;
      if (!r || !t) return;
      const o = w.current.open, n = o ? { w: Math.max(r, u), h: t + c, r: Qt } : { w: r, h: t, r: t / 2 };
      if (!e || w.current.reduced || !w.current.measured) {
        S.jump(r), E.jump(n.w), L.jump(n.h), te.jump(n.r), w.current.measured = !0;
        return;
      }
      const d = typeof E.get() == "number" ? E.get() : n.w, b = typeof L.get() == "number" ? L.get() : n.h, de = typeof S.get() == "number" ? S.get() : r, fe = n.w * n.h >= d * b ? Fe : qt;
      $(S, r, r < de ? ze : Ke), $(
        E,
        n.w,
        o ? fe : n.w < d ? ze : Ke
      ), $(L, n.h, fe), $(te, n.r, fe);
    },
    [S, te, L, E]
  );
  Y(() => {
    const e = xe.current, r = be.current, t = J.current;
    if (!e || !r || !t) return;
    const u = () => {
      const o = re.current;
      t.style.setProperty("--ms-trigger-w", `${pe(e)}px`);
      const n = {
        trigger: pe(e),
        lid: e.offsetHeight,
        listW: r.offsetWidth,
        listH: r.offsetHeight
      }, d = n.trigger !== o.trigger || n.lid !== o.lid || w.current.open && (n.listW !== o.listW || n.listH !== o.listH);
      re.current = n, d && ne(w.current.measured);
    };
    if (u(), t.dataset.ready = "", typeof ResizeObserver > "u") return;
    const c = new ResizeObserver(u);
    return c.observe(e), c.observe(r), () => c.disconnect();
  }, [ne]), Y(() => {
    if (w.current.open === i) return;
    w.current.open = i;
    const e = be.current, r = xe.current;
    e && r && (J.current?.style.setProperty(
      "--ms-trigger-w",
      `${pe(r)}px`
    ), re.current = {
      trigger: pe(r),
      lid: r.offsetHeight,
      listW: e.offsetWidth,
      listH: e.offsetHeight
    }), ne(!0);
  }, [i, ne]);
  const ae = C(0), se = C(0), U = C(0), G = y(!1), oe = y(!1);
  Y(() => {
    const e = i && g !== null ? W.current.get(g) : void 0;
    if (!e) {
      $(U, 0, {
        duration: f || !i ? 0 : p.duration.instant,
        ease: he
      });
      return;
    }
    const r = e.offsetTop, t = e.offsetHeight, u = oe.current;
    oe.current = !1, U.get() < 0.05 || f || u ? (ae.jump(r), se.jump(t)) : ($(ae, r, X), $(se, t, X)), $(U, 1, {
      duration: f ? 0 : p.duration.instant,
      ease: A
    });
    const c = Z.current;
    if (c && G.current) {
      G.current = !1;
      const o = 6;
      r < c.scrollTop + o ? c.scrollTop = r - o : r + t > c.scrollTop + c.clientHeight - o && (c.scrollTop = r + t - c.clientHeight + o);
    }
  }, [g, se, U, ae, i, f, B]);
  const le = y(null);
  Y(() => {
    const e = le.current;
    le.current = null, e === "input" && we.current?.focus({ preventScroll: !0 }), e === "trigger" && Te.current?.focus({ preventScroll: !0 });
  }, [i]);
  const ie = y({ buffer: "", at: 0 }), ce = y(!1), [st, Le] = I(""), q = (e, r = "") => {
    ge || i || (Ee(r), ee(e !== void 0 ? e : _), G.current = !0, le.current = z ? "input" : "trigger", Le(""), Se(!0));
  }, k = Pe((e) => {
    ie.current.buffer = "", e && (le.current = "trigger"), Se(!1);
  }, []), ue = (e, r) => {
    if (!(!e || e.disabled)) {
      if (e.value !== _) {
        let t = null;
        const u = We.current, c = r?.querySelector("[data-part='value']");
        if (!f && c && u) {
          const d = c.getBoundingClientRect(), b = u.getBoundingClientRect();
          t = {
            x: d.left - b.left,
            y: d.top + d.height / 2 - (b.top + b.height / 2)
          };
        }
        const o = _ === null ? -1 : K.get(_) ?? -1, n = K.get(e.value) ?? 0;
        nt((d) => ({
          key: d.key + 1,
          value: e.value,
          dir: o < 0 ? 1 : Math.sign(n - o) || 1,
          fly: t
        })), T === void 0 && rt(e.value), qe?.(e.value, e);
      }
      k(!0);
    }
  }, Me = (e) => {
    const r = performance.now(), t = ie.current;
    t.buffer = r - t.at > Be ? e : t.buffer + e, t.at = r;
    const u = t.buffer.toLowerCase(), c = u.split("").every((H) => H === u[0]), o = c ? u[0] : u, n = N.filter((H) => !H.disabled), d = i ? g : _, b = n.findIndex((H) => H.value === d), de = c || u.length === 1 ? 1 : 0;
    return [...n.slice(b + de), ...n.slice(0, b + de)].find(
      (H) => H.label.toLowerCase().startsWith(o)
    );
  }, R = (e) => {
    e != null && (G.current = !0, e !== g && (oe.current = !0), ee(e));
  }, Ie = (e, r) => {
    const { key: t } = e;
    t === " " && !r && (ce.current = !0);
    const u = t.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey, c = performance.now() - ie.current.at < Be && ie.current.buffer.length > 0;
    if (!i) {
      if (t === "ArrowDown" || t === "ArrowUp" || t === "Enter" || t === " " && !c) {
        e.preventDefault(), q();
        return;
      }
      if (t === "Home" || t === "End") {
        e.preventDefault();
        const d = N.filter((b) => !b.disabled);
        q(
          (t === "Home" ? d[0] : d[d.length - 1])?.value ?? null
        );
        return;
      }
      if (u)
        if (e.preventDefault(), z) q(void 0, t);
        else {
          const d = Me(t);
          q(d?.value ?? _);
        }
      return;
    }
    const o = m.findIndex((d) => d.value === g), n = r && V.length > 0;
    switch (t) {
      case "ArrowDown":
        e.preventDefault(), R(m[Math.min(m.length - 1, o + 1)]?.value);
        return;
      case "ArrowUp":
        if (e.preventDefault(), e.altKey) {
          ue(m[o], W.current.get(g ?? ""));
          return;
        }
        R(m[Math.max(0, o - 1)]?.value);
        return;
      case "PageDown":
        e.preventDefault(), R(m[Math.min(m.length - 1, o + Ue)]?.value);
        return;
      case "PageUp":
        e.preventDefault(), R(m[Math.max(0, o - Ue)]?.value);
        return;
      case "Home":
        if (n) return;
        e.preventDefault(), R(m[0]?.value);
        return;
      case "End":
        if (n) return;
        e.preventDefault(), R(m[m.length - 1]?.value);
        return;
      case "Enter":
        e.preventDefault(), ue(m[o], W.current.get(g ?? ""));
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), k(!0);
        return;
      case "Tab":
        k(!1);
        return;
    }
    if (!r) {
      if (t === " " && !c) {
        e.preventDefault(), ue(m[o], W.current.get(g ?? ""));
        return;
      }
      u && (e.preventDefault(), R(Me(t)?.value));
    }
  };
  dt(() => {
    if (!i) return;
    const e = (r) => {
      J.current?.contains(r.target) || k(!1);
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [k, i]);
  const ot = (e) => {
    const r = e.relatedTarget;
    i && r && !e.currentTarget.contains(r) && k(!1);
  }, Ae = (e) => {
    Ee(e), oe.current = !0, ee(null), G.current = !0, Z.current && (Z.current.scrollTop = 0);
    const r = e.trim().toLowerCase(), t = r ? N.filter((u) => Ge(u, r)).length : N.length;
    Le(
      r ? t ? `${t} ${t === 1 ? "option" : "options"}` : "No matches" : ""
    );
  }, Oe = (e) => e ? /* @__PURE__ */ x(ct, { children: [
    e.icon && /* @__PURE__ */ s("span", { className: a.icon, "aria-hidden": "true", children: e.icon }),
    /* @__PURE__ */ s("span", { className: a.valueText, children: e.label })
  ] }) : /* @__PURE__ */ s("span", { className: a.placeholder, children: Qe }), M = i && z, lt = _ ?? "__empty", Re = $e.value === _ ? $e : { ...$e, fly: null }, it = {
    "--ms-panel-w": `${Xe}px`,
    "--ms-list-max": `${Je}px`
  };
  return /* @__PURE__ */ x(
    "div",
    {
      ref: J,
      className: [a.root, et].filter(Boolean).join(" "),
      style: it,
      "data-open": i || void 0,
      "data-align": Ze,
      "data-disabled": ge || void 0,
      onBlur: ot,
      children: [
        /* @__PURE__ */ s("span", { id: ye, className: v ? a.srOnly : a.label, children: l }),
        /* @__PURE__ */ x(D.div, { className: a.anchor, style: { width: S }, children: [
          /* @__PURE__ */ s(
            "span",
            {
              ref: xe,
              className: `${a.trigger} ${a.measure}`,
              "aria-hidden": "true",
              children: Oe(Ne)
            }
          ),
          /* @__PURE__ */ x(
            D.div,
            {
              className: a.shape,
              style: { width: E, height: L, borderRadius: te },
              children: [
                /* @__PURE__ */ x("div", { className: a.lid, children: [
                  /* @__PURE__ */ s(
                    "button",
                    {
                      ref: Te,
                      type: "button",
                      className: a.trigger,
                      role: "combobox",
                      "aria-labelledby": ye,
                      "aria-haspopup": "listbox",
                      "aria-expanded": i,
                      "aria-controls": ve,
                      "aria-activedescendant": i && !z && g !== null ? _e(K.get(g) ?? 0) : void 0,
                      disabled: ge,
                      inert: M || void 0,
                      tabIndex: M ? -1 : 0,
                      onClick: () => {
                        if (ce.current) {
                          ce.current = !1;
                          return;
                        }
                        i ? k(!0) : q();
                      },
                      onKeyDown: (e) => Ie(e, !1),
                      onKeyUp: (e) => {
                        e.key === " " && window.setTimeout(() => {
                          ce.current = !1;
                        });
                      },
                      children: /* @__PURE__ */ s(
                        "span",
                        {
                          ref: We,
                          className: a.slot,
                          "data-hidden": M || void 0,
                          children: /* @__PURE__ */ s(je, { initial: !1, custom: Re, children: /* @__PURE__ */ s(
                            D.span,
                            {
                              className: a.layer,
                              custom: Re,
                              variants: f ? tr : er,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              transition: f ? { duration: p.duration.instant } : Re.fly ? { x: Ve, y: Ve, opacity: { duration: 0 } } : {
                                y: X,
                                opacity: {
                                  duration: p.duration.fast,
                                  ease: A
                                },
                                filter: {
                                  duration: p.duration.fast,
                                  ease: A
                                }
                              },
                              children: Oe(Ne)
                            },
                            lt
                          ) })
                        }
                      )
                    }
                  ),
                  z && /* @__PURE__ */ x(
                    D.div,
                    {
                      className: a.searchRow,
                      inert: !M || void 0,
                      initial: !1,
                      animate: M ? { opacity: 1, filter: "blur(0px)" } : {
                        opacity: 0,
                        filter: f ? "blur(0px)" : `blur(${me.subtle}px)`
                      },
                      transition: M ? {
                        duration: p.duration.fast,
                        ease: A,
                        delay: f ? 0 : 0.02
                      } : {
                        duration: p.duration.instant,
                        ease: he
                      },
                      children: [
                        /* @__PURE__ */ s(
                          ht,
                          {
                            className: a.searchIcon,
                            size: 16,
                            strokeWidth: 1.75,
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ s(
                          "input",
                          {
                            ref: we,
                            className: a.input,
                            type: "text",
                            role: "combobox",
                            "aria-label": `Search ${l.toLowerCase()}`,
                            "aria-expanded": i,
                            "aria-controls": ve,
                            "aria-autocomplete": "list",
                            "aria-activedescendant": i && g !== null ? _e(K.get(g) ?? 0) : void 0,
                            placeholder: Ye ?? Ne?.label ?? "Search",
                            value: V,
                            autoComplete: "off",
                            spellCheck: !1,
                            onChange: (e) => Ae(e.target.value),
                            onKeyDown: (e) => Ie(e, !0)
                          }
                        ),
                        /* @__PURE__ */ s(je, { initial: !1, children: V && /* @__PURE__ */ s(
                          D.button,
                          {
                            type: "button",
                            className: a.clear,
                            "aria-label": "Clear search",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => {
                              Ae(""), we.current?.focus();
                            },
                            initial: { opacity: 0, scale: 0.7 },
                            animate: { opacity: 1, scale: 1 },
                            exit: {
                              opacity: 0,
                              scale: 0.7,
                              transition: { duration: p.duration.instant }
                            },
                            transition: f ? { duration: 0 } : X,
                            children: /* @__PURE__ */ s(mt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
                          },
                          "clear"
                        ) }),
                        /* @__PURE__ */ s(
                          "button",
                          {
                            type: "button",
                            className: a.closeHit,
                            "aria-label": `Close ${l.toLowerCase()}`,
                            onClick: () => k(!0)
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ s(
                    D.span,
                    {
                      className: a.chevron,
                      "aria-hidden": "true",
                      initial: !1,
                      animate: { rotate: i ? 180 : 0 },
                      transition: f ? { duration: 0 } : X,
                      children: /* @__PURE__ */ s(gt, { size: 16, strokeWidth: 1.75 })
                    }
                  )
                ] }),
                /* @__PURE__ */ s(
                  D.div,
                  {
                    ref: be,
                    className: a.listFace,
                    inert: !i || void 0,
                    "aria-hidden": !i || void 0,
                    initial: !1,
                    animate: i ? { opacity: 1, y: 0, filter: "blur(0px)" } : {
                      opacity: 0,
                      y: f ? 0 : -4,
                      filter: f ? "blur(0px)" : `blur(${me.subtle}px)`
                    },
                    transition: i ? {
                      y: Fe,
                      opacity: {
                        duration: p.duration.fast,
                        ease: A,
                        delay: f ? 0 : 0.03
                      },
                      filter: {
                        duration: p.duration.fast,
                        ease: A,
                        delay: f ? 0 : 0.03
                      }
                    } : { duration: p.duration.instant, ease: he },
                    children: /* @__PURE__ */ s("div", { ref: Z, className: a.scroll, children: /* @__PURE__ */ x(
                      "div",
                      {
                        id: ve,
                        className: a.options,
                        role: "listbox",
                        "aria-labelledby": ye,
                        children: [
                          /* @__PURE__ */ s(
                            D.span,
                            {
                              className: a.highlight,
                              style: { y: ae, height: se, opacity: U },
                              "aria-hidden": "true"
                            }
                          ),
                          B.map((e) => {
                            const r = e.options.map((t) => {
                              const u = K.get(t.value) ?? 0, c = t.value === _, o = t.value === g;
                              return /* @__PURE__ */ x(
                                "div",
                                {
                                  id: _e(u),
                                  role: "option",
                                  "aria-selected": c,
                                  "aria-disabled": t.disabled || void 0,
                                  className: a.option,
                                  "data-active": o || void 0,
                                  ref: (n) => {
                                    n ? W.current.set(t.value, n) : W.current.delete(t.value);
                                  },
                                  onPointerMove: (n) => {
                                    n.pointerType === "mouse" && !t.disabled && t.value !== g && ee(t.value);
                                  },
                                  onPointerDown: (n) => n.preventDefault(),
                                  onClick: (n) => ue(t, n.currentTarget),
                                  children: [
                                    /* @__PURE__ */ x("span", { className: a.optionValue, "data-part": "value", children: [
                                      t.icon && /* @__PURE__ */ s("span", { className: a.icon, "aria-hidden": "true", children: t.icon }),
                                      /* @__PURE__ */ s("span", { className: a.valueText, children: t.label })
                                    ] }),
                                    t.meta && /* @__PURE__ */ s("span", { className: a.meta, children: t.meta }),
                                    /* @__PURE__ */ s(
                                      "span",
                                      {
                                        className: a.check,
                                        "data-on": c || void 0,
                                        "aria-hidden": "true",
                                        children: /* @__PURE__ */ s(yt, { size: 16, strokeWidth: 1.75 })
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
                                "aria-labelledby": `${j}-${e.key}`,
                                className: a.group,
                                children: [
                                  /* @__PURE__ */ s(
                                    "div",
                                    {
                                      id: `${j}-${e.key}`,
                                      className: a.groupLabel,
                                      role: "presentation",
                                      children: e.label
                                    }
                                  ),
                                  r
                                ]
                              },
                              e.key
                            ) : /* @__PURE__ */ s(
                              "div",
                              {
                                role: "presentation",
                                className: a.group,
                                children: r
                              },
                              e.key
                            );
                          }),
                          at === 0 && /* @__PURE__ */ x("p", { className: a.empty, children: [
                            "No matches for “",
                            V.trim(),
                            "”"
                          ] })
                        ]
                      }
                    ) })
                  }
                )
              ]
            }
          )
        ] }),
        Ce && /* @__PURE__ */ s("input", { type: "hidden", name: Ce, value: _ ?? "" }),
        /* @__PURE__ */ s("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: st })
      ]
    }
  );
}
export {
  lr as MorphSelect,
  lr as default
};
