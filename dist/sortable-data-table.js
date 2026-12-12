import "./sortable-data-table.css";
import "./pui-foundation.css";
import { jsx as o, Fragment as Ne, jsxs as k } from "react/jsx-runtime";
import { u as Ce } from "./chunks/use-typeahead-16U8VKkU.js";
import { isComposing as _e, isRTL as De, isTypeaheadKey as xe, labelOf as ze } from "@ui-sdk/core";
import { motion as Y } from "motion/react";
import { m as fe } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as he } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useId as Ae, useRef as ae, useState as le } from "react";
import { ChevronsUpDown as Be, ArrowDown as Ke, ArrowUp as Te } from "lucide-react";
import { Button as Oe } from "./button.js";
import { Checkbox as Z } from "./checkbox.js";
import { u as Ie } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const Re = "_wrapper_zo6tp_1", ve = "_scroller_zo6tp_14", Ee = "_table_zo6tp_15", Me = "_selectCell_zo6tp_35", Le = "_sortButton_zo6tp_38", $e = "_sortInner_zo6tp_53", He = "_arrow_zo6tp_55", Ve = "_summary_zo6tp_67", je = "_emptyState_zo6tp_77", qe = "_skeletonBar_zo6tp_80", i = {
  wrapper: Re,
  scroller: ve,
  table: Ee,
  selectCell: Me,
  sortButton: Le,
  sortInner: $e,
  arrow: He,
  summary: Ve,
  emptyState: je,
  skeletonBar: qe
}, Fe = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function ye({ active: l, descending: f }) {
  return /* @__PURE__ */ o(l ? f ? Ke : Te : Be, { "aria-hidden": !0, size: "1.1em", className: i.arrow });
}
function Ge(l) {
  return l == null || l instanceof Date || typeof l == "boolean" || typeof l == "number" ? l : String(l);
}
function at({
  rows: l,
  columns: f,
  rowKey: x,
  caption: E = "Data table",
  emptyMessage: A = "No rows to show",
  defaultSort: I,
  onSortChange: h,
  selectable: y,
  selectedKeys: D,
  defaultSelectedKeys: B = [],
  onSelectionChange: M,
  itemName: L = { one: "row", other: "rows" },
  className: G
}) {
  const ee = he(), [g, U] = le(I), [te, re] = Ie(D, B, M), K = ae(void 0), b = g ? pe(l, (r) => Ge(r[g.key]), g.direction) : l, p = b.map((r) => typeof x == "function" ? x(r) : String(r[x])), T = new Set(te), O = p.filter((r) => T.has(r)).length, R = O > 0 && O === b.length, P = f.map((r) => ({
    ...r,
    numeric: r.numeric ?? (l.length > 0 && l.every((a) => typeof a[r.key] == "number"))
  }));
  function $(r, a) {
    const t = new Set(T);
    for (const u of r)
      a ? t.add(u) : t.delete(u);
    re([...t]);
  }
  function w(r, a) {
    const t = p[r], u = K.current == null ? -1 : p.indexOf(K.current), C = a && u !== -1 ? p.slice(Math.min(u, r), Math.max(u, r) + 1) : [t];
    K.current = t, $(C, !T.has(t));
  }
  function J(r) {
    const a = { key: r, direction: g?.key === r && g.direction === "asc" ? "desc" : "asc" };
    U(a), h?.(a);
  }
  return /* @__PURE__ */ k("div", { className: ce(i.wrapper, G), "data-slot": "sortable-table", children: [
    /* @__PURE__ */ o(Y.div, { layoutScroll: !0, className: i.scroller, children: /* @__PURE__ */ k("table", { "aria-label": E, className: i.table, "data-selectable": y || void 0, children: [
      /* @__PURE__ */ k("colgroup", { children: [
        y && /* @__PURE__ */ o("col", { className: i.selectCell }),
        f.map(({ key: r, width: a }) => /* @__PURE__ */ o("col", { style: { width: a } }, r))
      ] }),
      /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ k("tr", { children: [
        y && /* @__PURE__ */ o("th", { scope: "col", className: i.selectCell, children: /* @__PURE__ */ o(
          Z,
          {
            size: "sm",
            checked: R,
            indeterminate: !!O && !R,
            disabled: !p.length,
            "aria-label": "Select all rows",
            onCheckedChange: (r) => $(p, r)
          }
        ) }),
        P.map(({ key: r, label: a, numeric: t, sortable: u = !0 }) => {
          const C = g?.key === r, z = C && g.direction === "desc";
          return /* @__PURE__ */ o(
            "th",
            {
              scope: "col",
              "data-numeric": t || void 0,
              "data-sortable": u || void 0,
              "aria-sort": C ? z ? "descending" : "ascending" : void 0,
              children: u ? /* @__PURE__ */ o("button", { type: "button", className: i.sortButton, onClick: () => J(r), children: /* @__PURE__ */ k("span", { className: i.sortInner, children: [
                a,
                /* @__PURE__ */ o(ye, { active: C, descending: z })
              ] }) }) : a
            },
            r
          );
        })
      ] }) }),
      /* @__PURE__ */ k("tbody", { children: [
        b.map((r, a) => /* @__PURE__ */ k(
          Y.tr,
          {
            layout: ee ? !1 : "position",
            layoutDependency: a,
            transition: fe.spring.smooth,
            "data-selected": y && T.has(p[a]) || void 0,
            onClick: (t) => {
              y && !t.target.closest(me) && w(a, t.shiftKey);
            },
            children: [
              y && /* @__PURE__ */ o("td", { className: i.selectCell, children: /* @__PURE__ */ o(
                Z,
                {
                  size: "sm",
                  checked: T.has(p[a]),
                  "aria-label": "Select " + String(r[f[0]?.key] ?? p[a]),
                  onClick: (t) => w(a, t.shiftKey)
                }
              ) }),
              P.map(({ key: t, numeric: u, render: C }, z) => /* @__PURE__ */ o("td", { "data-primary": z === 0 || void 0, "data-numeric": u || void 0, children: C ? C(r[t], r) : String(r[t] ?? "") }, t))
            ]
          },
          p[a]
        )),
        !b.length && /* @__PURE__ */ o("tr", { children: /* @__PURE__ */ o("td", { colSpan: f.length + +!!y, children: A }) })
      ] })
    ] }) }),
    y && /* @__PURE__ */ k("div", { className: i.summary, children: [
      /* @__PURE__ */ k("span", { role: "status", children: [
        O,
        " of ",
        p.length,
        " ",
        p.length === 1 ? L.one : L.other,
        " selected"
      ] }),
      /* @__PURE__ */ o(Oe, { size: "xs", variant: "ghost", disabled: !O, onClick: () => $(p, !1), children: "Clear selection" })
    ] })
  ] });
}
const ue = (l) => l == null || l === "" || typeof l == "number" && Number.isNaN(l) || l instanceof Date && Number.isNaN(l.getTime());
function pe(l, f, x) {
  const E = x === "asc" ? 1 : -1, A = l.map((h, y) => ({ row: h, index: y, value: f(h) }));
  return [...A.filter((h) => !ue(h.value)).sort((h, y) => {
    const D = h.value, B = y.value, M = typeof D == "string" || typeof B == "string" ? Fe.compare(String(D), String(B)) : Number(D) - Number(B);
    return E * M || h.index - y.index;
  }), ...A.filter((h) => ue(h.value))].map(
    (h) => h.row
  );
}
const me = "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']", Ue = "input:not([type='checkbox']), select, textarea, [contenteditable='true']", Pe = (l) => String(l.id), ce = (...l) => l.filter(Boolean).join(" ") || void 0;
function lt(l) {
  const {
    columns: f,
    rows: x,
    rowKey: E = Pe,
    rowLabel: A,
    loading: I = !1,
    skeletonRows: h = 5,
    empty: y,
    sort: D,
    defaultSort: B = null,
    onSortChange: M,
    selectedKeys: L,
    onSelectionChange: G,
    canSelect: ee,
    onRowAction: g,
    className: U,
    "aria-label": te
  } = l, re = Ae(), K = ae(null), b = ae(null), p = Ce(!0, 700), [T, O] = le(B), [R, P] = le(null), $ = he(), w = D !== void 0 ? D : T, J = w ? f.find((e) => e.key === w.key) : void 0, r = x ?? [], a = w && J?.sortValue ? pe(r, J.sortValue, w.direction) : r, t = a.map(E), u = I && a.length === 0, C = (f.find((e) => e.rowHeader) ?? f[0])?.key, z = R !== null && t.includes(R) ? R : t[0], d = L && G ? { keys: L, change: G } : null, v = new Set(
    d ? t.filter((e, n) => ee?.(a[n]) ?? !0) : []
  ), H = t.filter((e) => v.has(e)), Q = d ? H.filter((e) => d.keys.has(e)).length : 0, oe = H.length > 0 && Q === H.length;
  if (!u && a.length === 0)
    return /* @__PURE__ */ o(Ne, { children: y ?? /* @__PURE__ */ o("div", { className: ce(i.wrapper, U), children: /* @__PURE__ */ o("p", { className: i.emptyState, children: "No rows to show" }) }) });
  const V = (e) => K.current?.querySelector(
    `tbody tr[data-key="${CSS.escape(e)}"]`
  ), ie = () => [
    ...K.current?.querySelectorAll(
      "thead button:not(:disabled)"
    ) ?? []
  ];
  function ke(e) {
    const n = w?.key === e.key ? { key: e.key, direction: w.direction === "asc" ? "desc" : "asc" } : { key: e.key, direction: e.firstSort ?? "asc" };
    D === void 0 && O(n), M?.(n);
  }
  function W(e, n) {
    if (!d) return;
    const s = new Set(d.keys);
    for (const c of e)
      n ? s.add(c) : s.delete(c);
    d.change(s);
  }
  function de(e, n) {
    const s = e === null ? -1 : t.indexOf(e), c = t.indexOf(n);
    return (s < 0 || c < 0 ? [n] : t.slice(Math.min(s, c), Math.max(s, c) + 1)).filter((N) => v.has(N));
  }
  function X(e, n) {
    !d || !v.has(e) || (W(n ? de(b.current, e) : [e], !d.keys.has(e)), b.current = e);
  }
  function ne(e) {
    W(H, e), b.current = null;
  }
  function ge(e, n) {
    if (!d) return;
    (b.current === null || !t.includes(b.current)) && (b.current = e);
    const s = t.indexOf(b.current), c = t.indexOf(e);
    c !== s && Math.sign(t.indexOf(n) - c) === Math.sign(s - c) && d.keys.has(e) ? W([e], !1) : W(de(b.current, n), !0);
  }
  function be(e, n, s) {
    const c = e.target.closest(me);
    c && e.currentTarget.contains(c) || (e.currentTarget.focus({ preventScroll: !0 }), g && (!v.has(s) || Q === 0) ? g(n) : X(s, e.shiftKey));
  }
  function we(e) {
    if (_e(e)) return;
    const n = e.target;
    if (n.closest(Ue)) return;
    const s = e.metaKey || e.ctrlKey;
    if (d && e.key === "Escape" && Q > 0) {
      e.preventDefault(), e.stopPropagation(), ne(!1);
      return;
    }
    if (d && s && !e.altKey && e.key.toLowerCase() === "a") {
      e.preventDefault(), ne(!0);
      return;
    }
    if (s || e.altKey) return;
    const c = n.closest("tbody tr[data-key]");
    if (!c) {
      const S = ie(), j = S.indexOf(n);
      if (j < 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault(), z !== void 0 && V(z)?.focus();
        return;
      }
      const q = De(e.currentTarget) ? -1 : 1, F = {
        ArrowRight: j + q,
        ArrowLeft: j - q,
        Home: 0,
        End: S.length - 1
      }[e.key];
      if (F === void 0 || !S[F]) return;
      e.preventDefault(), S[F].focus();
      return;
    }
    const _ = c.dataset.key ?? "", N = t.indexOf(_);
    if (N < 0) return;
    const m = n === c;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const S = N + (e.key === "ArrowDown" ? 1 : -1);
      if (S < 0) {
        e.shiftKey || ie()[0]?.focus();
        return;
      }
      if (S >= t.length) return;
      e.shiftKey && ge(_, t[S]), V(t[S])?.focus();
    } else if (e.key === "Home" || e.key === "End")
      e.preventDefault(), V(t[e.key === "Home" ? 0 : t.length - 1])?.focus();
    else if (e.key === "Enter" && m)
      e.preventDefault(), g ? g(a[N]) : X(_, e.shiftKey);
    else if (e.key === " " && m && v.has(_))
      e.preventDefault(), X(_, e.shiftKey);
    else if (xe(e.nativeEvent) && e.key !== " ") {
      const S = e.currentTarget.querySelectorAll("tbody tr[data-key]"), j = A ? a.map((F) => A(F)) : Array.from(S, ze), q = p(e.key, j, N);
      q >= 0 && V(t[q])?.focus();
    }
  }
  const Se = d !== null && !u, se = (e, n) => ({
    className: e.className,
    "data-primary": n === 0 || void 0,
    "data-sorted": w?.key === e.key || void 0,
    "data-numeric": e.numeric || void 0
  });
  return /* @__PURE__ */ o(
    "div",
    {
      className: ce(i.wrapper, U),
      "data-slot": "data-table",
      "aria-busy": I || void 0,
      "data-busy": I && !u || void 0,
      children: /* @__PURE__ */ o(Y.div, { layoutScroll: !0, className: i.scroller, children: /* @__PURE__ */ k(
        "table",
        {
          ref: K,
          role: "grid",
          "aria-label": te,
          "aria-multiselectable": d ? !0 : void 0,
          className: i.table,
          "data-selectable": d ? "" : void 0,
          "data-actions": g ? "" : void 0,
          onKeyDown: we,
          children: [
            /* @__PURE__ */ o("thead", { role: "rowgroup", children: /* @__PURE__ */ k("tr", { role: "row", children: [
              d ? /* @__PURE__ */ o(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className: i.selectCell,
                  children: Se ? /* @__PURE__ */ o(
                    Z,
                    {
                      size: "sm",
                      checked: oe,
                      indeterminate: Q > 0 && !oe,
                      "aria-label": "Select all rows",
                      disabled: !H.length,
                      onCheckedChange: () => ne(!oe)
                    }
                  ) : null
                }
              ) : null,
              f.map((e, n) => {
                const s = w?.key === e.key, c = !!(e.sortValue || e.sortable);
                return /* @__PURE__ */ o(
                  "th",
                  {
                    scope: "col",
                    role: "columnheader",
                    ...se(e, n),
                    "data-sortable": c || void 0,
                    "aria-sort": c ? s ? w.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                    children: c ? /* @__PURE__ */ o(
                      "button",
                      {
                        className: i.sortButton,
                        type: "button",
                        onClick: () => ke(e),
                        children: /* @__PURE__ */ k("span", { className: i.sortInner, children: [
                          /* @__PURE__ */ o("span", { children: e.header }),
                          /* @__PURE__ */ o(
                            ye,
                            {
                              active: s,
                              descending: s && w.direction === "desc"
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
                  const n = e.target.closest("tbody tr[data-key]");
                  n && P(n.getAttribute("data-key"));
                },
                children: u ? Array.from({ length: h }, (e, n) => /* @__PURE__ */ k("tr", { role: "row", "data-skeleton": "", children: [
                  d ? /* @__PURE__ */ o("td", { role: "gridcell", className: i.selectCell }) : null,
                  f.map((s, c) => /* @__PURE__ */ o(
                    "td",
                    {
                      role: "gridcell",
                      ...se(s, c),
                      children: /* @__PURE__ */ o("span", { className: i.skeletonBar, "aria-hidden": "true" })
                    },
                    s.key
                  ))
                ] }, n)) : a.map((e, n) => {
                  const s = t[n], c = v.has(s), _ = c && d.keys.has(s), N = `${re}-${n}`;
                  return /* @__PURE__ */ k(
                    Y.tr,
                    {
                      layout: $ ? !1 : "position",
                      layoutDependency: n,
                      transition: fe.spring.smooth,
                      role: "row",
                      "data-key": s,
                      tabIndex: s === z ? 0 : -1,
                      "aria-labelledby": N,
                      "aria-selected": c ? _ : void 0,
                      "data-selected": _ || void 0,
                      onClick: (m) => be(m, e, s),
                      onMouseDown: (m) => {
                        d && m.shiftKey && m.preventDefault();
                      },
                      children: [
                        d ? /* @__PURE__ */ o("td", { role: "gridcell", className: i.selectCell, children: /* @__PURE__ */ o(
                          Z,
                          {
                            size: "sm",
                            checked: _,
                            tabIndex: -1,
                            disabled: !c,
                            id: `${N}-select`,
                            "aria-label": "Select",
                            "aria-labelledby": `${N}-select ${N}`,
                            onClick: (m) => {
                              X(s, m.shiftKey), V(s)?.focus({ preventScroll: !0 });
                            }
                          }
                        ) }) : null,
                        f.map((m, S) => /* @__PURE__ */ o(
                          "td",
                          {
                            id: m.key === C ? N : void 0,
                            role: m.key === C ? "rowheader" : "gridcell",
                            ...se(m, S),
                            children: m.cell(e)
                          },
                          m.key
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
  lt as DataTable,
  at as SortableDataTable,
  at as default
};
