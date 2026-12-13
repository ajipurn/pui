import "./sortable-data-table.css";
import "./pui-foundation.css";
import { jsx as n, Fragment as ot, jsxs as k } from "react/jsx-runtime";
import { u as st } from "./chunks/use-typeahead-16U8VKkU.js";
import { isComposing as at, isRTL as ge, isTypeaheadKey as it, labelOf as lt } from "@ui-sdk/core";
import { motion as le } from "motion/react";
import { m as Be } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Ie } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useId as ct, useRef as _e, useState as M, useLayoutEffect as dt } from "react";
import { ChevronsUpDown as ut, ArrowDown as ht, ArrowUp as ft } from "lucide-react";
import { Button as yt } from "./button.js";
import { Checkbox as ce } from "./checkbox.js";
import { u as Ke } from "./chunks/use-controllable-DzgEVa4i.js";
import { a as pt } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
/* empty css                               */
const mt = "_wrapper_3u855_1", kt = "_scroller_3u855_15", bt = "_table_3u855_16", gt = "_selectCell_3u855_37", wt = "_selectCol_3u855_38", St = "_sortInner_3u855_63", _t = "_sortLabel_3u855_63", Ct = "_headLabel_3u855_63", vt = "_resizer_3u855_83", Nt = "_srOnly_3u855_110", xt = "_sortButton_3u855_112", Dt = "_arrow_3u855_129", Lt = "_summary_3u855_142", Ot = "_emptyState_3u855_152", Et = "_skeletonBar_3u855_155", l = {
  wrapper: mt,
  scroller: kt,
  table: bt,
  selectCell: gt,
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
  return /* @__PURE__ */ n(a ? d ? ht : ft : ut, { "aria-hidden": !0, size: "1.1em", className: l.arrow });
}
function At(a) {
  return a == null || a instanceof Date || typeof a == "boolean" || typeof a == "number" ? a : String(a);
}
function Xt({
  rows: a,
  columns: d,
  rowKey: E,
  caption: j = "Data table",
  emptyMessage: A = "No rows to show",
  defaultSort: $,
  onSortChange: b,
  selectable: g,
  selectedKeys: O,
  defaultSelectedKeys: R = [],
  onSelectionChange: V,
  itemName: F = { one: "row", other: "rows" },
  className: ee
}) {
  const de = Ie(), [_, ue] = M($), [he, fe] = Ke(O, R, V), G = _e(void 0), T = _ ? $e(a, (s) => At(s[_.key]), _.direction) : a, w = T.map((s) => typeof E == "function" ? E(s) : String(s[E])), B = new Set(he), C = w.filter((s) => B.has(s)).length, v = C > 0 && C === T.length, te = d.map((s) => ({
    ...s,
    numeric: s.numeric ?? (a.length > 0 && a.every((i) => typeof i[s.key] == "number"))
  }));
  function U(s, i) {
    const u = new Set(B);
    for (const S of s)
      i ? u.add(S) : u.delete(S);
    fe([...u]);
  }
  function re(s, i) {
    const u = w[s], S = G.current == null ? -1 : w.indexOf(G.current), N = i && S !== -1 ? w.slice(Math.min(S, s), Math.max(S, s) + 1) : [u];
    G.current = u, U(N, !B.has(u));
  }
  function X(s) {
    const i = { key: s, direction: _?.key === s && _.direction === "asc" ? "desc" : "asc" };
    ue(i), b?.(i);
  }
  return /* @__PURE__ */ k("div", { className: Ce(l.wrapper, ee), "data-slot": "sortable-table", children: [
    /* @__PURE__ */ n(le.div, { layoutScroll: !0, className: l.scroller, children: /* @__PURE__ */ k("table", { "aria-label": j, className: l.table, "data-selectable": g || void 0, children: [
      /* @__PURE__ */ k("colgroup", { children: [
        g && /* @__PURE__ */ n("col", { className: l.selectCol }),
        d.map(({ key: s, width: i }) => /* @__PURE__ */ n("col", { style: { width: i } }, s))
      ] }),
      /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ k("tr", { children: [
        g && /* @__PURE__ */ n("th", { scope: "col", className: l.selectCell, children: /* @__PURE__ */ n(
          ce,
          {
            size: "sm",
            checked: v,
            indeterminate: !!C && !v,
            disabled: !w.length,
            "aria-label": "Select all rows",
            onCheckedChange: (s) => U(w, s)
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
              children: S ? /* @__PURE__ */ n("button", { type: "button", className: l.sortButton, onClick: () => X(s), children: /* @__PURE__ */ k("span", { className: l.sortInner, children: [
                i,
                /* @__PURE__ */ n(Me, { active: N, descending: W })
              ] }) }) : i
            },
            s
          );
        })
      ] }) }),
      /* @__PURE__ */ k("tbody", { children: [
        T.map((s, i) => /* @__PURE__ */ k(
          le.tr,
          {
            layout: de ? !1 : "position",
            layoutDependency: i,
            transition: Be.spring.smooth,
            "data-selected": g && B.has(w[i]) || void 0,
            onClick: (u) => {
              g && !u.target.closest(We) && re(i, u.shiftKey);
            },
            children: [
              g && /* @__PURE__ */ n("td", { className: l.selectCell, children: /* @__PURE__ */ n(
                ce,
                {
                  size: "sm",
                  checked: B.has(w[i]),
                  "aria-label": "Select " + String(s[d[0]?.key] ?? w[i]),
                  onClick: (u) => re(i, u.shiftKey)
                }
              ) }),
              te.map(({ key: u, numeric: S, render: N }, W) => /* @__PURE__ */ n("td", { "data-primary": W === 0 || void 0, "data-numeric": S || void 0, children: N ? N(s[u], s) : String(s[u] ?? "") }, u))
            ]
          },
          w[i]
        )),
        !T.length && /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n("td", { colSpan: d.length + +!!g, children: A }) })
      ] })
    ] }) }),
    g && /* @__PURE__ */ k("div", { className: l.summary, children: [
      /* @__PURE__ */ k("span", { role: "status", children: [
        C,
        " of ",
        w.length,
        " ",
        w.length === 1 ? F.one : F.other,
        " selected"
      ] }),
      /* @__PURE__ */ n(yt, { size: "xs", variant: "ghost", disabled: !C, onClick: () => U(w, !1), children: "Clear selection" })
    ] })
  ] });
}
const Re = (a) => a == null || a === "" || typeof a == "number" && Number.isNaN(a) || a instanceof Date && Number.isNaN(a.getTime());
function $e(a, d, E) {
  const j = E === "asc" ? 1 : -1, A = a.map((b, g) => ({ row: b, index: g, value: d(b) }));
  return [...A.filter((b) => !Re(b.value)).sort((b, g) => {
    const O = b.value, R = g.value, V = typeof O == "string" || typeof R == "string" ? zt.compare(String(O), String(R)) : Number(O) - Number(R);
    return j * V || b.index - g.index;
  }), ...A.filter((b) => Re(b.value))].map(
    (b) => b.row
  );
}
const We = "a, button, input, label, select, textarea, [role='button'], [role='link'], [contenteditable='true']", Rt = "input:not([type='checkbox']), select, textarea, [contenteditable='true']", Tt = (a) => String(a.id), Bt = {}, we = 64, Te = 16, Se = (a) => typeof a.header == "string" ? a.header : a.key, Ce = (...a) => a.filter(Boolean).join(" ") || void 0;
function Jt(a) {
  const {
    columns: d,
    rows: E,
    rowKey: j = Tt,
    rowLabel: A,
    loading: $ = !1,
    skeletonRows: b = 5,
    empty: g,
    sort: O,
    defaultSort: R = null,
    onSortChange: V,
    selectedKeys: F,
    onSelectionChange: ee,
    canSelect: de,
    onRowAction: _,
    resizable: ue = !1,
    columnWidths: he,
    defaultColumnWidths: fe = Bt,
    onColumnWidthsChange: G,
    className: T,
    "aria-label": w
  } = a, B = ct(), C = _e(null), v = _e(null), te = st(!0, 700), [U, re] = M(R), [X, s] = M(null), [i, u] = Ke(
    he,
    fe,
    G
  ), [S, N] = M(null), [W, ve] = M(""), [Ne, Pe] = M({}), [He, qe] = M(!1), J = d.some((e) => e.pinned);
  dt(() => {
    const e = C.current;
    if (!J || !e) return;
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
  const je = Ie(), x = O !== void 0 ? O : U, xe = x ? d.find((e) => e.key === x.key) : void 0, De = E ?? [], I = x && xe?.sortValue ? $e(De, xe.sortValue, x.direction) : De, p = I.map(j), ne = $ && I.length === 0, Le = (d.find((e) => e.rowHeader) ?? d[0])?.key, ye = X !== null && p.includes(X) ? X : p[0], h = F && ee ? { keys: F, change: ee } : null, P = new Set(
    h ? p.filter((e, t) => de?.(I[t]) ?? !0) : []
  ), Z = p.filter((e) => P.has(e)), oe = h ? Z.filter((e) => h.keys.has(e)).length : 0, pe = Z.length > 0 && oe === Z.length;
  if (!ne && I.length === 0)
    return /* @__PURE__ */ n(ot, { children: g ?? /* @__PURE__ */ n("div", { className: Ce(l.wrapper, T), children: /* @__PURE__ */ n("p", { className: l.emptyState, children: "No rows to show" }) }) });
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
  function Ue(e, t) {
    if (e.button !== 0) return;
    e.preventDefault(), e.stopPropagation();
    const r = e.currentTarget, o = i, y = H ? { ...i } : Ee(), c = y[t.key] ?? 0, f = e.clientX, q = ge(r) ? -1 : 1, m = t.minWidth ?? we;
    r.setPointerCapture(e.pointerId), N(t.key);
    const D = (K) => u({ ...y, [t.key]: Math.max(m, Math.round(c + q * (K.clientX - f))) }), L = (K) => {
      r.removeEventListener("pointermove", D), r.removeEventListener("pointerup", z), r.removeEventListener("pointercancel", Y), window.removeEventListener("keydown", Ae, !0), window.removeEventListener("blur", Y), K && u(o), N(null);
    }, z = () => L(!1), Y = () => L(!0), Ae = (K) => {
      K.key === "Escape" && (K.preventDefault(), K.stopPropagation(), Y());
    };
    r.addEventListener("pointermove", D), r.addEventListener("pointerup", z), r.addEventListener("pointercancel", Y), window.addEventListener("keydown", Ae, !0), window.addEventListener("blur", Y);
  }
  function Xe(e) {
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
  function me(e) {
    ae(Z, e), v.current = null;
  }
  function Je(e, t) {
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
      e.preventDefault(), e.stopPropagation(), me(!1);
      return;
    }
    if (h && r && !e.altKey && e.key.toLowerCase() === "a") {
      e.preventDefault(), me(!0);
      return;
    }
    const o = t.closest("thead th[data-column]");
    if (o && e.altKey && !r && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const m = d.find((L) => L.key === o.dataset.column);
      if (!m || !se(m)) return;
      e.preventDefault();
      const D = e.key === "ArrowRight" !== ge(e.currentTarget);
      Ge(m, D ? Te : -Te);
      return;
    }
    if (r || e.altKey) return;
    const y = t.closest("tbody tr[data-key]");
    if (!y) {
      const m = Oe(), D = m.indexOf(t);
      if (D < 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault(), ye !== void 0 && Q(ye)?.focus();
        return;
      }
      const L = ge(e.currentTarget) ? -1 : 1, z = {
        ArrowRight: D + L,
        ArrowLeft: D - L,
        Home: 0,
        End: m.length - 1
      }[e.key];
      if (z === void 0 || !m[z]) return;
      e.preventDefault(), m[z].focus();
      return;
    }
    const c = y.dataset.key ?? "", f = p.indexOf(c);
    if (f < 0) return;
    const q = t === y;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const m = f + (e.key === "ArrowDown" ? 1 : -1);
      if (m < 0) {
        e.shiftKey || Oe()[0]?.focus();
        return;
      }
      if (m >= p.length) return;
      e.shiftKey && Je(c, p[m]), Q(p[m])?.focus();
    } else if (e.key === "Home" || e.key === "End")
      e.preventDefault(), Q(p[e.key === "Home" ? 0 : p.length - 1])?.focus();
    else if (e.key === "Enter" && q)
      e.preventDefault(), _ ? _(I[f]) : ie(c, e.shiftKey);
    else if (e.key === " " && q && P.has(c))
      e.preventDefault(), ie(c, e.shiftKey);
    else if (it(e.nativeEvent) && e.key !== " ") {
      const m = e.currentTarget.querySelectorAll("tbody tr[data-key]"), D = A ? I.map((z) => A(z)) : Array.from(m, lt), L = te(e.key, D, f);
      L >= 0 && Q(p[L])?.focus();
    }
  }
  const Ye = h !== null && !ne, et = [...d].reverse().find((e) => e.pinned)?.key, tt = (e) => Ne[e] === void 0 ? void 0 : { insetInlineStart: Ne[e] }, ke = (e, t) => ({
    className: e.className,
    "data-primary": t === 0 || void 0,
    "data-sorted": x?.key === e.key || void 0,
    "data-numeric": e.numeric || void 0,
    "data-pinned": e.pinned || void 0,
    "data-pin-edge": e.key === et || void 0,
    style: e.pinned ? tt(e.key) : void 0
  }), be = (e) => i[e.key] ?? e.width, rt = d.reduce((e, t) => e + (be(t) ?? t.minWidth ?? we), 0), nt = H ? { tableLayout: "fixed", width: `max(100%, calc(${h ? "var(--pui-control-height-lg) + " : ""}${rt}px))` } : void 0;
  return /* @__PURE__ */ k(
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
            onScroll: J ? (e) => qe(e.currentTarget.scrollLeft !== 0) : void 0,
            children: /* @__PURE__ */ k(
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
                  /* @__PURE__ */ k("colgroup", { children: [
                    h ? /* @__PURE__ */ n("col", { className: l.selectCol }) : null,
                    d.map((e, t) => /* @__PURE__ */ n("col", { style: H && t < d.length - 1 && be(e) ? { width: be(e) } : void 0 }, e.key))
                  ] }),
                  /* @__PURE__ */ n("thead", { role: "rowgroup", children: /* @__PURE__ */ k("tr", { role: "row", children: [
                    h ? /* @__PURE__ */ n(
                      "th",
                      {
                        scope: "col",
                        role: "columnheader",
                        className: l.selectCell,
                        "data-pinned": J || void 0,
                        children: Ye ? /* @__PURE__ */ n(
                          ce,
                          {
                            size: "sm",
                            checked: pe,
                            indeterminate: oe > 0 && !pe,
                            "aria-label": "Select all rows",
                            disabled: !Z.length,
                            onCheckedChange: () => me(!pe)
                          }
                        ) : null
                      }
                    ) : null,
                    d.map((e, t) => {
                      const r = x?.key === e.key, o = !!(e.sortValue || e.sortable), y = ke(e, t);
                      return /* @__PURE__ */ k(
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
                                children: /* @__PURE__ */ k("span", { className: l.sortInner, children: [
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
                                onPointerDown: (c) => Ue(c, e),
                                onDoubleClick: () => Xe(e)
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
                      children: ne ? Array.from({ length: b }, (e, t) => /* @__PURE__ */ k("tr", { role: "row", "data-skeleton": "", children: [
                        h ? /* @__PURE__ */ n("td", { role: "gridcell", className: l.selectCell, "data-pinned": J || void 0 }) : null,
                        d.map((r, o) => /* @__PURE__ */ n(
                          "td",
                          {
                            role: "gridcell",
                            ...ke(r, o),
                            children: /* @__PURE__ */ n("span", { className: l.skeletonBar, "aria-hidden": "true" })
                          },
                          r.key
                        ))
                      ] }, t)) : I.map((e, t) => {
                        const r = p[t], o = P.has(r), y = o && h.keys.has(r), c = `${B}-${t}`;
                        return /* @__PURE__ */ k(
                          le.tr,
                          {
                            layout: je ? !1 : "position",
                            layoutDependency: t,
                            transition: Be.spring.smooth,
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
                              h ? /* @__PURE__ */ n("td", { role: "gridcell", className: l.selectCell, "data-pinned": J || void 0, children: /* @__PURE__ */ n(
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
                                  ...ke(f, q),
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
  Jt as DataTable,
  Xt as SortableDataTable,
  Xt as default
};
