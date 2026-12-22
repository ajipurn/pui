import "./table.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as e, Fragment as R } from "react/jsx-runtime";
import { useState as W, useMemo as q, useRef as H } from "react";
import { Menu as o } from "@base-ui/react/menu";
import { IconX as j, IconUpload as X, IconDownload as P, IconArrowUp as te, IconFilter as fe, IconArrowsSort as be, IconArrowDown as _e, IconEyeOff as ve, IconEye as J, IconDotsVertical as ge, IconRotate as Ce, IconCheck as Ne } from "@tabler/icons-react";
import { IconButton as z, Button as S } from "./button.js";
import { Checkbox as Q } from "./checkbox.js";
import { usePuiPortalProps as we } from "./theme.js";
/* empty css                               */
function Y(t, n, l) {
  return {
    sort: n ?? null,
    filter: l ?? {},
    hidden: new Set(t.filter((r) => r.hidden).map((r) => r.id)),
    density: "compact"
  };
}
function F(t, n) {
  const l = t.value(n);
  return t.format ? t.format(l) : String(l);
}
const ye = new Intl.Collator("en", { sensitivity: "base", numeric: !0 });
function ne(t, n) {
  return typeof t == "number" && typeof n == "number" ? t - n : ye.compare(String(t), String(n));
}
function ke(t, n) {
  const l = /* @__PURE__ */ new Map();
  for (const r of n) {
    const d = t.value(r), u = String(d), c = l.get(u);
    c ? c.count += 1 : l.set(u, { key: u, value: d, label: t.format ? t.format(d) : u, count: 1 });
  }
  return [...l.values()].sort((r, d) => ne(r.value, d.value)).map(({ key: r, label: d, count: u }) => ({ key: r, label: d, count: u }));
}
function re(t) {
  return Object.values(t).filter((n) => n.length > 0).length;
}
function Z(t, n, l, r) {
  const d = n.filter((h) => (l[h.id]?.length ?? 0) > 0), u = t.filter((h) => d.every((b) => l[b.id].includes(String(b.value(h))))), c = r && n.find((h) => h.id === r.columnId);
  if (!c) return u;
  const f = r.direction === "asc" ? 1 : -1;
  return u.map((h, b) => ({ row: h, index: b, key: c.value(h) })).sort((h, b) => ne(h.key, b.key) * f || h.index - b.index).map(({ row: h }) => h);
}
function Se(t, n) {
  return t?.columnId !== n ? { columnId: n, direction: "asc" } : t.direction === "asc" ? { columnId: n, direction: "desc" } : null;
}
function Ie(t) {
  return /[",\r\n]|^\s|\s$/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
function xe(t, n) {
  return [t.map((r) => r.header), ...n.map((r) => t.map((d) => F(d, r)))].map((r) => r.map(Ie).join(",")).join(`\r
`) + `\r
`;
}
function xt(t) {
  const n = [];
  let l = [], r = "", d = !1;
  for (let u = 0; u < t.length; u++) {
    const c = t[u];
    d ? c !== '"' ? r += c : t[u + 1] === '"' ? (r += '"', u++) : d = !1 : c === '"' ? d = !0 : c === "," ? (l.push(r), r = "") : c === `
` || c === "\r" ? (c === "\r" && t[u + 1] === `
` && u++, l.push(r), (l.length > 1 || l[0] !== "") && n.push(l), l = [], r = "") : r += c;
  }
  return l.push(r), (l.length > 1 || l[0] !== "") && n.push(l), n;
}
const Te = "_root_1pvow_3", Re = "_menu_1pvow_29", Le = "_srOnly_1pvow_42", Me = "_toolbar_1pvow_57", Ge = "_group_1pvow_67", Oe = "_end_1pvow_75", Ee = "_glyph_1pvow_86", Ve = "_selection_1pvow_90", $e = "_clear_1pvow_109", Pe = "_result_1pvow_126", Fe = "_count_1pvow_135", je = "_collapsible_1pvow_152", ze = "_label_1pvow_157", Be = "_scroller_1pvow_182", Ae = "_table_1pvow_194", De = "_emptyCell_1pvow_249", Ue = "_selectCell_1pvow_260", Ke = "_check_1pvow_266", We = "_sortButton_1pvow_271", qe = "_sortIcon_1pvow_304", He = "_soft_1pvow_336", Xe = "_muted_1pvow_340", Je = "_empty_1pvow_249", Qe = "_inline_1pvow_365", Ye = "_bars_1pvow_372", Ze = "_bar_1pvow_372", et = "_tile_1pvow_395", tt = "_urgent_1pvow_396", nt = "_avatar_1pvow_427", rt = "_positioner_1pvow_445", it = "_groupLabel_1pvow_492", at = "_item_1pvow_499", lt = "_itemIcon_1pvow_531", ot = "_itemTrail_1pvow_543", st = "_itemCheck_1pvow_549", ct = "_itemText_1pvow_553", dt = "_itemCount_1pvow_558", ht = "_separator_1pvow_564", i = {
  root: Te,
  menu: Re,
  srOnly: Le,
  toolbar: Me,
  group: Ge,
  end: Oe,
  glyph: Ee,
  selection: Ve,
  clear: $e,
  result: Pe,
  count: Fe,
  collapsible: je,
  label: ze,
  scroller: Be,
  table: Ae,
  emptyCell: De,
  selectCell: Ue,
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
  item: at,
  itemIcon: lt,
  itemTrail: ot,
  itemCheck: st,
  itemText: ct,
  itemCount: dt,
  separator: ht
};
function Tt({
  rows: t,
  columns: n,
  caption: l,
  selectedIds: r,
  defaultSelectedIds: d,
  onSelectionChange: u,
  defaultSort: c,
  onSortChange: f,
  defaultFilter: h,
  onFilterChange: b,
  bulkActions: M,
  actions: ie,
  exportName: ae = "table",
  onImport: w,
  emptyMessage: le
}) {
  const [_, oe] = W(() => Y(n, c, h)), [se, ce] = W(d ?? []), B = r ?? se, y = q(() => new Set(B), [B]), G = H(null), A = H(null), k = n.filter((a) => !_.hidden.has(a.id)), v = q(() => Z(t, n, _.filter, _.sort), [t, n, _.filter, _.sort]), g = t.filter((a) => y.has(a.id)), D = v.filter((a) => y.has(a.id)).length, O = D === 0 ? !1 : D === v.length ? !0 : "mixed", de = re(_.filter);
  function N(a) {
    const p = { ..._, ...a };
    oe(p), p.sort !== _.sort && f?.(p.sort), p.filter !== _.filter && b?.(p.filter);
  }
  function E(a) {
    const p = t.filter((m) => a.has(m.id)).map((m) => m.id);
    r === void 0 && ce(p), u?.(p);
  }
  function he(a, p) {
    const m = !y.has(a.id), V = new Set(y), $ = G.current === null ? -1 : v.findIndex((T) => T.id === G.current), K = v.indexOf(a), me = p.shiftKey && $ !== -1 ? v.slice(Math.min($, K), Math.max($, K) + 1) : [a];
    for (const T of me)
      m ? V.add(T.id) : V.delete(T.id);
    G.current = a.id, E(V);
  }
  function pe() {
    const a = new Set(y);
    for (const p of v)
      O === !0 ? a.delete(p.id) : a.add(p.id);
    E(a);
  }
  function U(a) {
    const p = URL.createObjectURL(new Blob([xe(k, a)], { type: "text/csv;charset=utf-8" })), m = document.createElement("a");
    m.href = p, m.download = `${ae}.csv`, document.body.append(m), m.click(), m.remove(), setTimeout(() => URL.revokeObjectURL(p));
  }
  function ue(a) {
    const p = n.find((m) => typeof m.value(a) == "string");
    return p ? F(p, a) : a.id;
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
              onClick: () => E(/* @__PURE__ */ new Set()),
              children: /* @__PURE__ */ e(j, { "aria-hidden": "true" })
            }
          )
        ] }),
        M?.map((a) => /* @__PURE__ */ e(ee, { action: a, selected: g, disabled: g.length === 0, collapsible: !0 }, a.label)),
        n.some((a) => a.filterable) && /* @__PURE__ */ e(mt, { rows: t, columns: n, filter: _.filter, onChange: (a) => N({ filter: a }) }),
        k.some((a) => a.sortable !== !1) && /* @__PURE__ */ e(ft, { columns: k, sort: _.sort, onChange: (a) => N({ sort: a }) }),
        /* @__PURE__ */ s("span", { className: i.result, "aria-live": "polite", "aria-atomic": "true", children: [
          v.length,
          " ",
          v.length === 1 ? "result" : "results"
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: `${i.group} ${i.end}`, children: [
        ie?.map((a) => /* @__PURE__ */ e(ee, { action: a, selected: g }, a.label)),
        /* @__PURE__ */ s(o.Root, { children: [
          /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: w ? "Import / Export" : "Export" }), children: /* @__PURE__ */ e(L, { icon: w ? /* @__PURE__ */ e(X, { "aria-hidden": "true" }) : /* @__PURE__ */ e(P, { "aria-hidden": "true" }), label: w ? "Import / Export" : "Export" }) }),
          /* @__PURE__ */ s(I, { label: "Import and export", align: "end", children: [
            /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(P, { "aria-hidden": "true" }), onClick: () => U(v), children: "Export CSV" }),
            g.length > 0 && /* @__PURE__ */ s(C, { icon: /* @__PURE__ */ e(P, { "aria-hidden": "true" }), onClick: () => U(Z(g, n, {}, _.sort)), children: [
              "Export ",
              g.length,
              " selected"
            ] }),
            w && /* @__PURE__ */ s(R, { children: [
              /* @__PURE__ */ e(o.Separator, { className: i.separator }),
              /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(X, { "aria-hidden": "true" }), onClick: () => A.current?.click(), children: "Import CSV…" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e(bt, { columns: n, hidden: _.hidden, onChange: (a) => N({ hidden: a }) }),
        /* @__PURE__ */ e(
          vt,
          {
            density: _.density,
            onDensityChange: (a) => N({ density: a }),
            onReset: () => N(Y(n, c, h))
          }
        )
      ] }),
      w && /* @__PURE__ */ e(
        "input",
        {
          ref: A,
          type: "file",
          accept: ".csv,text/csv",
          hidden: !0,
          onChange: (a) => {
            const p = a.currentTarget.files?.[0];
            a.currentTarget.value = "", p && w(p);
          }
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: i.scroller, children: /* @__PURE__ */ s("table", { className: i.table, children: [
      /* @__PURE__ */ e("caption", { className: i.srOnly, children: l }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ s("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "col", className: i.selectCell, children: /* @__PURE__ */ e(
          Q,
          {
            className: i.check,
            "aria-label": "Select all rows",
            checked: O === !0,
            indeterminate: O === "mixed",
            disabled: v.length === 0,
            onCheckedChange: pe
          }
        ) }),
        k.map((a) => {
          const p = _.sort?.columnId === a.id ? _.sort.direction : null, m = a.sortable !== !1;
          return /* @__PURE__ */ e(
            "th",
            {
              scope: "col",
              style: { width: a.width, minWidth: a.minWidth },
              "data-align": a.align,
              "data-sortable": m || void 0,
              "aria-sort": m && p ? p === "asc" ? "ascending" : "descending" : void 0,
              children: m ? /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  className: i.sortButton,
                  "data-sorted": p ?? void 0,
                  onClick: () => N({ sort: Se(_.sort, a.id) }),
                  children: [
                    a.header,
                    /* @__PURE__ */ e(te, { className: i.sortIcon, "aria-hidden": "true" })
                  ]
                }
              ) : a.header
            },
            a.id
          );
        })
      ] }) }),
      /* @__PURE__ */ s("tbody", { children: [
        v.map((a) => {
          const p = y.has(a.id);
          return /* @__PURE__ */ s("tr", { "data-selected": p || void 0, children: [
            /* @__PURE__ */ e("td", { className: i.selectCell, children: /* @__PURE__ */ e(
              Q,
              {
                className: i.check,
                "aria-label": `Select ${ue(a)}`,
                checked: p,
                onClick: (m) => he(a, m)
              }
            ) }),
            k.map((m) => /* @__PURE__ */ e("td", { className: m.emphasis && i[m.emphasis], "data-align": m.align, children: m.cell ? m.cell(a) : F(m, a) }, m.id))
          ] }, a.id);
        }),
        v.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: i.emptyCell, colSpan: k.length + 1, children: /* @__PURE__ */ s("div", { className: i.empty, children: [
          le ?? (t.length === 0 ? "No rows yet." : "No rows match these filters."),
          de > 0 && /* @__PURE__ */ e(S, { type: "button", variant: "secondary", size: "sm", onClick: () => N({ filter: {} }), children: "Clear filters" })
        ] }) }) })
      ] })
    ] }) })
  ] });
}
function Rt({ name: t }) {
  return /* @__PURE__ */ s("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.avatar, "aria-hidden": "true", children: pt(t) }),
    t
  ] });
}
function Lt({ name: t, icon: n, color: l }) {
  return /* @__PURE__ */ s("span", { className: i.inline, children: [
    /* @__PURE__ */ e("span", { className: i.tile, "data-color": l ?? "neutral", "aria-hidden": "true", children: n }),
    /* @__PURE__ */ e("span", { children: t })
  ] });
}
function Mt({ level: t }) {
  return t === "high" ? /* @__PURE__ */ e("span", { role: "img", "aria-label": "High priority", className: i.urgent, children: "!" }) : /* @__PURE__ */ e("span", { role: "img", "aria-label": `Priority ${t} of 4`, className: i.bars, children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ e("span", { className: i.bar, "data-on": n <= t || void 0 }, n)) });
}
function pt(t) {
  return t.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
function L({ icon: t, label: n, count: l }) {
  return /* @__PURE__ */ s(R, { children: [
    t && /* @__PURE__ */ e("span", { className: i.glyph, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.label, children: n }),
    l !== void 0 && l > 0 && /* @__PURE__ */ e("span", { className: i.count, "aria-hidden": "true", children: l })
  ] });
}
function ut(t) {
  return t.primary ? "primary" : t.destructive ? "danger" : "secondary";
}
function ee({
  action: t,
  selected: n,
  disabled: l,
  collapsible: r
}) {
  const d = {
    variant: ut(t),
    size: "sm",
    className: r ? i.collapsible : void 0,
    title: r ? t.label : void 0
  }, u = /* @__PURE__ */ e(L, { icon: t.icon, label: t.label });
  return t.items ? /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { disabled: l, render: /* @__PURE__ */ e(S, { ...d }), children: u }),
    /* @__PURE__ */ e(I, { label: t.label, children: t.items.map((c) => /* @__PURE__ */ e(C, { icon: c.icon, destructive: c.destructive, onClick: () => c.onClick(n), children: c.label }, c.label)) })
  ] }) : /* @__PURE__ */ e(S, { type: "button", ...d, disabled: l, onClick: () => t.onClick?.(n), children: u });
}
function I({ label: t, align: n = "start", children: l }) {
  const r = we();
  return /* @__PURE__ */ e(o.Portal, { children: /* @__PURE__ */ e(o.Positioner, { className: i.positioner, side: "bottom", align: n, sideOffset: 6, collisionPadding: 12, children: /* @__PURE__ */ e(o.Popup, { ...r, className: i.menu, "aria-label": t, children: l }) }) });
}
function C({
  icon: t,
  destructive: n,
  disabled: l,
  onClick: r,
  children: d
}) {
  return /* @__PURE__ */ s(o.Item, { className: i.item, "data-destructive": n || void 0, disabled: l, onClick: r, children: [
    t && /* @__PURE__ */ e("span", { className: i.itemIcon, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("span", { className: i.itemText, children: d })
  ] });
}
function x({ radio: t }) {
  const n = t ? o.RadioItemIndicator : o.CheckboxItemIndicator;
  return /* @__PURE__ */ e("span", { className: i.itemIcon, children: /* @__PURE__ */ e(n, { className: i.itemCheck, render: /* @__PURE__ */ e(Ne, { "aria-hidden": "true" }) }) });
}
function mt({
  rows: t,
  columns: n,
  filter: l,
  onChange: r
}) {
  const d = re(l);
  function u(c, f, h) {
    const b = (l[c] ?? []).filter((M) => M !== f);
    r({ ...l, [c]: h ? [...b, f] : b });
  }
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(
      o.Trigger,
      {
        "aria-label": d > 0 ? `Filter, ${d} active` : "Filter",
        render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: "Filter" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(fe, { "aria-hidden": "true" }), label: "Filter", count: d })
      }
    ),
    /* @__PURE__ */ s(I, { label: "Filter rows", children: [
      n.filter((c) => c.filterable).map((c, f) => /* @__PURE__ */ s(o.Group, { children: [
        f > 0 && /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: c.header }),
        ke(c, t).map((h) => /* @__PURE__ */ s(
          o.CheckboxItem,
          {
            className: i.item,
            "aria-label": `${h.label}, ${h.count} ${h.count === 1 ? "row" : "rows"}`,
            checked: l[c.id]?.includes(h.key) ?? !1,
            onCheckedChange: (b) => u(c.id, h.key, b),
            children: [
              /* @__PURE__ */ e(x, {}),
              /* @__PURE__ */ e("span", { className: i.itemText, children: h.label }),
              /* @__PURE__ */ e("span", { className: i.itemCount, children: h.count })
            ]
          },
          h.key
        ))
      ] }, c.id)),
      d > 0 && /* @__PURE__ */ s(R, { children: [
        /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, { "aria-hidden": "true" }), onClick: () => r({}), children: "Clear filters" })
      ] })
    ] })
  ] });
}
function ft({
  columns: t,
  sort: n,
  onChange: l
}) {
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(
      o.Trigger,
      {
        "aria-label": n ? "Sort, 1 active" : "Sort",
        render: /* @__PURE__ */ e(S, { variant: "secondary", size: "sm", className: i.collapsible, title: "Sort" }),
        children: /* @__PURE__ */ e(L, { icon: /* @__PURE__ */ e(be, { "aria-hidden": "true" }), label: "Sort", count: n ? 1 : 0 })
      }
    ),
    /* @__PURE__ */ s(I, { label: "Sort rows", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Sort by" }),
        /* @__PURE__ */ e(
          o.RadioGroup,
          {
            value: n?.columnId ?? null,
            onValueChange: (r) => r && l({ columnId: r, direction: n?.direction ?? "asc" }),
            children: t.filter((r) => r.sortable !== !1).map((r) => /* @__PURE__ */ s(o.RadioItem, { value: r.id, className: i.item, children: [
              /* @__PURE__ */ e(x, { radio: !0 }),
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
            onValueChange: (r) => n && r && l({ ...n, direction: r }),
            children: ["asc", "desc"].map((r) => {
              const d = r === "asc" ? te : _e;
              return /* @__PURE__ */ s(o.RadioItem, { value: r, disabled: !n, className: i.item, children: [
                /* @__PURE__ */ e(x, { radio: !0 }),
                /* @__PURE__ */ e("span", { className: i.itemText, children: r === "asc" ? "Ascending" : "Descending" }),
                /* @__PURE__ */ e(d, { className: i.itemTrail, "aria-hidden": "true" })
              ] }, r);
            })
          }
        )
      ] }),
      n && /* @__PURE__ */ s(R, { children: [
        /* @__PURE__ */ e(o.Separator, { className: i.separator }),
        /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(j, { "aria-hidden": "true" }), onClick: () => l(null), children: "Clear sort" })
      ] })
    ] })
  ] });
}
function bt({
  columns: t,
  hidden: n,
  onChange: l
}) {
  const r = t.filter((f) => n.has(f.id)).length, d = t.length - r === 1, u = r > 0 ? `Columns, ${r} hidden` : "Columns";
  function c(f, h) {
    const b = new Set(n);
    h ? b.delete(f) : b.add(f), l(b);
  }
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": u, title: u }), children: r > 0 ? /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) : /* @__PURE__ */ e(J, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(I, { label: "Columns", align: "end", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Columns" }),
        t.filter((f) => f.hideable !== !1).map((f) => {
          const h = !n.has(f.id);
          return /* @__PURE__ */ s(
            o.CheckboxItem,
            {
              className: i.item,
              checked: h,
              disabled: h && d,
              onCheckedChange: (b) => c(f.id, b),
              children: [
                /* @__PURE__ */ e(x, {}),
                /* @__PURE__ */ e("span", { className: i.itemText, children: f.header })
              ]
            },
            f.id
          );
        })
      ] }),
      /* @__PURE__ */ e(o.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(J, { "aria-hidden": "true" }), disabled: r === 0, onClick: () => l(/* @__PURE__ */ new Set()), children: "Show all columns" })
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
  onReset: l
}) {
  return /* @__PURE__ */ s(o.Root, { children: [
    /* @__PURE__ */ e(o.Trigger, { render: /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": "More actions", title: "More actions" }), children: /* @__PURE__ */ e(ge, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ s(I, { label: "More actions", align: "end", children: [
      /* @__PURE__ */ s(o.Group, { children: [
        /* @__PURE__ */ e(o.GroupLabel, { className: i.groupLabel, children: "Density" }),
        /* @__PURE__ */ e(o.RadioGroup, { value: t, onValueChange: (r) => n(r), children: _t.map(({ value: r, label: d }) => /* @__PURE__ */ s(o.RadioItem, { value: r, className: i.item, children: [
          /* @__PURE__ */ e(x, { radio: !0 }),
          /* @__PURE__ */ e("span", { className: i.itemText, children: d })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ e(o.Separator, { className: i.separator }),
      /* @__PURE__ */ e(C, { icon: /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }), onClick: l, children: "Reset view" })
    ] })
  ] });
}
export {
  Tt as Table,
  Lt as TableEntity,
  Rt as TablePerson,
  Mt as TablePriority,
  xt as parseCsv
};
