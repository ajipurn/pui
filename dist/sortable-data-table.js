import "./sortable-data-table.css";
import { jsx as s, Fragment as Oe, jsxs as b } from "react/jsx-runtime";
import { useId as $e, useRef as H, useState as M, useMemo as _e, useLayoutEffect as ne } from "react";
import { ArrowUp as xe } from "lucide-react";
import { useReducedMotion as Ae, motion as q, AnimatePresence as De, useMotionValue as Be, animate as Re } from "motion/react";
import { m } from "./chunks/pui-foundation-BrmobllZ.js";
const Ee = "_wrapper_kmtl7_3", Me = "_scroller_kmtl7_4", He = "_band_kmtl7_5", Ke = "_table_kmtl7_6", je = "_srOnly_kmtl7_8", qe = "_selectCol_kmtl7_9", Fe = "_sortButton_kmtl7_21", We = "_sortInner_kmtl7_25", Pe = "_sortIcon_kmtl7_28", ze = "_sortHint_kmtl7_29", Ve = "_sortArrow_kmtl7_29", Ue = "_selectCell_kmtl7_35", Ge = "_selectHit_kmtl7_37", Je = "_selectInput_kmtl7_38", Qe = "_selectBox_kmtl7_39", Xe = "_selectFill_kmtl7_41", Ye = "_selectMark_kmtl7_42", Ze = "_footer_kmtl7_47", et = "_count_kmtl7_48", tt = "_swap_kmtl7_50", nt = "_swapInner_kmtl7_51", rt = "_swapText_kmtl7_52", ot = "_number_kmtl7_53", st = "_clear_kmtl7_54", at = "_empty_kmtl7_56", lt = "_grid_kmtl7_123", it = "_skeletonBar_kmtl7_136", ct = "_emptyState_kmtl7_140", l = {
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
  number: ot,
  clear: st,
  empty: at,
  grid: lt,
  skeletonBar: it,
  emptyState: ct
}, Ie = new Intl.Collator("en", {
  numeric: !0,
  sensitivity: "base"
}), te = (a) => a == null || a === "", Ne = (a) => a instanceof Date ? a.getTime() : a, E = (a) => `blur(${a}px)`, pe = {
  duration: m.duration.standard,
  ease: [...m.ease.enter]
}, Le = {
  duration: m.duration.fast,
  ease: [...m.ease.standard]
}, ie = { duration: m.duration.instant }, dt = {
  enter: (a) => ({
    opacity: 0,
    y: `${0.3 * a}em`,
    filter: E(m.blur.soft)
  }),
  shown: { opacity: 1, y: "0em", filter: E(0), transition: pe },
  gone: (a) => ({
    opacity: 0,
    y: `${-0.3 * a}em`,
    filter: E(m.blur.subtle),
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
    let k = !1;
    const S = () => {
      const A = f.getBoundingClientRect().width;
      k && !w ? Re(C, A, m.spring.morph) : C.jump(A), k = !0;
    };
    S();
    const v = new ResizeObserver(S);
    return v.observe(f), () => v.disconnect();
  }, [w, C]), /* @__PURE__ */ s(
    q.span,
    {
      className: [l.swap, D].filter(Boolean).join(" "),
      style: { width: C },
      children: /* @__PURE__ */ s("span", { ref: N, className: l.swapInner, children: /* @__PURE__ */ s(De, { mode: "popLayout", initial: !1, custom: i, children: /* @__PURE__ */ s(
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
    a ? (f.active || performance.now() - f.hiddenAt < 160) && !w ? Re(D, i ? 180 : 0, m.spring.snappy) : D.jump(i ? 180 : 0) : f.active && (f.hiddenAt = performance.now()), f.active = a;
  }, [a, i, w, D]);
  const C = w ? ie : a ? { opacity: pe, filter: pe, scale: m.spring.snappy } : {
    duration: m.duration.instant,
    ease: [...m.ease.standard]
  };
  return /* @__PURE__ */ b("span", { className: l.sortIcon, "aria-hidden": "true", children: [
    /* @__PURE__ */ s(xe, { className: l.sortHint, size: 16, strokeWidth: 1.75 }),
    /* @__PURE__ */ s(
      q.span,
      {
        className: l.sortArrow,
        style: { rotate: D },
        initial: !1,
        animate: a ? { opacity: 1, scale: 1, filter: E(0) } : { opacity: 0, scale: 0.6, filter: E(m.blur.subtle) },
        transition: C,
        children: /* @__PURE__ */ s(xe, { size: 16, strokeWidth: 1.75 })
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
  input: k
}) {
  const S = H(null), v = f ?? S, A = a || i;
  ne(() => {
    v.current && (v.current.indeterminate = i);
  }, [i, v]);
  const j = {
    duration: A ? m.duration.instant : m.duration.fast,
    ease: [...m.ease.standard]
  };
  return /* @__PURE__ */ b("label", { className: l.selectHit, children: [
    /* @__PURE__ */ s(
      "input",
      {
        ref: v,
        type: "checkbox",
        className: l.selectInput,
        checked: a,
        "aria-label": w,
        "data-nav": D,
        ...k,
        onChange: (_) => C(_.nativeEvent.shiftKey === !0)
      }
    ),
    /* @__PURE__ */ b(
      "span",
      {
        className: l.selectBox,
        "data-on": A || void 0,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ s(
            q.span,
            {
              className: l.selectFill,
              initial: !1,
              animate: { opacity: A ? 1 : 0, scale: A ? 1 : 0.6 },
              transition: N ? { duration: 0 } : { scale: m.spring.snappy, opacity: j }
            }
          ),
          /* @__PURE__ */ s(
            "svg",
            {
              className: l.selectMark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ s(
                q.path,
                {
                  initial: !1,
                  animate: {
                    d: i ? ht : ft,
                    pathLength: A ? 1 : 0,
                    opacity: A ? 1 : 0
                  },
                  transition: N ? { duration: 0 } : {
                    d: m.spring.morph,
                    pathLength: m.spring.snappy,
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
function xt({
  rows: a,
  columns: i,
  rowKey: w,
  caption: D = "Data table",
  emptyMessage: N = "No rows to show",
  defaultSort: C,
  onSortChange: f,
  selectable: k = !1,
  selectedKeys: S,
  defaultSelectedKeys: v,
  onSelectionChange: A,
  itemName: j = { one: "row", other: "rows" }
}) {
  const _ = Ae() ?? !1, re = H(null), I = H(null), F = H(null), [x, oe] = M(C ?? null), [ke, W] = M(""), [L, me] = M(
    v ?? []
  ), P = _e(
    () => new Set(S ?? L),
    [L, S]
  ), se = _e(() => x ? a.map((t, e) => ({ row: t, index: e })).sort((t, e) => {
    const r = Ne(t.row[x.key]), o = Ne(e.row[x.key]);
    if (te(r) || te(o))
      return te(r) === te(o) ? t.index - e.index : te(r) ? 1 : -1;
    const n = typeof r == "number" && typeof o == "number" ? r - o : Ie.compare(String(r), String(o));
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
  ), ge = (t) => String(typeof w == "function" ? w(t) : t[w]), p = se.map(ge), ce = p.join("\0"), T = p.filter((t) => P.has(t)).length, O = p.length > 0 && T === p.length, [y, V] = M(0);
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
    k ? "select" : "",
    ...i.map((t) => t.key)
  ].join("\0"), [G, g] = M(null), B = G?.signature === U ? G.widths : null;
  ne(() => {
    const t = re.current;
    if (!t || B) return;
    const e = () => {
      const o = t.getBoundingClientRect().width;
      if (!o || getComputedStyle(t).display !== "table") return !1;
      const n = {};
      return t.querySelectorAll("thead th[data-key]").forEach((c) => {
        n[c.dataset.key ?? ""] = c.getBoundingClientRect().width / o * 100;
      }), g({ signature: U, widths: n }), !0;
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
    const o = t.querySelector(
      `thead th[data-key="${CSS.escape(e)}"]`
    ), n = o?.parentElement;
    if (o && n && n.scrollWidth > n.clientWidth && getComputedStyle(t).display !== "table") {
      const d = n.getBoundingClientRect(), u = o.getBoundingClientRect(), h = 8, $ = Math.max(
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
    oe(e), f?.(e), W(
      `Sorted by ${t.label}, ${e.direction === "asc" ? "ascending" : "descending"}`
    );
  }
  function Z(t) {
    const e = p.filter((r) => t.has(r));
    S === void 0 && me(e), A?.(e), W(
      e.length ? `${e.length} of ${p.length} selected` : "Selection cleared"
    );
  }
  function fe(t, e) {
    const r = new Set(P), o = !P.has(t), n = e && F.current ? p.indexOf(F.current) : -1, c = p.indexOf(t);
    (n < 0 ? [t] : p.slice(Math.min(n, c), Math.max(n, c) + 1)).forEach((d) => o ? r.add(d) : r.delete(d)), F.current = t, Z(r);
  }
  function he() {
    Z(/* @__PURE__ */ new Set()), I.current?.focus();
  }
  function be(t, e) {
    !k || t.target.closest(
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
    const o = ($) => [
      ...t.currentTarget.querySelectorAll(
        `[data-nav="${$}"]`
      )
    ], n = o(r), c = n.indexOf(e), u = (r === "head" ? {
      ArrowRight: [n, c + 1],
      ArrowLeft: [n, c - 1],
      Home: [n, 0],
      End: [n, n.length - 1],
      ...e === I.current ? { ArrowDown: [o("row"), 0] } : {}
    } : {
      ArrowDown: [n, c + 1],
      ArrowUp: c === 0 && I.current ? [[I.current], 0] : [n, c - 1],
      Home: [n, 0],
      End: [n, n.length - 1]
    })[t.key], h = u?.[0][u[1]];
    h && (t.preventDefault(), h.focus());
  }
  return /* @__PURE__ */ b("div", { className: l.wrapper, onKeyDown: we, children: [
    /* @__PURE__ */ b("div", { className: l.scroller, children: [
      K ? /* @__PURE__ */ s(
        "span",
        {
          className: l.band,
          style: { left: K.left, width: K.width },
          "aria-hidden": "true"
        }
      ) : null,
      /* @__PURE__ */ b(
        "table",
        {
          ref: re,
          role: "table",
          className: l.table,
          "data-fixed": B ? "" : void 0,
          "data-selectable": k || void 0,
          children: [
            /* @__PURE__ */ s("caption", { children: D }),
            /* @__PURE__ */ b("colgroup", { children: [
              k ? /* @__PURE__ */ s("col", { className: l.selectCol }) : null,
              i.map((t, e) => /* @__PURE__ */ s(
                "col",
                {
                  style: {
                    width: t.width !== void 0 ? typeof t.width == "number" ? `${t.width}px` : t.width : B && e > 0 ? `${B[t.key]}%` : void 0
                  }
                },
                t.key
              ))
            ] }),
            /* @__PURE__ */ s("thead", { role: "rowgroup", children: /* @__PURE__ */ b("tr", { role: "row", children: [
              k ? /* @__PURE__ */ s(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: l.selectCell,
                  children: /* @__PURE__ */ s(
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
                const r = x?.key === t.key, o = t.sortable !== !1;
                return /* @__PURE__ */ s(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    "data-key": t.key,
                    "data-primary": e === 0 || void 0,
                    "data-sorted": r || void 0,
                    "data-numeric": z.has(t.key) || void 0,
                    "data-sortable": o || void 0,
                    "aria-sort": o ? r ? x.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: o ? /* @__PURE__ */ s(
                      "button",
                      {
                        className: l.sortButton,
                        type: "button",
                        "data-nav": "head",
                        onClick: () => le(t),
                        "aria-label": `Sort by ${t.label}${r ? `, currently ${x.direction === "asc" ? "ascending" : "descending"}` : ""}`,
                        children: /* @__PURE__ */ b("span", { className: l.sortInner, children: [
                          /* @__PURE__ */ s("span", { children: t.label }),
                          /* @__PURE__ */ s(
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
            /* @__PURE__ */ s("tbody", { role: "rowgroup", children: se.length ? se.map((t, e) => {
              const r = p[e], o = k && P.has(r);
              return /* @__PURE__ */ b(
                q.tr,
                {
                  role: "row",
                  layout: _ ? !1 : "position",
                  layoutDependency: ce,
                  transition: m.spring.smooth,
                  "data-selected": o || void 0,
                  onClick: (n) => be(n, r),
                  onMouseDown: (n) => {
                    k && n.shiftKey && n.preventDefault();
                  },
                  children: [
                    k ? /* @__PURE__ */ s("td", { role: "cell", className: l.selectCell, children: /* @__PURE__ */ s(
                      ye,
                      {
                        checked: o,
                        label: `Select ${String(t[i[0]?.key] ?? r)}`,
                        nav: "row",
                        reduced: _,
                        onToggle: (n) => fe(r, n)
                      }
                    ) }) : null,
                    i.map((n, c) => /* @__PURE__ */ s(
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
            }) : /* @__PURE__ */ s("tr", { role: "row", children: /* @__PURE__ */ s(
              "td",
              {
                role: "cell",
                className: l.empty,
                colSpan: i.length + (k ? 1 : 0),
                children: N
              }
            ) }) })
          ]
        }
      )
    ] }),
    k ? /* @__PURE__ */ b("div", { className: l.footer, children: [
      /* @__PURE__ */ b("span", { className: l.srOnly, children: [
        R,
        " ",
        ae
      ] }),
      /* @__PURE__ */ b(
        "span",
        {
          className: l.count,
          "data-active": T > 0 || void 0,
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ s(
              Ce,
              {
                className: l.number,
                value: String(R),
                direction: ue,
                reduced: _
              }
            ),
            /* @__PURE__ */ s(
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
      /* @__PURE__ */ s(De, { initial: !1, children: T ? /* @__PURE__ */ s(
        q.button,
        {
          type: "button",
          className: l.clear,
          "data-clear": "",
          onClick: he,
          initial: _ ? { opacity: 0 } : {
            opacity: 0,
            scale: 0.96,
            filter: E(m.blur.soft)
          },
          animate: { opacity: 1, scale: 1, filter: E(0) },
          exit: _ ? { opacity: 0, transition: ie } : {
            opacity: 0,
            scale: 0.98,
            filter: E(m.blur.subtle),
            transition: Le
          },
          transition: _ ? ie : pe,
          whileTap: _ ? void 0 : {
            scale: 0.97,
            transition: { duration: m.duration.instant }
          },
          children: "Clear selection"
        },
        "clear"
      ) : null })
    ] }) : null,
    /* @__PURE__ */ s("p", { className: l.srOnly, role: "status", children: ke })
  ] });
}
const ve = (a) => a == null || a === "" || typeof a == "number" && Number.isNaN(a) || a instanceof Date && Number.isNaN(a.getTime());
function pt(a, i, w) {
  const D = w === "asc" ? 1 : -1, N = a.map((f, k) => ({ row: f, index: k, value: i(f) }));
  return [...N.filter((f) => !ve(f.value)).sort((f, k) => {
    const S = f.value, v = k.value, A = typeof S == "string" || typeof v == "string" ? Ie.compare(String(S), String(v)) : Number(S) - Number(v);
    return D * A || f.index - k.index;
  }), ...N.filter((f) => ve(f.value))].map(
    (f) => f.row
  );
}
const yt = "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']", kt = "input:not([type='checkbox']), select, textarea, [contenteditable='true']", mt = (a) => String(a.id), Se = (...a) => a.filter(Boolean).join(" ") || void 0;
function Nt(a) {
  const {
    columns: i,
    rows: w,
    rowKey: D = mt,
    rowLabel: N,
    loading: C = !1,
    skeletonRows: f = 5,
    empty: k,
    sort: S,
    defaultSort: v = null,
    onSortChange: A,
    selectedKeys: j,
    onSelectionChange: _,
    canSelect: re,
    onRowAction: I,
    className: F,
    "aria-label": x
  } = a, oe = Ae() ?? !1, ke = $e(), W = H(null), L = H(null), me = H({ text: "", at: 0 }), [P, se] = M(v), [z, ge] = M(null), p = S !== void 0 ? S : P, ce = p ? i.find((e) => e.key === p.key) : void 0, T = w ?? [], O = p && ce?.sortValue ? pt(T, ce.sortValue, p.direction) : T, y = O.map(D), V = C && O.length === 0, U = (i.find((e) => e.rowHeader) ?? i[0])?.key, G = z !== null && y.includes(z) ? z : y[0], g = j && _ ? { keys: j, change: _ } : null, B = new Set(
    g ? y.filter((e, r) => re?.(O[r]) ?? !0) : []
  ), K = y.filter((e) => B.has(e)), J = g ? K.filter((e) => g.keys.has(e)).length : 0, Q = K.length > 0 && J === K.length;
  if (!V && O.length === 0)
    return /* @__PURE__ */ s(Oe, { children: k ?? /* @__PURE__ */ s("div", { className: Se(l.wrapper, F), children: /* @__PURE__ */ s("p", { className: l.emptyState, children: "No rows to show" }) }) });
  const R = (e) => W.current?.querySelector(
    `tbody tr[data-key="${CSS.escape(e)}"]`
  ), ae = () => [
    ...W.current?.querySelectorAll(
      "thead button, thead input:not(:disabled)"
    ) ?? []
  ];
  function de(e) {
    const r = p?.key === e.key ? { key: e.key, direction: p.direction === "asc" ? "desc" : "asc" } : { key: e.key, direction: e.firstSort ?? "asc" };
    S === void 0 && se(r), A?.(r);
  }
  function X(e, r) {
    if (!g) return;
    const o = new Set(g.keys);
    for (const n of e)
      r ? o.add(n) : o.delete(n);
    g.change(o);
  }
  function ue(e, r) {
    const o = e === null ? -1 : y.indexOf(e), n = y.indexOf(r);
    return (o < 0 || n < 0 ? [r] : y.slice(Math.min(o, n), Math.max(o, n) + 1)).filter((d) => B.has(d));
  }
  function Y(e, r) {
    !g || !B.has(e) || (X(r ? ue(L.current, e) : [e], !g.keys.has(e)), L.current = e);
  }
  function le(e) {
    X(K, e), L.current = null;
  }
  function Z(e, r) {
    if (!g) return;
    (L.current === null || !y.includes(L.current)) && (L.current = e);
    const o = y.indexOf(L.current), n = y.indexOf(e);
    n !== o && Math.sign(y.indexOf(r) - n) === Math.sign(o - n) && g.keys.has(e) ? X([e], !1) : X(ue(L.current, r), !0);
  }
  function fe(e, r, o) {
    const n = e.target.closest(yt);
    n && e.currentTarget.contains(n) || (e.currentTarget.focus({ preventScroll: !0 }), I && (!B.has(o) || J === 0) ? I(r) : Y(o, e.shiftKey));
  }
  function he(e, r) {
    const o = performance.now(), n = me.current;
    n.text = o - n.at > 700 ? e : n.text + e, n.at = o;
    const c = n.text.toLowerCase(), d = (h) => (N ? N(O[h]) : R(y[h])?.textContent ?? "").trim().toLowerCase(), u = n.text.length === 1 ? r + 1 : r;
    for (let h = 0; h < y.length; h++) {
      const $ = (u + h) % y.length;
      if (d($).startsWith(c)) {
        R(y[$])?.focus();
        return;
      }
    }
  }
  function be(e) {
    const r = e.target;
    if (r.closest(kt)) return;
    const o = e.metaKey || e.ctrlKey;
    if (g && e.key === "Escape" && J > 0) {
      e.preventDefault(), e.stopPropagation(), le(!1);
      return;
    }
    if (g && o && !e.altKey && e.key.toLowerCase() === "a") {
      e.preventDefault(), le(!0);
      return;
    }
    if (o || e.altKey) return;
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
  const we = g !== null && !V, t = (e, r) => ({
    className: e.className,
    "data-primary": r === 0 || void 0,
    "data-sorted": p?.key === e.key || void 0,
    "data-numeric": e.numeric || void 0
  });
  return /* @__PURE__ */ s(
    "div",
    {
      className: Se(l.wrapper, F),
      "aria-busy": C || void 0,
      "data-busy": C && !V || void 0,
      children: /* @__PURE__ */ s("div", { className: l.scroller, children: /* @__PURE__ */ b(
        "table",
        {
          ref: W,
          role: "grid",
          "aria-label": x,
          "aria-multiselectable": g ? !0 : void 0,
          className: Se(l.table, l.grid),
          "data-selectable": g ? "" : void 0,
          "data-actions": I ? "" : void 0,
          onKeyDown: be,
          children: [
            /* @__PURE__ */ s("thead", { role: "rowgroup", children: /* @__PURE__ */ b("tr", { role: "row", children: [
              g ? /* @__PURE__ */ s(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: l.selectCell,
                  children: we ? /* @__PURE__ */ s(
                    ye,
                    {
                      checked: Q,
                      mixed: J > 0 && !Q,
                      label: "Select all rows",
                      nav: "head",
                      reduced: oe,
                      onToggle: () => le(!Q),
                      input: { disabled: K.length === 0 }
                    }
                  ) : null
                }
              ) : null,
              i.map((e, r) => {
                const o = p?.key === e.key, n = !!(e.sortValue || e.sortable);
                return /* @__PURE__ */ s(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    ...t(e, r),
                    "data-sortable": n || void 0,
                    "aria-sort": n ? o ? p.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: n ? /* @__PURE__ */ s(
                      "button",
                      {
                        className: l.sortButton,
                        type: "button",
                        onClick: () => de(e),
                        children: /* @__PURE__ */ b("span", { className: l.sortInner, children: [
                          /* @__PURE__ */ s("span", { children: e.header }),
                          /* @__PURE__ */ s(
                            Te,
                            {
                              active: o,
                              descending: o && p.direction === "desc",
                              reduced: oe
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
            /* @__PURE__ */ s(
              "tbody",
              {
                role: "rowgroup",
                onFocus: (e) => {
                  const r = e.target.closest("tbody tr[data-key]");
                  r && ge(r.getAttribute("data-key"));
                },
                children: V ? Array.from({ length: f }, (e, r) => /* @__PURE__ */ b("tr", { role: "row", "data-skeleton": "", children: [
                  g ? /* @__PURE__ */ s("td", { role: "gridcell", className: l.selectCell }) : null,
                  i.map((o, n) => /* @__PURE__ */ s(
                    "td",
                    {
                      role: "gridcell",
                      ...t(o, n),
                      children: /* @__PURE__ */ s("span", { className: l.skeletonBar, "aria-hidden": "true" })
                    },
                    o.key
                  ))
                ] }, r)) : O.map((e, r) => {
                  const o = y[r], n = B.has(o), c = n && g.keys.has(o), d = `${ke}-${r}`;
                  return /* @__PURE__ */ b(
                    "tr",
                    {
                      role: "row",
                      "data-key": o,
                      tabIndex: o === G ? 0 : -1,
                      "aria-labelledby": d,
                      "aria-selected": n ? c : void 0,
                      "data-selected": c || void 0,
                      onClick: (u) => fe(u, e, o),
                      onMouseDown: (u) => {
                        g && u.shiftKey && u.preventDefault();
                      },
                      children: [
                        g ? /* @__PURE__ */ s("td", { role: "gridcell", className: l.selectCell, children: /* @__PURE__ */ s(
                          ye,
                          {
                            checked: c,
                            label: "Select",
                            nav: "row",
                            reduced: oe,
                            onToggle: (u) => {
                              Y(o, u), R(o)?.focus({ preventScroll: !0 });
                            },
                            input: {
                              id: `${d}-select`,
                              "aria-labelledby": `${d}-select ${d}`,
                              tabIndex: -1,
                              disabled: !n
                            }
                          }
                        ) }) : null,
                        i.map((u, h) => /* @__PURE__ */ s(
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
                    o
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
  Nt as DataTable,
  xt as SortableDataTable,
  xt as default
};
