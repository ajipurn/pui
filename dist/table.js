import "./table.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as e, Fragment as R } from "react/jsx-runtime";
import { useState as W, useMemo as q, useRef as H } from "react";
import { Menu as s } from "@base-ui/react/menu";
import { X as z, Upload as X, Download as F, ArrowUp as te, ListFilter as be, ArrowUpDown as fe, ArrowDown as _e, EyeOff as ge, Eye as J, EllipsisVertical as Ce, RotateCcw as Ne, Check as ve } from "lucide-react";
import { IconButton as B, Button as x } from "./button.js";
import { Checkbox as Q } from "./checkbox.js";
/* empty css                               */
function Y(t, i, a) {
  return {
    sort: i ?? null,
    filter: a ?? {},
    hidden: new Set(t.filter((n) => n.hidden).map((n) => n.id)),
    density: "compact"
  };
}
function j(t, i) {
  const a = t.value(i);
  return t.format ? t.format(a) : String(a);
}
const ye = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function ie(t, i) {
  return typeof t == "number" && typeof i == "number" ? t - i : ye.compare(String(t), String(i));
}
function ke(t, i) {
  const a = /* @__PURE__ */ new Map();
  for (const n of i) {
    const d = t.value(n), p = String(d), o = a.get(p);
    o ? o.count += 1 : a.set(p, { key: p, value: d, label: t.format ? t.format(d) : p, count: 1 });
  }
  return [...a.values()].sort((n, d) => ie(n.value, d.value)).map(({ key: n, label: d, count: p }) => ({ key: n, label: d, count: p }));
}
function ne(t) {
  return Object.values(t).filter((i) => i.length > 0).length;
}
function Z(t, i, a, n) {
  const d = i.filter((h) => (a[h.id]?.length ?? 0) > 0), p = t.filter((h) => d.every((f) => a[f.id].includes(String(f.value(h))))), o = n && i.find((h) => h.id === n.columnId);
  if (!o) return p;
  const b = n.direction === "asc" ? 1 : -1;
  return p.map((h, f) => ({ row: h, index: f, key: o.value(h) })).sort((h, f) => ie(h.key, f.key) * b || h.index - f.index).map(({ row: h }) => h);
}
function Se(t, i) {
  return t?.columnId !== i ? { columnId: i, direction: "asc" } : t.direction === "asc" ? { columnId: i, direction: "desc" } : null;
}
function xe(t) {
  return /[",\r\n]|^\s|\s$/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
function we(t, i) {
  return [t.map((n) => n.header), ...i.map((n) => t.map((d) => j(d, n)))].map((n) => n.map(xe).join(",")).join(`\r
`) + `\r
`;
}
function xt(t) {
  const i = [];
  let a = [], n = "", d = !1;
  for (let p = 0; p < t.length; p++) {
    const o = t[p];
    d ? o !== '"' ? n += o : t[p + 1] === '"' ? (n += '"', p++) : d = !1 : o === '"' ? d = !0 : o === "," ? (a.push(n), n = "") : o === `
` || o === "\r" ? (o === "\r" && t[p + 1] === `
` && p++, a.push(n), (a.length > 1 || a[0] !== "") && i.push(a), a = [], n = "") : n += o;
  }
  return a.push(n), (a.length > 1 || a[0] !== "") && i.push(a), i;
}
const Ie = "_root_hicb5_3", Te = "_menu_hicb5_31", Re = "_srOnly_hicb5_54", Le = "_toolbar_hicb5_69", Me = "_group_hicb5_79", Ee = "_end_hicb5_87", Ge = "_glyph_hicb5_98", Oe = "_selection_hicb5_102", Ve = "_clear_hicb5_121", $e = "_result_hicb5_138", Fe = "_count_hicb5_147", je = "_collapsible_hicb5_164", ze = "_label_hicb5_169", Be = "_scroller_hicb5_194", Pe = "_table_hicb5_206", Ue = "_emptyCell_hicb5_261", Ae = "_selectCell_hicb5_272", De = "_check_hicb5_281", Ke = "_sortButton_hicb5_288", We = "_sortIcon_hicb5_321", qe = "_soft_hicb5_353", He = "_muted_hicb5_357", Xe = "_empty_hicb5_261", Je = "_inline_hicb5_382", Qe = "_bars_hicb5_388", Ye = "_bar_hicb5_388", Ze = "_tile_hicb5_411", et = "_urgent_hicb5_412", tt = "_avatar_hicb5_443", it = "_positioner_hicb5_461", nt = "_groupLabel_hicb5_508", rt = "_item_hicb5_515", lt = "_itemIcon_hicb5_545", at = "_itemTrail_hicb5_557", st = "_itemCheck_hicb5_563", ct = "_itemText_hicb5_567", ot = "_itemCount_hicb5_572", dt = "_separator_hicb5_578", r = {
  root: Ie,
  menu: Te,
  srOnly: Re,
  toolbar: Le,
  group: Me,
  end: Ee,
  glyph: Ge,
  selection: Oe,
  clear: Ve,
  result: $e,
  count: Fe,
  collapsible: je,
  label: ze,
  scroller: Be,
  table: Pe,
  emptyCell: Ue,
  selectCell: Ae,
  check: De,
  sortButton: Ke,
  sortIcon: We,
  soft: qe,
  muted: He,
  empty: Xe,
  inline: Je,
  bars: Qe,
  bar: Ye,
  tile: Ze,
  urgent: et,
  avatar: tt,
  positioner: it,
  groupLabel: nt,
  item: rt,
  itemIcon: lt,
  itemTrail: at,
  itemCheck: st,
  itemText: ct,
  itemCount: ot,
  separator: dt
};
function wt({
  rows: t,
  columns: i,
  caption: a,
  selectedIds: n,
  defaultSelectedIds: d,
  onSelectionChange: p,
  defaultSort: o,
  onSortChange: b,
  defaultFilter: h,
  onFilterChange: f,
  bulkActions: M,
  actions: re,
  exportName: le = "table",
  onImport: y,
  emptyMessage: ae
}) {
  const [_, se] = W(() => Y(i, o, h)), [ce, oe] = W(d ?? []), P = n ?? ce, k = q(() => new Set(P), [P]), E = H(null), U = H(null), S = i.filter((l) => !_.hidden.has(l.id)), g = q(() => Z(t, i, _.filter, _.sort), [t, i, _.filter, _.sort]), C = t.filter((l) => k.has(l.id)), A = g.filter((l) => k.has(l.id)).length, G = A === 0 ? !1 : A === g.length ? !0 : "mixed", de = ne(_.filter);
  function v(l) {
    const u = { ..._, ...l };
    se(u), u.sort !== _.sort && b?.(u.sort), u.filter !== _.filter && f?.(u.filter);
  }
  function O(l) {
    const u = t.filter((m) => l.has(m.id)).map((m) => m.id);
    n === void 0 && oe(u), p?.(u);
  }
  function he(l, u) {
    const m = !k.has(l.id), V = new Set(k), $ = E.current === null ? -1 : g.findIndex((T) => T.id === E.current), K = g.indexOf(l), me = u.shiftKey && $ !== -1 ? g.slice(Math.min($, K), Math.max($, K) + 1) : [l];
    for (const T of me)
      m ? V.add(T.id) : V.delete(T.id);
    E.current = l.id, O(V);
  }
  function ue() {
    const l = new Set(k);
    for (const u of g)
      G === !0 ? l.delete(u.id) : l.add(u.id);
    O(l);
  }
  function D(l) {
    const u = URL.createObjectURL(new Blob([we(S, l)], { type: "text/csv;charset=utf-8" })), m = document.createElement("a");
    m.href = u, m.download = `${le}.csv`, document.body.append(m), m.click(), m.remove(), setTimeout(() => URL.revokeObjectURL(u));
  }
  function pe(l) {
    const u = i.find((m) => typeof m.value(l) == "string");
    return u ? j(u, l) : l.id;
  }
  return /* @__PURE__ */ c("div", { className: r.root, "data-density": _.density, children: [
    /* @__PURE__ */ c("div", { className: r.toolbar, children: [
      /* @__PURE__ */ c("div", { className: r.group, children: [
        /* @__PURE__ */ c("span", { className: r.selection, "data-empty": C.length === 0 || void 0, children: [
          /* @__PURE__ */ c("span", { "aria-live": "polite", "aria-atomic": "true", children: [
            C.length,
            " selected"
          ] }),
          C.length > 0 && /* @__PURE__ */ e(
            B,
            {
              type: "button",
              variant: "ghost",
              size: "xs",
              className: r.clear,
              "aria-label": "Clear selection",
              title: "Clear selection",
              onClick: () => O(/* @__PURE__ */ new Set()),
              children: /* @__PURE__ */ e(z, { "aria-hidden": "true" })
            }
          )
        ] }),
        M?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: C, disabled: C.length === 0, collapsible: !0 }, l.label)),
        i.some((l) => l.filterable) && /* @__PURE__ */ e(pt, { rows: t, columns: i, filter: _.filter, onChange: (l) => v({ filter: l }) }),
        S.some((l) => l.sortable !== !1) && /* @__PURE__ */ e(mt, { columns: S, sort: _.sort, onChange: (l) => v({ sort: l }) }),
        /* @__PURE__ */ c("span", { className: r.result, "aria-live": "polite", "aria-atomic": "true", children: [
          g.length,
          " ",
          g.length === 1 ? "result" : "results"
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: `${r.group} ${r.end}`, children: [
        re?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: C }, l.label)),
        /* @__PURE__ */ c(s.Root, { children: [
          /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(x, { variant: "secondary", size: "sm", className: r.collapsible, title: y ? "Import / Export" : "Export" }), children: /* @__PURE__ */ e(L, { icon: y ? /* @__PURE__ */ e(X, {}) : /* @__PURE__ */ e(F, {}), label: y ? "Import / Export" : "Export" }) }),
          /* @__PURE__ */ c(w, { label: "Import and export", align: "end", children: [
            /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(F, {}), onClick: () => D(g), children: "Export CSV" }),
            C.length > 0 && /* @__PURE__ */ c(N, { icon: /* @__PURE__ */ e(F, {}), onClick: () => D(Z(C, i, {}, _.sort)), children: [
              "Export ",
              C.length,
              " selected"
            ] }),
            y && /* @__PURE__ */ c(R, { children: [
              /* @__PURE__ */ e(s.Separator, { className: r.separator }),
              /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(X, {}), onClick: () => U.current?.click(), children: "Import CSV…" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e(bt, { columns: i, hidden: _.hidden, onChange: (l) => v({ hidden: l }) }),
        /* @__PURE__ */ e(
          _t,
          {
            density: _.density,
            onDensityChange: (l) => v({ density: l }),
            onReset: () => v(Y(i, o, h))
          }
        )
      ] }),
      y && /* @__PURE__ */ e(
        "input",
        {
          ref: U,
          type: "file",
          accept: ".csv,text/csv",
          hidden: !0,
          onChange: (l) => {
            const u = l.currentTarget.files?.[0];
            l.currentTarget.value = "", u && y(u);
          }
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: r.scroller, children: /* @__PURE__ */ c("table", { className: r.table, children: [
      /* @__PURE__ */ e("caption", { className: r.srOnly, children: a }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ c("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "col", className: r.selectCell, children: /* @__PURE__ */ e(
          Q,
          {
            className: r.check,
            "aria-label": "Select all rows",
            checked: G === !0,
            indeterminate: G === "mixed",
            disabled: g.length === 0,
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
              children: m ? /* @__PURE__ */ c(
                "button",
                {
                  type: "button",
                  className: r.sortButton,
                  "data-sorted": u ?? void 0,
                  onClick: () => v({ sort: Se(_.sort, l.id) }),
                  children: [
                    l.header,
                    /* @__PURE__ */ e(te, { className: r.sortIcon, "aria-hidden": "true" })
                  ]
                }
              ) : l.header
            },
            l.id
          );
        })
      ] }) }),
      /* @__PURE__ */ c("tbody", { children: [
        g.map((l) => {
          const u = k.has(l.id);
          return /* @__PURE__ */ c("tr", { "data-selected": u || void 0, children: [
            /* @__PURE__ */ e("td", { className: r.selectCell, children: /* @__PURE__ */ e(
              Q,
              {
                className: r.check,
                "aria-label": `Select ${pe(l)}`,
                checked: u,
                onClick: (m) => he(l, m)
              }
            ) }),
            S.map((m) => /* @__PURE__ */ e("td", { className: m.emphasis && r[m.emphasis], "data-align": m.align, children: m.cell ? m.cell(l) : j(m, l) }, m.id))
          ] }, l.id);
        }),
        g.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: r.emptyCell, colSpan: S.length + 1, children: /* @__PURE__ */ c("div", { className: r.empty, children: [
          ae ?? (t.length === 0 ? "No rows yet." : "No rows match these filters."),
          de > 0 && /* @__PURE__ */ e(x, { type: "button", variant: "secondary", size: "sm", onClick: () => v({ filter: {} }), children: "Clear filters" })
        ] }) }) })
      ] })
    ] }) })
  ] });
}
function It({ name: t }) {
  return /* @__PURE__ */ c("span", { className: r.inline, children: [
    /* @__PURE__ */ e("span", { className: r.avatar, "aria-hidden": "true", children: ht(t) }),
    t
  ] });
}
function Tt({ name: t, icon: i, color: a }) {
  return /* @__PURE__ */ c("span", { className: r.inline, children: [
    /* @__PURE__ */ e("span", { className: r.tile, "data-color": a ?? "neutral", "aria-hidden": "true", children: i }),
    /* @__PURE__ */ e("span", { children: t })
  ] });
}
function Rt({ level: t }) {
  return t === "high" ? /* @__PURE__ */ e("span", { role: "img", "aria-label": "High priority", className: r.urgent, children: "!" }) : /* @__PURE__ */ e("span", { role: "img", "aria-label": `Priority ${t} of 4`, className: r.bars, children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ e("span", { className: r.bar, "data-on": i <= t || void 0 }, i)) });
}
function ht(t) {
  return t.split(/\s+/).filter(Boolean).slice(0, 2).map((i) => i[0].toUpperCase()).join("");
}
function L({ icon: t, label: i, count: a }) {
  return /* @__PURE__ */ c(R, { children: [
    t && /* @__PURE__ */ e("span", { className: r.glyph, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: r.label, children: i }),
    a !== void 0 && a > 0 && /* @__PURE__ */ e("span", { className: r.count, "aria-hidden": "true", children: a })
  ] });
}
function ut(t) {
  return t.primary ? "primary" : t.destructive ? "danger" : "secondary";
}
function ee({
  action: t,
  selected: i,
  disabled: a,
  collapsible: n
}) {
  const d = {
    variant: ut(t),
    size: "sm",
    className: n ? r.collapsible : void 0,
    title: n ? t.label : void 0
  }, p = /* @__PURE__ */ e(L, { icon: t.icon, label: t.label });
  return t.items ? /* @__PURE__ */ c(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { disabled: a, render: /* @__PURE__ */ e(x, { ...d }), children: p }),
    /* @__PURE__ */ e(w, { label: t.label, children: t.items.map((o) => /* @__PURE__ */ e(N, { icon: o.icon, destructive: o.destructive, onClick: () => o.onClick(i), children: o.label }, o.label)) })
  ] }) : /* @__PURE__ */ e(x, { type: "button", ...d, disabled: a, onClick: () => t.onClick?.(i), children: p });
}
function w({ label: t, align: i = "start", children: a }) {
  return /* @__PURE__ */ e(s.Portal, { children: /* @__PURE__ */ e(s.Positioner, { className: r.positioner, side: "bottom", align: i, sideOffset: 6, collisionPadding: 12, children: /* @__PURE__ */ e(s.Popup, { className: r.menu, "aria-label": t, children: a }) }) });
}
function N({
  icon: t,
  destructive: i,
  disabled: a,
  onClick: n,
  children: d
}) {
  return /* @__PURE__ */ c(s.Item, { className: r.item, "data-destructive": i || void 0, disabled: a, onClick: n, children: [
    t && /* @__PURE__ */ e("span", { className: r.itemIcon, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: r.itemText, children: d })
  ] });
}
function I({ radio: t }) {
  const i = t ? s.RadioItemIndicator : s.CheckboxItemIndicator;
  return /* @__PURE__ */ e("span", { className: r.itemIcon, children: /* @__PURE__ */ e(i, { className: r.itemCheck, render: /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) }) });
}
function pt({
  rows: t,
  columns: i,
  filter: a,
  onChange: n
}) {
  const d = ne(a);
  function p(o, b, h) {
    const f = (a[o] ?? []).filter((M) => M !== b);
    n({ ...a, [o]: h ? [...f, b] : f });
  }
  return /* @__PURE__ */ c(s.Root, { children: [
    /* @__PURE__ */ e(
      s.Trigger,
      {
        "aria-label": d > 0 ? `Filter, ${d} active` : "Filter",
        render: /* @__PURE__ */ e(x, { variant: "secondary", size: "sm", className: r.collapsible, title: "Filter" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(be, {}), label: "Filter", count: d })
      }
    ),
    /* @__PURE__ */ c(w, { label: "Filter rows", children: [
      i.filter((o) => o.filterable).map((o, b) => /* @__PURE__ */ c(s.Group, { children: [
        b > 0 && /* @__PURE__ */ e(s.Separator, { className: r.separator }),
        /* @__PURE__ */ e(s.GroupLabel, { className: r.groupLabel, children: o.header }),
        ke(o, t).map((h) => /* @__PURE__ */ c(
          s.CheckboxItem,
          {
            className: r.item,
            "aria-label": `${h.label}, ${h.count} ${h.count === 1 ? "row" : "rows"}`,
            checked: a[o.id]?.includes(h.key) ?? !1,
            onCheckedChange: (f) => p(o.id, h.key, f),
            children: [
              /* @__PURE__ */ e(I, {}),
              /* @__PURE__ */ e("span", { className: r.itemText, children: h.label }),
              /* @__PURE__ */ e("span", { className: r.itemCount, children: h.count })
            ]
          },
          h.key
        ))
      ] }, o.id)),
      d > 0 && /* @__PURE__ */ c(R, { children: [
        /* @__PURE__ */ e(s.Separator, { className: r.separator }),
        /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(z, {}), onClick: () => n({}), children: "Clear filters" })
      ] })
    ] })
  ] });
}
function mt({
  columns: t,
  sort: i,
  onChange: a
}) {
  return /* @__PURE__ */ c(s.Root, { children: [
    /* @__PURE__ */ e(
      s.Trigger,
      {
        "aria-label": i ? "Sort, 1 active" : "Sort",
        render: /* @__PURE__ */ e(x, { variant: "secondary", size: "sm", className: r.collapsible, title: "Sort" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(fe, {}), label: "Sort", count: i ? 1 : 0 })
      }
    ),
    /* @__PURE__ */ c(w, { label: "Sort rows", children: [
      /* @__PURE__ */ c(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: r.groupLabel, children: "Sort by" }),
        /* @__PURE__ */ e(
          s.RadioGroup,
          {
            value: i?.columnId ?? null,
            onValueChange: (n) => a({ columnId: n, direction: i?.direction ?? "asc" }),
            children: t.filter((n) => n.sortable !== !1).map((n) => /* @__PURE__ */ c(s.RadioItem, { value: n.id, className: r.item, children: [
              /* @__PURE__ */ e(I, { radio: !0 }),
              /* @__PURE__ */ e("span", { className: r.itemText, children: n.header })
            ] }, n.id))
          }
        )
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: r.separator }),
      /* @__PURE__ */ c(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: r.groupLabel, children: "Order" }),
        /* @__PURE__ */ e(
          s.RadioGroup,
          {
            value: i?.direction ?? null,
            onValueChange: (n) => i && a({ ...i, direction: n }),
            children: ["asc", "desc"].map((n) => {
              const d = n === "asc" ? te : _e;
              return /* @__PURE__ */ c(s.RadioItem, { value: n, disabled: !i, className: r.item, children: [
                /* @__PURE__ */ e(I, { radio: !0 }),
                /* @__PURE__ */ e("span", { className: r.itemText, children: n === "asc" ? "Ascending" : "Descending" }),
                /* @__PURE__ */ e(d, { className: r.itemTrail, "aria-hidden": "true" })
              ] }, n);
            })
          }
        )
      ] }),
      i && /* @__PURE__ */ c(R, { children: [
        /* @__PURE__ */ e(s.Separator, { className: r.separator }),
        /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(z, {}), onClick: () => a(null), children: "Clear sort" })
      ] })
    ] })
  ] });
}
function bt({
  columns: t,
  hidden: i,
  onChange: a
}) {
  const n = t.filter((b) => i.has(b.id)).length, d = t.length - n === 1, p = n > 0 ? `Columns, ${n} hidden` : "Columns";
  function o(b, h) {
    const f = new Set(i);
    h ? f.delete(b) : f.add(b), a(f);
  }
  return /* @__PURE__ */ c(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(B, { variant: "secondary", size: "sm", "aria-label": p, title: p }), children: n > 0 ? /* @__PURE__ */ e(ge, { "aria-hidden": "true" }) : /* @__PURE__ */ e(J, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ c(w, { label: "Columns", align: "end", children: [
      /* @__PURE__ */ c(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: r.groupLabel, children: "Columns" }),
        t.filter((b) => b.hideable !== !1).map((b) => {
          const h = !i.has(b.id);
          return /* @__PURE__ */ c(
            s.CheckboxItem,
            {
              className: r.item,
              checked: h,
              disabled: h && d,
              onCheckedChange: (f) => o(b.id, f),
              children: [
                /* @__PURE__ */ e(I, {}),
                /* @__PURE__ */ e("span", { className: r.itemText, children: b.header })
              ]
            },
            b.id
          );
        })
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: r.separator }),
      /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(J, {}), disabled: n === 0, onClick: () => a(/* @__PURE__ */ new Set()), children: "Show all columns" })
    ] })
  ] });
}
const ft = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" }
];
function _t({
  density: t,
  onDensityChange: i,
  onReset: a
}) {
  return /* @__PURE__ */ c(s.Root, { children: [
    /* @__PURE__ */ e(s.Trigger, { render: /* @__PURE__ */ e(B, { variant: "secondary", size: "sm", "aria-label": "More actions", title: "More actions" }), children: /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ c(w, { label: "More actions", align: "end", children: [
      /* @__PURE__ */ c(s.Group, { children: [
        /* @__PURE__ */ e(s.GroupLabel, { className: r.groupLabel, children: "Density" }),
        /* @__PURE__ */ e(s.RadioGroup, { value: t, onValueChange: (n) => i(n), children: ft.map(({ value: n, label: d }) => /* @__PURE__ */ c(s.RadioItem, { value: n, className: r.item, children: [
          /* @__PURE__ */ e(I, { radio: !0 }),
          /* @__PURE__ */ e("span", { className: r.itemText, children: d })
        ] }, n)) })
      ] }),
      /* @__PURE__ */ e(s.Separator, { className: r.separator }),
      /* @__PURE__ */ e(N, { icon: /* @__PURE__ */ e(Ne, {}), onClick: a, children: "Reset view" })
    ] })
  ] });
}
export {
  wt as Table,
  Tt as TableEntity,
  It as TablePerson,
  Rt as TablePriority,
  xt as parseCsv
};
