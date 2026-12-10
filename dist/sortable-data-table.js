import "./sortable-data-table.css";
import { jsxs as g, jsx as o } from "react/jsx-runtime";
import { useRef as R, useState as B, useMemo as J, useLayoutEffect as T } from "react";
import { ArrowUp as ae } from "lucide-react";
import { useReducedMotion as Re, motion as A, AnimatePresence as de, useMotionValue as ue, animate as fe } from "motion/react";
import { m as l } from "./chunks/pui-foundation-BrmobllZ.js";
const Ae = "_wrapper_16s2f_3", Le = "_scroller_16s2f_4", $e = "_band_16s2f_5", De = "_table_16s2f_6", Me = "_srOnly_16s2f_8", Te = "_selectCol_16s2f_9", Ee = "_sortButton_16s2f_21", Oe = "_sortInner_16s2f_25", He = "_sortIcon_16s2f_28", je = "_sortHint_16s2f_29", We = "_sortArrow_16s2f_29", qe = "_selectCell_16s2f_35", ze = "_selectHit_16s2f_37", Fe = "_selectInput_16s2f_38", Pe = "_selectBox_16s2f_39", Ue = "_selectFill_16s2f_41", Ge = "_selectMark_16s2f_42", Ke = "_footer_16s2f_47", Ve = "_count_16s2f_48", Je = "_swap_16s2f_50", Qe = "_swapInner_16s2f_51", Xe = "_swapText_16s2f_52", Ye = "_number_16s2f_53", Ze = "_clear_16s2f_54", et = "_empty_16s2f_56", a = {
  wrapper: Ae,
  scroller: Le,
  band: $e,
  table: De,
  srOnly: Me,
  selectCol: Te,
  sortButton: Ee,
  sortInner: Oe,
  sortIcon: He,
  sortHint: je,
  sortArrow: We,
  selectCell: qe,
  selectHit: ze,
  selectInput: Fe,
  selectBox: Pe,
  selectFill: Ue,
  selectMark: Ge,
  footer: Ke,
  count: Ve,
  swap: Je,
  swapInner: Qe,
  swapText: Xe,
  number: Ye,
  clear: Ze,
  empty: et
}, tt = new Intl.Collator("en", {
  numeric: !0,
  sensitivity: "base"
}), M = (r) => r == null || r === "", ie = (r) => r instanceof Date ? r.getTime() : r, S = (r) => `blur(${r}px)`, z = {
  duration: l.duration.standard,
  ease: [...l.ease.enter]
}, pe = {
  duration: l.duration.fast,
  ease: [...l.ease.standard]
}, O = { duration: l.duration.instant }, nt = {
  enter: (r) => ({
    opacity: 0,
    y: `${0.3 * r}em`,
    filter: S(l.blur.soft)
  }),
  shown: { opacity: 1, y: "0em", filter: S(0), transition: z },
  gone: (r) => ({
    opacity: 0,
    y: `${-0.3 * r}em`,
    filter: S(l.blur.subtle),
    transition: pe
  })
}, st = {
  enter: { opacity: 0, y: "0em", filter: S(0) },
  shown: { opacity: 1, y: "0em", filter: S(0), transition: O },
  gone: { opacity: 0, y: "0em", filter: S(0), transition: O }
}, ot = "M4.25 9.25 L7.25 12.25 L13.75 5.75", rt = "M4.75 9 L9 9 L13.25 9";
function le({
  value: r,
  direction: c,
  reduced: h,
  className: v
}) {
  const C = R(null), x = ue("auto");
  return T(() => {
    const y = C.current;
    if (!y) return;
    let d = !1;
    const _ = () => {
      const I = y.getBoundingClientRect().width;
      d && !h ? fe(x, I, l.spring.morph) : x.jump(I), d = !0;
    };
    _();
    const b = new ResizeObserver(_);
    return b.observe(y), () => b.disconnect();
  }, [h, x]), /* @__PURE__ */ o(
    A.span,
    {
      className: [a.swap, v].filter(Boolean).join(" "),
      style: { width: x },
      children: /* @__PURE__ */ o("span", { ref: C, className: a.swapInner, children: /* @__PURE__ */ o(de, { mode: "popLayout", initial: !1, custom: c, children: /* @__PURE__ */ o(
        A.span,
        {
          className: a.swapText,
          custom: c,
          variants: h ? st : nt,
          initial: "enter",
          animate: "shown",
          exit: "gone",
          children: r
        },
        r
      ) }) })
    }
  );
}
function at({
  active: r,
  descending: c,
  reduced: h
}) {
  const v = ue(c ? 180 : 0), C = R({ active: r, hiddenAt: -1 / 0 });
  T(() => {
    const y = C.current;
    r ? (y.active || performance.now() - y.hiddenAt < 160) && !h ? fe(v, c ? 180 : 0, l.spring.snappy) : v.jump(c ? 180 : 0) : y.active && (y.hiddenAt = performance.now()), y.active = r;
  }, [r, c, h, v]);
  const x = h ? O : r ? { opacity: z, filter: z, scale: l.spring.snappy } : {
    duration: l.duration.instant,
    ease: [...l.ease.standard]
  };
  return /* @__PURE__ */ g("span", { className: a.sortIcon, "aria-hidden": "true", children: [
    /* @__PURE__ */ o(ae, { className: a.sortHint, size: 16, strokeWidth: 1.75 }),
    /* @__PURE__ */ o(
      A.span,
      {
        className: a.sortArrow,
        style: { rotate: v },
        initial: !1,
        animate: r ? { opacity: 1, scale: 1, filter: S(0) } : { opacity: 0, scale: 0.6, filter: S(l.blur.subtle) },
        transition: x,
        children: /* @__PURE__ */ o(ae, { size: 16, strokeWidth: 1.75 })
      }
    )
  ] });
}
function ce({
  checked: r,
  mixed: c = !1,
  label: h,
  nav: v,
  reduced: C,
  onToggle: x,
  inputRef: y
}) {
  const d = R(null), _ = y ?? d, b = r || c;
  T(() => {
    _.current && (_.current.indeterminate = c);
  }, [c, _]);
  const I = {
    duration: b ? l.duration.instant : l.duration.fast,
    ease: [...l.ease.standard]
  };
  return /* @__PURE__ */ g("label", { className: a.selectHit, children: [
    /* @__PURE__ */ o(
      "input",
      {
        ref: _,
        type: "checkbox",
        className: a.selectInput,
        checked: r,
        "aria-label": h,
        "data-nav": v,
        onChange: (H) => x(H.nativeEvent.shiftKey === !0)
      }
    ),
    /* @__PURE__ */ g(
      "span",
      {
        className: a.selectBox,
        "data-on": b || void 0,
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ o(
            A.span,
            {
              className: a.selectFill,
              initial: !1,
              animate: { opacity: b ? 1 : 0, scale: b ? 1 : 0.6 },
              transition: C ? { duration: 0 } : { scale: l.spring.snappy, opacity: I }
            }
          ),
          /* @__PURE__ */ o(
            "svg",
            {
              className: a.selectMark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ o(
                A.path,
                {
                  initial: !1,
                  animate: {
                    d: c ? rt : ot,
                    pathLength: b ? 1 : 0,
                    opacity: b ? 1 : 0
                  },
                  transition: C ? { duration: 0 } : {
                    d: l.spring.morph,
                    pathLength: l.spring.snappy,
                    opacity: I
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
function ft({
  rows: r,
  columns: c,
  rowKey: h,
  caption: v = "Data table",
  emptyMessage: C = "No rows to show",
  defaultSort: x,
  onSortChange: y,
  selectable: d = !1,
  selectedKeys: _,
  defaultSelectedKeys: b,
  onSelectionChange: I,
  itemName: H = { one: "row", other: "rows" }
}) {
  const w = Re() ?? !1, F = R(null), E = R(null), P = R(null), [f, he] = B(x ?? null), [ye, Q] = B(""), [X, me] = B(
    b ?? []
  ), j = J(
    () => new Set(_ ?? X),
    [X, _]
  ), U = J(() => f ? r.map((e, n) => ({ row: e, index: n })).sort((e, n) => {
    const s = ie(e.row[f.key]), i = ie(n.row[f.key]);
    if (M(s) || M(i))
      return M(s) === M(i) ? e.index - n.index : M(s) ? 1 : -1;
    const t = typeof s == "number" && typeof i == "number" ? s - i : tt.compare(String(s), String(i));
    return (f.direction === "asc" ? t : -t) || e.index - n.index;
  }).map((e) => e.row) : r, [r, f]), Y = J(
    () => new Set(
      c.filter(
        (e) => e.numeric ?? (r.some((n) => typeof n[e.key] == "number") && r.every(
          (n) => typeof n[e.key] == "number" || M(n[e.key])
        ))
      ).map((e) => e.key)
    ),
    [c, r]
  ), ge = (e) => String(typeof h == "function" ? h(e) : e[h]), m = U.map(ge), we = m.join("\0"), N = m.filter((e) => j.has(e)).length, G = m.length > 0 && N === m.length, [_e, be] = B(0);
  T(() => {
    if (typeof document > "u" || !document.fonts || document.fonts.status !== "loading")
      return;
    let e = !0;
    return document.fonts.ready.then(() => {
      e && be((n) => n + 1);
    }), () => {
      e = !1;
    };
  }, []);
  const K = [
    _e,
    d ? "select" : "",
    ...c.map((e) => e.key)
  ].join("\0"), [Z, ke] = B(null), L = Z?.signature === K ? Z.widths : null;
  T(() => {
    const e = F.current;
    if (!e || L) return;
    const n = () => {
      const i = e.getBoundingClientRect().width;
      if (!i || getComputedStyle(e).display !== "table") return !1;
      const t = {};
      return e.querySelectorAll("thead th[data-key]").forEach((u) => {
        t[u.dataset.key ?? ""] = u.getBoundingClientRect().width / i * 100;
      }), ke({ signature: K, widths: t }), !0;
    };
    if (n()) return;
    const s = new ResizeObserver(() => {
      n() && s.disconnect();
    });
    return s.observe(e), () => s.disconnect();
  }, [K, L]);
  const [V, Se] = B(
    null
  ), ee = R(!1);
  T(() => {
    const e = F.current, n = f?.key, s = () => {
      const p = n ? e?.querySelector(
        `thead th[data-key="${CSS.escape(n)}"]`
      ) : null;
      Se(
        (k) => p ? k?.left === p.offsetLeft && k.width === p.offsetWidth ? k : { left: p.offsetLeft, width: p.offsetWidth } : null
      );
    };
    if (s(), !e || !n) return;
    const i = e.querySelector(
      `thead th[data-key="${CSS.escape(n)}"]`
    ), t = i?.parentElement;
    if (i && t && t.scrollWidth > t.clientWidth && getComputedStyle(e).display !== "table") {
      const p = t.getBoundingClientRect(), k = i.getBoundingClientRect(), D = 8, q = Math.max(
        p.left,
        t.querySelector("th:not([data-key])")?.getBoundingClientRect().right ?? p.left
      ) + D, re = k.right > p.right - D ? k.right - p.right + D : k.left < q ? k.left - q : 0;
      re && t.scrollTo({
        left: t.scrollLeft + re,
        behavior: w || !ee.current ? "auto" : "smooth"
      });
    }
    ee.current = !0;
    const u = new ResizeObserver(s);
    return u.observe(e), () => u.disconnect();
  }, [w, f?.key, L]);
  const $ = N || m.length, te = N ? "selected" : m.length === 1 ? H.one : H.other, [ne, ve] = B($), [xe, Ce] = B(1);
  $ !== ne && (ve($), Ce($ > ne ? 1 : -1));
  function Ne(e) {
    const n = {
      key: e.key,
      direction: f?.key === e.key && f.direction === "asc" ? "desc" : "asc"
    };
    he(n), y?.(n), Q(
      `Sorted by ${e.label}, ${n.direction === "asc" ? "ascending" : "descending"}`
    );
  }
  function W(e) {
    const n = m.filter((s) => e.has(s));
    _ === void 0 && me(n), I?.(n), Q(
      n.length ? `${n.length} of ${m.length} selected` : "Selection cleared"
    );
  }
  function se(e, n) {
    const s = new Set(j), i = !j.has(e), t = n && P.current ? m.indexOf(P.current) : -1, u = m.indexOf(e);
    (t < 0 ? [e] : m.slice(Math.min(t, u), Math.max(t, u) + 1)).forEach((p) => i ? s.add(p) : s.delete(p)), P.current = e, W(s);
  }
  function oe() {
    W(/* @__PURE__ */ new Set()), E.current?.focus();
  }
  function Be(e, n) {
    !d || e.target.closest(
      "a, button, input, label, select, textarea, [role='button'], [contenteditable='true']"
    ) || window.getSelection()?.toString() || (se(n, e.shiftKey), e.currentTarget.querySelector("input[type='checkbox']")?.focus({ preventScroll: !0 }));
  }
  function Ie(e) {
    const n = e.target;
    if (e.key === "Escape" && N) {
      e.preventDefault(), e.stopPropagation(), n.dataset.clear !== void 0 ? oe() : W(/* @__PURE__ */ new Set());
      return;
    }
    const s = n.dataset.nav;
    if (!s) return;
    const i = (q) => [
      ...e.currentTarget.querySelectorAll(
        `[data-nav="${q}"]`
      )
    ], t = i(s), u = t.indexOf(n), k = (s === "head" ? {
      ArrowRight: [t, u + 1],
      ArrowLeft: [t, u - 1],
      Home: [t, 0],
      End: [t, t.length - 1],
      ...n === E.current ? { ArrowDown: [i("row"), 0] } : {}
    } : {
      ArrowDown: [t, u + 1],
      ArrowUp: u === 0 && E.current ? [[E.current], 0] : [t, u - 1],
      Home: [t, 0],
      End: [t, t.length - 1]
    })[e.key], D = k?.[0][k[1]];
    D && (e.preventDefault(), D.focus());
  }
  return /* @__PURE__ */ g("div", { className: a.wrapper, onKeyDown: Ie, children: [
    /* @__PURE__ */ g("div", { className: a.scroller, children: [
      V ? /* @__PURE__ */ o(
        "span",
        {
          className: a.band,
          style: { left: V.left, width: V.width },
          "aria-hidden": "true"
        }
      ) : null,
      /* @__PURE__ */ g(
        "table",
        {
          ref: F,
          role: "table",
          className: a.table,
          "data-fixed": L ? "" : void 0,
          "data-selectable": d || void 0,
          children: [
            /* @__PURE__ */ o("caption", { children: v }),
            /* @__PURE__ */ g("colgroup", { children: [
              d ? /* @__PURE__ */ o("col", { className: a.selectCol }) : null,
              c.map((e, n) => /* @__PURE__ */ o(
                "col",
                {
                  style: {
                    width: e.width !== void 0 ? typeof e.width == "number" ? `${e.width}px` : e.width : L && n > 0 ? `${L[e.key]}%` : void 0
                  }
                },
                e.key
              ))
            ] }),
            /* @__PURE__ */ o("thead", { role: "rowgroup", children: /* @__PURE__ */ g("tr", { role: "row", children: [
              d ? /* @__PURE__ */ o(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: a.selectCell,
                  children: /* @__PURE__ */ o(
                    ce,
                    {
                      inputRef: E,
                      checked: G,
                      mixed: N > 0 && !G,
                      label: "Select all rows",
                      nav: "head",
                      reduced: w,
                      onToggle: () => W(G ? /* @__PURE__ */ new Set() : new Set(m))
                    }
                  )
                }
              ) : null,
              c.map((e, n) => {
                const s = f?.key === e.key, i = e.sortable !== !1;
                return /* @__PURE__ */ o(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    "data-key": e.key,
                    "data-primary": n === 0 || void 0,
                    "data-sorted": s || void 0,
                    "data-numeric": Y.has(e.key) || void 0,
                    "data-sortable": i || void 0,
                    "aria-sort": i ? s ? f.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: i ? /* @__PURE__ */ o(
                      "button",
                      {
                        className: a.sortButton,
                        type: "button",
                        "data-nav": "head",
                        onClick: () => Ne(e),
                        "aria-label": `Sort by ${e.label}${s ? `, currently ${f.direction === "asc" ? "ascending" : "descending"}` : ""}`,
                        children: /* @__PURE__ */ g("span", { className: a.sortInner, children: [
                          /* @__PURE__ */ o("span", { children: e.label }),
                          /* @__PURE__ */ o(
                            at,
                            {
                              active: s,
                              descending: s && f.direction === "desc",
                              reduced: w
                            }
                          )
                        ] })
                      }
                    ) : e.label
                  },
                  e.key
                );
              })
            ] }) }),
            /* @__PURE__ */ o("tbody", { role: "rowgroup", children: U.length ? U.map((e, n) => {
              const s = m[n], i = d && j.has(s);
              return /* @__PURE__ */ g(
                A.tr,
                {
                  role: "row",
                  layout: w ? !1 : "position",
                  layoutDependency: we,
                  transition: l.spring.smooth,
                  "data-selected": i || void 0,
                  onClick: (t) => Be(t, s),
                  onMouseDown: (t) => {
                    d && t.shiftKey && t.preventDefault();
                  },
                  children: [
                    d ? /* @__PURE__ */ o("td", { role: "cell", className: a.selectCell, children: /* @__PURE__ */ o(
                      ce,
                      {
                        checked: i,
                        label: `Select ${String(e[c[0]?.key] ?? s)}`,
                        nav: "row",
                        reduced: w,
                        onToggle: (t) => se(s, t)
                      }
                    ) }) : null,
                    c.map((t, u) => /* @__PURE__ */ o(
                      "td",
                      {
                        role: "cell",
                        "data-label": t.label,
                        "data-primary": u === 0 || void 0,
                        "data-sorted": f?.key === t.key || void 0,
                        "data-numeric": Y.has(t.key) || void 0,
                        children: t.render ? t.render(e[t.key], e) : String(e[t.key] ?? "–")
                      },
                      t.key
                    ))
                  ]
                },
                s
              );
            }) : /* @__PURE__ */ o("tr", { role: "row", children: /* @__PURE__ */ o(
              "td",
              {
                role: "cell",
                className: a.empty,
                colSpan: c.length + (d ? 1 : 0),
                children: C
              }
            ) }) })
          ]
        }
      )
    ] }),
    d ? /* @__PURE__ */ g("div", { className: a.footer, children: [
      /* @__PURE__ */ g("span", { className: a.srOnly, children: [
        $,
        " ",
        te
      ] }),
      /* @__PURE__ */ g(
        "span",
        {
          className: a.count,
          "data-active": N > 0 || void 0,
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ o(
              le,
              {
                className: a.number,
                value: String($),
                direction: xe,
                reduced: w
              }
            ),
            /* @__PURE__ */ o(
              le,
              {
                value: te,
                direction: N ? 1 : -1,
                reduced: w
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ o(de, { initial: !1, children: N ? /* @__PURE__ */ o(
        A.button,
        {
          type: "button",
          className: a.clear,
          "data-clear": "",
          onClick: oe,
          initial: w ? { opacity: 0 } : {
            opacity: 0,
            scale: 0.96,
            filter: S(l.blur.soft)
          },
          animate: { opacity: 1, scale: 1, filter: S(0) },
          exit: w ? { opacity: 0, transition: O } : {
            opacity: 0,
            scale: 0.98,
            filter: S(l.blur.subtle),
            transition: pe
          },
          transition: w ? O : z,
          whileTap: w ? void 0 : {
            scale: 0.97,
            transition: { duration: l.duration.instant }
          },
          children: "Clear selection"
        },
        "clear"
      ) : null })
    ] }) : null,
    /* @__PURE__ */ o("p", { className: a.srOnly, role: "status", children: ye })
  ] });
}
export {
  ft as SortableDataTable,
  ft as default
};
