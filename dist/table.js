import "./table.css";
import "./pui-foundation.css";
import { jsxs as o, jsx as e, Fragment as T } from "react/jsx-runtime";
import { useState as K, useMemo as W, useRef as H } from "react";
import { Menu as s } from "@base-ui/react/menu";
import { X as j, Upload as X, Download as $, ArrowUp as te, ListFilter as fe, ArrowUpDown as be, ArrowDown as _e, EyeOff as ye, Eye as J, EllipsisVertical as ge, RotateCcw as Ce, Check as Ne } from "lucide-react";
import { IconButton as z, Button as q } from "./button.js";
import { Checkbox as Q } from "./checkbox.js";
/* empty css                               */
function Y(t, r, a) {
  return {
    sort: r ?? null,
    filter: a ?? {},
    hidden: new Set(t.filter((n) => n.hidden).map((n) => n.id)),
    density: "compact"
  };
}
function F(t, r) {
  const a = t.value(r);
  return t.format ? t.format(a) : String(a);
}
const ve = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function re(t, r) {
  return typeof t == "number" && typeof r == "number" ? t - r : ve.compare(String(t), String(r));
}
function ke(t, r) {
  const a = /* @__PURE__ */ new Map();
  for (const n of r) {
    const d = t.value(n), p = String(d), c = a.get(p);
    c ? c.count += 1 : a.set(p, { key: p, value: d, label: t.format ? t.format(d) : p, count: 1 });
  }
  return [...a.values()].sort((n, d) => re(n.value, d.value)).map(({ key: n, label: d, count: p }) => ({ key: n, label: d, count: p }));
}
function ne(t) {
  return Object.values(t).filter((r) => r.length > 0).length;
}
function Z(t, r, a, n) {
  const d = r.filter((h) => (a[h.id]?.length ?? 0) > 0), p = t.filter((h) => d.every((b) => a[b.id].includes(String(b.value(h))))), c = n && r.find((h) => h.id === n.columnId);
  if (!c) return p;
  const f = n.direction === "asc" ? 1 : -1;
  return p.map((h, b) => ({ row: h, index: b, key: c.value(h) })).sort((h, b) => re(h.key, b.key) * f || h.index - b.index).map(({ row: h }) => h);
}
function Se(t, r) {
  return t?.columnId !== r ? { columnId: r, direction: "asc" } : t.direction === "asc" ? { columnId: r, direction: "desc" } : null;
}
function qe(t) {
  return /[",\r\n]|^\s|\s$/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
function xe(t, r) {
  return [t.map((n) => n.header), ...r.map((n) => t.map((d) => F(d, n)))].map((n) => n.map(qe).join(",")).join(`\r
`) + `\r
`;
}
function qt(t) {
  const r = [];
  let a = [], n = "", d = !1;
  for (let p = 0; p < t.length; p++) {
    const c = t[p];
    d ? c !== '"' ? n += c : t[p + 1] === '"' ? (n += '"', p++) : d = !1 : c === '"' ? d = !0 : c === "," ? (a.push(n), n = "") : c === `
` || c === "\r" ? (c === "\r" && t[p + 1] === `
` && p++, a.push(n), (a.length > 1 || a[0] !== "") && r.push(a), a = [], n = "") : n += c;
  }
  return a.push(n), (a.length > 1 || a[0] !== "") && r.push(a), r;
}
const we = "_root_srtqy_3", Ie = "_menu_srtqy_31", Te = "_srOnly_srtqy_54", Re = "_toolbar_srtqy_69", Le = "_group_srtqy_79", Me = "_end_srtqy_87", Ee = "_glyph_srtqy_98", Ge = "_selection_srtqy_102", Oe = "_clear_srtqy_121", Ve = "_result_srtqy_138", $e = "_count_srtqy_147", Fe = "_collapsible_srtqy_164", je = "_label_srtqy_169", ze = "_scroller_srtqy_194", Be = "_table_srtqy_206", Pe = "_emptyCell_srtqy_261", Ue = "_selectCell_srtqy_272", Ae = "_check_srtqy_278", De = "_sortButton_srtqy_283", Ke = "_sortIcon_srtqy_316", We = "_soft_srtqy_348", He = "_muted_srtqy_352", Xe = "_empty_srtqy_261", Je = "_inline_srtqy_377", Qe = "_bars_srtqy_384", Ye = "_bar_srtqy_384", Ze = "_tile_srtqy_407", et = "_urgent_srtqy_408", tt = "_avatar_srtqy_439", rt = "_positioner_srtqy_457", nt = "_groupLabel_srtqy_504", it = "_item_srtqy_511", lt = "_itemIcon_srtqy_543", at = "_itemTrail_srtqy_555", st = "_itemCheck_srtqy_561", ot = "_itemText_srtqy_565", ct = "_itemCount_srtqy_570", dt = "_separator_srtqy_576", i = {
  root: we,
  menu: Ie,
  srOnly: Te,
  toolbar: Re,
  group: Le,
  end: Me,
  glyph: Ee,
  selection: Ge,
  clear: Oe,
  result: Ve,
  count: $e,
  collapsible: Fe,
  label: je,
  scroller: ze,
  table: Be,
  emptyCell: Pe,
  selectCell: Ue,
  check: Ae,
  sortButton: De,
  sortIcon: Ke,
  soft: We,
  muted: He,
  empty: Xe,
  inline: Je,
  bars: Qe,
  bar: Ye,
  tile: Ze,
  urgent: et,
  avatar: tt,
  positioner: rt,
  groupLabel: nt,
  item: it,
  itemIcon: lt,
  itemTrail: at,
  itemCheck: st,
  itemText: ot,
  itemCount: ct,
  separator: dt
};
function xt({
  rows: t,
  columns: r,
  caption: a,
  selectedIds: n,
  defaultSelectedIds: d,
  onSelectionChange: p,
  defaultSort: c,
  onSortChange: f,
  defaultFilter: h,
  onFilterChange: b,
  bulkActions: L,
  actions: ie,
  exportName: le = "table",
  onImport: v,
  emptyMessage: ae
}) {
  const [_, se] = K(() => Y(r, c, h)), [oe, ce] = K(d ?? []), B = n ?? oe, k = W(() => new Set(B), [B]), M = H(null), P = H(null), S = r.filter((l) => !_.hidden.has(l.id)), y = W(() => Z(t, r, _.filter, _.sort), [t, r, _.filter, _.sort]), g = t.filter((l) => k.has(l.id)), U = y.filter((l) => k.has(l.id)).length, E = U === 0 ? !1 : U === y.length ? !0 : "mixed", de = ne(_.filter);
  function N(l) {
    const u = { ..._, ...l };
    se(u), u.sort !== _.sort && f?.(u.sort), u.filter !== _.filter && b?.(u.filter);
  }
  function G(l) {
    const u = t.filter((m) => l.has(m.id)).map((m) => m.id);
    n === void 0 && ce(u), p?.(u);
  }
  function he(l, u) {
    const m = !k.has(l.id), O = new Set(k), V = M.current === null ? -1 : y.findIndex((I) => I.id === M.current), D = y.indexOf(l), me = u.shiftKey && V !== -1 ? y.slice(Math.min(V, D), Math.max(V, D) + 1) : [l];
    for (const I of me)
      m ? O.add(I.id) : O.delete(I.id);
    M.current = l.id, G(O);
  }
  function ue() {
    const l = new Set(k);
    for (const u of y)
      E === !0 ? l.delete(u.id) : l.add(u.id);
    G(l);
  }
  function A(l) {
    const u = URL.createObjectURL(new Blob([xe(S, l)], { type: "text/csv;charset=utf-8" })), m = document.createElement("a");
    m.href = u, m.download = `${le}.csv`, document.body.append(m), m.click(), m.remove(), setTimeout(() => URL.revokeObjectURL(u));
  }
  function pe(l) {
    const u = r.find((m) => typeof m.value(l) == "string");
    return u ? F(u, l) : l.id;
  }
  return /* @__PURE__ */ o("div", { className: i.root, "data-density": _.density, children: [
    /* @__PURE__ */ o("div", { className: i.toolbar, children: [
      /* @__PURE__ */ o("div", { className: i.group, children: [
        /* @__PURE__ */ o("span", { className: i.selection, "data-empty": g.length === 0 || void 0, children: [
          /* @__PURE__ */ o("span", { "aria-live": "polite", "aria-atomic": "true", children: [
            g.length,
            " selected"
          ] }),
          g.length > 0 && /* @__PURE__ */ e(
            z,
            {
              type: "button",
              variant: "ghost",
              size: "xs",
              className: i.clear,
              "aria-label": "Clear selection",
              title: "Clear selection",
              onClick: () => G(/* @__PURE__ */ new Set()),
              children: /* @__PURE__ */ e(j, { "aria-hidden": "true" })
            }
          )
        ] }),
        L?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: g, disabled: g.length === 0, collapsible: !0 }, l.label)),
        r.some((l) => l.filterable) && /* @__PURE__ */ e(pt, { rows: t, columns: r, filter: _.filter, onChange: (l) => N({ filter: l }) }),
        S.some((l) => l.sortable !== !1) && /* @__PURE__ */ e(mt, { columns: S, sort: _.sort, onChange: (l) => N({ sort: l }) }),
        /* @__PURE__ */ o("span", { className: i.result, "aria-live": "polite", "aria-atomic": "true", children: [
          y.length,
          " ",
          y.length === 1 ? "result" : "results"
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: `${i.group} ${i.end}`, children: [
        ie?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: g }, l.label)),
        /* @__PURE__ */ o(s.Root, { children: [
          /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(q, { variant: "secondary", size: "sm", className: i.collapsible, title: v ? "Import / Export" : "Export" }), children: /* @__PURE__ */ e(R, { icon: v ? /* @__PURE__ */ e(X, {}) : /* @__PURE__ */ e($, {}), label: v ? "Import / Export" : "Export" }) }),
          /* @__PURE__ */ o(x, { label: "Import and export", align: "end", children: [
            /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e($, {}), onClick: () => A(y), children: "Export CSV" }),
            g.length > 0 && /* @__PURE__ */ o(C, { icon: /* @__PURE__ */ e($, {}), onClick: () => A(Z(g, r, {}, _.sort)), children: [
              "Export ",
              g.length,
              " selected"
            ] }),
            v && /* @__PURE__ */ o(T, { children: [
              /* @__PURE__ */ e(s.Separator, { className: i.separator }),
              /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(X, {}), onClick: () => P.current?.click(), children: "Import CSV…" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e(ft, { columns: r, hidden: _.hidden, onChange: (l) => N({ hidden: l }) }),
        /* @__PURE__ */ e(
          _t,
          {
            density: _.density,
            onDensityChange: (l) => N({ density: l }),
            onReset: () => N(Y(r, c, h))
          }
        )
      ] }),
      v && /* @__PURE__ */ e(
        "input",
        {
          ref: P,
          type: "file",
          accept: ".csv,text/csv",
          hidden: !0,
          onChange: (l) => {
            const u = l.currentTarget.files?.[0];
            l.currentTarget.value = "", u && v(u);
          }
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: i.scroller, children: /* @__PURE__ */ o("table", { className: i.table, children: [
      /* @__PURE__ */ e("caption", { className: i.srOnly, children: a }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ o("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "col", className: i.selectCell, children: /* @__PURE__ */ e(
          Q,
          {
            className: i.check,
            "aria-label": "Select all rows",
            checked: E === !0,
            indeterminate: E === "mixed",
            disabled: y.length === 0,
            onCheckedChange: ue
          }
        ) }),
        S.map((l) => {
          const u = _.sort?.columnId === l.id ? _.sort.direction : null, m = l.sortable !== !1;
          return /* @__PURE__ */ e(
            "th",
            {
              scope: "col",
              style: { width: l.width, minWidth: l.minWidth },
              "data-align": l.align,
              "data-sortable": m || void 0,
              "aria-sort": m && u ? u === "asc" ? "ascending" : "descending" : void 0,
              children: m ? /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: i.sortButton,
                  "data-sorted": u ?? void 0,
                  onClick: () => N({ sort: Se(_.sort, l.id) }),
                  children: [
                    l.header,
                    /* @__PURE__ */ e(te, { className: i.sortIcon, "aria-hidden": "true" })
                  ]
                }
              ) : l.header
            },
            l.id
          );
        })
      ] }) }),
      /* @__PURE__ */ o("tbody", { children: [
        y.map((l) => {
          const u = k.has(l.id);
          return /* @__PURE__ */ o("tr", { "data-selected": u || void 0, children: [
            /* @__PURE__ */ e("td", { className: i.selectCell, children: /* @__PURE__ */ e(
              Q,
              {
                className: i.check,
                "aria-label": `Select ${pe(l)}`,
                checked: u,
                onClick: (m) => he(l, m)
              }
            ) }),
            S.map((m) => /* @__PURE__ */ e("td", { className: m.emphasis && i[m.emphasis], "data-align": m.align, children: m.cell ? m.cell(l) : F(m, l) }, m.id))
          ] }, l.id);
        }),
        y.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: i.emptyCell, colSpan: S.length + 1, children: /* @__PURE__ */ o("div", { className: i.empty, children: [
          ae ?? (t.length === 0 ? "No rows yet." : "No rows match these filters."),
          de > 0 && /* @__PURE__ */ e(q, { type: "button", variant: "secondary", size: "sm", onClick: () => N({ filter: {} }), children: "Clear filters" })
        ] }) }) })
      ] })
    ] }) })
  ] });
}
function wt({ name: t }) {
  return /* @__PURE__ */ o("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.avatar, "aria-hidden": "true", children: ht(t) }),
    t
  ] });
}
function It({ name: t, icon: r, color: a }) {
  return /* @__PURE__ */ o("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.tile, "data-color": a ?? "neutral", "aria-hidden": "true", children: r }),
    /* @__PURE__ */ e("span", { children: t })
  ] });
}
function Tt({ level: t }) {
  return t === "high" ? /* @__PURE__ */ e("span", { role: "img", "aria-label": "High priority", className: i.urgent, children: "!" }) : /* @__PURE__ */ e("span", { role: "img", "aria-label": `Priority ${t} of 4`, className: i.bars, children: [1, 2, 3, 4].map((r) => /* @__PURE__ */ e("span", { className: i.bar, "data-on": r <= t || void 0 }, r)) });
}
function ht(t) {
  return t.split(/\s+/).filter(Boolean).slice(0, 2).map((r) => r[0].toUpperCase()).join("");
}
function R({ icon: t, label: r, count: a }) {
  return /* @__PURE__ */ o(T, { children: [
    t && /* @__PURE__ */ e("span", { className: i.glyph, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.label, children: r }),
    a !== void 0 && a > 0 && /* @__PURE__ */ e("span", { className: i.count, "aria-hidden": "true", children: a })
  ] });
}
function ut(t) {
  return t.primary ? "primary" : t.destructive ? "danger" : "secondary";
}
function ee({
  action: t,
  selected: r,
  disabled: a,
  collapsible: n
}) {
  const d = {
    variant: ut(t),
    size: "sm",
    className: n ? i.collapsible : void 0,
    title: n ? t.label : void 0
  }, p = /* @__PURE__ */ e(R, { icon: t.icon, label: t.label });
  return t.items ? /* @__PURE__ */ o(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { disabled: a, render: /* @__PURE__ */ e(q, { ...d }), children: p }),
    /* @__PURE__ */ e(x, { label: t.label, children: t.items.map((c) => /* @__PURE__ */ e(C, { icon: c.icon, destructive: c.destructive, onClick: () => c.onClick(r), children: c.label }, c.label)) })
  ] }) : /* @__PURE__ */ e(q, { type: "button", ...d, disabled: a, onClick: () => t.onClick?.(r), children: p });
}
function x({ label: t, align: r = "start", children: a }) {
  return /* @__PURE__ */ e(s.Portal, { children: /* @__PURE__ */ e(s.Positioner, { className: i.positioner, side: "bottom", align: r, sideOffset: 6, collisionPadding: 12, children: /* @__PURE__ */ e(s.Popup, { className: i.menu, "aria-label": t, children: a }) }) });
}
function C({
  icon: t,
  destructive: r,
  disabled: a,
  onClick: n,
  children: d
}) {
  return /* @__PURE__ */ o(s.Item, { className: i.item, "data-destructive": r || void 0, disabled: a, onClick: n, children: [
    t && /* @__PURE__ */ e("span", { className: i.itemIcon, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.itemText, children: d })
  ] });
}
function w({ radio: t }) {
  const r = t ? s.RadioItemIndicator : s.CheckboxItemIndicator;
  return /* @__PURE__ */ e("span", { className: i.itemIcon, children: /* @__PURE__ */ e(r, { className: i.itemCheck, render: /* @__PURE__ */ e(Ne, { "aria-hidden": "true" }) }) });
}
function pt({
  rows: t,
  columns: r,
  filter: a,
  onChange: n
}) {
  const d = ne(a);
  function p(c, f, h) {
    const b = (a[c] ?? []).filter((L) => L !== f);
    n({ ...a, [c]: h ? [...b, f] : b });
  }
  return /* @__PURE__ */ o(s.Root, { children: [
    /* @__PURE__ */ e(
      s.Trigger,
      {
        "aria-label": d > 0 ? `Filter, ${d} active` : "Filter",
        render: /* @__PURE__ */ e(q, { variant: "secondary", size: "sm", className: i.collapsible, title: "Filter" }),
        children: /* @__PURE__ */ e(R, { icon: /* @__PURE__ */ e(fe, {}), label: "Filter", count: d })
      }
    ),
    /* @__PURE__ */ o(x, { label: "Filter rows", children: [
      r.filter((c) => c.filterable).map((c, f) => /* @__PURE__ */ o(s.Group, { children: [
        f > 0 && /* @__PURE__ */ e(s.Separator, { className: i.separator }),
        /* @__PURE__ */ e(s.GroupLabel, { className: i.groupLabel, children: c.header }),
        ke(c, t).map((h) => /* @__PURE__ */ o(
          s.CheckboxItem,
          {
            className: i.item,
            "aria-label": `${h.label}, ${h.count} ${h.count === 1 ? "row" : "rows"}`,
            checked: a[c.id]?.includes(h.key) ?? !1,
            onCheckedChange: (b) => p(c.id, h.key, b),
            children: [
              /* @__PURE__ */ e(w, {}),
              /* @__PURE__ */ e("span", { className: i.itemText, children: h.label }),
              /* @__PURE__ */ e("span", { className: i.itemCount, children: h.count })
            ]
          },
          h.key
        ))
      ] }, c.id)),
      d > 0 && /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ e(s.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, {}), onClick: () => n({}), children: "Clear filters" })
      ] })
    ] })
  ] });
}
function mt({
  columns: t,
  sort: r,
  onChange: a
}) {
  return /* @__PURE__ */ o(s.Root, { children: [
    /* @__PURE__ */ e(
      s.Trigger,
      {
        "aria-label": r ? "Sort, 1 active" : "Sort",
        render: /* @__PURE__ */ e(q, { variant: "secondary", size: "sm", className: i.collapsible, title: "Sort" }),
        children: /* @__PURE__ */ e(R, { icon: /* @__PURE__ */ e(be, {}), label: "Sort", count: r ? 1 : 0 })
      }
    ),
    /* @__PURE__ */ o(x, { label: "Sort rows", children: [
      /* @__PURE__ */ o(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: i.groupLabel, children: "Sort by" }),
        /* @__PURE__ */ e(
          s.RadioGroup,
          {
            value: r?.columnId ?? null,
            onValueChange: (n) => a({ columnId: n, direction: r?.direction ?? "asc" }),
            children: t.filter((n) => n.sortable !== !1).map((n) => /* @__PURE__ */ o(s.RadioItem, { value: n.id, className: i.item, children: [
              /* @__PURE__ */ e(w, { radio: !0 }),
              /* @__PURE__ */ e("span", { className: i.itemText, children: n.header })
            ] }, n.id))
          }
        )
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: i.separator }),
      /* @__PURE__ */ o(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: i.groupLabel, children: "Order" }),
        /* @__PURE__ */ e(
          s.RadioGroup,
          {
            value: r?.direction ?? null,
            onValueChange: (n) => r && a({ ...r, direction: n }),
            children: ["asc", "desc"].map((n) => {
              const d = n === "asc" ? te : _e;
              return /* @__PURE__ */ o(s.RadioItem, { value: n, disabled: !r, className: i.item, children: [
                /* @__PURE__ */ e(w, { radio: !0 }),
                /* @__PURE__ */ e("span", { className: i.itemText, children: n === "asc" ? "Ascending" : "Descending" }),
                /* @__PURE__ */ e(d, { className: i.itemTrail, "aria-hidden": "true" })
              ] }, n);
            })
          }
        )
      ] }),
      r && /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ e(s.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, {}), onClick: () => a(null), children: "Clear sort" })
      ] })
    ] })
  ] });
}
function ft({
  columns: t,
  hidden: r,
  onChange: a
}) {
  const n = t.filter((f) => r.has(f.id)).length, d = t.length - n === 1, p = n > 0 ? `Columns, ${n} hidden` : "Columns";
  function c(f, h) {
    const b = new Set(r);
    h ? b.delete(f) : b.add(f), a(b);
  }
  return /* @__PURE__ */ o(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": p, title: p }), children: n > 0 ? /* @__PURE__ */ e(ye, { "aria-hidden": "true" }) : /* @__PURE__ */ e(J, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ o(x, { label: "Columns", align: "end", children: [
      /* @__PURE__ */ o(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: i.groupLabel, children: "Columns" }),
        t.filter((f) => f.hideable !== !1).map((f) => {
          const h = !r.has(f.id);
          return /* @__PURE__ */ o(
            s.CheckboxItem,
            {
              className: i.item,
              checked: h,
              disabled: h && d,
              onCheckedChange: (b) => c(f.id, b),
              children: [
                /* @__PURE__ */ e(w, {}),
                /* @__PURE__ */ e("span", { className: i.itemText, children: f.header })
              ]
            },
            f.id
          );
        })
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(J, {}), disabled: n === 0, onClick: () => a(/* @__PURE__ */ new Set()), children: "Show all columns" })
    ] })
  ] });
}
const bt = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" }
];
function _t({
  density: t,
  onDensityChange: r,
  onReset: a
}) {
  return /* @__PURE__ */ o(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": "More actions", title: "More actions" }), children: /* @__PURE__ */ e(ge, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ o(x, { label: "More actions", align: "end", children: [
      /* @__PURE__ */ o(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: i.groupLabel, children: "Density" }),
        /* @__PURE__ */ e(s.RadioGroup, { value: t, onValueChange: (n) => r(n), children: bt.map(({ value: n, label: d }) => /* @__PURE__ */ o(s.RadioItem, { value: n, className: i.item, children: [
          /* @__PURE__ */ e(w, { radio: !0 }),
          /* @__PURE__ */ e("span", { className: i.itemText, children: d })
        ] }, n)) })
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(Ce, {}), onClick: a, children: "Reset view" })
    ] })
  ] });
}
export {
  xt as Table,
  It as TableEntity,
  wt as TablePerson,
  Tt as TablePriority,
  qt as parseCsv
};
