import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as F, Fragment as ze } from "react/jsx-runtime";
import { c as ht, f as ho } from "./chunks/keyboard-CWo-RCLL.js";
import { b as mo, u as po } from "./chunks/use-option-window-BevnTUKg.js";
import { u as yo } from "./chunks/use-drag-DxpD1QCo.js";
import { c as go } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as tt, isTypeaheadKey as wo, labelOf as bo, inputHints as Zn } from "@ui-sdk/core";
import { useRef as Y, useState as Z, useLayoutEffect as He, useEffect as nt, memo as vo, useId as ko, useMemo as ce, useCallback as Te, useDeferredValue as Jn } from "react";
import { S as Ne } from "./chunks/spring-D7E6BJgv.js";
import { u as De } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as xo } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconFold as _o, IconSelector as Co, IconFileSpreadsheet as $o, IconFileText as So, IconSortDescending as No, IconSortAscending as Do, IconListTree as Io, IconEyeOff as Mo, IconPinOff as To, IconPin as Lo, IconMinus as Fo, IconTrash as Eo, IconCopy as Ro, IconX as Ao, IconChevronLeft as Po, IconChevronRight as Uo, IconChevronDown as Oo, IconArrowUp as Bo, IconCheck as Ko, IconDownload as zo, IconBaselineDensityLarge as Ho, IconBaselineDensitySmall as Wo, IconBaselineDensityMedium as Go, IconColumns3 as Yo, IconFilter as jo, IconArrowForwardUp as Vo, IconArrowBackUp as qo, IconRotate as Xo, IconSearch as Zo } from "@tabler/icons-react";
import { usePuiPortalProps as Jo } from "./theme.js";
import { u as Qo } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as ea } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as ta } from "react-dom";
import { S as na } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const ra = "−", hr = 864e5, oa = { month: "short", day: "numeric", year: "numeric" }, aa = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Qn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), er = /* @__PURE__ */ new Map(), tr = /* @__PURE__ */ new Map();
function We(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function rt(t) {
  return t == null || t === "";
}
function de(t, n) {
  if (rt(t)) return "";
  if (typeof t == "number" && We(n.type)) {
    const o = sa(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? ra : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && gt(t) ? ia(t, n.dateFormat) : String(t);
}
function sa(t, n) {
  let o = er.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), er.set(n, o)), o.format(t);
}
function rn(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (We(l)) {
    const _ = mr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  if (l === "date") {
    const _ = pr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  const p = o ?? n.options;
  if (!p?.length) return { ok: !0, value: s };
  const y = s.toLowerCase(), m = p.find((_) => _.toLowerCase() === y);
  return m === void 0 ? { ok: !1 } : { ok: !0, value: m };
}
function mr(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const s = Number(n);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function pr(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return Tt(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (s) return Tt(+s[3], nr(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return l ? Tt(+l[3], nr(l[2]), +l[1]) : null;
}
function nr(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : aa.findIndex((o) => o.startsWith(n)) + 1;
}
function Tt(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Et(t, n) ? yt(t, n, o) : null;
}
function yt(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Et(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function mn(t) {
  const [n, o, s] = t.split("-").map(Number);
  return [n, o, s];
}
function yr(t) {
  const [n, o, s] = mn(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(n, o - 1, s), l;
}
function gr(t) {
  return yr(t).getTime() / hr;
}
function la(t) {
  const n = new Date(t * hr);
  return yt(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function ia(t, n) {
  if (!gt(t)) return t;
  const o = JSON.stringify(n ?? null);
  let s = tr.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...n ?? oa, timeZone: "UTC" }), tr.set(o, s)), s.format(yr(t));
}
function gt(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, s] = mn(t);
  return Tt(n, o, s) !== null;
}
function wr(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const w = n(s[0]), k = n(s[1]);
    if (!w || !k) return "invalid";
    const L = w[0] < k[0] ? w[0] : k[0], b = w[1] > k[1] ? w[1] : k[1];
    return (E) => E >= L && E <= b;
  }
  const [, l = "=", p] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(p);
  if (!y) return "invalid";
  const [m, _] = y;
  switch (l) {
    case ">":
      return (w) => w > _;
    case ">=":
      return (w) => w >= m;
    case "<":
      return (w) => w < m;
    case "<=":
      return (w) => w <= _;
    case "!=":
      return (w) => w < m || w > _;
    default:
      return (w) => w >= m && w <= _;
  }
}
function br(t) {
  return wr(t, (n) => {
    const o = mr(n.trim());
    return o === null ? null : [o, o];
  });
}
function vr(t) {
  return wr(t, ca);
}
function ca(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [l, p] = [+o[1], +o[2]];
    return p < 1 || p > 12 ? null : [yt(l, p, 1), yt(l, p, Et(l, p))];
  }
  const s = pr(n);
  return s ? [s, s] : null;
}
function et(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function da(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", s = et(n.slice(o.length).trim());
  return s ? o === "=" ? (l) => et(l) === s : o === "!" ? (l) => !et(l).includes(s) : (l) => et(l).includes(s) : null;
}
function ua(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const s = new Set(n);
    return (l) => s.has(rt(l) ? "" : String(l));
  }
  if (We(t.type)) {
    const s = br(n);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = vr(n);
    return typeof s == "function" ? (l) => gt(l) && s(l) : null;
  }
  const o = da(n);
  return o ? (s) => o(de(s, t)) : null;
}
function fa(t, n, o, s = t) {
  const l = [];
  for (const y of t) {
    const m = n[y.key], _ = m === void 0 ? null : ua(y, m);
    _ && l.push((w) => _(w[y.key]));
  }
  const p = et(o).split(/\s+/).filter(Boolean);
  return p.length && l.push((y) => {
    const m = et(s.map((_) => de(y[_.key], _)).join(" "));
    return p.every((_) => m.includes(_));
  }), l.length ? (y) => l.every((m) => m(y)) : null;
}
function ha(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(s)) ?? 1 / 0) || Qn.compare(String(o), String(s));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Qn.compare(String(n), String(o));
}
function rr(t, n, o) {
  const s = n.flatMap(({ key: l, dir: p }) => {
    const y = o.find((m) => m.key === l);
    return y ? [{ key: l, sign: p === "desc" ? -1 : 1, compare: ha(y) }] : [];
  });
  return [...t].sort((l, p) => {
    for (const { key: y, sign: m, compare: _ } of s) {
      const w = l[y], k = p[y], L = rt(w), b = rt(k);
      if (L || b) {
        if (L !== b) return L ? 1 : -1;
        continue;
      }
      const E = _(w, k);
      if (E) return E * m;
    }
    return 0;
  });
}
function kr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function un(t, n, o) {
  if (o === "none") return null;
  const s = t.map((y) => y[n.key]);
  if (o === "count") return s.filter((y) => !rt(y)).length;
  const l = s.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!l.length) return null;
  if (o === "min") return l.reduce((y, m) => Math.min(y, m));
  if (o === "max") return l.reduce((y, m) => Math.max(y, m));
  const p = l.reduce((y, m) => y + m, 0);
  return o === "average" ? p / l.length : p;
}
function xr(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function or(t) {
  return t.map((n) => n.map((o) => xr(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function ma(t) {
  const n = t.replace(/\r\n?/g, `
`).replace(/\n$/, ""), o = [];
  let s = [], l = 0;
  for (; ; ) {
    let p = "";
    if (n[l] === '"')
      for (l++; l < n.length; ) {
        if (n[l] === '"') {
          if (n[l + 1] !== '"') {
            l++;
            break;
          }
          l++;
        }
        p += n[l++];
      }
    for (; l < n.length && n[l] !== "	" && n[l] !== `
`; ) p += n[l++];
    if (s.push(p), n[l] === "	") {
      l++;
      continue;
    }
    if (o.push(s), l >= n.length) return o;
    s = [], l++;
  }
}
function pa(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ya(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${pa(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function _r(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += _r(o));
  }), n;
}
function ga(t) {
  if (typeof DOMParser > "u") return null;
  const n = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return n ? Array.from(
    n.rows,
    (o) => Array.from(
      o.cells,
      (s) => _r(s).split(`
`).map((l) => l.trim()).join(`
`)
    )
  ) : null;
}
function wa(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => xr(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function ba(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, p) => Math.abs(l - (n + p * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function va(t) {
  if (t.length < 2 || !t.every(gt)) return null;
  const n = t.map(mn), o = n.map(([w, k]) => w * 12 + k - 1), s = o[1] - o[0], l = n.every(([, , w]) => w === n[0][2]) ? n[0][2] : 0, p = n.every(([w, k, L]) => L === Et(w, k)), y = l || (p ? 31 : 0);
  if (y && o.every((w, k) => w === o[0] + k * s))
    return (w) => {
      const k = o[0] + w * s, L = Math.floor(k / 12), b = k - L * 12 + 1;
      return yt(L, b, Math.min(y, Et(L, b)));
    };
  const m = t.map(gr), _ = m[1] - m[0];
  return m.every((w, k) => w === m[0] + k * _) ? (w) => la(m[0] + w * _) : null;
}
function ar(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const p = (s === "date" ? va(t) : ba(t)) ?? ((m) => t[(m % l + l) % l]), y = o ? l : -n;
  return Array.from({ length: n }, (m, _) => p(y + _));
}
const pn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", pt = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", sr = "http://schemas.openxmlformats.org/package/2006/relationships", ka = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, xa = 25569, _a = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function Ca(t, n, o = {}) {
  const s = Da(), l = $a(t, n, o, s), p = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), m = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${sr}"><Relationship Id="rId1" Type="${pt}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${pn}" xmlns:r="${pt}"><sheets><sheet name="${yn(p)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${sr}"><Relationship Id="rId1" Type="${pt}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${pt}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return Ta(m.map(([_, w]) => ({ name: _, data: y.encode(ka + w) })));
}
function $a(t, n, o, s) {
  const l = t.map(kr), p = Math.max(0, l.findIndex((U) => U !== "count")), y = [];
  let m = 1, _ = 0;
  const w = (U, O) => {
    _ = Math.max(_, O), y.push(`<row r="${m}"${O ? ` outlineLevel="${O}"` : ""}>${U.join("")}</row>`), m++;
  }, k = (U) => t.map((O, B) => B === p ? Lt(Ie(B, m), U, s.id("General", !0)) : ""), L = (U, O, B, A) => t.map((H, j) => {
    const z = l[j];
    if (z === "none") return j === p ? Lt(Ie(j, m), U, s.id("General", !0)) : "";
    if (B < O) return "";
    const ue = un(A, H, z), Q = ue !== null && z !== "count" && H.type === "percent" ? ue / 100 : ue, At = s.id(z === "count" ? "#,##0" : fn(H), !0), Ge = `${Ie(j, O)}:${Ie(j, B)}`;
    return `<c r="${Ie(j, m)}" s="${At}"><f>SUBTOTAL(${_a[z]},${Ge})</f>${Q === null ? "" : `<v>${Q}</v>`}</c>`;
  }), b = (U, O) => U.flatMap((B) => {
    if (!Sa(B))
      return w(t.map((j, z) => Na(Ie(z, m), B[j.key], j, s)), O), [B];
    w(k(B.label), O);
    const A = m, H = b(B.children, O + 1);
    return w(L(`${B.label} total`, A, m - 1, H), O), H;
  });
  w(t.map((U, O) => Lt(Ie(O, 1), U.label, s.id("General", !0))), 0);
  const E = b(n, 0);
  (o.totals ?? !0) && m > 2 && l.some((U) => U !== "none") && w(L("Total", 2, m - 1, E), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), M = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${Ie(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, C = t.map((U, O) => {
    const B = Math.round((o.widths?.[O] ?? U.width ?? 140) / 7 * 100) / 100;
    return `<col min="${O + 1}" max="${O + 1}" width="${B}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${pn}" xmlns:r="${pt}"><sheetViews><sheetView workbookViewId="0">${M}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${_ ? ` outlineLevelRow="${_}"` : ""}/>` + (C.length ? `<cols>${C.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Sa(t) {
  return Array.isArray(t.children);
}
function Na(t, n, o, s) {
  return rt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? We(o.type) ? on(t, o.type === "percent" ? n / 100 : n, s.id(fn(o), !1)) : on(t, n, s.id("General", !1)) : o.type === "date" && gt(n) ? on(t, gr(n) + xa, s.id(fn(o), !1)) : Lt(t, String(n), 0);
}
function fn(t) {
  const n = t.decimals ?? 0, o = n > 0 ? `.${"0".repeat(n)}` : "";
  switch (t.type) {
    case "number":
      return `#,##0${o}`;
    case "currency":
      return `"$"#,##0${o}`;
    case "percent":
      return `0${o}%`;
    case "date":
      return "mmm d, yyyy";
    default:
      return "General";
  }
}
function on(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""}><v>${n}</v></c>`;
}
function Lt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${yn(n)}</t></is></c>`;
}
function Ie(t, n) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${n}`;
}
function yn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Da() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (s) => s === "General" ? 0 : 164 + n.indexOf(s);
  return {
    id(s, l) {
      const p = t.findIndex((y) => y.format === s && y.bold === l);
      return p >= 0 ? p : (s !== "General" && !n.includes(s) && n.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = n.map((p) => `<numFmt numFmtId="${o(p)}" formatCode="${yn(p)}"/>`), l = t.map(
        (p) => `<xf numFmtId="${o(p.format)}" fontId="${p.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${pn}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const Ia = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function Ma(t) {
  let n = 4294967295;
  for (const o of t) n = Ia[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function an(t, n = new Uint8Array()) {
  const o = t.reduce((y, [m]) => y + m, 0), s = new Uint8Array(o + n.length), l = new DataView(s.buffer);
  let p = 0;
  for (const [y, m] of t)
    y === 2 ? l.setUint16(p, m, !0) : l.setUint32(p, m, !0), p += y;
  return s.set(n, o), s;
}
function Ta(t) {
  const n = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const k of t) {
    const L = n.encode(k.name), b = Ma(k.data), E = k.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, b], [4, E], [4, E], [2, L.length], [2, 0]], M = an([[4, 67324752], ...S], L);
    s.push(an([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], L)), o.push(M, k.data), l += M.length + E;
  }
  const p = s.reduce((k, L) => k + L.length, 0), y = an([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, p], [4, l], [2, 0]]), m = [...o, ...s, y], _ = new Uint8Array(m.reduce((k, L) => k + L.length, 0));
  let w = 0;
  for (const k of m)
    _.set(k, w), w += k.length;
  return _;
}
const La = {
  search: Zo,
  "rotate-ccw": Xo,
  "undo-2": qo,
  "redo-2": Vo,
  "list-filter": jo,
  "columns-3": Yo,
  "rows-3": Go,
  "rows-4": Wo,
  "rows-2": Ho,
  download: zo,
  check: Ko,
  "arrow-up": Bo,
  "chevron-down": Oo,
  "chevron-right": Uo,
  "chevron-left": Po,
  x: Ao,
  copy: Ro,
  trash: Eo,
  minus: Fo,
  pin: Lo,
  "pin-off": To,
  "eye-off": Mo,
  group: Io,
  "arrow-up-narrow-wide": Do,
  "arrow-down-wide-narrow": No,
  "file-text": So,
  "file-spreadsheet": $o,
  "chevrons-up-down": Co,
  "chevrons-down-up": _o
};
function W({ name: t, size: n = 16, strokeWidth: o, ...s }) {
  const l = La[t];
  return /* @__PURE__ */ d(l, { size: n, strokeWidth: o ?? "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s });
}
const Fa = "_root_snl6w_1", Ea = "_popover_snl6w_20", Ra = "_toolbar_snl6w_46", Aa = "_toolbarRow_snl6w_56", Pa = "_search_snl6w_65", Ua = "_rowCount_snl6w_110", Oa = "_toolSpacer_snl6w_119", Ba = "_toolGroup_snl6w_124", Ka = "_toolIcon_snl6w_132", za = "_toolButton_snl6w_133", Ha = "_bulkCount_snl6w_193", Wa = "_toolLabel_snl6w_209", Ga = "_scroller_snl6w_222", Ya = "_grid_snl6w_230", ja = "_head_snl6w_236", Va = "_headRow_snl6w_243", qa = "_filterRow_snl6w_244", Xa = "_gutterHead_snl6w_253", Za = "_headCell_snl6w_265", Ja = "_sortButton_snl6w_279", Qa = "_headLabel_snl6w_315", es = "_sortIcon_snl6w_321", ts = "_sortPriority_snl6w_343", ns = "_headMenuButton_snl6w_367", rs = "_resizer_snl6w_409", os = "_cell_snl6w_447", as = "_totalCell_snl6w_448", ss = "_filterCell_snl6w_449", ls = "_body_snl6w_485", is = "_row_snl6w_110", cs = "_gutter_snl6w_253", ds = "_rowNumber_snl6w_524", us = "_checkbox_snl6w_536", fs = "_checkboxMark_snl6w_585", hs = "_value_snl6w_656", ms = "_groupToggle_snl6w_690", ps = "_groupLabel_snl6w_712", ys = "_groupCount_snl6w_717", gs = "_rectLayer_snl6w_724", ws = "_selection_snl6w_735", bs = "_activeCell_snl6w_736", vs = "_fillPreview_snl6w_737", ks = "_fillHandle_snl6w_801", xs = "_editor_snl6w_829", _s = "_options_snl6w_876", Cs = "_option_snl6w_876", $s = "_foot_snl6w_910", Ss = "_totalsRow_snl6w_916", Ns = "_totalLabel_snl6w_941", Ds = "_totalValue_snl6w_948", Is = "_filterInput_snl6w_974", Ms = "_filterSelect_snl6w_975", Ts = "_filterSelectText_snl6w_1034", Ls = "_empty_snl6w_1045", Fs = "_emptyButton_snl6w_1056", Es = "_skeleton_snl6w_1072", Rs = "_statusBar_snl6w_1087", As = "_address_snl6w_1102", Ps = "_stats_snl6w_1108", Us = "_stat_snl6w_1087", Os = "_statLabel_snl6w_1121", Bs = "_statValue_snl6w_1125", Ks = "_status_snl6w_1087", zs = "_statusText_snl6w_1137", Hs = "_statusAction_snl6w_1145", Ws = "_srOnly_snl6w_1160", Gs = "_counter_snl6w_1171", Ys = "_digit_snl6w_1175", js = "_digitSizer_snl6w_1181", Vs = "_glyph_snl6w_1185", qs = "_menuItem_snl6w_1232", Xs = "_menuSeparator_snl6w_1269", Zs = "_menuScroll_snl6w_1275", Js = "_menuCheck_snl6w_1280", Qs = "_menuText_snl6w_1305", el = "_menuMeta_snl6w_1313", tl = "_menuFooter_snl6w_1320", nl = "_menuLink_snl6w_1328", rl = "_datePopover_snl6w_1351", ol = "_calendar_snl6w_1356", al = "_calendarHeader_snl6w_1360", sl = "_calendarTitle_snl6w_1369", ll = "_calendarNav_snl6w_1378", il = "_calendarToday_snl6w_1385", cl = "_calendarNavButton_snl6w_1386", dl = "_calendarWeekdays_snl6w_1411", ul = "_calendarWeek_snl6w_1411", fl = "_calendarGrid_snl6w_1431", hl = "_calendarDay_snl6w_1436", ml = "_calendarDayNumber_snl6w_1457", u = {
  root: Fa,
  popover: Ea,
  toolbar: Ra,
  toolbarRow: Aa,
  search: Pa,
  rowCount: Ua,
  toolSpacer: Oa,
  toolGroup: Ba,
  toolIcon: Ka,
  toolButton: za,
  bulkCount: Ha,
  toolLabel: Wa,
  scroller: Ga,
  grid: Ya,
  head: ja,
  headRow: Va,
  filterRow: qa,
  gutterHead: Xa,
  headCell: Za,
  sortButton: Ja,
  headLabel: Qa,
  sortIcon: es,
  sortPriority: ts,
  headMenuButton: ns,
  resizer: rs,
  cell: os,
  totalCell: as,
  filterCell: ss,
  body: ls,
  row: is,
  gutter: cs,
  rowNumber: ds,
  checkbox: us,
  checkboxMark: fs,
  value: hs,
  groupToggle: ms,
  groupLabel: ps,
  groupCount: ys,
  rectLayer: gs,
  selection: ws,
  activeCell: bs,
  fillPreview: vs,
  fillHandle: ks,
  editor: xs,
  options: _s,
  option: Cs,
  foot: $s,
  totalsRow: Ss,
  totalLabel: Ns,
  totalValue: Ds,
  filterInput: Is,
  filterSelect: Ms,
  filterSelectText: Ts,
  empty: Ls,
  emptyButton: Fs,
  skeleton: Es,
  statusBar: Rs,
  address: As,
  stats: Ps,
  stat: Us,
  statLabel: Os,
  statValue: Bs,
  status: Ks,
  statusText: zs,
  statusAction: Hs,
  srOnly: Ws,
  counter: Gs,
  digit: Ys,
  digitSizer: js,
  glyph: Vs,
  menuItem: qs,
  menuSeparator: Xs,
  menuScroll: Zs,
  menuCheck: Js,
  menuText: Qs,
  menuMeta: el,
  menuFooter: tl,
  menuLink: nl,
  datePopover: rl,
  calendar: ol,
  calendarHeader: al,
  calendarTitle: sl,
  calendarNav: ll,
  calendarToday: il,
  calendarNavButton: cl,
  calendarWeekdays: dl,
  calendarWeek: ul,
  calendarGrid: fl,
  calendarDay: hl,
  calendarDayNumber: ml
}, Rt = "cubic-bezier(0.22, 1, 0.36, 1)", pl = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    n.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function mt({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ F("span", { className: u.counter, children: [
    /* @__PURE__ */ d("span", { className: u.srOnly, children: t }),
    /* @__PURE__ */ d("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ F("span", { className: u.digit, children: [
        /* @__PURE__ */ d("span", { className: u.digitSizer, children: "0" }),
        yl.map((l, p) => /* @__PURE__ */ d("span", { className: u.glyph, "data-on": p === Number(o) || void 0, style: { transform: p === Number(o) ? "none" : `translateY(${(p - Number(o)) * 100}%)` }, children: l }, l))
      ] }, n.length - s) : /* @__PURE__ */ d("span", { children: o }, n.length - s)
    ) })
  ] });
}
const yl = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function lr({ swapKey: t, reduced: n, className: o, children: s }) {
  return /* @__PURE__ */ d(
    na,
    {
      swapKey: t,
      reduced: !1,
      bare: !0,
      as: "div",
      itemClassName: o,
      onEnter: (l) => l.animate(
        n ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: n ? 120 : 240, easing: Rt }
      ),
      onExit: (l) => l.animate(
        n ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: n ? 100 : 180, easing: Rt, fill: "forwards" }
      ),
      children: s
    }
  );
}
function gn({
  anchor: t,
  onClose: n,
  align: o = "start",
  role: s,
  label: l,
  id: p,
  className: y,
  focusFirst: m = !0,
  offset: _ = 4,
  children: w,
  onKeyDown: k
}) {
  const L = Jo(), b = Y(null), [E, S] = Z(null), M = Y(n);
  return M.current = n, He(() => {
    const C = () => {
      const U = b.current;
      if (!U) return;
      const O = t.getBoundingClientRect(), B = U.offsetWidth, A = U.offsetHeight;
      let H = o === "end" ? O.right - B : O.left;
      H = Math.max(8, Math.min(H, innerWidth - B - 8));
      let j = O.bottom + _, z = !0;
      j + A > innerHeight - 8 && O.top - _ - A > 8 && (j = O.top - _ - A, z = !1), S({ left: H, top: j, origin: `${o === "end" ? "right" : "left"} ${z ? "top" : "bottom"}` });
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [t, o, _]), nt(() => {
    m === "container" ? b.current?.focus({ preventScroll: !0 }) : m && (b.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? b.current)?.focus({ preventScroll: !0 });
  }, [t, m]), ea(!0, b, (C) => M.current(C ? "escape" : "outside"), t), ta(
    /* @__PURE__ */ d(
      "div",
      {
        ...L,
        ref: b,
        id: p,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${u.popover} ${y ?? ""}`,
        "data-state": "open",
        style: { ...L.style, left: E?.left ?? 0, top: E?.top ?? 0, transformOrigin: E?.origin, opacity: E ? void 0 : 0 },
        onKeyDown: (C) => {
          tt(C) || (k?.(C), !C.defaultPrevented && (C.key === "Escape" ? (C.preventDefault(), C.stopPropagation(), M.current("escape")) : C.key === "Tab" && (C.preventDefault(), M.current("tab"))));
        },
        children: w
      }
    ),
    document.body
  );
}
const gl = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function It({
  anchor: t,
  onClose: n,
  label: o,
  entries: s,
  align: l = "end",
  id: p,
  offset: y,
  byPointer: m = !1
}) {
  const _ = Qo(!0), w = (b) => {
    const E = [...b.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = E.indexOf(document.activeElement), M = (C) => {
      b.preventDefault(), E[Math.max(0, Math.min(E.length - 1, C))]?.focus();
    };
    if (b.key === "ArrowDown") M(S + 1);
    else if (b.key === "ArrowUp") M(S < 0 ? E.length - 1 : S - 1);
    else if (b.key === "Home") M(0);
    else if (b.key === "End") M(E.length - 1);
    else if (b.key !== " " && wo(b.nativeEvent)) {
      const C = _(b.key, E.map(bo), S);
      C >= 0 && M(C);
    }
  }, k = s.some((b) => b.kind === "checkbox"), L = s.map((b, E) => {
    if (b.kind === "separator") return /* @__PURE__ */ d("div", { role: "separator", "aria-orientation": "horizontal", className: u.menuSeparator }, E);
    const S = () => {
      b.disabled || (b.onSelect(), b.keepOpen || n("select"));
    };
    return /* @__PURE__ */ F(
      "div",
      {
        role: gl[b.kind],
        "aria-checked": b.kind === "item" ? void 0 : !!b.checked,
        "aria-disabled": b.disabled || void 0,
        "data-state": b.kind === "item" ? void 0 : b.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: u.menuItem,
        onClick: S,
        onKeyDown: (M) => {
          (M.key === "Enter" || M.key === " ") && (M.preventDefault(), S());
        },
        onPointerMove: (M) => M.currentTarget.focus({ preventScroll: !0 }),
        children: [
          b.kind === "checkbox" ? /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": b.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(W, { name: "check", size: 12, strokeWidth: 2.25 }) }) : b.icon && /* @__PURE__ */ d(W, { name: b.icon }),
          /* @__PURE__ */ d("span", { className: u.menuText, children: b.label }),
          b.trailing && /* @__PURE__ */ d(W, { name: b.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          b.kind === "radio" && b.checked ? /* @__PURE__ */ d("span", { className: u.menuMeta, "data-state": "checked", children: /* @__PURE__ */ d(W, { name: "check", size: 16 }) }) : b.meta && /* @__PURE__ */ d("span", { className: u.menuMeta, children: b.meta })
        ]
      },
      E
    );
  });
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: p, onKeyDown: w, offset: y, focusFirst: m ? "container" : !0, children: k ? /* @__PURE__ */ F(ze, { children: [
    /* @__PURE__ */ d("div", { className: u.menuScroll, children: L.filter((b, E) => s[E].kind === "checkbox") }),
    L.filter((b, E) => s[E].kind !== "checkbox")
  ] }) : L });
}
const ir = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), cr = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), wl = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ge = 864e5, we = (t) => new Date(t).toISOString().slice(0, 10), Ft = (t) => Date.parse(`${t}T00:00:00Z`), dr = () => {
  const t = /* @__PURE__ */ new Date();
  return we(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Mt = (t, n) => {
  const o = new Date(Ft(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), p = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return we(l + (Math.min(s, p) - 1) * ge);
};
function bl({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, p] = Z(t ?? dr()), y = Y(null), m = Y(`dg-cal-${Math.random().toString(36).slice(2)}`).current, _ = new Date(Ft(l)), w = Date.UTC(_.getUTCFullYear(), _.getUTCMonth(), 1), k = w - new Date(w).getUTCDay() * ge, L = dr(), b = _.getUTCMonth();
  nt(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const E = (S) => {
    const M = Ft(l), C = new Date(M).getUTCDay(), U = {
      ArrowLeft: () => we(M - ge),
      ArrowRight: () => we(M + ge),
      ArrowUp: () => we(M - 7 * ge),
      ArrowDown: () => we(M + 7 * ge),
      Home: () => we(M - C * ge),
      End: () => we(M + (6 - C) * ge),
      PageUp: () => Mt(l, S.shiftKey ? -12 : -1),
      PageDown: () => Mt(l, S.shiftKey ? 12 : 1)
    };
    U[S.key] ? (S.preventDefault(), p(U[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(l)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), s());
  };
  return /* @__PURE__ */ F("section", { className: u.calendar, "aria-labelledby": m, children: [
    /* @__PURE__ */ F("div", { className: u.calendarHeader, children: [
      /* @__PURE__ */ d("h2", { id: m, className: u.calendarTitle, "aria-live": "polite", children: ir.format(w) }),
      /* @__PURE__ */ F("div", { className: u.calendarNav, children: [
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarToday, "aria-label": `Today, ${cr.format(Ft(L))}`, onClick: () => p(L), children: "Today" }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Previous month", onClick: () => p(Mt(l, -1)), children: /* @__PURE__ */ d(W, { name: "chevron-left" }) }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Next month", onClick: () => p(Mt(l, 1)), children: /* @__PURE__ */ d(W, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: u.calendarWeekdays, "aria-hidden": !0, children: wl.map((S) => /* @__PURE__ */ d("span", { children: S }, S)) }),
    /* @__PURE__ */ d("div", { ref: y, role: "grid", className: u.calendarGrid, "aria-label": `${n}, ${ir.format(w)}`, onKeyDown: E, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ d("div", { role: "row", className: u.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((M) => {
      const C = k + (S * 7 + M) * ge, U = we(C);
      return /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": U,
          "aria-label": cr.format(C),
          "aria-selected": U === t,
          tabIndex: U === l ? 0 : -1,
          "data-outside": new Date(C).getUTCMonth() !== b || void 0,
          "data-today": U === L || void 0,
          className: u.calendarDay,
          onClick: () => o(U),
          children: /* @__PURE__ */ d("span", { className: u.calendarDayNumber, children: new Date(C).getUTCDate() })
        },
        M
      );
    }) }, S)) })
  ] });
}
const vl = { compact: 32, standard: 40, comfortable: 48 }, kl = 40, xl = 6, _l = 560, Cl = 100, $l = [], Sl = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), ye = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), se = (t, n, o) => Math.max(n, Math.min(o, t)), J = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, sn = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, Nl = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", ln = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function cn(t) {
  return t.aggregate ?? kr(t);
}
function hn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return de(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...n, decimals: s });
}
function Dl(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return hn(t, n, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${s}`;
}
function ur(t, n, o) {
  const s = URL.createObjectURL(new Blob([n], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
const Me = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class Il {
  sel = [new Ne(0, Me), new Ne(0, Me), new Ne(0, Me), new Ne(0, Me)];
  act = [new Ne(0, Me), new Ne(0, Me), new Ne(0, Me), new Ne(0, Me)];
  selPinned = !1;
  actPinned = !1;
  reduced = !1;
  scrollLeft = 0;
  pinRight = 0;
  started = !1;
  el = {
    selLayer: null,
    sel: null,
    actLayer: null,
    act: null
  };
  raf = 0;
  last = 0;
  aim(n, o, s) {
    const l = (y, m) => {
      y[0].target = m.x, y[1].target = m.y, y[2].target = m.w, y[3].target = m.h;
    };
    n && l(this.sel, n), o && l(this.act, o);
    const p = n && n.pinned !== this.selPinned || o && o.pinned !== this.actPinned;
    if (this.selPinned = n?.pinned ?? !1, this.actPinned = o?.pinned ?? !1, s || this.reduced || !this.started || p) {
      for (const y of [...this.sel, ...this.act]) y.snap();
      this.started = !0, this.render();
      return;
    }
    this.raf || (this.last = -1, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (n) => {
    this.raf = 0;
    let o = this.last < 0 ? 1 / 60 : Math.min((n - this.last) / 1e3, 0.05);
    this.last = n;
    const s = [...this.sel, ...this.act];
    for (; o > 0; ) {
      const p = Math.min(o, 0.004166666666666667);
      for (const y of s) y.step(p);
      o -= p;
    }
    const l = s.some((p) => !p.resting);
    if (!l) for (const p of s) p.snap();
    this.render(), l && (this.raf = requestAnimationFrame(this.frame));
  };
  render() {
    this.write(this.el.selLayer, this.el.sel, this.sel, this.selPinned), this.write(this.el.actLayer, this.el.act, this.act, this.actPinned);
  }
  write(n, o, s, l) {
    if (!o || !n) return;
    const [p, y, m, _] = s.map((L) => Math.round(L.x * 1e3) / 1e3);
    l ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${m}px`, o.style.height = `${_}px`, o.style.transform = `translateX(${p}px) translateY(${y}px)`;
    const w = this.pinRight + this.scrollLeft - p, k = l || w <= 0 ? -8 : w;
    o.style.clipPath = k === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${k}px)`;
  }
}
const Ml = 40, dn = "\0loading:";
function Tl(t, n, o, s) {
  const l = JSON.stringify([n, o, s]), [p, y] = Z({ key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() }), m = Y(/* @__PURE__ */ new Map()), _ = p.key === l ? p : { key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  nt(() => {
    const k = m.current;
    return () => {
      for (const L of k.values()) L.abort();
      k.clear();
    };
  }, [l, t]);
  const w = Te((k, L) => {
    if (!t) return;
    const b = t.blockSize ?? 100, E = _.rowCount === null ? 0 : Math.max(0, Math.ceil(_.rowCount / b) - 1), S = se(Math.floor(k / b), 0, E), M = se(Math.floor(Math.max(k, L - 1) / b), 0, E);
    for (let C = S; C <= M; C++) {
      if (_.blocks.has(C) || m.current.has(C)) continue;
      const U = new AbortController();
      m.current.set(C, U), t.getRows({ start: C * b, end: (C + 1) * b, sort: n, filters: o, search: s, signal: U.signal }).then((O) => {
        U.signal.aborted || (m.current.delete(C), y((B) => {
          const A = B.key === l ? B : { blocks: /* @__PURE__ */ new Map() }, H = new Map(A.blocks);
          for (H.set(C, O.rows); H.size > Ml; ) {
            const j = [...H.keys()].sort((z, ue) => Math.abs(ue - C) - Math.abs(z - C))[0];
            H.delete(j);
          }
          return { key: l, rowCount: O.rowCount, blocks: H, totals: O.totals ?? A.totals };
        }));
      }).catch(() => m.current.delete(C));
    }
  }, [t, l, _.rowCount, _.blocks]);
  return { remote: _, loadRange: w };
}
const Ll = vo(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const m = n.item;
    return /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": m.level + 1, "aria-expanded": m.expanded, className: u.row, "data-group-row": "", "data-key": m.path, style: o, children: [
      n.gutter && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutter }),
      n.groupCells
    ] });
  }
  const { r: s } = n.item, l = n.row, p = n.gutter ? 2 : 1, y = l ? String(l[n.cols[0]?.key] ?? l.id) : "";
  return /* @__PURE__ */ F(
    "div",
    {
      role: "row",
      "aria-rowindex": n.ariaRow,
      "aria-selected": n.gutter ? n.checked : void 0,
      "aria-level": n.grouped ? n.item.level + 1 : void 0,
      "aria-busy": l ? void 0 : !0,
      className: u.row,
      "data-id": n.item.id,
      "data-active": n.active || void 0,
      "data-editing": n.editC >= 0 || void 0,
      style: o,
      children: [
        n.gutter && /* @__PURE__ */ F("div", { role: "gridcell", "aria-colindex": 1, className: u.gutter, "data-in-range": n.rangeC0 >= 0 || void 0, children: [
          n.rowNumbers && /* @__PURE__ */ d("span", { className: u.rowNumber, "aria-hidden": !0, children: s + 1 }),
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              role: "checkbox",
              "aria-checked": n.checked,
              "aria-label": `Select ${y}`,
              tabIndex: -1,
              className: u.checkbox,
              "data-state": n.checked ? "on" : "off",
              "data-check": s,
              children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(W, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        n.cols.map((m) => {
          const _ = n.editC === m.index;
          return /* @__PURE__ */ d(
            "div",
            {
              id: `${n.baseId}-${s}-${m.index}`,
              role: "gridcell",
              "aria-colindex": m.index + p,
              "aria-selected": n.cellSelection ? n.rangeC0 >= 0 && m.index >= n.rangeC0 && m.index <= n.rangeC1 : void 0,
              "aria-readonly": m.editable ? void 0 : !0,
              className: u.cell,
              "data-pinned": m.pinned || void 0,
              "data-pin-edge": m.pinEdge || void 0,
              "data-num": m.num || void 0,
              "data-editing": _ || void 0,
              "data-r": s,
              "data-c": m.index,
              style: { width: m.w, left: m.pinned ? m.x : void 0 },
              children: _ ? n.editor : l ? /* @__PURE__ */ d("span", { className: u.value, children: de(l[m.key], m.col) }) : /* @__PURE__ */ d("span", { className: u.skeleton })
            },
            m.key
          );
        })
      ]
    }
  );
});
function Fl({ id: t, label: n, options: o, active: s, onHighlight: l, onSelect: p }) {
  const y = Y(null), { listStyle: m, mapOptions: _ } = po(y, o.length, s);
  return /* @__PURE__ */ d("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: u.options, children: /* @__PURE__ */ d("div", { style: m, children: _(o, (w, k, L) => /* @__PURE__ */ d(
    "div",
    {
      id: `${t}-${k}`,
      role: "option",
      "aria-selected": k === s,
      "aria-posinset": k + 1,
      "aria-setsize": o.length,
      className: u.option,
      style: L,
      "data-active": k === s || void 0,
      onPointerDown: (b) => {
        b.preventDefault(), b.stopPropagation(), p(w);
      },
      onPointerMove: () => k !== s && l(k),
      children: w
    },
    w
  )) }) });
}
function ei(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: p = !0,
    selectionStats: y = !0,
    cellSelection: m = !0,
    toolbar: _ = !0,
    totals: w = !0,
    exportFormats: k = ["csv"],
    bulkActions: L,
    canDeleteRows: b = !0,
    exportFileName: E,
    loading: S = !1,
    emptyMessage: M = "No rows yet",
    dataSource: C
  } = t, U = ko().replace(/:/g, ""), O = xo(), B = !!C, A = !m, H = y && !A, j = B || A || t.rows !== void 0 && !t.onRowsChange, [z, ue] = De(t.rows, () => t.defaultRows ?? $l, t.onRowsChange), [Q, At] = De(t.sort, () => t.defaultSort ?? [], t.onSortChange), [Ge, wn] = De(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [Le, ot] = De(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [Fe, Pt] = De(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [at, bn] = De(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [wt, Cr] = De(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [vn, $r] = De(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [bt, Ut] = Z(""), [Ee, kn] = Z(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Ot, xn] = Z({}), [st, _n] = Z(() => /* @__PURE__ */ new Set()), [vt, Bt] = Z(() => ye(0, 0)), [Sr, kt] = Z(!1), Kt = Y(!1), [K, ae] = Z(null), [G, Cn] = Z(null), [Re, $n] = Z(null), [Nr, Dr] = Z(""), [xt, Sn] = Z(null), [be, Ir] = Z({ height: 400, width: 0 }), V = vl[wt], ve = l ? p ? 48 : 40 : 0, te = ce(() => new Set(Le), [Le]), Mr = ce(() => new Map(z.map((e) => [e.id, e])), [z]), Ae = Y(z);
  Ae.current = z;
  const T = ce(() => {
    const e = new Set(Fe), r = new Set(at), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], f = i.map(($) => Ot[$.key] ?? $.width ?? 140), c = i.filter(($) => r.has($.key)).length, h = f.slice(0, c).reduce(($, I) => $ + I, 0), v = be.width ? be.width * 0.55 - ve : 1 / 0, g = h > v && v > 0 ? v / h : 1, N = f.map(($, I) => I < c ? Math.max(i[I].minWidth ?? 72, Math.floor($ * g)) : $), x = N.reduce(($, I) => $ + I, 0) + ve;
    be.width > x && N.length && (N[N.length - 1] += be.width - x);
    let D = ve;
    return i.map(($, I) => {
      const ee = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: I,
        x: D,
        w: N[I],
        pinned: I < c,
        pinEdge: I === c - 1,
        num: We(ee),
        editable: $.editable !== !1 && !j,
        options: ee === "select" ? $.options : void 0
      };
      return D += N[I], he;
    });
  }, [n, Fe, at, Ot, ve, be.width, j]), zt = T.some((e) => e.editable), ke = Y(T);
  ke.current = T;
  const Pe = T.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ve), Tr = T.length ? T[T.length - 1].x + T[T.length - 1].w : ve, Ye = Te(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of z) {
        const i = a[e.key];
        if (i != null && i !== "" && r.add(String(i)), r.size >= 200) break;
      }
      return [...r];
    },
    [z]
  ), Ht = Jn(Ge), Wt = Jn(bt), Lr = ce(() => z.map((e) => e.id).join(""), [z]), { remote: me, loadRange: Nn } = Tl(C, Q, Ht, Wt), Dn = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of me.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [me.blocks]), X = C ? Dn : Mr, Fr = T.map((e) => e.key).join(""), In = ce(() => {
    if (C) return [];
    const e = Ae.current, r = ke.current.map((c) => c.col), a = fa(n, Ht, Wt, r), i = a ? e.filter(a) : e;
    return (Q.length ? rr(i, Q, n) : i).map((c) => c.id);
  }, [n, Ht, Wt, Q, Fr, Lr, C]), pe = ce(() => vn.filter((e) => n.some((r) => r.key === e)), [vn, n]), R = ce(() => {
    if (C) {
      const c = C.blockSize ?? 100, h = me.rowCount ?? c, v = Array.from({ length: h }, (g, N) => me.blocks.get(Math.floor(N / c))?.[N % c]?.id ?? `${dn}${N}`);
      return { items: v.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: v, itemOf: v.map((g, N) => N), filteredIds: v };
    }
    const e = In.filter((c) => X.has(c));
    if (!pe.length || B)
      return { items: e.map((c, h) => ({ kind: "row", id: c, r: h, level: 0 })), ids: e, itemOf: e.map((c, h) => h), filteredIds: e };
    const r = [], a = [], i = [], f = (c, h, v) => {
      const g = pe[h], N = n.find((I) => I.key === g), x = /* @__PURE__ */ new Map();
      for (const I of c) {
        const ee = X.get(I)[g] ?? null, he = ee === null || ee === "" ? "" : String(ee);
        let Qe = x.get(he);
        Qe || x.set(he, Qe = { value: ee, ids: [] }), Qe.ids.push(I);
      }
      const D = Q.find((I) => I.key === g)?.dir ?? "asc", $ = rr(
        [...x.values()].map((I, ee) => ({ id: String(ee), [g]: I.value })),
        [{ key: g, dir: D }],
        n
      ).map((I) => [...x.values()][Number(I.id)]);
      for (const I of $) {
        const ee = `${v}${g}=${I.value ?? ""}`, he = !st.has(ee);
        if (r.push({ kind: "group", path: ee, key: g, value: I.value, label: I.value === null || I.value === "" ? "(Empty)" : de(I.value, N), level: h, ids: I.ids, expanded: he }), !!he)
          if (h + 1 < pe.length) f(I.ids, h + 1, ee);
          else
            for (const Qe of I.ids)
              i.push(r.length), r.push({ kind: "row", id: Qe, r: a.length, level: h + 1 }), a.push(Qe);
      }
    };
    return f(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [In, X, pe, st, n, Q, B, C, me]), xe = Y(R);
  xe.current = R;
  const je = R.ids.length, Ue = T.length, Er = !C && R.filteredIds.length !== z.length, Oe = ce(() => {
    const e = (r) => ({ r: se(r.r, 0, Math.max(0, je - 1)), c: se(r.c, 0, Math.max(0, Ue - 1)) });
    return { anchor: e(vt.anchor), focus: e(vt.focus), active: e(vt.active) };
  }, [vt, je, Ue]), P = Sl(Oe), ne = Oe.active, re = je === 0 || Ue === 0, Gt = Y(null), _e = Y(null), Ve = Y(null), lt = Y(null), le = Y(null);
  le.current || (le.current = new Il()), le.current.reduced = O;
  const Mn = Y(null), ie = Y({ sel: Oe, edit: K, view: R, cols: T, rows: z, checked: te, range: P });
  ie.current = { sel: Oe, edit: K, view: R, cols: T, rows: z, checked: te, range: P };
  const it = Y([]), Yt = Y(null), ct = kl + (Ee ? 40 : 0), _t = w ? 40 : 0, { indices: Rr, start: Tn, end: Ln, virtual: Ar } = mo(
    _e,
    {
      count: S ? 0 : R.items.length,
      height: V,
      overscan: xl,
      active: R.itemOf[ne.r],
      editing: K ? R.itemOf[K.r] : void 0
    }
  ), Pr = Ar?.size() ?? 0;
  nt(() => {
    Nn(Tn, Ln);
  }, [Nn, Tn, Ln]);
  const Ur = Y(0), q = Te((e, r = !1, a) => {
    Dr(e), r && $n({ text: e, key: ++Ur.current, action: a });
  }, []);
  He(() => {
    const e = _e.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: c, clientWidth: h } = e;
      Ir((v) => v.height === c && v.width === h ? v : { height: c, width: h });
    };
    let a = -1;
    const i = () => {
      a !== e.scrollLeft && (a = e.scrollLeft, le.current.scrollLeft = a, le.current.render(), Gt.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0));
    };
    r(), i();
    const f = new ResizeObserver(r);
    return f.observe(e), e.addEventListener("scroll", i, { passive: !0 }), () => {
      f.disconnect(), e.removeEventListener("scroll", i);
    };
  }, []);
  const Ct = Te(
    (e) => {
      const r = xe.current, a = ke.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], f = a[e.c1], c = r.itemOf[e.r0] * V, h = (r.itemOf[e.r1] + 1) * V;
      return { x: i.x, y: c, w: f.x + f.w - i.x, h: h - c, pinned: i.pinned };
    },
    [V]
  ), jt = `${T.map((e) => `${e.key}:${e.w}`).join(",")}|${V}|${R.items.length}|${Ee}`, Fn = Y(jt);
  He(() => {
    const e = le.current;
    e.pinRight = Pe, e.scrollLeft = _e.current?.scrollLeft ?? 0;
    const r = Fn.current !== jt;
    Fn.current = jt, e.aim(Ct(P), Ct({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), nt(() => () => le.current.stop(), []), He(() => {
    const e = Mn.current;
    if (!e) return;
    const r = xt ? Ct(xt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [xt, Ct]), He(() => {
    if (!it.current.length) return;
    const e = it.current;
    it.current = [];
    const r = xe.current, a = new Map(r.ids.map((i, f) => [i, f]));
    for (const { id: i, key: f } of e) {
      const c = a.get(i), h = ke.current.find((v) => v.key === f);
      c === void 0 || !h || document.getElementById(`${U}-${c}-${h.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: O ? 400 : 900, easing: Rt, pseudoElement: "::before" });
    }
  }), He(() => {
    const e = Yt.current;
    if (!e || (Yt.current = null, O)) return;
    const r = Ve.current?.querySelector(`.${u.body}`);
    if (!r) return;
    const a = xe.current, i = new Map(a.items.map((f, c) => [f.kind === "row" ? f.id : f.path, c]));
    for (const f of r.querySelectorAll("[data-id], [data-key]")) {
      const c = f.dataset.id ?? f.dataset.key, h = i.get(c);
      if (h === void 0) continue;
      const v = e.get(c), g = h * V;
      v === void 0 ? f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Rt }) : v !== g && f.animate([{ transform: `translateY(${v}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: pl });
    }
  }, [R, V, O]);
  const Or = () => {
    if (!Ve.current?.querySelector(`.${u.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = xe.current.items, i = _e.current?.scrollTop ?? 0, f = Math.min(a.length - 1, Math.floor((i + be.height + 400) / V));
    for (let c = Math.max(0, Math.ceil((i - 400) / V)); c <= f; c++) {
      const h = a[c];
      r.set(h.kind === "row" ? h.id : h.path, c * V);
    }
    Yt.current = r;
  }, [Ce] = Z(() => go(null, { limit: Cl })), [, En] = Z(0), Vt = Te(
    (e, r, a, i) => {
      const f = Ae.current;
      Ae.current = e, ue(e), Ce.record({ before: f, after: e, cells: r, label: a }), En((c) => c + 1), i && it.current.push(...r);
    },
    [Ce, ue]
  ), dt = Te(
    (e) => {
      const r = Ce.current, a = e ? Ce.redo() : Ce.undo(), i = a === void 0 ? null : e ? a : r;
      if (!i) {
        q(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const f = e ? i.after : i.before;
      Ae.current = f, ue(f), En((c) => c + 1), it.current.push(...i.cells), q(e ? "Redone" : "Undone", !0);
    },
    [Ce, ue, q]
  ), $t = (e, r, a) => {
    const i = xe.current, f = ke.current, c = /* @__PURE__ */ new Map(), h = [];
    for (const g of e) {
      const N = f[g.c], x = i.ids[g.r];
      if (!N || !x || !N.editable) continue;
      const D = X.get(x);
      if (!D || (D[N.key] ?? null) === g.value) continue;
      let $ = c.get(x);
      $ || c.set(x, $ = {}), $[N.key] = g.value, h.push({ id: x, key: N.key });
    }
    if (!h.length)
      return q(r(0), !0), 0;
    const v = Ae.current.map((g) => c.has(g.id) ? { ...g, ...c.get(g.id) } : g);
    return Vt(v, h, r(h.length), a), q(r(h.length), !0), h.length;
  }, qt = Te(
    (e, r, a = !0) => {
      const i = _e.current, f = xe.current, c = ke.current[r];
      if (!i || e < 0 || !c) return;
      const h = f.itemOf[e] * V, v = i.clientHeight - ct - _t;
      h < i.scrollTop ? i.scrollTop = h : h + V > i.scrollTop + v && (i.scrollTop = h + V - v), a && !c.pinned && (c.x - Pe < i.scrollLeft ? i.scrollLeft = c.x - Pe : c.x + c.w > i.scrollLeft + i.clientWidth && (i.scrollLeft = c.x + c.w - i.clientWidth));
    },
    [V, ct, _t, Pe]
  ), oe = Te(
    (e, r = !0) => {
      Bt(e), r && qt(e.focus.r, e.focus.c, !A);
    },
    [qt, A]
  ), $e = () => Ve.current?.focus({ preventScroll: !0 }), Xt = () => {
    kt(!1), Kt.current = !0, $e(), Kt.current = !1;
  }, qe = (e, r, a, i, f = {}) => {
    const c = T[r], h = R.ids[e];
    if (!c || !h) return;
    if (!c.editable) {
      q(`${c.col.label} is read only`);
      return;
    }
    const g = X.get(h)[c.key], N = c.col.type === "date" || c.num ? g == null ? "" : String(g) : de(g, c.col), x = i ?? N, D = c.options ?? (c.col.type === "select" ? Ye(c) : []), $ = Math.max(0, D.findIndex((I) => I.toLowerCase() === x.toLowerCase()));
    Bt(ye(e, r)), qt(e, r), ae({ r: e, c: r, text: x, mode: a, invalid: !1, shake: 0, list: !!f.list || a === "replace" && c.col.type === "select", highlight: $, calendar: !!f.calendar });
  }, Br = () => {
    ae(null), requestAnimationFrame($e);
  }, Be = (e, r) => {
    const a = ie.current.edit;
    if (!a) return !0;
    const i = T[a.c], f = R.ids[a.r], c = r ?? a.text, h = rn(c, i.col, i.col.type === "select" ? Ye(i) : void 0);
    if (!h.ok)
      return ae({ ...a, invalid: !0, shake: a.shake + 1 }), q(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const v = X.get(f);
    if (v && (v[i.key] ?? null) !== h.value) {
      const g = Ae.current.map((N) => N.id === f ? { ...N, [i.key]: h.value } : N);
      Vt(g, [{ id: f, key: i.key }], `Edited ${i.col.label}`, !1), q(`${i.col.label} set to ${de(h.value, i.col) || "empty"}`);
    }
    return ae(null), e && (oe(ye(se(a.r + e.r, 0, je - 1), se(a.c + e.c, 0, Ue - 1))), requestAnimationFrame($e)), !0;
  };
  He(() => {
    if (K && !K.calendar && document.activeElement !== lt.current) {
      const e = lt.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [K]);
  const Rn = (e, r = !1) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) {
      const f = X.get(R.ids[i]), c = [];
      for (let h = e.c0; h <= e.c1; h++) {
        const v = T[h], g = f?.[v.key];
        c.push(r && g != null && (v.num || v.col.type === "date") ? String(g) : de(g, v.col));
      }
      a.push(c);
    }
    return a;
  }, An = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let f = e.c0; f <= e.c1; f++) a.push({ r: i, c: f, value: T[f].col.type === "text" || !T[f].col.type ? "" : null });
    return $t(a, r, !1);
  };
  nt(() => {
    const e = () => document.activeElement === Ve.current, r = (i) => {
      if (!e() || ie.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const { range: f, sel: c } = ie.current, h = A ? { r0: c.active.r, r1: c.active.r, c0: 0, c1: ke.current.length - 1 } : f;
      i.clipboardData.setData("text/plain", or(Rn(h, !0))), i.clipboardData.setData("text/html", ya(Rn(h)));
      const v = (h.r1 - h.r0 + 1) * (h.c1 - h.c0 + 1);
      i.type === "cut" && !B && !A ? An(h, (g) => `Cleared ${J(g, "cell")}`) : q(A ? "Copied the row" : `Copied ${J(v, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || ie.current.edit || !i.clipboardData || B) return;
      i.preventDefault();
      const f = i.clipboardData.getData("text/html"), c = f && ga(f) || ma(i.clipboardData.getData("text/plain"));
      !c.length || !c[0].length || Kr(c);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Kr = (e) => {
    const r = ie.current.range, a = e.length, i = Math.max(...e.map((D) => D.length)), f = r.r1 - r.r0 + 1, c = r.c1 - r.c0 + 1, h = f % a === 0 && c % i === 0, v = h ? f : Math.min(a, je - r.r0), g = h ? c : Math.min(i, Ue - r.c0), N = [];
    let x = 0;
    for (let D = 0; D < v; D++)
      for (let $ = 0; $ < g; $++) {
        const I = T[r.c0 + $];
        if (!I.editable) continue;
        const ee = e[D % a][$ % i] ?? "", he = rn(ee, I.col, I.col.type === "select" ? Ye(I) : void 0);
        if (!he.ok) {
          x++;
          continue;
        }
        N.push({ r: r.r0 + D, c: r.c0 + $, value: he.value });
      }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + v - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), $t(N, (D) => `Pasted ${J(D, "cell")}${x ? `, skipped ${x} that did not fit` : ""}`, !0);
  }, zr = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const f = r.r1 > e.r1, c = f ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let h = e.c0; h <= e.c1; h++) {
        const v = T[h], g = [];
        for (let x = e.r0; x <= e.r1; x++) g.push(X.get(R.ids[x])?.[v.key] ?? null);
        ar(g, c, f, v.col.type).forEach((x, D) => a.push({ r: f ? e.r1 + 1 + D : r.r0 + D, c: h, value: x }));
      }
    } else {
      const f = r.c1 > e.c1, c = f ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let h = e.r0; h <= e.r1; h++) {
        const v = X.get(R.ids[h]), g = [];
        for (let x = e.c0; x <= e.c1; x++) g.push(v?.[T[x].key] ?? null);
        ar(g, c, f).forEach((x, D) => {
          const $ = f ? e.c1 + 1 + D : r.c0 + D, I = x === null ? { ok: !0, value: x } : rn(String(x), T[$].col, T[$].col.type === "select" ? Ye(T[$]) : void 0);
          I.ok && a.push({ r: h, c: $, value: I.value });
        });
      }
    }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ie.current.sel.active } }, !1), $t(a, (f) => `Filled ${J(f, "cell")}`, !0);
  }, Hr = () => {
    const e = P;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Pn({ ...e, r0: e.r0 - 1 });
    } else Pn(e);
  }, Pn = (e) => {
    const r = [], a = X.get(R.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let f = e.c0; f <= e.c1; f++) r.push({ r: i, c: f, value: a?.[T[f].key] ?? null });
    $t(r, (i) => `Filled down ${J(i, "cell")}`, !0);
  }, St = (e) => {
    const a = (C ? [...R.ids, ...Le.filter((i) => !R.ids.includes(i))] : z.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(dn));
    ot(a);
  }, Zt = Y(null), Un = (e, r = !1) => {
    const a = R.ids[e];
    if (!a) return;
    const i = new Set(te), f = !i.has(a), c = r && Zt.current ? R.ids.indexOf(Zt.current) : -1, h = c < 0 ? [a] : R.ids.slice(Math.min(c, e), Math.max(c, e) + 1);
    for (const v of h)
      v.startsWith(dn) || (f ? i.add(v) : i.delete(v));
    Zt.current = a, St(i), q(h.length > 1 ? `${f ? "Checked" : "Unchecked"} rows ${Math.min(c, e) + 1} to ${Math.max(c, e) + 1}` : `${f ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, Ke = R.filteredIds.length > 0 && R.filteredIds.every((e) => te.has(e)), Jt = !Ke && R.filteredIds.some((e) => te.has(e)), On = () => {
    St(Ke ? new Set([...te].filter((e) => !R.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...te, ...R.filteredIds])), q(Ke ? "Unchecked all rows" : `Checked ${J(R.filteredIds.length, "row")}`);
  }, Xe = C ? [...Dn.values()].filter((e) => te.has(e.id)) : z.filter((e) => te.has(e.id)), Wr = () => {
    if (!Xe.length) return;
    const e = Xe.length, r = z.filter((a) => !te.has(a.id));
    Vt(r, [], `Deleted ${J(e, "row")}`, !1), ot([]), $e(), q(`Deleted ${J(e, "row")}`, !0, { label: "Undo", run: () => dt(!1) });
  }, ut = (e) => {
    Or(), At(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    q(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Gr = (e, r) => {
    const a = Q.findIndex((c) => c.key === e), i = a >= 0 ? Q[a].dir : null, f = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return ut(f ? [{ key: e, dir: f }] : []);
    if (a < 0) return ut([...Q, { key: e, dir: "asc" }]);
    ut(f ? Q.map((c) => c.key === e ? { key: e, dir: f } : c) : Q.filter((c) => c.key !== e));
  }, Yr = (e, r) => {
    const a = { ...Ge };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, wn(a);
  }, jr = () => {
    wn({}), Ut(""), q("Filters cleared");
  }, Bn = (e, r) => {
    xn((a) => ({ ...a, [e.key]: se(Math.round(r), e.col.minWidth ?? 72, _l) }));
  }, Kn = E ?? Nl(o), zn = (e, r, a) => {
    const i = T.map((f) => f.col);
    if (e === "csv")
      ur(`${Kn}.csv`, wa(i, r), "text/csv;charset=utf-8");
    else {
      let f = r;
      if (a && pe.length) {
        const h = new Map(r.map((g) => [g.id, g])), v = (g, N) => {
          const x = [];
          let D = g;
          for (; D < R.items.length; ) {
            const $ = R.items[D];
            if ($.level < N) break;
            if ($.kind === "group")
              for (x.push({ label: $.label, children: $.expanded ? v(D + 1, N + 1) : $.ids.map((I) => h.get(I)).filter(Boolean) }), D++; D < R.items.length && R.items[D].level > N; ) D++;
            else
              x.push(h.get($.id)), D++;
          }
          return x;
        };
        f = v(0, 0);
      }
      const c = Ca(i, f, { sheetName: o, freezeColumns: T.filter((h) => h.pinned).length, totals: w, widths: T.map((h) => h.w) });
      ur(`${Kn}.xlsx`, c, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    q(`Exported ${J(r.length, "row")}`, !0);
  }, Hn = (e) => zn(e, R.filteredIds.map((r) => X.get(r)).filter(Boolean), !0), Wn = (e) => zn(e, Xe, !1), Vr = async () => {
    const e = [T.map((r) => r.col.label), ...Xe.map((r) => T.map((a) => de(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(or(e)), q(`Copied ${J(Xe.length, "row")}`, !0);
    } catch {
      q("Copy was blocked by the browser", !0);
    }
  }, Nt = Math.max(1, Math.floor((be.height - ct - _t) / V) - 1), qr = (e) => {
    if (tt(e) || e.target !== e.currentTarget || re) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: i, focus: f, active: c } = Oe, h = je - 1, v = Ue - 1, g = (x, D, $) => {
      e.preventDefault(), kt(!0), x = se(x, 0, h), D = se(D, 0, v), oe($ ? { anchor: i, focus: { r: x, c: D }, active: c } : ye(x, D));
    };
    if (A) {
      const x = (D) => {
        e.preventDefault(), kt(!0), oe(ye(se(D, 0, h), 0));
      };
      switch (a) {
        case "ArrowUp":
          return x(r ? 0 : c.r - 1);
        case "ArrowDown":
          return x(r ? h : c.r + 1);
        case "Home":
          return x(0);
        case "End":
          return x(h);
        case "PageUp":
          return x(c.r - Nt);
        case "PageDown":
          return x(c.r + Nt);
        case " ":
          return !l || r ? void 0 : (e.preventDefault(), Un(c.r, e.shiftKey));
        case "Escape":
          return Le.length ? (e.preventDefault(), ot([]), q("Cleared row checks")) : void 0;
      }
      l && ht(e, "a") && (e.preventDefault(), Ke || On());
      return;
    }
    const N = e.shiftKey ? f : c;
    if (a === "ArrowDown" && e.altKey) {
      const x = T[c.c];
      if (x.col.type === "select") return e.preventDefault(), qe(c.r, c.c, "edit", void 0, { list: !0 });
      if (x.col.type === "date") return e.preventDefault(), qe(c.r, c.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return g(r ? 0 : N.r - 1, N.c, e.shiftKey);
      case "ArrowDown":
        return g(r ? h : N.r + 1, N.c, e.shiftKey);
      case "ArrowLeft":
        return g(N.r, r ? 0 : N.c - 1, e.shiftKey);
      case "ArrowRight":
        return g(N.r, r ? v : N.c + 1, e.shiftKey);
      case "Home":
        return g(r ? 0 : N.r, 0, e.shiftKey);
      case "End":
        return g(r ? h : N.r, v, e.shiftKey);
      case "PageUp":
        return g(N.r - Nt, N.c, e.shiftKey);
      case "PageDown":
        return g(N.r + Nt, N.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(c.r - 1, c.c, !1) : qe(c.r, c.c, "edit");
      case "Escape":
        if (P.r0 !== P.r1 || P.c0 !== P.c1) return e.preventDefault(), oe(ye(c.r, c.c), !1);
        Le.length && (e.preventDefault(), ot([]), q("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), B || An(P, (x) => `Cleared ${J(x, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), oe({ anchor: { r: 0, c: P.c0 }, focus: { r: h, c: P.c1 }, active: { r: 0, c: P.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const x = R.ids.slice(P.r0, P.r1 + 1), D = x.every((I) => te.has(I)), $ = new Set(te);
      for (const I of x)
        D ? $.delete(I) : $.add(I);
      St($), q(`${D ? "Unchecked" : "Checked"} ${J(x.length, "row")}`);
      return;
    }
    if (r)
      return ht(e, "a") ? (e.preventDefault(), oe({ anchor: { r: 0, c: 0 }, focus: { r: h, c: v }, active: { r: 0, c: 0 } }, !1)) : ht(e, "d") && !B ? (e.preventDefault(), Hr()) : ht(e, e.shiftKey ? "shift+z" : "z") && !B ? (e.preventDefault(), dt(e.shiftKey)) : ht(e, "y") && !B ? (e.preventDefault(), dt(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !B && (e.preventDefault(), qe(c.r, c.c, "replace", a));
  }, Xr = (e) => {
    if (tt(e)) return;
    const r = ie.current.edit;
    if (!r) return;
    const a = T[r.c], i = a.col.type === "select", f = i ? Gn(r) : [];
    if (i && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const h = f.length;
      h && ae({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + h) % h });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), i && ae({ ...r, list: !0 }), a.col.type === "date" && ae({ ...r, calendar: !0 });
      return;
    }
    const c = () => i && r.list && f[r.highlight] !== void 0 ? f[r.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Be({ r: e.shiftKey ? -1 : 1, c: 0 }, c());
        return;
      case "Tab":
        e.preventDefault(), Be({ r: 0, c: e.shiftKey ? -1 : 1 }, c());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), r.list && i ? ae({ ...r, list: !1 }) : Br();
        return;
    }
    if (r.mode === "replace" && e.key.startsWith("Arrow") && !(i && r.list)) {
      e.preventDefault();
      const h = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Be({ r: h[0], c: h[1] });
    }
  }, Gn = (e) => {
    const r = T[e.c], a = Ye(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), f = a.filter((c) => c.toLowerCase().includes(i));
    return f.length ? f : a;
  }, fe = Y(null), Zr = (e, r) => {
    const a = _e.current, i = a.getBoundingClientRect(), f = e - i.left, c = f < Pe ? f : f + a.scrollLeft, h = r - i.top + a.scrollTop - ct, v = xe.current;
    let g = se(Math.floor(h / V), 0, v.items.length - 1);
    for (; g < v.items.length - 1 && v.items[g].kind === "group"; ) g++;
    const N = v.items[g];
    let x = N?.kind === "row" ? N.r : v.ids.length - 1;
    x = se(x, 0, v.ids.length - 1);
    const D = ke.current;
    let $ = D.findIndex((I) => c >= I.x && c < I.x + I.w);
    return $ < 0 && ($ = c < ve ? 0 : D.length - 1), f >= Pe && D[$]?.pinned && ($ = D.findIndex((I) => !I.pinned)), { r: x, c: Math.max(0, $) };
  }, Qt = () => {
    const e = fe.current, r = _e.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, f = e.y < a.top + ct + i ? -1 : e.y > a.bottom - _t - i ? 1 : 0, c = e.x < a.left + Pe + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (f || c) && (r.scrollTop += f * 14, r.scrollLeft += c * 14, Yn(e.x, e.y)), e.raf = requestAnimationFrame(Qt);
  }, Yn = (e, r) => {
    const a = fe.current;
    if (!a) return;
    const i = Zr(e, r), { sel: f, range: c } = ie.current;
    if (a.kind === "range")
      (i.r !== f.focus.r || i.c !== f.focus.c) && Bt({ anchor: f.anchor, focus: i, active: f.active });
    else {
      const h = i.r - c.r1, v = c.r0 - i.r, g = i.c - c.c1, N = c.c0 - i.c, x = Math.max(h, v), D = Math.max(g, N);
      let $ = null;
      x > 0 && x >= D ? $ = h > 0 ? { ...c, r1: i.r } : { ...c, r0: i.r } : D > 0 && ($ = g > 0 ? { ...c, c1: i.c } : { ...c, c0: i.c }), Sn($);
    }
  }, Jr = (e) => {
    if (e.button !== 0 || re) return;
    const r = e.target, a = r.closest("[data-check]");
    if (a) {
      e.preventDefault(), Un(Number(a.dataset.check), e.shiftKey);
      return;
    }
    if (r.closest(`.${u.groupToggle}`) || r.closest("input")) return;
    const i = e.pointerType === "touch";
    if (r.closest("[data-fill-handle]")) {
      if (B) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), fe.current = { kind: "fill", pointerId: e.pointerId, start: ne, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, fe.current.raf = requestAnimationFrame(Qt);
      return;
    }
    const f = r.closest("[data-r]");
    if (!f || K && !Be(null))
      return;
    const c = { r: Number(f.dataset.r), c: Number(f.dataset.c) };
    if (A) {
      oe(ye(c.r, 0), !1), i || (e.preventDefault(), Xt());
      return;
    }
    if (i) {
      fe.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), Xt(), e.shiftKey ? oe({ anchor: Oe.anchor, focus: c, active: Oe.active }, !1) : oe(ye(c.r, c.c), !1), e.currentTarget.setPointerCapture(e.pointerId), fe.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, fe.current.raf = requestAnimationFrame(Qt);
  }, Qr = (e) => {
    const r = fe.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Yn(e.clientX, e.clientY)));
  }, jn = (e) => {
    const r = fe.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), fe.current = null, r.kind === "fill") {
        const a = xt;
        Sn(null), a && zr(P, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && P.r0 === P.r1 && P.c0 === P.c1 ? qe(r.start.r, r.start.c, "edit") : oe(ye(r.start.r, r.start.c), !1), Xt());
    }
  }, eo = (e) => {
    const r = e.target.closest("[data-r]");
    !r || K || A || qe(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, to = yo(), no = (e, r) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget, i = e.clientX;
    a.setAttribute("data-active", ""), to(e, {
      onMove: ({ x: f }) => Bn(r, r.w + f - i),
      onEnd: (f, c) => {
        a.removeAttribute("data-active"), c && xn(Ot);
      }
    });
  }, Ze = (e, r, a = !0) => Cn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), ft = (e) => {
    const r = G?.anchor;
    Cn(null), e !== "outside" && e !== "select" && r?.focus(), e === "select" && r && document.contains(r) && r.focus();
  }, ro = (e) => {
    const r = e.col, a = [];
    if (r.sortable !== !1 && a.push(
      { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => ut([{ key: e.key, dir: "asc" }]) },
      { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => ut([{ key: e.key, dir: "desc" }]) },
      { kind: "separator" }
    ), r.filterable !== !1 && a.push({
      kind: "item",
      label: "Filter",
      icon: "list-filter",
      onSelect: () => {
        kn(!0), requestAnimationFrame(() => Gt.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !We(r.type)) && !B) {
      const f = pe.includes(e.key);
      a.push({ kind: "item", label: f ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => $r(f ? pe.filter((c) => c !== e.key) : [...pe, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => bn(at.filter((f) => f !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => bn([...at, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: T.length <= 1, onSelect: () => Pt([...Fe, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, oo = (e) => k.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), en = C ? me.rowCount === null ? "Loading rows" : J(me.rowCount, "row") : Er ? `${R.filteredIds.length.toLocaleString("en-US")} of ${J(z.length, "row")}` : J(z.length, "row"), Vn = re ? "" : P.r0 === P.r1 && P.c0 === P.c1 ? `${sn(ne.c)}${ne.r + 1}` : `${sn(P.c0)}${P.r0 + 1}:${sn(P.c1)}${P.r1 + 1}`, Je = ce(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let g = P.r0; g <= P.r1; g++) {
      const N = X.get(R.ids[g]);
      if (N)
        for (let x = P.c0; x <= P.c1; x++) {
          const D = N[T[x].key];
          D == null || D === "" || (e++, typeof D == "number" && T[x].num && (r += D, a++, i.add(T[x].col.type ?? "number")));
        }
    }
    const c = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...T.slice(P.c0, P.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, h = c.decimals ?? 0, v = Math.round(r / a * 10 ** (h + 1)) / 10 ** (h + 1);
    return {
      count: e,
      sum: a > 1 ? de(r, c) : null,
      avg: a > 1 ? de(v, { ...c, decimals: Number.isInteger(v * 10 ** h) ? h : h + 1 }) : null
    };
  }, [P.r0, P.r1, P.c0, P.c1, X, R.ids, T, re]), ao = ce(() => {
    if (!w) return [];
    if (C)
      return T.map((r) => {
        const a = cn(r.col), i = me.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = R.filteredIds.map((r) => X.get(r)).filter(Boolean);
    return T.map((r) => {
      const a = cn(r.col);
      return a === "none" ? null : { kind: a, value: un(e, r.col, a) };
    });
  }, [w, R.filteredIds, X, T, C, me.totals]), qn = 2 + (Ee ? 1 : 0), Dt = l ? 2 : 1, tn = pe.length > 0 && !B, Se = K ? T[K.c] : null, Xn = K ? `${U}-editor` : "", so = (() => {
    if (!K || !Se) return null;
    const e = X.get(R.ids[K.r]), r = e ? String(e[T[0]?.key] ?? e.id) : "", a = Se.col.type === "select", i = Se.col.type === "date", f = a ? Gn(K) : [], c = `${Xn}-options`;
    return /* @__PURE__ */ F(ze, { children: [
      /* @__PURE__ */ d(
        "input",
        {
          ref: lt,
          className: u.editor,
          "aria-label": `${Se.col.label} for ${r}`,
          "aria-invalid": K.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          ...Se.num && Zn("decimal", { enter: "done" }),
          placeholder: i ? "YYYY-MM-DD" : void 0,
          role: a || i ? "combobox" : void 0,
          "aria-haspopup": i ? "dialog" : void 0,
          "aria-expanded": a ? K.list : i ? K.calendar : void 0,
          "aria-controls": a || i ? c : void 0,
          "aria-activedescendant": a && K.list && f.length ? `${c}-${K.highlight}` : void 0,
          value: K.text,
          onChange: (h) => ae({ ...K, text: h.target.value, invalid: !1, highlight: 0, list: a ? K.list || K.mode === "replace" : !1 }),
          onKeyDown: Xr,
          onBlur: (h) => {
            const v = h.relatedTarget;
            v?.closest(`.${u.popover}`) || v === Ve.current || ie.current.edit?.calendar || ie.current.edit && !Be(null) && ae(null);
          }
        },
        K.shake
      ),
      a && K.list && /* @__PURE__ */ d(
        Fl,
        {
          id: c,
          label: `${Se.col.label} options`,
          options: f,
          active: K.highlight,
          onHighlight: (h) => ae({ ...K, highlight: h }),
          onSelect: (h) => Be({ r: 0, c: 0 }, h)
        }
      )
    ] });
  })(), lo = (e) => {
    const r = e.ids.map((a) => X.get(a)).filter(Boolean);
    return T.map((a, i) => {
      const f = cn(a.col), c = i > 0 && f !== "none" ? un(r, a.col, f) : null, h = c === null ? "" : hn(c, a.col, f);
      return /* @__PURE__ */ d(
        "div",
        {
          role: "gridcell",
          "aria-colindex": a.index + Dt,
          className: u.cell,
          "data-group-cell": "",
          "data-pinned": a.pinned || void 0,
          "data-pin-edge": a.pinEdge || void 0,
          "data-num": a.num || void 0,
          "aria-label": h ? `${e.label} ${a.col.label} ${ln[f].toLowerCase()} ${h}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: u.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((v) => v.key === e.key)?.label} ${e.label}, ${J(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => _n((v) => {
                const g = new Set(v);
                return g.has(e.path) ? g.delete(e.path) : g.add(e.path), g;
              }),
              children: [
                /* @__PURE__ */ d(W, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ d("span", { className: u.groupLabel, children: e.label }),
                /* @__PURE__ */ d("span", { className: u.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : h && /* @__PURE__ */ d("span", { className: u.value, "aria-hidden": !0, children: h })
        },
        a.key
      );
    });
  }, nn = Le.length > 0, io = Ce.canUndo() && !B, co = Ce.canRedo() && !B, uo = Object.keys(Ge).length > 0, fo = { "--row-h": `${V}px`, "--gutter-w": `${ve}px` };
  return /* @__PURE__ */ F(
    "div",
    {
      ref: Gt,
      className: u.root,
      "data-density": wt,
      "data-checking": nn || void 0,
      "data-row-numbers": p ? void 0 : "false",
      "data-cell-selection": A ? "false" : void 0,
      "data-keyboard": Sr || void 0,
      "data-menu-open": G ? "" : void 0,
      "data-locked": zt ? void 0 : "",
      style: fo,
      children: [
        _ && /* @__PURE__ */ d("div", { className: u.toolbar, children: /* @__PURE__ */ d(lr, { swapKey: nn ? "bulk" : "tools", reduced: O, className: u.toolbarRow, children: nn ? /* @__PURE__ */ F(ze, { children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                ot([]), $e();
              },
              children: /* @__PURE__ */ d(W, { name: "x" })
            }
          ),
          /* @__PURE__ */ F("span", { className: u.bulkCount, children: [
            /* @__PURE__ */ d(mt, { text: Le.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "aria-label": "Copy", onClick: Vr, children: [
            /* @__PURE__ */ d(W, { name: "copy" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ d(fr, { id: "bulk-export", menu: G, formats: k, onOpen: Ze, onExport: Wn }),
          L?.map((e) => /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(Xe), children: [
            e.icon,
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: e.label })
          ] }, e.label)),
          b && !B && /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Wr, children: [
            /* @__PURE__ */ d(W, { name: "trash" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ F(ze, { children: [
          /* @__PURE__ */ F("label", { className: u.search, children: [
            /* @__PURE__ */ d(W, { name: "search" }),
            /* @__PURE__ */ d(
              "input",
              {
                placeholder: "Search",
                ...Zn("search"),
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: bt,
                onChange: (e) => Ut(e.target.value),
                onKeyDown: (e) => {
                  tt(e) || (e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), $e()) : e.key === "Escape" && (e.preventDefault(), bt ? Ut("") : $e()));
                }
              }
            )
          ] }),
          /* @__PURE__ */ d("span", { className: u.rowCount, "aria-live": "polite", children: en }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          zt && /* @__PURE__ */ F("span", { className: u.toolGroup, children: [
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Undo", disabled: !io, onClick: () => dt(!1), children: /* @__PURE__ */ d(W, { name: "undo-2" }) }),
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Redo", disabled: !co, onClick: () => dt(!0), children: /* @__PURE__ */ d(W, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "aria-pressed": Ee, "aria-label": "Filters", onClick: () => kn(!Ee), children: [
            /* @__PURE__ */ d(W, { name: "list-filter" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": G?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Ze("columns", e.currentTarget, e.detail > 0),
              children: [
                /* @__PURE__ */ d(W, { name: "columns-3" }),
                /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Columns" })
              ]
            }
          ),
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": G?.id === "density",
              "aria-label": `Row density, ${wt}`,
              onClick: (e) => Ze("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ d(W, { name: "rows-3" })
            }
          ),
          tn && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-label": st.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => _n(st.size ? /* @__PURE__ */ new Set() : new Set(R.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ d(W, { name: st.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !C && /* @__PURE__ */ d(fr, { id: "export", menu: G, formats: k, onOpen: Ze, onExport: Hn })
        ] }) }) }),
        /* @__PURE__ */ d("div", { ref: _e, className: u.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ F(
          "div",
          {
            ref: Ve,
            className: u.grid,
            role: tn ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": R.items.length + 1 + (Ee ? 1 : 0) + (w ? 1 : 0),
            "aria-colcount": Ue + (l ? 1 : 0),
            "aria-busy": S || void 0,
            "aria-activedescendant": !re && !K && !S ? `${U}-${ne.r}-${ne.c}` : void 0,
            style: { width: Tr },
            onKeyDown: qr,
            onFocus: (e) => {
              e.target === e.currentTarget && !Kt.current && kt(!0);
            },
            children: [
              /* @__PURE__ */ F("div", { role: "rowgroup", className: u.head, children: [
                /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 1, className: u.headRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "columnheader", "aria-colindex": 1, className: u.gutterHead, children: !C && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": Ke ? !0 : Jt ? "mixed" : !1,
                      "aria-label": Ke ? "Clear row selection" : "Select all rows",
                      className: u.checkbox,
                      "data-state": Ke ? "on" : Jt ? "mixed" : "off",
                      onClick: On,
                      children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(W, { name: Jt ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  T.map((e) => /* @__PURE__ */ d(
                    El,
                    {
                      c: e,
                      ariaCol: e.index + Dt,
                      selected: !A && !re && e.index >= P.c0 && e.index <= P.c1,
                      sort: Q,
                      menuOpen: G?.id === `head:${e.key}`,
                      onSort: (r) => Gr(e.key, r),
                      onMenu: (r, a) => Ze(`head:${e.key}`, r, a),
                      onResize: (r) => Bn(e, r),
                      onResizeStart: (r) => no(r, e)
                    },
                    e.key
                  ))
                ] }),
                Ee && /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 2, className: u.filterRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                  T.map((e) => /* @__PURE__ */ d(
                    Rl,
                    {
                      c: e,
                      ariaCol: e.index + Dt,
                      value: Ge[e.key],
                      options: e.col.type === "select" ? Ye(e) : [],
                      menu: G,
                      onOpen: Ze,
                      onClose: ft,
                      onChange: (r) => Yr(e.key, r),
                      onDone: $e
                    },
                    e.key
                  ))
                ] })
              ] }),
              /* @__PURE__ */ F(
                "div",
                {
                  role: "rowgroup",
                  className: u.body,
                  style: { height: S ? 6 * V : re ? 160 : Pr },
                  onPointerDown: Jr,
                  onPointerMove: Qr,
                  onPointerUp: jn,
                  onPointerCancel: jn,
                  onDoubleClick: eo,
                  children: [
                    S && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ F("div", { role: "row", "aria-busy": !0, className: u.row, style: { transform: `translateY(${e * V}px)` }, children: [
                      l && /* @__PURE__ */ d("div", { className: u.gutter }),
                      T.map((r) => /* @__PURE__ */ d("div", { className: u.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ d("span", { className: u.skeleton }) }, r.key))
                    ] }, e)),
                    !S && re && /* @__PURE__ */ F("div", { className: u.empty, style: { width: be.width || void 0 }, children: [
                      /* @__PURE__ */ d("span", { children: z.length === 0 ? M : "No rows match" }),
                      z.length > 0 && (uo || bt) && /* @__PURE__ */ d("button", { type: "button", className: u.emptyButton, onClick: jr, children: "Clear filters" })
                    ] }),
                    Rr.map((e) => {
                      const r = R.items[e], a = r.kind === "row" ? r.r : -1, i = a >= P.r0 && a <= P.r1 && !re, f = K && K.r === a ? K.c : -1;
                      return /* @__PURE__ */ d(
                        Ll,
                        {
                          item: r,
                          row: r.kind === "row" ? X.get(r.id) : void 0,
                          cols: T,
                          y: e * V,
                          gutter: l,
                          rowNumbers: p,
                          baseId: U,
                          ariaRow: e + qn,
                          rangeC0: i && !A ? P.c0 : -1,
                          rangeC1: i && !A ? P.c1 : -1,
                          cellSelection: !A,
                          active: A && a === ne.r,
                          checked: r.kind === "row" && te.has(r.id),
                          editor: f >= 0 ? so : null,
                          editC: f,
                          groupCells: r.kind === "group" ? lo(r) : null,
                          grouped: tn
                        },
                        r.kind === "row" ? r.id : r.path
                      );
                    }),
                    !re && !S && /* @__PURE__ */ F(ze, { children: [
                      /* @__PURE__ */ F("div", { ref: (e) => {
                        le.current.el.selLayer = e;
                      }, className: u.rectLayer, children: [
                        /* @__PURE__ */ d("div", { ref: (e) => {
                          le.current.el.sel = e;
                        }, className: u.selection, "data-editing": K ? "" : void 0, "aria-hidden": !0, children: !K && zt && /* @__PURE__ */ d("span", { className: u.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ d("div", { ref: Mn, className: u.fillPreview, "aria-hidden": !0, style: { display: "none" } })
                      ] }),
                      /* @__PURE__ */ d("div", { ref: (e) => {
                        le.current.el.actLayer = e;
                      }, className: u.rectLayer, children: /* @__PURE__ */ d("div", { ref: (e) => {
                        le.current.el.act = e;
                      }, className: u.activeCell, "aria-hidden": !0 }) })
                    ] })
                  ]
                }
              ),
              w && /* @__PURE__ */ d("div", { role: "rowgroup", className: u.foot, children: /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": R.items.length + qn, className: u.totalsRow, children: [
                l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                T.map((e, r) => {
                  const a = ao[r], i = r === 0, f = a ? hn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ d(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + Dt,
                      className: u.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": i ? en : a ? `${e.col.label} ${ln[a.kind].toLowerCase()} ${f}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: i ? /* @__PURE__ */ d("span", { className: u.totalLabel, children: en }) : a && /* @__PURE__ */ F(ze, { children: [
                        /* @__PURE__ */ d("span", { className: u.totalLabel, "aria-hidden": !0, children: ln[a.kind] }),
                        /* @__PURE__ */ d("span", { className: u.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ d(mt, { text: Dl(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        (H && !re || Re) && /* @__PURE__ */ F("div", { className: u.statusBar, children: [
          H && !re && /* @__PURE__ */ F(ze, { children: [
            /* @__PURE__ */ d("span", { className: u.address, "aria-label": `Selection ${Vn}`, children: Vn }),
            Je && /* @__PURE__ */ F("span", { className: u.stats, children: [
              Je.sum !== null && /* @__PURE__ */ F("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Sum" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(mt, { text: Je.sum }) })
              ] }),
              Je.avg !== null && /* @__PURE__ */ F("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Average" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(mt, { text: Je.avg }) })
              ] }),
              /* @__PURE__ */ F("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Count" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(mt, { text: Je.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ d("span", { className: u.status, children: Re && /* @__PURE__ */ F(lr, { swapKey: String(Re.key), reduced: O, className: u.statusText, children: [
            Re.text,
            Re.action && /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: u.statusAction,
                onClick: () => {
                  Re.action.run(), $n(null);
                },
                children: Re.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ d("p", { className: u.srOnly, "aria-live": "polite", children: Nr }),
        G?.id === "columns" && /* @__PURE__ */ d(
          It,
          {
            anchor: G.anchor,
            onClose: ft,
            label: "Columns",
            offset: 6,
            byPointer: G.byPointer,
            entries: [...n.map((e) => {
              const r = !Fe.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: at.includes(e.key) ? "pin" : void 0,
                disabled: r && T.length <= 1,
                onSelect: () => Pt(r ? [...Fe, e.key] : Fe.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: Fe.length === 0, onSelect: () => Pt([]) }]
          }
        ),
        G?.id === "density" && /* @__PURE__ */ d(
          It,
          {
            anchor: G.anchor,
            onClose: ft,
            label: "Row density",
            offset: 6,
            byPointer: G.byPointer,
            entries: ["compact", "standard", "comfortable"].map((e) => ({
              kind: "radio",
              label: e[0].toUpperCase() + e.slice(1),
              icon: e === "compact" ? "rows-4" : e === "standard" ? "rows-3" : "rows-2",
              checked: wt === e,
              onSelect: () => Cr(e)
            }))
          }
        ),
        (G?.id === "export" || G?.id === "bulk-export") && /* @__PURE__ */ d(It, { anchor: G.anchor, onClose: ft, label: "Export", offset: 6, byPointer: G.byPointer, entries: oo(G.id === "export" ? Hn : Wn) }),
        G?.id.startsWith("head:") && (() => {
          const e = T.find((r) => `head:${r.key}` === G.id);
          return e ? /* @__PURE__ */ d(It, { anchor: G.anchor, onClose: ft, label: `${e.col.label} column`, byPointer: G.byPointer, entries: ro(e) }) : null;
        })(),
        K?.calendar && Se && /* @__PURE__ */ d(
          Al,
          {
            anchor: lt.current,
            id: `${Xn}-options`,
            label: `${Se.col.label} calendar`,
            value: K.text,
            onPick: (e) => Be({ r: 0, c: 0 }, e),
            onCancel: () => {
              ae({ ...K, calendar: !1 }), requestAnimationFrame(() => lt.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function El({
  c: t,
  ariaCol: n,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: p,
  onMenu: y,
  onResize: m,
  onResizeStart: _
}) {
  const w = s.findIndex((S) => S.key === t.key), k = w >= 0 ? s[w].dir : null, L = t.col.sortable !== !1, b = k === "asc" ? "ascending" : "descending", E = `${t.col.label}${k ? `, sorted ${b}${s.length > 1 ? `, priority ${w + 1}` : ""}` : ""}. ${L ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ F(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": k ? b : void 0,
      className: u.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": k ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ F(
          "button",
          {
            type: "button",
            className: u.sortButton,
            "aria-label": E,
            "aria-disabled": !L || void 0,
            onClick: (S) => L && p(S.shiftKey),
            onKeyDown: (S) => {
              tt(S) || S.altKey && (S.key === "ArrowLeft" || S.key === "ArrowRight") && (S.preventDefault(), m(t.w + (S.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ d("span", { className: u.headLabel, children: t.col.label }),
              /* @__PURE__ */ F("span", { className: u.sortIcon, "aria-hidden": !0, "data-dir": k ?? void 0, children: [
                /* @__PURE__ */ d(W, { name: "arrow-up", size: 14 }),
                k && s.length > 1 && /* @__PURE__ */ d("span", { className: u.sortPriority, children: w + 1 })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: u.headMenuButton,
            "aria-haspopup": "menu",
            "aria-expanded": l,
            "aria-label": `${t.col.label} column options`,
            onClick: (S) => y(S.currentTarget, S.detail > 0),
            children: /* @__PURE__ */ d(W, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ d("div", { className: u.resizer, "aria-hidden": !0, onPointerDown: _ })
      ]
    }
  );
}
function Rl({
  c: t,
  ariaCol: n,
  value: o,
  options: s,
  menu: l,
  onOpen: p,
  onClose: y,
  onChange: m,
  onDone: _
}) {
  const w = { width: t.w, left: t.pinned ? t.x : void 0 }, k = t.col.type ?? "text", L = { role: "gridcell", "aria-colindex": n, className: u.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: w };
  if (t.col.filterable === !1) return /* @__PURE__ */ d("div", { ...L });
  if (k === "select") {
    const M = Array.isArray(o) ? o : null, C = M ? M.length === 0 ? "None" : `${M.length} of ${s.length}` : "All", U = l?.id === `filter:${t.key}`, O = new Set(M ?? s), B = (A) => {
      const H = new Set(O);
      H.has(A) ? H.delete(A) : H.add(A), m(H.size === s.length ? void 0 : s.filter((j) => H.has(j)));
    };
    return /* @__PURE__ */ F("div", { ...L, children: [
      /* @__PURE__ */ F(
        "button",
        {
          type: "button",
          className: u.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": U,
          "data-filter-key": t.key,
          "data-active": M ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${C}`,
          onClick: (A) => p(`filter:${t.key}`, A.currentTarget, A.detail > 0),
          children: [
            /* @__PURE__ */ d("span", { className: u.filterSelectText, children: C }),
            /* @__PURE__ */ d(W, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      U && l && /* @__PURE__ */ F(gn, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: u.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (A) => {
              ho(A, [...A.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: s.map((A) => /* @__PURE__ */ F("button", { type: "button", role: "checkbox", "aria-checked": O.has(A), className: u.menuItem, onClick: () => B(A), children: [
              /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": O.has(A) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(W, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ d("span", { className: u.menuText, children: A })
            ] }, A))
          }
        ),
        /* @__PURE__ */ F("div", { className: u.menuFooter, children: [
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: !M, onClick: () => m(void 0), children: "Select all" }),
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: M?.length === 0, onClick: () => m([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const b = typeof o == "string" ? o : "", E = We(k), S = b.trim() !== "" && (E ? br(b) === "invalid" : k === "date" ? vr(b) === "invalid" : !1);
  return /* @__PURE__ */ d("div", { ...L, children: /* @__PURE__ */ d(
    "input",
    {
      className: u.filterInput,
      "data-filter-key": t.key,
      "data-num": E || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: E ? "> 100, 10..50" : k === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": E ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : k === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": S || void 0,
      value: b,
      onChange: (M) => m(M.target.value),
      onKeyDown: (M) => {
        tt(M) || (M.key === "Enter" || M.key === "ArrowDown" ? (M.preventDefault(), _()) : M.key === "Escape" && (M.preventDefault(), b ? m(void 0) : _()));
      }
    }
  ) });
}
function fr({
  id: t,
  menu: n,
  formats: o,
  onOpen: s,
  onExport: l
}) {
  const p = o.length > 1;
  return /* @__PURE__ */ F(
    "button",
    {
      type: "button",
      className: u.toolButton,
      "aria-haspopup": p ? "menu" : void 0,
      "aria-expanded": p ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => p ? s(t, y.currentTarget, y.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ d(W, { name: "download" }),
        /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Export" })
      ]
    }
  );
}
function Al({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: p }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: (m) => m !== "tab" && p(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: u.datePopover, children: /* @__PURE__ */ d(bl, { value: y, label: o, onPick: l, onCancel: p }) });
}
export {
  ei as DataGrid
};
