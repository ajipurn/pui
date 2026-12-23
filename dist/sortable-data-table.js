import "./sortable-data-table.css";
import "./pui-foundation.css";
import { jsx as n, Fragment as ot, jsxs as m } from "react/jsx-runtime";
import { u as st } from "./chunks/use-typeahead-16U8VKkU.js";
import { isComposing as at, isRTL as be, isTypeaheadKey as it, labelOf as lt } from "@ui-sdk/core";
import { motion as le } from "motion/react";
import { m as Ie } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Be } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useId as ct, useRef as _e, useState as M, useLayoutEffect as dt } from "react";
import { IconSelector as ut, IconArrowDown as ht, IconArrowUp as ft } from "@tabler/icons-react";
import { Button as yt } from "./button.js";
import { Checkbox as ce } from "./checkbox.js";
import { u as Ke } from "./chunks/use-controllable-DzgEVa4i.js";
import { a as pt } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
/* empty css                               */
const gt = "_wrapper_ia3gl_1", mt = "_scroller_ia3gl_15", kt = "_table_ia3gl_16", bt = "_selectCell_ia3gl_37", wt = "_selectCol_ia3gl_38", St = "_sortInner_ia3gl_63", _t = "_sortLabel_ia3gl_63", Ct = "_headLabel_ia3gl_63", vt = "_resizer_ia3gl_83", Nt = "_srOnly_ia3gl_110", xt = "_sortButton_ia3gl_112", Dt = "_arrow_ia3gl_129", Lt = "_summary_ia3gl_142", Ot = "_emptyState_ia3gl_152", Et = "_skeletonBar_ia3gl_155", l = {
  wrapper: gt,
  scroller: mt,
  table: kt,
  selectCell: bt,
  selectCol: wt,
  sortInner: St,
  sortLabel: _t,
  headLabel: Ct,
  resizer: vt,
  srOnly: Nt,
  sortButton: xt,
  arrow: Dt,
  summary: Lt,
  emptyState: Ot,
  skeletonBar: Et
}, zt = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function Me({ active: a, descending: d }) {
  return /* @__PURE__ */ n(a ? d ? ht : ft : ut, { "aria-hidden": !0, size: "var(--pui-icon-xs)", className: l.arrow });
}
function At(a) {
  return a == null || a instanceof Date || typeof a == "boolean" || typeof a == "number" ? a : String(a);
}
function Jt({
  rows: a,
  columns: d,
  rowKey: E,
  caption: j = "Data table",
  emptyMessage: A = "No rows to show",
  defaultSort: $,
  onSortChange: k,
  selectable: b,
  selectedKeys: O,
  defaultSelectedKeys: R = [],
  onSelectionChange: V,
  itemName: F = { one: "row", other: "rows" },
  className: ee
}) {
  const de = Be(), [_, ue] = M($), [he, fe] = Ke(O, R, V), G = _e(void 0), T = _ ? $e(a, (s) => At(s[_.key]), _.direction) : a, w = T.map((s) => typeof E == "function" ? E(s) : String(s[E])), I = new Set(he), C = w.filter((s) => I.has(s)).length, v = C > 0 && C === T.length, te = d.map((s) => ({
    ...s,
    numeric: s.numeric ?? (a.length > 0 && a.every((i) => typeof i[s.key] == "number"))
  }));
  function X(s, i) {
    const u = new Set(I);
    for (const S of s)
      i ? u.add(S) : u.delete(S);
    fe([...u]);
  }
  function re(s, i) {
    const u = w[s], S = G.current == null ? -1 : w.indexOf(G.current), N = i && S !== -1 ? w.slice(Math.min(S, s), Math.max(S, s) + 1) : [u];
    G.current = u, X(N, !I.has(u));
  }
  function J(s) {
    const i = { key: s, direction: _?.key === s && _.direction === "asc" ? "desc" : "asc" };
    ue(i), k?.(i);
  }
  return /* @__PURE__ */ m("div", { className: Ce(l.wrapper, ee), "data-slot": "sortable-table", children: [
    /* @__PURE__ */ n(le.div, { layoutScroll: !0, className: l.scroller, children: /* @__PURE__ */ m("table", { "aria-label": j, className: l.table, "data-selectable": b || void 0, children: [
      /* @__PURE__ */ m("colgroup", { children: [
        b && /* @__PURE__ */ n("col", { className: l.selectCol }),
        d.map(({ key: s, width: i }) => /* @__PURE__ */ n("col", { style: { width: i } }, s))
      ] }),
      /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ m("tr", { children: [
        b && /* @__PURE__ */ n("th", { scope: "col", className: l.selectCell, children: /* @__PURE__ */ n(
          ce,
          {
            size: "sm",
            checked: v,
            indeterminate: !!C && !v,
            disabled: !w.length,
            "aria-label": "Select all rows",
            onCheckedChange: (s) => X(w, s)
          }
        ) }),
        te.map(({ key: s, label: i, numeric: u, sortable: S = !0 }) => {
          const N = _?.key === s, W = N && _.direction === "desc";
          return /* @__PURE__ */ n(
            "th",
            {
              scope: "col",
              "data-numeric": u || void 0,
              "data-sortable": S || void 0,
              "aria-sort": N ? W ? "descending" : "ascending" : void 0,
              children: S ? /* @__PURE__ */ n("button", { type: "button", className: l.sortButton, onClick: () => J(s), children: /* @__PURE__ */ m("span", { className: l.sortInner, children: [
                i,
                /* @__PURE__ */ n(Me, { active: N, descending: W })
              ] }) }) : i
            },
            s
          );
        })
      ] }) }),
      /* @__PURE__ */ m("tbody", { children: [
        T.map((s, i) => /* @__PURE__ */ m(
          le.tr,
          {
            layout: de ? !1 : "position",
            layoutDependency: i,
            transition: Ie.spring.smooth,
            "data-selected": b && I.has(w[i]) || void 0,
            onClick: (u) => {
              b && !u.target.closest(We) && re(i, u.shiftKey);
            },
            children: [
              b && /* @__PURE__ */ n("td", { className: l.selectCell, children: /* @__PURE__ */ n(
                ce,
                {
                  size: "sm",
                  checked: I.has(w[i]),
                  "aria-label": "Select " + String(s[d[0]?.key] ?? w[i]),
                  onClick: (u) => re(i, u.shiftKey)
                }
              ) }),
              te.map(({ key: u, numeric: S, render: N }, W) => /* @__PURE__ */ n("td", { "data-primary": W === 0 || void 0, "data-numeric": S || void 0, children: N ? N(s[u], s) : String(s[u] ?? "") }, u))
            ]
          },
          w[i]
        )),
        !T.length && /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n("td", { colSpan: d.length + +!!b, children: A }) })
      ] })
    ] }) }),
    b && /* @__PURE__ */ m("div", { className: l.summary, children: [
      /* @__PURE__ */ m("span", { role: "status", children: [
        C,
        " of ",
        w.length,
        " ",
        w.length === 1 ? F.one : F.other,
        " selected"
      ] }),
      /* @__PURE__ */ n(yt, { size: "xs", variant: "ghost", disabled: !C, onClick: () => X(w, !1), children: "Clear selection" })
    ] })
  ] });
}
const Re = (a) => a == null || a === "" || typeof a == "number" && Number.isNaN(a) || a instanceof Date && Number.isNaN(a.getTime());
function $e(a, d, E) {
  const j = E === "asc" ? 1 : -1, A = a.map((k, b) => ({ row: k, index: b, value: d(k) }));
  return [...A.filter((k) => !Re(k.value)).sort((k, b) => {
    const O = k.value, R = b.value, V = typeof O == "string" || typeof R == "string" ? zt.compare(String(O), String(R)) : Number(O) - Number(R);
    return j * V || k.index - b.index;
  }), ...A.filter((k) => Re(k.value))].map(
    (k) => k.row
  );
}
const We = "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']", Rt = "input:not([type='checkbox']), select, textarea, [contenteditable='true']", Tt = (a) => String(a.id), It = {}, we = 64, Te = 16, Se = (a) => typeof a.header == "string" ? a.header : a.key, Ce = (...a) => a.filter(Boolean).join(" ") || void 0;
function Ut(a) {
  const {
    columns: d,
    rows: E,
    rowKey: j = Tt,
    rowLabel: A,
    loading: $ = !1,
    skeletonRows: k = 5,
    empty: b,
    sort: O,
    defaultSort: R = null,
    onSortChange: V,
    selectedKeys: F,
    onSelectionChange: ee,
    canSelect: de,
    onRowAction: _,
    resizable: ue = !1,
    columnWidths: he,
    defaultColumnWidths: fe = It,
    onColumnWidthsChange: G,
    className: T,
    "aria-label": w
  } = a, I = ct(), C = _e(null), v = _e(null), te = st(!0, 700), [X, re] = M(R), [J, s] = M(null), [i, u] = Ke(
    he,
    fe,
    G
  ), [S, N] = M(null), [W, ve] = M(""), [Ne, Pe] = M({}), [He, qe] = M(!1), U = d.some((e) => e.pinned);
  dt(() => {
    const e = C.current;
    if (!U || !e) return;
    const t = () => {
      const o = {};
      let y = 0;
      for (const c of e.querySelectorAll("thead th")) {
        const f = c.dataset.column;
        f === void 0 ? y += c.getBoundingClientRect().width : c.hasAttribute("data-pinned") && (o[f] = y, y += c.getBoundingClientRect().width);
      }
      Pe((c) => JSON.stringify(c) === JSON.stringify(o) ? c : o);
    };
    t();
    const r = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
    return e.querySelectorAll("thead th").forEach((o) => r?.observe(o)), () => r?.disconnect();
  });
  const je = Be(), x = O !== void 0 ? O : X, xe = x ? d.find((e) => e.key === x.key) : void 0, De = E ?? [], B = x && xe?.sortValue ? $e(De, xe.sortValue, x.direction) : De, p = B.map(j), ne = $ && B.length === 0, Le = (d.find((e) => e.rowHeader) ?? d[0])?.key, ye = J !== null && p.includes(J) ? J : p[0], h = F && ee ? { keys: F, change: ee } : null, P = new Set(
    h ? p.filter((e, t) => de?.(B[t]) ?? !0) : []
  ), Z = p.filter((e) => P.has(e)), oe = h ? Z.filter((e) => h.keys.has(e)).length : 0, pe = Z.length > 0 && oe === Z.length;
  if (!ne && B.length === 0)
    return /* @__PURE__ */ n(ot, { children: b ?? /* @__PURE__ */ n("div", { className: Ce(l.wrapper, T), children: /* @__PURE__ */ n("p", { className: l.emptyState, children: "No rows to show" }) }) });
  const Q = (e) => C.current?.querySelector(
    `tbody tr[data-key="${CSS.escape(e)}"]`
  ), Oe = () => [
    ...C.current?.querySelectorAll(
      "thead button:not(:disabled), thead [data-head-focus]"
    ) ?? []
  ];
  function Ve(e) {
    const t = x?.key === e.key ? { key: e.key, direction: x.direction === "asc" ? "desc" : "asc" } : { key: e.key, direction: e.firstSort ?? "asc" };
    O === void 0 && re(t), V?.(t);
  }
  const H = Object.keys(i).length > 0, se = (e) => e.resizable ?? ue, Fe = (e) => C.current?.querySelector(`thead th[data-column="${CSS.escape(e)}"]`), Ee = () => Object.fromEntries(d.map((e) => [e.key, Math.round(Fe(e.key)?.getBoundingClientRect().width ?? 0)]));
  function Ge(e, t) {
    const r = H ? { ...i } : Ee(), o = Math.max(e.minWidth ?? we, (r[e.key] ?? 0) + t);
    u({ ...r, [e.key]: o }), ve(`${Se(e)} column, ${o} pixels`);
  }
  function Xe(e, t) {
    if (e.button !== 0) return;
    e.preventDefault(), e.stopPropagation();
    const r = e.currentTarget, o = i, y = H ? { ...i } : Ee(), c = y[t.key] ?? 0, f = e.clientX, q = be(r) ? -1 : 1, g = t.minWidth ?? we;
    r.setPointerCapture(e.pointerId), N(t.key);
    const D = (K) => u({ ...y, [t.key]: Math.max(g, Math.round(c + q * (K.clientX - f))) }), L = (K) => {
      r.removeEventListener("pointermove", D), r.removeEventListener("pointerup", z), r.removeEventListener("pointercancel", Y), window.removeEventListener("keydown", Ae, !0), window.removeEventListener("blur", Y), K && u(o), N(null);
    }, z = () => L(!1), Y = () => L(!0), Ae = (K) => {
      K.key === "Escape" && (K.preventDefault(), K.stopPropagation(), Y());
    };
    r.addEventListener("pointermove", D), r.addEventListener("pointerup", z), r.addEventListener("pointercancel", Y), window.addEventListener("keydown", Ae, !0), window.addEventListener("blur", Y);
  }
  function Je(e) {
    const { [e.key]: t, ...r } = i;
    u(r), ve(`${Se(e)} column, natural width`);
  }
  function ae(e, t) {
    if (!h) return;
    const r = new Set(h.keys);
    for (const o of e)
      t ? r.add(o) : r.delete(o);
    h.change(r);
  }
  function ze(e, t) {
    const r = e === null ? -1 : p.indexOf(e), o = p.indexOf(t);
    return (r < 0 || o < 0 ? [t] : p.slice(Math.min(r, o), Math.max(r, o) + 1)).filter((c) => P.has(c));
  }
  function ie(e, t) {
    !h || !P.has(e) || (ae(t ? ze(v.current, e) : [e], !h.keys.has(e)), v.current = e);
  }
  function ge(e) {
    ae(Z, e), v.current = null;
  }
  function Ue(e, t) {
    if (!h) return;
    (v.current === null || !p.includes(v.current)) && (v.current = e);
    const r = p.indexOf(v.current), o = p.indexOf(e);
    o !== r && Math.sign(p.indexOf(t) - o) === Math.sign(r - o) && h.keys.has(e) ? ae([e], !1) : ae(ze(v.current, t), !0);
  }
  function Ze(e, t, r) {
    const o = e.target.closest(We);
    o && e.currentTarget.contains(o) || (e.currentTarget.focus({ preventScroll: !0 }), _ && (!P.has(r) || oe === 0) ? _(t) : ie(r, e.shiftKey));
  }
  function Qe(e) {
    if (at(e)) return;
    const t = e.target;
    if (t.closest(Rt)) return;
    const r = e.metaKey || e.ctrlKey;
    if (h && e.key === "Escape" && oe > 0) {
      e.preventDefault(), e.stopPropagation(), ge(!1);
      return;
    }
    if (h && r && !e.altKey && e.key.toLowerCase() === "a") {
      e.preventDefault(), ge(!0);
      return;
    }
    const o = t.closest("thead th[data-column]");
    if (o && e.altKey && !r && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const g = d.find((L) => L.key === o.dataset.column);
      if (!g || !se(g)) return;
      e.preventDefault();
      const D = e.key === "ArrowRight" !== be(e.currentTarget);
      Ge(g, D ? Te : -Te);
      return;
    }
    if (r || e.altKey) return;
    const y = t.closest("tbody tr[data-key]");
    if (!y) {
      const g = Oe(), D = g.indexOf(t);
      if (D < 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault(), ye !== void 0 && Q(ye)?.focus();
        return;
      }
      const L = be(e.currentTarget) ? -1 : 1, z = {
        ArrowRight: D + L,
        ArrowLeft: D - L,
        Home: 0,
        End: g.length - 1
      }[e.key];
      if (z === void 0 || !g[z]) return;
      e.preventDefault(), g[z].focus();
      return;
    }
    const c = y.dataset.key ?? "", f = p.indexOf(c);
    if (f < 0) return;
    const q = t === y;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const g = f + (e.key === "ArrowDown" ? 1 : -1);
      if (g < 0) {
        e.shiftKey || Oe()[0]?.focus();
        return;
      }
      if (g >= p.length) return;
      e.shiftKey && Ue(c, p[g]), Q(p[g])?.focus();
    } else if (e.key === "Home" || e.key === "End")
      e.preventDefault(), Q(p[e.key === "Home" ? 0 : p.length - 1])?.focus();
    else if (e.key === "Enter" && q)
      e.preventDefault(), _ ? _(B[f]) : ie(c, e.shiftKey);
    else if (e.key === " " && q && P.has(c))
      e.preventDefault(), ie(c, e.shiftKey);
    else if (it(e.nativeEvent) && e.key !== " ") {
      const g = e.currentTarget.querySelectorAll("tbody tr[data-key]"), D = A ? B.map((z) => A(z)) : Array.from(g, lt), L = te(e.key, D, f);
      L >= 0 && Q(p[L])?.focus();
    }
  }
  const Ye = h !== null && !ne, et = [...d].reverse().find((e) => e.pinned)?.key, tt = (e) => Ne[e] === void 0 ? void 0 : { insetInlineStart: Ne[e] }, me = (e, t) => ({
    className: e.className,
    "data-primary": t === 0 || void 0,
    "data-sorted": x?.key === e.key || void 0,
    "data-numeric": e.numeric || void 0,
    "data-pinned": e.pinned || void 0,
    "data-pin-edge": e.key === et || void 0,
    style: e.pinned ? tt(e.key) : void 0
  }), ke = (e) => i[e.key] ?? e.width, rt = d.reduce((e, t) => e + (ke(t) ?? t.minWidth ?? we), 0), nt = H ? { tableLayout: "fixed", width: `max(100%, calc(${h ? "var(--pui-control-height-lg) + " : ""}${rt}px))` } : void 0;
  return /* @__PURE__ */ m(
    "div",
    {
      className: Ce(l.wrapper, T),
      "data-slot": "data-table",
      "aria-busy": $ || void 0,
      "data-busy": $ && !ne || void 0,
      children: [
        /* @__PURE__ */ n(
          le.div,
          {
            ref: pt,
            layoutScroll: !0,
            className: l.scroller,
            "data-scrolled": He || void 0,
            onScroll: U ? (e) => qe(e.currentTarget.scrollLeft !== 0) : void 0,
            children: /* @__PURE__ */ m(
              "table",
              {
                ref: C,
                role: "grid",
                "aria-label": w,
                "aria-multiselectable": h ? !0 : void 0,
                className: l.table,
                "data-selectable": h ? "" : void 0,
                "data-actions": _ ? "" : void 0,
                "data-fixed": H || void 0,
                "data-resizable": d.some(se) || void 0,
                "data-resizing": S ?? void 0,
                style: nt,
                onKeyDown: Qe,
                children: [
                  /* @__PURE__ */ m("colgroup", { children: [
                    h ? /* @__PURE__ */ n("col", { className: l.selectCol }) : null,
                    d.map((e, t) => /* @__PURE__ */ n("col", { style: H && t < d.length - 1 && ke(e) ? { width: ke(e) } : void 0 }, e.key))
                  ] }),
                  /* @__PURE__ */ n("thead", { role: "rowgroup", children: /* @__PURE__ */ m("tr", { role: "row", children: [
                    h ? /* @__PURE__ */ n(
                      "th",
                      {
                        scope: "col",
                        role: "columnheader",
                        className: l.selectCell,
                        "data-pinned": U || void 0,
                        children: Ye ? /* @__PURE__ */ n(
                          ce,
                          {
                            size: "sm",
                            checked: pe,
                            indeterminate: oe > 0 && !pe,
                            "aria-label": "Select all rows",
                            disabled: !Z.length,
                            onCheckedChange: () => ge(!pe)
                          }
                        ) : null
                      }
                    ) : null,
                    d.map((e, t) => {
                      const r = x?.key === e.key, o = !!(e.sortValue || e.sortable), y = me(e, t);
                      return /* @__PURE__ */ m(
                        "th",
                        {
                          scope: "col",
                          role: "columnheader",
                          ...y,
                          style: !H && e.width ? { ...y.style, minWidth: e.width } : y.style,
                          "data-column": e.key,
                          "data-sortable": o || void 0,
                          "aria-sort": o ? r ? x.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
                          children: [
                            o ? /* @__PURE__ */ n(
                              "button",
                              {
                                className: l.sortButton,
                                type: "button",
                                onClick: () => Ve(e),
                                children: /* @__PURE__ */ m("span", { className: l.sortInner, children: [
                                  /* @__PURE__ */ n("span", { className: l.sortLabel, children: e.header }),
                                  /* @__PURE__ */ n(
                                    Me,
                                    {
                                      active: r,
                                      descending: r && x.direction === "desc"
                                    }
                                  )
                                ] })
                              }
                            ) : se(e) ? (
                              // A label the header arrows reach, so Alt+←/→ can resize a column that doesn't sort.
                              /* @__PURE__ */ n("span", { className: l.headLabel, tabIndex: -1, "data-head-focus": "", children: e.header })
                            ) : e.header,
                            se(e) && /* @__PURE__ */ n(
                              "span",
                              {
                                className: l.resizer,
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": `Resize ${Se(e)} column`,
                                "data-active": S === e.key || void 0,
                                onPointerDown: (c) => Xe(c, e),
                                onDoubleClick: () => Je(e)
                              }
                            )
                          ]
                        },
                        e.key
                      );
                    })
                  ] }) }),
                  /* @__PURE__ */ n(
                    "tbody",
                    {
                      role: "rowgroup",
                      onFocus: (e) => {
                        const t = e.target.closest("tbody tr[data-key]");
                        t && s(t.getAttribute("data-key"));
                      },
                      children: ne ? Array.from({ length: k }, (e, t) => /* @__PURE__ */ m("tr", { role: "row", "data-skeleton": "", children: [
                        h ? /* @__PURE__ */ n("td", { role: "gridcell", className: l.selectCell, "data-pinned": U || void 0 }) : null,
                        d.map((r, o) => /* @__PURE__ */ n(
                          "td",
                          {
                            role: "gridcell",
                            ...me(r, o),
                            children: /* @__PURE__ */ n("span", { className: l.skeletonBar, "aria-hidden": "true" })
                          },
                          r.key
                        ))
                      ] }, t)) : B.map((e, t) => {
                        const r = p[t], o = P.has(r), y = o && h.keys.has(r), c = `${I}-${t}`;
                        return /* @__PURE__ */ m(
                          le.tr,
                          {
                            layout: je ? !1 : "position",
                            layoutDependency: t,
                            transition: Ie.spring.smooth,
                            role: "row",
                            "data-key": r,
                            tabIndex: r === ye ? 0 : -1,
                            "aria-labelledby": c,
                            "aria-selected": o ? y : void 0,
                            "data-selected": y || void 0,
                            onClick: (f) => Ze(f, e, r),
                            onMouseDown: (f) => {
                              h && f.shiftKey && f.preventDefault();
                            },
                            children: [
                              h ? /* @__PURE__ */ n("td", { role: "gridcell", className: l.selectCell, "data-pinned": U || void 0, children: /* @__PURE__ */ n(
                                ce,
                                {
                                  size: "sm",
                                  checked: y,
                                  tabIndex: -1,
                                  disabled: !o,
                                  id: `${c}-select`,
                                  "aria-label": "Select",
                                  "aria-labelledby": `${c}-select ${c}`,
                                  onClick: (f) => {
                                    ie(r, f.shiftKey), Q(r)?.focus({ preventScroll: !0 });
                                  }
                                }
                              ) }) : null,
                              d.map((f, q) => /* @__PURE__ */ n(
                                "td",
                                {
                                  id: f.key === Le ? c : void 0,
                                  role: f.key === Le ? "rowheader" : "gridcell",
                                  ...me(f, q),
                                  children: f.cell(e)
                                },
                                f.key
                              ))
                            ]
                          },
                          r
                        );
                      })
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ n("span", { className: l.srOnly, "aria-live": "polite", children: W })
      ]
    }
  );
}
export {
  Ut as DataTable,
  Jt as SortableDataTable,
  Jt as default
};
