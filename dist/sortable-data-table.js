import "./sortable-data-table.css";
import "./pui-foundation.css";
import { jsx as o, Fragment as Oe, jsxs as m } from "react/jsx-runtime";
import { useId as $e, useRef as H, useState as M, useMemo as _e, useLayoutEffect as ne } from "react";
import { ArrowUp as xe } from "lucide-react";
import { useReducedMotion as Ae, motion as q, AnimatePresence as De, useMotionValue as Be, animate as Re } from "motion/react";
/* empty css                               */
import { m as k } from "./chunks/motion-tokens-CDoU2NWO.js";
const Ee = "_wrapper_sr621_4", Me = "_scroller_sr621_5", He = "_band_sr621_6", Ke = "_table_sr621_7", je = "_srOnly_sr621_9", qe = "_selectCol_sr621_10", Fe = "_sortButton_sr621_22", We = "_sortInner_sr621_26", Pe = "_sortIcon_sr621_29", ze = "_sortHint_sr621_30", Ve = "_sortArrow_sr621_30", Ue = "_selectCell_sr621_36", Ge = "_selectHit_sr621_38", Je = "_selectInput_sr621_39", Qe = "_selectBox_sr621_40", Xe = "_selectFill_sr621_42", Ye = "_selectMark_sr621_43", Ze = "_footer_sr621_48", et = "_count_sr621_49", tt = "_swap_sr621_51", nt = "_swapInner_sr621_52", rt = "_swapText_sr621_53", st = "_number_sr621_54", ot = "_clear_sr621_55", at = "_empty_sr621_57", lt = "_grid_sr621_124", it = "_skeletonBar_sr621_137", ct = "_emptyState_sr621_141", l = {
  wrapper: Ee,
  scroller: Me,
  band: He,
  table: Ke,
  srOnly: je,
  selectCol: qe,
  sortButton: Fe,
  sortInner: We,
  sortIcon: Pe,
  sortHint: ze,
  sortArrow: Ve,
  selectCell: Ue,
  selectHit: Ge,
  selectInput: Je,
  selectBox: Qe,
  selectFill: Xe,
  selectMark: Ye,
  footer: Ze,
  count: et,
  swap: tt,
  swapInner: nt,
  swapText: rt,
  number: st,
  clear: ot,
  empty: at,
  grid: lt,
  skeletonBar: it,
  emptyState: ct
}, Ie = new Intl.Collator("en", {
  numeric: !0,
  sensitivity: "base"
}), te = (a) => a == null || a === "", Ne = (a) => a instanceof Date ? a.getTime() : a, E = (a) => `blur(${a}px)`, pe = {
  duration: k.duration.standard,
  ease: [...k.ease.enter]
}, Le = {
  duration: k.duration.fast,
  ease: [...k.ease.standard]
}, ie = { duration: k.duration.instant }, dt = {
  enter: (a) => ({
    opacity: 0,
    y: `${0.3 * a}em`,
    filter: E(k.blur.soft)
  }),
  shown: { opacity: 1, y: "0em", filter: E(0), transition: pe },
  gone: (a) => ({
    opacity: 0,
    y: `${-0.3 * a}em`,
    filter: E(k.blur.subtle),
    transition: Le
  })
}, ut = {
  enter: { opacity: 0, y: "0em", filter: E(0) },
  shown: { opacity: 1, y: "0em", filter: E(0), transition: ie },
  gone: { opacity: 0, y: "0em", filter: E(0), transition: ie }
}, ft = "M4.25 9.25 L7.25 12.25 L13.75 5.75", ht = "M4.75 9 L9 9 L13.25 9";
function Ce({
  value: a,
  direction: i,
  reduced: w,
  className: D
}) {
  const N = H(null), C = Be("auto");
  return ne(() => {
    const f = N.current;
    if (!f) return;
    let g = !1;
    const S = () => {
      const A = f.getBoundingClientRect().width;
      g && !w ? Re(C, A, k.spring.morph) : C.jump(A), g = !0;
    };
    S();
    const v = new ResizeObserver(S);
    return v.observe(f), () => v.disconnect();
  }, [w, C]), /* @__PURE__ */ o(
    q.span,
    {
      className: [l.swap, D].filter(Boolean).join(" "),
      style: { width: C },
      children: /* @__PURE__ */ o("span", { ref: N, className: l.swapInner, children: /* @__PURE__ */ o(De, { mode: "popLayout", initial: !1, custom: i, children: /* @__PURE__ */ o(
        q.span,
        {
          className: l.swapText,
          custom: i,
          variants: w ? ut : dt,
          initial: "enter",
          animate: "shown",
          exit: "gone",
          children: a
        },
        a
      ) }) })
    }
  );
}
function Te({
  active: a,
  descending: i,
  reduced: w
}) {
  const D = Be(i ? 180 : 0), N = H({ active: a, hiddenAt: -1 / 0 });
  ne(() => {
    const f = N.current;
    a ? (f.active || performance.now() - f.hiddenAt < 160) && !w ? Re(D, i ? 180 : 0, k.spring.snappy) : D.jump(i ? 180 : 0) : f.active && (f.hiddenAt = performance.now()), f.active = a;
  }, [a, i, w, D]);
  const C = w ? ie : a ? { opacity: pe, filter: pe, scale: k.spring.snappy } : {
    duration: k.duration.instant,
    ease: [...k.ease.standard]
  };
  return /* @__PURE__ */ m("span", { className: l.sortIcon, "aria-hidden": "true", children: [
    /* @__PURE__ */ o(xe, { className: l.sortHint, size: 16, strokeWidth: 1.75 }),
    /* @__PURE__ */ o(
      q.span,
      {
        className: l.sortArrow,
        style: { rotate: D },
        initial: !1,
        animate: a ? { opacity: 1, scale: 1, filter: E(0) } : { opacity: 0, scale: 0.6, filter: E(k.blur.subtle) },
        transition: C,
        children: /* @__PURE__ */ o(xe, { size: 16, strokeWidth: 1.75 })
      }
    )
  ] });
}
function ye({
  checked: a,
  mixed: i = !1,
  label: w,
  nav: D,
  reduced: N,
  onToggle: C,
  inputRef: f,
  input: g
}) {
  const S = H(null), v = f ?? S, A = a || i;
  ne(() => {
    v.current && (v.current.indeterminate = i);
  }, [i, v]);
  const j = {
    duration: A ? k.duration.instant : k.duration.fast,
    ease: [...k.ease.standard]
  };
  return /* @__PURE__ */ m("label", { className: l.selectHit, children: [
    /* @__PURE__ */ o(
      "input",
      {
        ref: v,
        type: "checkbox",
        className: l.selectInput,
        checked: a,
        "aria-label": w,
        "data-nav": D,
        ...g,
        onChange: (_) => C(_.nativeEvent.shiftKey === !0)
      }
    ),
    /* @__PURE__ */ m(
      "span",
      {
        className: l.selectBox,
        "data-on": A || void 0,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ o(
            q.span,
            {
              className: l.selectFill,
              initial: !1,
              animate: { opacity: A ? 1 : 0, scale: A ? 1 : 0.6 },
              transition: N ? { duration: 0 } : { scale: k.spring.snappy, opacity: j }
            }
          ),
          /* @__PURE__ */ o(
            "svg",
            {
              className: l.selectMark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ o(
                q.path,
                {
                  initial: !1,
                  animate: {
                    d: i ? ht : ft,
                    pathLength: A ? 1 : 0,
                    opacity: A ? 1 : 0
                  },
                  transition: N ? { duration: 0 } : {
                    d: k.spring.morph,
                    pathLength: k.spring.snappy,
                    opacity: j
                  },
                  stroke: "currentColor",
                  strokeWidth: 1.75,
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
function Nt({
  rows: a,
  columns: i,
  rowKey: w,
  caption: D = "Data table",
  emptyMessage: N = "No rows to show",
  defaultSort: C,
  onSortChange: f,
  selectable: g = !1,
  selectedKeys: S,
  defaultSelectedKeys: v,
  onSelectionChange: A,
  itemName: j = { one: "row", other: "rows" }
}) {
  const _ = Ae() ?? !1, re = H(null), I = H(null), F = H(null), [x, se] = M(C ?? null), [ge, W] = M(""), [L, ke] = M(
    v ?? []
  ), P = _e(
    () => new Set(S ?? L),
    [L, S]
  ), oe = _e(() => x ? a.map((t, e) => ({ row: t, index: e })).sort((t, e) => {
    const r = Ne(t.row[x.key]), s = Ne(e.row[x.key]);
    if (te(r) || te(s))
      return te(r) === te(s) ? t.index - e.index : te(r) ? 1 : -1;
    const n = typeof r == "number" && typeof s == "number" ? r - s : Ie.compare(String(r), String(s));
    return (x.direction === "asc" ? n : -n) || t.index - e.index;
  }).map((t) => t.row) : a, [a, x]), z = _e(
    () => new Set(
      i.filter(
        (t) => t.numeric ?? (a.some((e) => typeof e[t.key] == "number") && a.every(
          (e) => typeof e[t.key] == "number" || te(e[t.key])
        ))
      ).map((t) => t.key)
    ),
    [i, a]
  ), be = (t) => String(typeof w == "function" ? w(t) : t[w]), p = oe.map(be), ce = p.join("\0"), T = p.filter((t) => P.has(t)).length, O = p.length > 0 && T === p.length, [y, V] = M(0);
  ne(() => {
    if (typeof document > "u" || !document.fonts || document.fonts.status !== "loading")
      return;
    let t = !0;
    return document.fonts.ready.then(() => {
      t && V((e) => e + 1);
    }), () => {
      t = !1;
    };
  }, []);
  const U = [
    y,
    g ? "select" : "",
    ...i.map((t) => t.key)
  ].join("\0"), [G, b] = M(null), B = G?.signature === U ? G.widths : null;
  ne(() => {
    const t = re.current;
    if (!t || B) return;
    const e = () => {
      const s = t.getBoundingClientRect().width;
      if (!s || getComputedStyle(t).display !== "table") return !1;
      const n = {};
      return t.querySelectorAll("thead th[data-key]").forEach((c) => {
        n[c.dataset.key ?? ""] = c.getBoundingClientRect().width / s * 100;
      }), b({ signature: U, widths: n }), !0;
    };
    if (e()) return;
    const r = new ResizeObserver(() => {
      e() && r.disconnect();
    });
    return r.observe(t), () => r.disconnect();
  }, [U, B]);
  const [K, J] = M(
    null
  ), Q = H(!1);
  ne(() => {
    const t = re.current, e = x?.key, r = () => {
      const d = e ? t?.querySelector(
        `thead th[data-key="${CSS.escape(e)}"]`
      ) : null;
      J(
        (u) => d ? u?.left === d.offsetLeft && u.width === d.offsetWidth ? u : { left: d.offsetLeft, width: d.offsetWidth } : null
      );
    };
    if (r(), !t || !e) return;
    const s = t.querySelector(
      `thead th[data-key="${CSS.escape(e)}"]`
    ), n = s?.parentElement;
    if (s && n && n.scrollWidth > n.clientWidth && getComputedStyle(t).display !== "table") {
      const d = n.getBoundingClientRect(), u = s.getBoundingClientRect(), h = 8, $ = Math.max(
        d.left,
        n.querySelector("th:not([data-key])")?.getBoundingClientRect().right ?? d.left
      ) + h, ee = u.right > d.right - h ? u.right - d.right + h : u.left < $ ? u.left - $ : 0;
      ee && n.scrollTo({
        left: n.scrollLeft + ee,
        behavior: _ || !Q.current ? "auto" : "smooth"
      });
    }
    Q.current = !0;
    const c = new ResizeObserver(r);
    return c.observe(t), () => c.disconnect();
  }, [_, x?.key, B]);
  const R = T || p.length, ae = T ? "selected" : p.length === 1 ? j.one : j.other, [de, X] = M(R), [ue, Y] = M(1);
  R !== de && (X(R), Y(R > de ? 1 : -1));
  function le(t) {
    const e = {
      key: t.key,
      direction: x?.key === t.key && x.direction === "asc" ? "desc" : "asc"
    };
    se(e), f?.(e), W(
      `Sorted by ${t.label}, ${e.direction === "asc" ? "ascending" : "descending"}`
    );
  }
  function Z(t) {
    const e = p.filter((r) => t.has(r));
    S === void 0 && ke(e), A?.(e), W(
      e.length ? `${e.length} of ${p.length} selected` : "Selection cleared"
    );
  }
  function fe(t, e) {
    const r = new Set(P), s = !P.has(t), n = e && F.current ? p.indexOf(F.current) : -1, c = p.indexOf(t);
    (n < 0 ? [t] : p.slice(Math.min(n, c), Math.max(n, c) + 1)).forEach((d) => s ? r.add(d) : r.delete(d)), F.current = t, Z(r);
  }
  function he() {
    Z(/* @__PURE__ */ new Set()), I.current?.focus();
  }
  function me(t, e) {
    !g || t.target.closest(
      "a, button, input, label, select, textarea, [role='button'], [contenteditable='true']"
    ) || window.getSelection()?.toString() || (fe(e, t.shiftKey), t.currentTarget.querySelector("input[type='checkbox']")?.focus({ preventScroll: !0 }));
  }
  function we(t) {
    const e = t.target;
    if (t.key === "Escape" && T) {
      t.preventDefault(), t.stopPropagation(), e.dataset.clear !== void 0 ? he() : Z(/* @__PURE__ */ new Set());
      return;
    }
    const r = e.dataset.nav;
    if (!r) return;
    const s = ($) => [
      ...t.currentTarget.querySelectorAll(
        `[data-nav="${$}"]`
      )
    ], n = s(r), c = n.indexOf(e), u = (r === "head" ? {
      ArrowRight: [n, c + 1],
      ArrowLeft: [n, c - 1],
      Home: [n, 0],
      End: [n, n.length - 1],
      ...e === I.current ? { ArrowDown: [s("row"), 0] } : {}
    } : {
      ArrowDown: [n, c + 1],
      ArrowUp: c === 0 && I.current ? [[I.current], 0] : [n, c - 1],
      Home: [n, 0],
      End: [n, n.length - 1]
    })[t.key], h = u?.[0][u[1]];
    h && (t.preventDefault(), h.focus());
  }
  return /* @__PURE__ */ m("div", { className: l.wrapper, onKeyDown: we, children: [
    /* @__PURE__ */ m("div", { className: l.scroller, children: [
      K ? /* @__PURE__ */ o(
        "span",
        {
          className: l.band,
          style: { left: K.left, width: K.width },
          "aria-hidden": "true"
        }
      ) : null,
      /* @__PURE__ */ m(
        "table",
        {
          ref: re,
          role: "table",
          className: l.table,
          "data-fixed": B ? "" : void 0,
          "data-selectable": g || void 0,
          children: [
            /* @__PURE__ */ o("caption", { children: D }),
            /* @__PURE__ */ m("colgroup", { children: [
              g ? /* @__PURE__ */ o("col", { className: l.selectCol }) : null,
              i.map((t, e) => /* @__PURE__ */ o(
                "col",
                {
                  style: {
                    width: t.width !== void 0 ? typeof t.width == "number" ? `${t.width}px` : t.width : B && e > 0 ? `${B[t.key]}%` : void 0
                  }
                },
                t.key
              ))
            ] }),
            /* @__PURE__ */ o("thead", { role: "rowgroup", children: /* @__PURE__ */ m("tr", { role: "row", children: [
              g ? /* @__PURE__ */ o(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: l.selectCell,
                  children: /* @__PURE__ */ o(
                    ye,
                    {
                      inputRef: I,
                      checked: O,
                      mixed: T > 0 && !O,
                      label: "Select all rows",
                      nav: "head",
                      reduced: _,
                      onToggle: () => Z(O ? /* @__PURE__ */ new Set() : new Set(p))
                    }
                  )
                }
              ) : null,
              i.map((t, e) => {
                const r = x?.key === t.key, s = t.sortable !== !1;
                return /* @__PURE__ */ o(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    "data-key": t.key,
                    "data-primary": e === 0 || void 0,
                    "data-sorted": r || void 0,
                    "data-numeric": z.has(t.key) || void 0,
                    "data-sortable": s || void 0,
                    "aria-sort": s ? r ? x.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: s ? /* @__PURE__ */ o(
                      "button",
                      {
                        className: l.sortButton,
                        type: "button",
                        "data-nav": "head",
                        onClick: () => le(t),
                        "aria-label": `Sort by ${t.label}${r ? `, currently ${x.direction === "asc" ? "ascending" : "descending"}` : ""}`,
                        children: /* @__PURE__ */ m("span", { className: l.sortInner, children: [
                          /* @__PURE__ */ o("span", { children: t.label }),
                          /* @__PURE__ */ o(
                            Te,
                            {
                              active: r,
                              descending: r && x.direction === "desc",
                              reduced: _
                            }
                          )
                        ] })
                      }
                    ) : t.label
                  },
                  t.key
                );
              })
            ] }) }),
            /* @__PURE__ */ o("tbody", { role: "rowgroup", children: oe.length ? oe.map((t, e) => {
              const r = p[e], s = g && P.has(r);
              return /* @__PURE__ */ m(
                q.tr,
                {
                  role: "row",
                  layout: _ ? !1 : "position",
                  layoutDependency: ce,
                  transition: k.spring.smooth,
                  "data-selected": s || void 0,
                  onClick: (n) => me(n, r),
                  onMouseDown: (n) => {
                    g && n.shiftKey && n.preventDefault();
                  },
                  children: [
                    g ? /* @__PURE__ */ o("td", { role: "cell", className: l.selectCell, children: /* @__PURE__ */ o(
                      ye,
                      {
                        checked: s,
                        label: `Select ${String(t[i[0]?.key] ?? r)}`,
                        nav: "row",
                        reduced: _,
                        onToggle: (n) => fe(r, n)
                      }
                    ) }) : null,
                    i.map((n, c) => /* @__PURE__ */ o(
                      "td",
                      {
                        role: "cell",
                        "data-label": n.label,
                        "data-primary": c === 0 || void 0,
                        "data-sorted": x?.key === n.key || void 0,
                        "data-numeric": z.has(n.key) || void 0,
                        children: n.render ? n.render(t[n.key], t) : String(t[n.key] ?? "–")
                      },
                      n.key
                    ))
                  ]
                },
                r
              );
            }) : /* @__PURE__ */ o("tr", { role: "row", children: /* @__PURE__ */ o(
              "td",
              {
                role: "cell",
                className: l.empty,
                colSpan: i.length + (g ? 1 : 0),
                children: N
              }
            ) }) })
          ]
        }
      )
    ] }),
    g ? /* @__PURE__ */ m("div", { className: l.footer, children: [
      /* @__PURE__ */ m("span", { className: l.srOnly, children: [
        R,
        " ",
        ae
      ] }),
      /* @__PURE__ */ m(
        "span",
        {
          className: l.count,
          "data-active": T > 0 || void 0,
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ o(
              Ce,
              {
                className: l.number,
                value: String(R),
                direction: ue,
                reduced: _
              }
            ),
            /* @__PURE__ */ o(
              Ce,
              {
                value: ae,
                direction: T ? 1 : -1,
                reduced: _
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ o(De, { initial: !1, children: T ? /* @__PURE__ */ o(
        q.button,
        {
          type: "button",
          className: l.clear,
          "data-clear": "",
          onClick: he,
          initial: _ ? { opacity: 0 } : {
            opacity: 0,
            scale: 0.96,
            filter: E(k.blur.soft)
          },
          animate: { opacity: 1, scale: 1, filter: E(0) },
          exit: _ ? { opacity: 0, transition: ie } : {
            opacity: 0,
            scale: 0.98,
            filter: E(k.blur.subtle),
            transition: Le
          },
          transition: _ ? ie : pe,
          whileTap: _ ? void 0 : {
            scale: 0.97,
            transition: { duration: k.duration.instant }
          },
          children: "Clear selection"
        },
        "clear"
      ) : null })
    ] }) : null,
    /* @__PURE__ */ o("p", { className: l.srOnly, role: "status", children: ge })
  ] });
}
const ve = (a) => a == null || a === "" || typeof a == "number" && Number.isNaN(a) || a instanceof Date && Number.isNaN(a.getTime());
function pt(a, i, w) {
  const D = w === "asc" ? 1 : -1, N = a.map((f, g) => ({ row: f, index: g, value: i(f) }));
  return [...N.filter((f) => !ve(f.value)).sort((f, g) => {
    const S = f.value, v = g.value, A = typeof S == "string" || typeof v == "string" ? Ie.compare(String(S), String(v)) : Number(S) - Number(v);
    return D * A || f.index - g.index;
  }), ...N.filter((f) => ve(f.value))].map(
    (f) => f.row
  );
}
const yt = "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']", gt = "input:not([type='checkbox']), select, textarea, [contenteditable='true']", kt = (a) => String(a.id), Se = (...a) => a.filter(Boolean).join(" ") || void 0;
function Ct(a) {
  const {
    columns: i,
    rows: w,
    rowKey: D = kt,
    rowLabel: N,
    loading: C = !1,
    skeletonRows: f = 5,
    empty: g,
    sort: S,
    defaultSort: v = null,
    onSortChange: A,
    selectedKeys: j,
    onSelectionChange: _,
    canSelect: re,
    onRowAction: I,
    className: F,
    "aria-label": x
  } = a, se = Ae() ?? !1, ge = $e(), W = H(null), L = H(null), ke = H({ text: "", at: 0 }), [P, oe] = M(v), [z, be] = M(null), p = S !== void 0 ? S : P, ce = p ? i.find((e) => e.key === p.key) : void 0, T = w ?? [], O = p && ce?.sortValue ? pt(T, ce.sortValue, p.direction) : T, y = O.map(D), V = C && O.length === 0, U = (i.find((e) => e.rowHeader) ?? i[0])?.key, G = z !== null && y.includes(z) ? z : y[0], b = j && _ ? { keys: j, change: _ } : null, B = new Set(
    b ? y.filter((e, r) => re?.(O[r]) ?? !0) : []
  ), K = y.filter((e) => B.has(e)), J = b ? K.filter((e) => b.keys.has(e)).length : 0, Q = K.length > 0 && J === K.length;
  if (!V && O.length === 0)
    return /* @__PURE__ */ o(Oe, { children: g ?? /* @__PURE__ */ o("div", { className: Se(l.wrapper, F), children: /* @__PURE__ */ o("p", { className: l.emptyState, children: "No rows to show" }) }) });
  const R = (e) => W.current?.querySelector(
    `tbody tr[data-key="${CSS.escape(e)}"]`
  ), ae = () => [
    ...W.current?.querySelectorAll(
      "thead button, thead input:not(:disabled)"
    ) ?? []
  ];
  function de(e) {
    const r = p?.key === e.key ? { key: e.key, direction: p.direction === "asc" ? "desc" : "asc" } : { key: e.key, direction: e.firstSort ?? "asc" };
    S === void 0 && oe(r), A?.(r);
  }
  function X(e, r) {
    if (!b) return;
    const s = new Set(b.keys);
    for (const n of e)
      r ? s.add(n) : s.delete(n);
    b.change(s);
  }
  function ue(e, r) {
    const s = e === null ? -1 : y.indexOf(e), n = y.indexOf(r);
    return (s < 0 || n < 0 ? [r] : y.slice(Math.min(s, n), Math.max(s, n) + 1)).filter((d) => B.has(d));
  }
  function Y(e, r) {
    !b || !B.has(e) || (X(r ? ue(L.current, e) : [e], !b.keys.has(e)), L.current = e);
  }
  function le(e) {
    X(K, e), L.current = null;
  }
  function Z(e, r) {
    if (!b) return;
    (L.current === null || !y.includes(L.current)) && (L.current = e);
    const s = y.indexOf(L.current), n = y.indexOf(e);
    n !== s && Math.sign(y.indexOf(r) - n) === Math.sign(s - n) && b.keys.has(e) ? X([e], !1) : X(ue(L.current, r), !0);
  }
  function fe(e, r, s) {
    const n = e.target.closest(yt);
    n && e.currentTarget.contains(n) || (e.currentTarget.focus({ preventScroll: !0 }), I && (!B.has(s) || J === 0) ? I(r) : Y(s, e.shiftKey));
  }
  function he(e, r) {
    const s = performance.now(), n = ke.current;
    n.text = s - n.at > 700 ? e : n.text + e, n.at = s;
    const c = n.text.toLowerCase(), d = (h) => (N ? N(O[h]) : R(y[h])?.textContent ?? "").trim().toLowerCase(), u = n.text.length === 1 ? r + 1 : r;
    for (let h = 0; h < y.length; h++) {
      const $ = (u + h) % y.length;
      if (d($).startsWith(c)) {
        R(y[$])?.focus();
        return;
      }
    }
  }
  function me(e) {
    const r = e.target;
    if (r.closest(gt)) return;
    const s = e.metaKey || e.ctrlKey;
    if (b && e.key === "Escape" && J > 0) {
      e.preventDefault(), e.stopPropagation(), le(!1);
      return;
    }
    if (b && s && !e.altKey && e.key.toLowerCase() === "a") {
      e.preventDefault(), le(!0);
      return;
    }
    if (s || e.altKey) return;
    const n = r.closest("tbody tr[data-key]");
    if (!n) {
      const h = ae(), $ = h.indexOf(r);
      if ($ < 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault(), G !== void 0 && R(G)?.focus();
        return;
      }
      const ee = {
        ArrowRight: $ + 1,
        ArrowLeft: $ - 1,
        Home: 0,
        End: h.length - 1
      }[e.key];
      if (ee === void 0 || !h[ee]) return;
      e.preventDefault(), h[ee].focus();
      return;
    }
    const c = n.dataset.key ?? "", d = y.indexOf(c);
    if (d < 0) return;
    const u = r === n;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const h = d + (e.key === "ArrowDown" ? 1 : -1);
      if (h < 0) {
        e.shiftKey || ae()[0]?.focus();
        return;
      }
      if (h >= y.length) return;
      e.shiftKey && Z(c, y[h]), R(y[h])?.focus();
    } else e.key === "Home" || e.key === "End" ? (e.preventDefault(), R(y[e.key === "Home" ? 0 : y.length - 1])?.focus()) : e.key === "Enter" && u ? (e.preventDefault(), I ? I(O[d]) : Y(c, e.shiftKey)) : e.key === " " && u && B.has(c) ? (e.preventDefault(), Y(c, e.shiftKey)) : e.key.length === 1 && e.key !== " " && he(e.key, d);
  }
  const we = b !== null && !V, t = (e, r) => ({
    className: e.className,
    "data-primary": r === 0 || void 0,
    "data-sorted": p?.key === e.key || void 0,
    "data-numeric": e.numeric || void 0
  });
  return /* @__PURE__ */ o(
    "div",
    {
      className: Se(l.wrapper, F),
      "aria-busy": C || void 0,
      "data-busy": C && !V || void 0,
      children: /* @__PURE__ */ o("div", { className: l.scroller, children: /* @__PURE__ */ m(
        "table",
        {
          ref: W,
          role: "grid",
          "aria-label": x,
          "aria-multiselectable": b ? !0 : void 0,
          className: Se(l.table, l.grid),
          "data-selectable": b ? "" : void 0,
          "data-actions": I ? "" : void 0,
          onKeyDown: me,
          children: [
            /* @__PURE__ */ o("thead", { role: "rowgroup", children: /* @__PURE__ */ m("tr", { role: "row", children: [
              b ? /* @__PURE__ */ o(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: l.selectCell,
                  children: we ? /* @__PURE__ */ o(
                    ye,
                    {
                      checked: Q,
                      mixed: J > 0 && !Q,
                      label: "Select all rows",
                      nav: "head",
                      reduced: se,
                      onToggle: () => le(!Q),
                      input: { disabled: K.length === 0 }
                    }
                  ) : null
                }
              ) : null,
              i.map((e, r) => {
                const s = p?.key === e.key, n = !!(e.sortValue || e.sortable);
                return /* @__PURE__ */ o(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    ...t(e, r),
                    "data-sortable": n || void 0,
                    "aria-sort": n ? s ? p.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: n ? /* @__PURE__ */ o(
                      "button",
                      {
                        className: l.sortButton,
                        type: "button",
                        onClick: () => de(e),
                        children: /* @__PURE__ */ m("span", { className: l.sortInner, children: [
                          /* @__PURE__ */ o("span", { children: e.header }),
                          /* @__PURE__ */ o(
                            Te,
                            {
                              active: s,
                              descending: s && p.direction === "desc",
                              reduced: se
                            }
                          )
                        ] })
                      }
                    ) : e.header
                  },
                  e.key
                );
              })
            ] }) }),
            /* @__PURE__ */ o(
              "tbody",
              {
                role: "rowgroup",
                onFocus: (e) => {
                  const r = e.target.closest("tbody tr[data-key]");
                  r && be(r.getAttribute("data-key"));
                },
                children: V ? Array.from({ length: f }, (e, r) => /* @__PURE__ */ m("tr", { role: "row", "data-skeleton": "", children: [
                  b ? /* @__PURE__ */ o("td", { role: "gridcell", className: l.selectCell }) : null,
                  i.map((s, n) => /* @__PURE__ */ o(
                    "td",
                    {
                      role: "gridcell",
                      ...t(s, n),
                      children: /* @__PURE__ */ o("span", { className: l.skeletonBar, "aria-hidden": "true" })
                    },
                    s.key
                  ))
                ] }, r)) : O.map((e, r) => {
                  const s = y[r], n = B.has(s), c = n && b.keys.has(s), d = `${ge}-${r}`;
                  return /* @__PURE__ */ m(
                    "tr",
                    {
                      role: "row",
                      "data-key": s,
                      tabIndex: s === G ? 0 : -1,
                      "aria-labelledby": d,
                      "aria-selected": n ? c : void 0,
                      "data-selected": c || void 0,
                      onClick: (u) => fe(u, e, s),
                      onMouseDown: (u) => {
                        b && u.shiftKey && u.preventDefault();
                      },
                      children: [
                        b ? /* @__PURE__ */ o("td", { role: "gridcell", className: l.selectCell, children: /* @__PURE__ */ o(
                          ye,
                          {
                            checked: c,
                            label: "Select",
                            nav: "row",
                            reduced: se,
                            onToggle: (u) => {
                              Y(s, u), R(s)?.focus({ preventScroll: !0 });
                            },
                            input: {
                              id: `${d}-select`,
                              "aria-labelledby": `${d}-select ${d}`,
                              tabIndex: -1,
                              disabled: !n
                            }
                          }
                        ) }) : null,
                        i.map((u, h) => /* @__PURE__ */ o(
                          "td",
                          {
                            id: u.key === U ? d : void 0,
                            role: u.key === U ? "rowheader" : "gridcell",
                            ...t(u, h),
                            children: u.cell(e)
                          },
                          u.key
                        ))
                      ]
                    },
                    s
                  );
                })
              }
            )
          ]
        }
      ) })
    }
  );
}
export {
  Ct as DataTable,
  Nt as SortableDataTable,
  Nt as default
};
