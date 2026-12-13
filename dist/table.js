import "./table.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as e, Fragment as R } from "react/jsx-runtime";
import { useState as W, useMemo as q, useRef as H } from "react";
import { Menu as o } from "@base-ui/react/menu";
import { X as j, Upload as X, Download as P, ArrowUp as te, ListFilter as fe, ArrowUpDown as be, ArrowDown as _e, EyeOff as ve, Eye as J, EllipsisVertical as ge, RotateCcw as Ce, Check as we } from "lucide-react";
import { IconButton as z, Button as S } from "./button.js";
import { Checkbox as Q } from "./checkbox.js";
import { usePuiPortalProps as Ne } from "./theme.js";
/* empty css                               */
function Y(t, n, a) {
  return {
    sort: n ?? null,
    filter: a ?? {},
    hidden: new Set(t.filter((r) => r.hidden).map((r) => r.id)),
    density: "compact"
  };
}
function F(t, n) {
  const a = t.value(n);
  return t.format ? t.format(a) : String(a);
}
const ye = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function ne(t, n) {
  return typeof t == "number" && typeof n == "number" ? t - n : ye.compare(String(t), String(n));
}
function ke(t, n) {
  const a = /* @__PURE__ */ new Map();
  for (const r of n) {
    const d = t.value(r), u = String(d), c = a.get(u);
    c ? c.count += 1 : a.set(u, { key: u, value: d, label: t.format ? t.format(d) : u, count: 1 });
  }
  return [...a.values()].sort((r, d) => ne(r.value, d.value)).map(({ key: r, label: d, count: u }) => ({ key: r, label: d, count: u }));
}
function re(t) {
  return Object.values(t).filter((n) => n.length > 0).length;
}
function Z(t, n, a, r) {
  const d = n.filter((p) => (a[p.id]?.length ?? 0) > 0), u = t.filter((p) => d.every((b) => a[b.id].includes(String(b.value(p))))), c = r && n.find((p) => p.id === r.columnId);
  if (!c) return u;
  const f = r.direction === "asc" ? 1 : -1;
  return u.map((p, b) => ({ row: p, index: b, key: c.value(p) })).sort((p, b) => ne(p.key, b.key) * f || p.index - b.index).map(({ row: p }) => p);
}
function Se(t, n) {
  return t?.columnId !== n ? { columnId: n, direction: "asc" } : t.direction === "asc" ? { columnId: n, direction: "desc" } : null;
}
function xe(t) {
  return /[",\r\n]|^\s|\s$/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
function Ie(t, n) {
  return [t.map((r) => r.header), ...n.map((r) => t.map((d) => F(d, r)))].map((r) => r.map(xe).join(",")).join(`\r
`) + `\r
`;
}
function It(t) {
  const n = [];
  let a = [], r = "", d = !1;
  for (let u = 0; u < t.length; u++) {
    const c = t[u];
    d ? c !== '"' ? r += c : t[u + 1] === '"' ? (r += '"', u++) : d = !1 : c === '"' ? d = !0 : c === "," ? (a.push(r), r = "") : c === `
` || c === "\r" ? (c === "\r" && t[u + 1] === `
` && u++, a.push(r), (a.length > 1 || a[0] !== "") && n.push(a), a = [], r = "") : r += c;
  }
  return a.push(r), (a.length > 1 || a[0] !== "") && n.push(a), n;
}
const Te = "_root_1pvow_3", Re = "_menu_1pvow_29", Le = "_srOnly_1pvow_42", Me = "_toolbar_1pvow_57", Ee = "_group_1pvow_67", Ge = "_end_1pvow_75", Oe = "_glyph_1pvow_86", Ve = "_selection_1pvow_90", $e = "_clear_1pvow_109", Pe = "_result_1pvow_126", Fe = "_count_1pvow_135", je = "_collapsible_1pvow_152", ze = "_label_1pvow_157", Be = "_scroller_1pvow_182", Ue = "_table_1pvow_194", Ae = "_emptyCell_1pvow_249", De = "_selectCell_1pvow_260", Ke = "_check_1pvow_266", We = "_sortButton_1pvow_271", qe = "_sortIcon_1pvow_304", He = "_soft_1pvow_336", Xe = "_muted_1pvow_340", Je = "_empty_1pvow_249", Qe = "_inline_1pvow_365", Ye = "_bars_1pvow_372", Ze = "_bar_1pvow_372", et = "_tile_1pvow_395", tt = "_urgent_1pvow_396", nt = "_avatar_1pvow_427", rt = "_positioner_1pvow_445", it = "_groupLabel_1pvow_492", lt = "_item_1pvow_499", at = "_itemIcon_1pvow_531", ot = "_itemTrail_1pvow_543", st = "_itemCheck_1pvow_549", ct = "_itemText_1pvow_553", dt = "_itemCount_1pvow_558", pt = "_separator_1pvow_564", i = {
  root: Te,
  menu: Re,
  srOnly: Le,
  toolbar: Me,
  group: Ee,
  end: Ge,
  glyph: Oe,
  selection: Ve,
  clear: $e,
  result: Pe,
  count: Fe,
  collapsible: je,
  label: ze,
  scroller: Be,
  table: Ue,
  emptyCell: Ae,
  selectCell: De,
  check: Ke,
  sortButton: We,
  sortIcon: qe,
  soft: He,
  muted: Xe,
  empty: Je,
  inline: Qe,
  bars: Ye,
  bar: Ze,
  tile: et,
  urgent: tt,
  avatar: nt,
  positioner: rt,
  groupLabel: it,
  item: lt,
  itemIcon: at,
  itemTrail: ot,
  itemCheck: st,
  itemText: ct,
  itemCount: dt,
  separator: pt
};
function Tt({
  rows: t,
  columns: n,
  caption: a,
  selectedIds: r,
  defaultSelectedIds: d,
  onSelectionChange: u,
  defaultSort: c,
  onSortChange: f,
  defaultFilter: p,
  onFilterChange: b,
  bulkActions: M,
  actions: ie,
  exportName: le = "table",
  onImport: N,
  emptyMessage: ae
}) {
  const [_, oe] = W(() => Y(n, c, p)), [se, ce] = W(d ?? []), B = r ?? se, y = q(() => new Set(B), [B]), E = H(null), U = H(null), k = n.filter((l) => !_.hidden.has(l.id)), v = q(() => Z(t, n, _.filter, _.sort), [t, n, _.filter, _.sort]), g = t.filter((l) => y.has(l.id)), A = v.filter((l) => y.has(l.id)).length, G = A === 0 ? !1 : A === v.length ? !0 : "mixed", de = re(_.filter);
  function w(l) {
    const h = { ..._, ...l };
    oe(h), h.sort !== _.sort && f?.(h.sort), h.filter !== _.filter && b?.(h.filter);
  }
  function O(l) {
    const h = t.filter((m) => l.has(m.id)).map((m) => m.id);
    r === void 0 && ce(h), u?.(h);
  }
  function pe(l, h) {
    const m = !y.has(l.id), V = new Set(y), $ = E.current === null ? -1 : v.findIndex((T) => T.id === E.current), K = v.indexOf(l), me = h.shiftKey && $ !== -1 ? v.slice(Math.min($, K), Math.max($, K) + 1) : [l];
    for (const T of me)
      m ? V.add(T.id) : V.delete(T.id);
    E.current = l.id, O(V);
  }
  function he() {
    const l = new Set(y);
    for (const h of v)
      G === !0 ? l.delete(h.id) : l.add(h.id);
    O(l);
  }
  function D(l) {
    const h = URL.createObjectURL(new Blob([Ie(k, l)], { type: "text/csv;charset=utf-8" })), m = document.createElement("a");
    m.href = h, m.download = `${le}.csv`, document.body.append(m), m.click(), m.remove(), setTimeout(() => URL.revokeObjectURL(h));
  }
  function ue(l) {
    const h = n.find((m) => typeof m.value(l) == "string");
    return h ? F(h, l) : l.id;
  }
  return /* @__PURE__ */ s("div", { className: i.root, "data-density": _.density, children: [
    /* @__PURE__ */ s("div", { className: i.toolbar, children: [
      /* @__PURE__ */ s("div", { className: i.group, children: [
        /* @__PURE__ */ s("span", { className: i.selection, "data-empty": g.length === 0 || void 0, children: [
          /* @__PURE__ */ s("span", { "aria-live": "polite", "aria-atomic": "true", children: [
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
              onClick: () => O(/* @__PURE__ */ new Set()),
              children: /* @__PURE__ */ e(j, { "aria-hidden": "true" })
            }
          )
        ] }),
        M?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: g, disabled: g.length === 0, collapsible: !0 }, l.label)),
        n.some((l) => l.filterable) && /* @__PURE__ */ e(mt, { rows: t, columns: n, filter: _.filter, onChange: (l) => w({ filter: l }) }),
        k.some((l) => l.sortable !== !1) && /* @__PURE__ */ e(ft, { columns: k, sort: _.sort, onChange: (l) => w({ sort: l }) }),
        /* @__PURE__ */ s("span", { className: i.result, "aria-live": "polite", "aria-atomic": "true", children: [
          v.length,
          " ",
          v.length === 1 ? "result" : "results"
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: `${i.group} ${i.end}`, children: [
        ie?.map((l) => /* @__PURE__ */ e(ee, { action: l, selected: g }, l.label)),
        /* @__PURE__ */ s(o.Root, { children: [
          /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: N ? "Import / Export" : "Export" }), children: /* @__PURE__ */ e(L, { icon: N ? /* @__PURE__ */ e(X, {}) : /* @__PURE__ */ e(P, {}), label: N ? "Import / Export" : "Export" }) }),
          /* @__PURE__ */ s(x, { label: "Import and export", align: "end", children: [
            /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(P, {}), onClick: () => D(v), children: "Export CSV" }),
            g.length > 0 && /* @__PURE__ */ s(C, { icon: /* @__PURE__ */ e(P, {}), onClick: () => D(Z(g, n, {}, _.sort)), children: [
              "Export ",
              g.length,
              " selected"
            ] }),
            N && /* @__PURE__ */ s(R, { children: [
              /* @__PURE__ */ e(o.Separator, { className: i.separator }),
              /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(X, {}), onClick: () => U.current?.click(), children: "Import CSV…" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e(bt, { columns: n, hidden: _.hidden, onChange: (l) => w({ hidden: l }) }),
        /* @__PURE__ */ e(
          vt,
          {
            density: _.density,
            onDensityChange: (l) => w({ density: l }),
            onReset: () => w(Y(n, c, p))
          }
        )
      ] }),
      N && /* @__PURE__ */ e(
        "input",
        {
          ref: U,
          type: "file",
          accept: ".csv,text/csv",
          hidden: !0,
          onChange: (l) => {
            const h = l.currentTarget.files?.[0];
            l.currentTarget.value = "", h && N(h);
          }
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: i.scroller, children: /* @__PURE__ */ s("table", { className: i.table, children: [
      /* @__PURE__ */ e("caption", { className: i.srOnly, children: a }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ s("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "col", className: i.selectCell, children: /* @__PURE__ */ e(
          Q,
          {
            className: i.check,
            "aria-label": "Select all rows",
            checked: G === !0,
            indeterminate: G === "mixed",
            disabled: v.length === 0,
            onCheckedChange: he
          }
        ) }),
        k.map((l) => {
          const h = _.sort?.columnId === l.id ? _.sort.direction : null, m = l.sortable !== !1;
          return /* @__PURE__ */ e(
            "th",
            {
              scope: "col",
              style: { width: l.width, minWidth: l.minWidth },
              "data-align": l.align,
              "data-sortable": m || void 0,
              "aria-sort": m && h ? h === "asc" ? "ascending" : "descending" : void 0,
              children: m ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: i.sortButton,
                  "data-sorted": h ?? void 0,
                  onClick: () => w({ sort: Se(_.sort, l.id) }),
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
      /* @__PURE__ */ s("tbody", { children: [
        v.map((l) => {
          const h = y.has(l.id);
          return /* @__PURE__ */ s("tr", { "data-selected": h || void 0, children: [
            /* @__PURE__ */ e("td", { className: i.selectCell, children: /* @__PURE__ */ e(
              Q,
              {
                className: i.check,
                "aria-label": `Select ${ue(l)}`,
                checked: h,
                onClick: (m) => pe(l, m)
              }
            ) }),
            k.map((m) => /* @__PURE__ */ e("td", { className: m.emphasis && i[m.emphasis], "data-align": m.align, children: m.cell ? m.cell(l) : F(m, l) }, m.id))
          ] }, l.id);
        }),
        v.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: i.emptyCell, colSpan: k.length + 1, children: /* @__PURE__ */ s("div", { className: i.empty, children: [
          ae ?? (t.length === 0 ? "No rows yet." : "No rows match these filters."),
          de > 0 && /* @__PURE__ */ e(S, { type: "button", variant: "secondary", size: "sm", onClick: () => w({ filter: {} }), children: "Clear filters" })
        ] }) }) })
      ] })
    ] }) })
  ] });
}
function Rt({ name: t }) {
  return /* @__PURE__ */ s("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.avatar, "aria-hidden": "true", children: ht(t) }),
    t
  ] });
}
function Lt({ name: t, icon: n, color: a }) {
  return /* @__PURE__ */ s("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.tile, "data-color": a ?? "neutral", "aria-hidden": "true", children: n }),
    /* @__PURE__ */ e("span", { children: t })
  ] });
}
function Mt({ level: t }) {
  return t === "high" ? /* @__PURE__ */ e("span", { role: "img", "aria-label": "High priority", className: i.urgent, children: "!" }) : /* @__PURE__ */ e("span", { role: "img", "aria-label": `Priority ${t} of 4`, className: i.bars, children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ e("span", { className: i.bar, "data-on": n <= t || void 0 }, n)) });
}
function ht(t) {
  return t.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
function L({ icon: t, label: n, count: a }) {
  return /* @__PURE__ */ s(R, { children: [
    t && /* @__PURE__ */ e("span", { className: i.glyph, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.label, children: n }),
    a !== void 0 && a > 0 && /* @__PURE__ */ e("span", { className: i.count, "aria-hidden": "true", children: a })
  ] });
}
function ut(t) {
  return t.primary ? "primary" : t.destructive ? "danger" : "secondary";
}
function ee({
  action: t,
  selected: n,
  disabled: a,
  collapsible: r
}) {
  const d = {
    variant: ut(t),
    size: "sm",
    className: r ? i.collapsible : void 0,
    title: r ? t.label : void 0
  }, u = /* @__PURE__ */ e(L, { icon: t.icon, label: t.label });
  return t.items ? /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { disabled: a, render: /* @__PURE__ */ e(S, { ...d }), children: u }),
    /* @__PURE__ */ e(x, { label: t.label, children: t.items.map((c) => /* @__PURE__ */ e(C, { icon: c.icon, destructive: c.destructive, onClick: () => c.onClick(n), children: c.label }, c.label)) })
  ] }) : /* @__PURE__ */ e(S, { type: "button", ...d, disabled: a, onClick: () => t.onClick?.(n), children: u });
}
function x({ label: t, align: n = "start", children: a }) {
  const r = Ne();
  return /* @__PURE__ */ e(o.Portal, { children: /* @__PURE__ */ e(o.Positioner, { className: i.positioner, side: "bottom", align: n, sideOffset: 6, collisionPadding: 12, children: /* @__PURE__ */ e(o.Popup, { ...r, className: i.menu, "aria-label": t, children: a }) }) });
}
function C({
  icon: t,
  destructive: n,
  disabled: a,
  onClick: r,
  children: d
}) {
  return /* @__PURE__ */ s(o.Item, { className: i.item, "data-destructive": n || void 0, disabled: a, onClick: r, children: [
    t && /* @__PURE__ */ e("span", { className: i.itemIcon, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.itemText, children: d })
  ] });
}
function I({ radio: t }) {
  const n = t ? o.RadioItemIndicator : o.CheckboxItemIndicator;
  return /* @__PURE__ */ e("span", { className: i.itemIcon, children: /* @__PURE__ */ e(n, { className: i.itemCheck, render: /* @__PURE__ */ e(we, { "aria-hidden": "true" }) }) });
}
function mt({
  rows: t,
  columns: n,
  filter: a,
  onChange: r
}) {
  const d = re(a);
  function u(c, f, p) {
    const b = (a[c] ?? []).filter((M) => M !== f);
    r({ ...a, [c]: p ? [...b, f] : b });
  }
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(
      o.Trigger,
      {
        "aria-label": d > 0 ? `Filter, ${d} active` : "Filter",
        render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: "Filter" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(fe, {}), label: "Filter", count: d })
      }
    ),
    /* @__PURE__ */ s(x, { label: "Filter rows", children: [
      n.filter((c) => c.filterable).map((c, f) => /* @__PURE__ */ s(o.Group, { children: [
        f > 0 && /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: c.header }),
        ke(c, t).map((p) => /* @__PURE__ */ s(
          o.CheckboxItem,
          {
            className: i.item,
            "aria-label": `${p.label}, ${p.count} ${p.count === 1 ? "row" : "rows"}`,
            checked: a[c.id]?.includes(p.key) ?? !1,
            onCheckedChange: (b) => u(c.id, p.key, b),
            children: [
              /* @__PURE__ */ e(I, {}),
              /* @__PURE__ */ e("span", { className: i.itemText, children: p.label }),
              /* @__PURE__ */ e("span", { className: i.itemCount, children: p.count })
            ]
          },
          p.key
        ))
      ] }, c.id)),
      d > 0 && /* @__PURE__ */ s(R, { children: [
        /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, {}), onClick: () => r({}), children: "Clear filters" })
      ] })
    ] })
  ] });
}
function ft({
  columns: t,
  sort: n,
  onChange: a
}) {
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(
      o.Trigger,
      {
        "aria-label": n ? "Sort, 1 active" : "Sort",
        render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: "Sort" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(be, {}), label: "Sort", count: n ? 1 : 0 })
      }
    ),
    /* @__PURE__ */ s(x, { label: "Sort rows", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Sort by" }),
        /* @__PURE__ */ e(
          o.RadioGroup,
          {
            value: n?.columnId ?? null,
            onValueChange: (r) => a({ columnId: r, direction: n?.direction ?? "asc" }),
            children: t.filter((r) => r.sortable !== !1).map((r) => /* @__PURE__ */ s(o.RadioItem, { value: r.id, className: i.item, children: [
              /* @__PURE__ */ e(I, { radio: !0 }),
              /* @__PURE__ */ e("span", { className: i.itemText, children: r.header })
            ] }, r.id))
          }
        )
      ] }),
      /* @__PURE__ */ e(o.Separator, { className: i.separator }),
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Order" }),
        /* @__PURE__ */ e(
          o.RadioGroup,
          {
            value: n?.direction ?? null,
            onValueChange: (r) => n && a({ ...n, direction: r }),
            children: ["asc", "desc"].map((r) => {
              const d = r === "asc" ? te : _e;
              return /* @__PURE__ */ s(o.RadioItem, { value: r, disabled: !n, className: i.item, children: [
                /* @__PURE__ */ e(I, { radio: !0 }),
                /* @__PURE__ */ e("span", { className: i.itemText, children: r === "asc" ? "Ascending" : "Descending" }),
                /* @__PURE__ */ e(d, { className: i.itemTrail, "aria-hidden": "true" })
              ] }, r);
            })
          }
        )
      ] }),
      n && /* @__PURE__ */ s(R, { children: [
        /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, {}), onClick: () => a(null), children: "Clear sort" })
      ] })
    ] })
  ] });
}
function bt({
  columns: t,
  hidden: n,
  onChange: a
}) {
  const r = t.filter((f) => n.has(f.id)).length, d = t.length - r === 1, u = r > 0 ? `Columns, ${r} hidden` : "Columns";
  function c(f, p) {
    const b = new Set(n);
    p ? b.delete(f) : b.add(f), a(b);
  }
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": u, title: u }), children: r > 0 ? /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) : /* @__PURE__ */ e(J, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(x, { label: "Columns", align: "end", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Columns" }),
        t.filter((f) => f.hideable !== !1).map((f) => {
          const p = !n.has(f.id);
          return /* @__PURE__ */ s(
            o.CheckboxItem,
            {
              className: i.item,
              checked: p,
              disabled: p && d,
              onCheckedChange: (b) => c(f.id, b),
              children: [
                /* @__PURE__ */ e(I, {}),
                /* @__PURE__ */ e("span", { className: i.itemText, children: f.header })
              ]
            },
            f.id
          );
        })
      ] }),
      /* @__PURE__ */ e(o.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(J, {}), disabled: r === 0, onClick: () => a(/* @__PURE__ */ new Set()), children: "Show all columns" })
    ] })
  ] });
}
const _t = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" }
];
function vt({
  density: t,
  onDensityChange: n,
  onReset: a
}) {
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": "More actions", title: "More actions" }), children: /* @__PURE__ */ e(ge, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(x, { label: "More actions", align: "end", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Density" }),
        /* @__PURE__ */ e(o.RadioGroup, { value: t, onValueChange: (r) => n(r), children: _t.map(({ value: r, label: d }) => /* @__PURE__ */ s(o.RadioItem, { value: r, className: i.item, children: [
          /* @__PURE__ */ e(I, { radio: !0 }),
          /* @__PURE__ */ e("span", { className: i.itemText, children: d })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ e(o.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(Ce, {}), onClick: a, children: "Reset view" })
    ] })
  ] });
}
export {
  Tt as Table,
  Lt as TableEntity,
  Rt as TablePerson,
  Mt as TablePriority,
  It as parseCsv
};
