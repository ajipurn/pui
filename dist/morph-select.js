import "./morph-select.css";
import "./pui-foundation.css";
import { jsxs as b, jsx as s, Fragment as ct } from "react/jsx-runtime";
import { useId as ut, useRef as y, useMemo as Q, useState as E, useLayoutEffect as Y, useCallback as Oe, useEffect as dt, useSyncExternalStore as pt } from "react";
import { useMotionValue as C, animate as k, motion as $, AnimatePresence as Pe, useReducedMotion as ft } from "motion/react";
import { Search as ht, X as gt, ChevronDown as mt, Check as yt } from "lucide-react";
/* empty css                               */
import { m as f } from "./chunks/motion-tokens-CDoU2NWO.js";
const vt = "_root_q3c4g_4", _t = "_label_q3c4g_7", bt = "_anchor_q3c4g_9", xt = "_shape_q3c4g_13", wt = "_lid_q3c4g_24", Nt = "_trigger_q3c4g_26", qt = "_measure_q3c4g_30", kt = "_slot_q3c4g_34", $t = "_layer_q3c4g_36", Dt = "_valueText_q3c4g_37", Ht = "_placeholder_q3c4g_38", Ct = "_icon_q3c4g_39", Rt = "_chevron_q3c4g_43", Tt = "_searchRow_q3c4g_46", Wt = "_searchIcon_q3c4g_48", Lt = "_input_q3c4g_49", Mt = "_clear_q3c4g_51", St = "_closeHit_q3c4g_53", Et = "_listFace_q3c4g_61", It = "_scroll_q3c4g_65", At = "_options_q3c4g_66", Ot = "_highlight_q3c4g_67", Pt = "_group_q3c4g_69", jt = "_groupLabel_q3c4g_71", Ft = "_option_q3c4g_66", Kt = "_optionValue_q3c4g_77", zt = "_meta_q3c4g_78", Vt = "_check_q3c4g_79", Bt = "_empty_q3c4g_81", Gt = "_srOnly_q3c4g_83", a = {
  root: vt,
  label: _t,
  anchor: bt,
  shape: xt,
  lid: wt,
  trigger: Nt,
  measure: qt,
  slot: kt,
  layer: $t,
  valueText: Dt,
  placeholder: Ht,
  icon: Ct,
  chevron: Rt,
  searchRow: Tt,
  searchIcon: Wt,
  input: Lt,
  clear: Mt,
  closeHit: St,
  listFace: Et,
  scroll: It,
  options: At,
  highlight: Ot,
  group: Pt,
  groupLabel: jt,
  option: Ft,
  optionValue: Kt,
  meta: zt,
  check: Vt,
  empty: Bt,
  srOnly: Gt
}, { blur: ge } = f, I = [...f.ease.enter], he = [...f.ease.standard], A = (l, v) => {
  const h = 2 * Math.PI / (l * 1.2);
  return {
    type: "spring",
    stiffness: h * h,
    damping: 2 * (1 - v) * h,
    mass: 1
  };
}, je = A(0.28, 0), Ut = A(0.24, 0), X = A(0.18, 0), Fe = A(0.26, 0), Ke = A(0.26, 0), ze = A(0.22, 0), Ve = 600, Be = 8, Qt = () => () => {
};
function Yt() {
  const l = pt(
    Qt,
    () => !0,
    () => !1
  );
  return !!ft() && l;
}
const Xt = (l) => "options" in l;
function Jt(l) {
  const v = [];
  return l.forEach((h, R) => {
    if (Xt(h)) {
      v.push({
        key: `group-${R}`,
        label: h.label,
        options: h.options
      });
      return;
    }
    const O = v[v.length - 1];
    O && !O.label ? O.options.push(h) : v.push({ key: `loose-${R}`, options: [h] });
  }), v;
}
function Ge(l, v) {
  return `${l.label} ${l.meta ?? ""} ${l.keywords ?? ""}`.toLowerCase().includes(v);
}
const Zt = {
  enter: (l) => l.fly ? { opacity: 1, x: l.fly.x, y: l.fly.y, filter: "blur(0px)" } : {
    opacity: 0,
    x: 0,
    y: `${l.dir * 0.4}em`,
    filter: `blur(${ge.subtle}px)`
  },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: (l) => ({
    opacity: 0,
    x: 0,
    y: l.fly ? "-0.3em" : `${l.dir * -0.45}em`,
    filter: `blur(${ge.subtle}px)`,
    transition: { duration: f.duration.instant, ease: he }
  })
}, er = {
  enter: { opacity: 0 },
  rest: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, transition: { duration: f.duration.instant } }
}, fe = (l) => {
  const v = l.getBoundingClientRect().width, h = l.offsetWidth;
  return Math.abs(v - h) <= 0.5 ? Math.ceil(v - 0.01) : h + 1;
};
function lr({
  label: l,
  hideLabel: v = !1,
  items: h,
  value: R,
  defaultValue: O = null,
  onValueChange: Ue,
  placeholder: Qe = "Select",
  searchable: He = "auto",
  searchPlaceholder: Ye,
  panelWidth: Xe = 272,
  maxListHeight: Je = 296,
  align: Ze = "start",
  name: Ce,
  disabled: me = !1,
  className: et
}) {
  const p = Yt(), P = ut(), ye = `${P}-label`, ve = `${P}-list`, _e = (e) => `${P}-option-${e}`, J = y(null), be = y(null), xe = y(null), Z = y(null), Re = y(null), we = y(null), Te = y(null), T = y(/* @__PURE__ */ new Map()), j = Q(() => Jt(h), [h]), N = Q(
    () => j.flatMap((e) => e.options),
    [j]
  ), F = Q(
    () => new Map(N.map((e, r) => [e.value, r])),
    [N]
  ), K = He === "auto" ? N.length > 8 : He, [tt, rt] = E(O), _ = R !== void 0 ? R : tt, Ne = _ === null ? void 0 : N.find((e) => e.value === _), [i, We] = E(!1), [z, Le] = E(""), [qe, ee] = E(null), [ke, nt] = E({
    key: 0,
    value: null,
    dir: 1,
    fly: null
  }), $e = z.trim().toLowerCase(), V = Q(
    () => $e ? j.map((e) => ({
      ...e,
      options: e.options.filter(
        (r) => Ge(r, $e)
      )
    })).filter((e) => e.options.length) : j,
    [$e, j]
  ), g = Q(
    () => V.flatMap((e) => e.options).filter((e) => !e.disabled),
    [V]
  ), m = qe !== null && g.some((e) => e.value === qe) ? qe : g[0]?.value ?? null, at = V.reduce(
    (e, r) => e + r.options.length,
    0
  ), W = C("auto"), L = C("100%"), M = C("100%"), te = C(0), re = y({ trigger: 0, lid: 0, listW: 0, listH: 0 }), w = y({ open: !1, reduced: !1, measured: !1 });
  Y(() => {
    w.current.reduced = p;
  }, [p]);
  const ne = Oe(
    (e) => {
      const { trigger: r, lid: t, listW: u, listH: c } = re.current;
      if (!r || !t) return;
      const o = w.current.open, n = o ? { w: Math.max(r, u), h: t + c, open: 1 } : { w: r, h: t, open: 0 };
      if (!e || w.current.reduced || !w.current.measured) {
        W.jump(r), L.jump(n.w), M.jump(n.h), te.jump(n.open), w.current.measured = !0;
        return;
      }
      const d = typeof L.get() == "number" ? L.get() : n.w, x = typeof M.get() == "number" ? M.get() : n.h, de = typeof W.get() == "number" ? W.get() : r, pe = n.w * n.h >= d * x ? je : Ut;
      k(W, r, r < de ? Ke : Fe), k(
        L,
        n.w,
        o ? pe : n.w < d ? Ke : Fe
      ), k(M, n.h, pe), k(te, n.open, pe);
    },
    [W, te, M, L]
  );
  Y(() => {
    const e = be.current, r = xe.current, t = J.current;
    if (!e || !r || !t) return;
    const u = () => {
      const o = re.current;
      t.style.setProperty("--ms-trigger-w", `${fe(e)}px`);
      const n = {
        trigger: fe(e),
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
    const e = xe.current, r = be.current;
    e && r && (J.current?.style.setProperty(
      "--ms-trigger-w",
      `${fe(r)}px`
    ), re.current = {
      trigger: fe(r),
      lid: r.offsetHeight,
      listW: e.offsetWidth,
      listH: e.offsetHeight
    }), ne(!0);
  }, [i, ne]);
  const ae = C(0), se = C(0), B = C(0), G = y(!1), oe = y(!1);
  Y(() => {
    const e = i && m !== null ? T.current.get(m) : void 0;
    if (!e) {
      k(B, 0, {
        duration: p || !i ? 0 : f.duration.instant,
        ease: he
      });
      return;
    }
    const r = e.offsetTop, t = e.offsetHeight, u = oe.current;
    oe.current = !1, B.get() < 0.05 || p || u ? (ae.jump(r), se.jump(t)) : (k(ae, r, X), k(se, t, X)), k(B, 1, {
      duration: p ? 0 : f.duration.instant,
      ease: I
    });
    const c = Z.current;
    if (c && G.current) {
      G.current = !1;
      const o = 4;
      r < c.scrollTop + o ? c.scrollTop = r - o : r + t > c.scrollTop + c.clientHeight - o && (c.scrollTop = r + t - c.clientHeight + o);
    }
  }, [m, se, B, ae, i, p, V]);
  const le = y(null);
  Y(() => {
    const e = le.current;
    le.current = null, e === "input" && we.current?.focus({ preventScroll: !0 }), e === "trigger" && Re.current?.focus({ preventScroll: !0 });
  }, [i]);
  const ie = y({ buffer: "", at: 0 }), ce = y(!1), [st, Me] = E(""), U = (e, r = "") => {
    me || i || (Le(r), ee(e !== void 0 ? e : _), G.current = !0, le.current = K ? "input" : "trigger", Me(""), We(!0));
  }, q = Oe((e) => {
    ie.current.buffer = "", e && (le.current = "trigger"), We(!1);
  }, []), ue = (e, r) => {
    if (!(!e || e.disabled)) {
      if (e.value !== _) {
        let t = null;
        const u = Te.current, c = r?.querySelector("[data-part='value']");
        if (!p && c && u) {
          const d = c.getBoundingClientRect(), x = u.getBoundingClientRect();
          t = {
            x: d.left - x.left,
            y: d.top + d.height / 2 - (x.top + x.height / 2)
          };
        }
        const o = _ === null ? -1 : F.get(_) ?? -1, n = F.get(e.value) ?? 0;
        nt((d) => ({
          key: d.key + 1,
          value: e.value,
          dir: o < 0 ? 1 : Math.sign(n - o) || 1,
          fly: t
        })), R === void 0 && rt(e.value), Ue?.(e.value, e);
      }
      q(!0);
    }
  }, Se = (e) => {
    const r = performance.now(), t = ie.current;
    t.buffer = r - t.at > Ve ? e : t.buffer + e, t.at = r;
    const u = t.buffer.toLowerCase(), c = u.split("").every((H) => H === u[0]), o = c ? u[0] : u, n = N.filter((H) => !H.disabled), d = i ? m : _, x = n.findIndex((H) => H.value === d), de = c || u.length === 1 ? 1 : 0;
    return [...n.slice(x + de), ...n.slice(0, x + de)].find(
      (H) => H.label.toLowerCase().startsWith(o)
    );
  }, D = (e) => {
    e != null && (G.current = !0, e !== m && (oe.current = !0), ee(e));
  }, Ee = (e, r) => {
    const { key: t } = e;
    t === " " && !r && (ce.current = !0);
    const u = t.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey, c = performance.now() - ie.current.at < Ve && ie.current.buffer.length > 0;
    if (!i) {
      if (t === "ArrowDown" || t === "ArrowUp" || t === "Enter" || t === " " && !c) {
        e.preventDefault(), U();
        return;
      }
      if (t === "Home" || t === "End") {
        e.preventDefault();
        const d = N.filter((x) => !x.disabled);
        U(
          (t === "Home" ? d[0] : d[d.length - 1])?.value ?? null
        );
        return;
      }
      if (u)
        if (e.preventDefault(), K) U(void 0, t);
        else {
          const d = Se(t);
          U(d?.value ?? _);
        }
      return;
    }
    const o = g.findIndex((d) => d.value === m), n = r && z.length > 0;
    switch (t) {
      case "ArrowDown":
        e.preventDefault(), D(g[Math.min(g.length - 1, o + 1)]?.value);
        return;
      case "ArrowUp":
        if (e.preventDefault(), e.altKey) {
          ue(g[o], T.current.get(m ?? ""));
          return;
        }
        D(g[Math.max(0, o - 1)]?.value);
        return;
      case "PageDown":
        e.preventDefault(), D(g[Math.min(g.length - 1, o + Be)]?.value);
        return;
      case "PageUp":
        e.preventDefault(), D(g[Math.max(0, o - Be)]?.value);
        return;
      case "Home":
        if (n) return;
        e.preventDefault(), D(g[0]?.value);
        return;
      case "End":
        if (n) return;
        e.preventDefault(), D(g[g.length - 1]?.value);
        return;
      case "Enter":
        e.preventDefault(), ue(g[o], T.current.get(m ?? ""));
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), q(!0);
        return;
      case "Tab":
        q(!1);
        return;
    }
    if (!r) {
      if (t === " " && !c) {
        e.preventDefault(), ue(g[o], T.current.get(m ?? ""));
        return;
      }
      u && (e.preventDefault(), D(Se(t)?.value));
    }
  };
  dt(() => {
    if (!i) return;
    const e = (r) => {
      J.current?.contains(r.target) || q(!1);
    };
    return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
  }, [q, i]);
  const ot = (e) => {
    const r = e.relatedTarget;
    i && r && !e.currentTarget.contains(r) && q(!1);
  }, Ie = (e) => {
    Le(e), oe.current = !0, ee(null), G.current = !0, Z.current && (Z.current.scrollTop = 0);
    const r = e.trim().toLowerCase(), t = r ? N.filter((u) => Ge(u, r)).length : N.length;
    Me(
      r ? t ? `${t} ${t === 1 ? "option" : "options"}` : "No matches" : ""
    );
  }, Ae = (e) => e ? /* @__PURE__ */ b(ct, { children: [
    e.icon && /* @__PURE__ */ s("span", { className: a.icon, "aria-hidden": "true", children: e.icon }),
    /* @__PURE__ */ s("span", { className: a.valueText, children: e.label })
  ] }) : /* @__PURE__ */ s("span", { className: a.placeholder, children: Qe }), S = i && K, lt = _ ?? "__empty", De = ke.value === _ ? ke : { ...ke, fly: null }, it = {
    "--ms-panel-w": `${Xe}px`,
    "--ms-list-max": `${Je}px`
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: J,
      className: [a.root, et].filter(Boolean).join(" "),
      style: it,
      "data-open": i || void 0,
      "data-align": Ze,
      "data-disabled": me || void 0,
      onBlur: ot,
      children: [
        /* @__PURE__ */ s("span", { id: ye, className: v ? a.srOnly : a.label, children: l }),
        /* @__PURE__ */ b($.div, { className: a.anchor, style: { width: W }, children: [
          /* @__PURE__ */ s(
            "span",
            {
              ref: be,
              className: `${a.trigger} ${a.measure}`,
              "aria-hidden": "true",
              children: Ae(Ne)
            }
          ),
          /* @__PURE__ */ b(
            $.div,
            {
              className: a.shape,
              style: { width: L, height: M, "--ms-open": te },
              children: [
                /* @__PURE__ */ b("div", { className: a.lid, children: [
                  /* @__PURE__ */ s(
                    "button",
                    {
                      ref: Re,
                      type: "button",
                      className: a.trigger,
                      role: "combobox",
                      "aria-labelledby": ye,
                      "aria-haspopup": "listbox",
                      "aria-expanded": i,
                      "aria-controls": ve,
                      "aria-activedescendant": i && !K && m !== null ? _e(F.get(m) ?? 0) : void 0,
                      disabled: me,
                      inert: S || void 0,
                      tabIndex: S ? -1 : 0,
                      onClick: () => {
                        if (ce.current) {
                          ce.current = !1;
                          return;
                        }
                        i ? q(!0) : U();
                      },
                      onKeyDown: (e) => Ee(e, !1),
                      onKeyUp: (e) => {
                        e.key === " " && window.setTimeout(() => {
                          ce.current = !1;
                        });
                      },
                      children: /* @__PURE__ */ s(
                        "span",
                        {
                          ref: Te,
                          className: a.slot,
                          "data-hidden": S || void 0,
                          children: /* @__PURE__ */ s(Pe, { initial: !1, custom: De, children: /* @__PURE__ */ s(
                            $.span,
                            {
                              className: a.layer,
                              custom: De,
                              variants: p ? er : Zt,
                              initial: "enter",
                              animate: "rest",
                              exit: "exit",
                              transition: p ? { duration: f.duration.instant } : De.fly ? { x: ze, y: ze, opacity: { duration: 0 } } : {
                                y: X,
                                opacity: {
                                  duration: f.duration.fast,
                                  ease: I
                                },
                                filter: {
                                  duration: f.duration.fast,
                                  ease: I
                                }
                              },
                              children: Ae(Ne)
                            },
                            lt
                          ) })
                        }
                      )
                    }
                  ),
                  K && /* @__PURE__ */ b(
                    $.div,
                    {
                      className: a.searchRow,
                      inert: !S || void 0,
                      initial: !1,
                      animate: S ? { opacity: 1, filter: "blur(0px)" } : {
                        opacity: 0,
                        filter: p ? "blur(0px)" : `blur(${ge.subtle}px)`
                      },
                      transition: S ? {
                        duration: f.duration.fast,
                        ease: I,
                        delay: p ? 0 : 0.02
                      } : {
                        duration: f.duration.instant,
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
                            "aria-activedescendant": i && m !== null ? _e(F.get(m) ?? 0) : void 0,
                            placeholder: Ye ?? Ne?.label ?? "Search",
                            value: z,
                            autoComplete: "off",
                            spellCheck: !1,
                            onChange: (e) => Ie(e.target.value),
                            onKeyDown: (e) => Ee(e, !0)
                          }
                        ),
                        /* @__PURE__ */ s(Pe, { initial: !1, children: z && /* @__PURE__ */ s(
                          $.button,
                          {
                            type: "button",
                            className: a.clear,
                            "aria-label": "Clear search",
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => {
                              Ie(""), we.current?.focus();
                            },
                            initial: { opacity: 0, scale: 0.7 },
                            animate: { opacity: 1, scale: 1 },
                            exit: {
                              opacity: 0,
                              scale: 0.7,
                              transition: { duration: f.duration.instant }
                            },
                            transition: p ? { duration: 0 } : X,
                            children: /* @__PURE__ */ s(gt, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" })
                          },
                          "clear"
                        ) }),
                        /* @__PURE__ */ s(
                          "button",
                          {
                            type: "button",
                            className: a.closeHit,
                            "aria-label": `Close ${l.toLowerCase()}`,
                            onClick: () => q(!0)
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ s(
                    $.span,
                    {
                      className: a.chevron,
                      "aria-hidden": "true",
                      initial: !1,
                      animate: { rotate: i ? 180 : 0 },
                      transition: p ? { duration: 0 } : X,
                      children: /* @__PURE__ */ s(mt, { size: 16, strokeWidth: 1.75 })
                    }
                  )
                ] }),
                /* @__PURE__ */ s(
                  $.div,
                  {
                    ref: xe,
                    className: a.listFace,
                    inert: !i || void 0,
                    "aria-hidden": !i || void 0,
                    initial: !1,
                    animate: i ? { opacity: 1, y: 0, filter: "blur(0px)" } : {
                      opacity: 0,
                      y: p ? 0 : -4,
                      filter: p ? "blur(0px)" : `blur(${ge.subtle}px)`
                    },
                    transition: i ? {
                      y: je,
                      opacity: {
                        duration: f.duration.fast,
                        ease: I,
                        delay: p ? 0 : 0.03
                      },
                      filter: {
                        duration: f.duration.fast,
                        ease: I,
                        delay: p ? 0 : 0.03
                      }
                    } : { duration: f.duration.instant, ease: he },
                    children: /* @__PURE__ */ s("div", { ref: Z, className: a.scroll, children: /* @__PURE__ */ b(
                      "div",
                      {
                        id: ve,
                        className: a.options,
                        role: "listbox",
                        "aria-labelledby": ye,
                        children: [
                          /* @__PURE__ */ s(
                            $.span,
                            {
                              className: a.highlight,
                              style: { y: ae, height: se, opacity: B },
                              "aria-hidden": "true"
                            }
                          ),
                          V.map((e) => {
                            const r = e.options.map((t) => {
                              const u = F.get(t.value) ?? 0, c = t.value === _, o = t.value === m;
                              return /* @__PURE__ */ b(
                                "div",
                                {
                                  id: _e(u),
                                  role: "option",
                                  "aria-selected": c,
                                  "aria-disabled": t.disabled || void 0,
                                  className: a.option,
                                  "data-active": o || void 0,
                                  ref: (n) => {
                                    n ? T.current.set(t.value, n) : T.current.delete(t.value);
                                  },
                                  onPointerMove: (n) => {
                                    n.pointerType === "mouse" && !t.disabled && t.value !== m && ee(t.value);
                                  },
                                  onPointerDown: (n) => n.preventDefault(),
                                  onClick: (n) => ue(t, n.currentTarget),
                                  children: [
                                    /* @__PURE__ */ b("span", { className: a.optionValue, "data-part": "value", children: [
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
                            return e.label ? /* @__PURE__ */ b(
                              "div",
                              {
                                role: "group",
                                "aria-labelledby": `${P}-${e.key}`,
                                className: a.group,
                                children: [
                                  /* @__PURE__ */ s(
                                    "div",
                                    {
                                      id: `${P}-${e.key}`,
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
                          at === 0 && /* @__PURE__ */ b("p", { className: a.empty, children: [
                            "No matches for “",
                            z.trim(),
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
