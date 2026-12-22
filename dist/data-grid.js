import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as F, Fragment as Ke } from "react/jsx-runtime";
import { c as ht, f as ho } from "./chunks/keyboard-CWo-RCLL.js";
import { b as mo, u as po } from "./chunks/use-option-window-BevnTUKg.js";
import { u as yo } from "./chunks/use-drag-DxpD1QCo.js";
import { c as go } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as tt, isTypeaheadKey as bo, labelOf as wo, inputHints as Zn } from "@ui-sdk/core";
import { useRef as G, useState as Z, useLayoutEffect as ze, useEffect as nt, memo as vo, useId as ko, useMemo as ie, useCallback as Te, useDeferredValue as Jn } from "react";
import { S as Ne } from "./chunks/spring-COn8k6aB.js";
import { u as De } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as xo } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconFold as _o, IconSelector as Co, IconFileSpreadsheet as $o, IconFileText as So, IconSortDescending as No, IconSortAscending as Do, IconListTree as Io, IconEyeOff as Mo, IconPinOff as To, IconPin as Lo, IconMinus as Fo, IconTrash as Eo, IconCopy as qo, IconX as Ro, IconChevronLeft as Ao, IconChevronRight as Po, IconChevronDown as Uo, IconArrowUp as Oo, IconCheck as Bo, IconDownload as Ko, IconBaselineDensityLarge as zo, IconBaselineDensitySmall as Ho, IconBaselineDensityMedium as Wo, IconColumns3 as Go, IconFilter as Yo, IconArrowForwardUp as jo, IconArrowBackUp as Vo, IconRotate as Xo, IconSearch as Zo } from "@tabler/icons-react";
import { usePuiPortalProps as Jo } from "./theme.js";
import { u as Qo } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as ea } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as ta } from "react-dom";
import { S as na } from "./chunks/swap-BgkkopKK.js";
/* empty css                               */
const ra = "−", hr = 864e5, oa = { month: "short", day: "numeric", year: "numeric" }, aa = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Qn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), er = /* @__PURE__ */ new Map(), tr = /* @__PURE__ */ new Map();
function He(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function rt(t) {
  return t == null || t === "";
}
function de(t, n) {
  if (rt(t)) return "";
  if (typeof t == "number" && He(n.type)) {
    const o = sa(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? ra : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && gt(t) ? ca(t, n.dateFormat) : String(t);
}
function sa(t, n) {
  let o = er.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), er.set(n, o)), o.format(t);
}
function rn(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (He(l)) {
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
function ca(t, n) {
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
function br(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const b = n(s[0]), k = n(s[1]);
    if (!b || !k) return "invalid";
    const L = b[0] < k[0] ? b[0] : k[0], w = b[1] > k[1] ? b[1] : k[1];
    return (E) => E >= L && E <= w;
  }
  const [, l = "=", p] = /^(>=|<=|!=|>|<|=)?([^]*)$/.exec(o), y = n(p);
  if (!y) return "invalid";
  const [m, _] = y;
  switch (l) {
    case ">":
      return (b) => b > _;
    case ">=":
      return (b) => b >= m;
    case "<":
      return (b) => b < m;
    case "<=":
      return (b) => b <= _;
    case "!=":
      return (b) => b < m || b > _;
    default:
      return (b) => b >= m && b <= _;
  }
}
function wr(t) {
  return br(t, (n) => {
    const o = mr(n.trim());
    return o === null ? null : [o, o];
  });
}
function vr(t) {
  return br(t, ia);
}
function ia(t) {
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
  if (He(t.type)) {
    const s = wr(n);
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
    _ && l.push((b) => _(b[y.key]));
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
      const b = l[y], k = p[y], L = rt(b), w = rt(k);
      if (L || w) {
        if (L !== w) return L ? 1 : -1;
        continue;
      }
      const E = _(b, k);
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
function ba(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => xr(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function wa(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, p) => Math.abs(l - (n + p * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function va(t) {
  if (t.length < 2 || !t.every(gt)) return null;
  const n = t.map(mn), o = n.map(([b, k]) => b * 12 + k - 1), s = o[1] - o[0], l = n.every(([, , b]) => b === n[0][2]) ? n[0][2] : 0, p = n.every(([b, k, L]) => L === Et(b, k)), y = l || (p ? 31 : 0);
  if (y && o.every((b, k) => b === o[0] + k * s))
    return (b) => {
      const k = o[0] + b * s, L = Math.floor(k / 12), w = k - L * 12 + 1;
      return yt(L, w, Math.min(y, Et(L, w)));
    };
  const m = t.map(gr), _ = m[1] - m[0];
  return m.every((b, k) => b === m[0] + k * _) ? (b) => la(m[0] + b * _) : null;
}
function ar(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const p = (s === "date" ? va(t) : wa(t)) ?? ((m) => t[(m % l + l) % l]), y = o ? l : -n;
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
  return Ta(m.map(([_, b]) => ({ name: _, data: y.encode(ka + b) })));
}
function $a(t, n, o, s) {
  const l = t.map(kr), p = Math.max(0, l.findIndex((P) => P !== "count")), y = [];
  let m = 1, _ = 0;
  const b = (P, U) => {
    _ = Math.max(_, U), y.push(`<row r="${m}"${U ? ` outlineLevel="${U}"` : ""}>${P.join("")}</row>`), m++;
  }, k = (P) => t.map((U, O) => O === p ? Lt(Ie(O, m), P, s.id("General", !0)) : ""), L = (P, U, O, R) => t.map((z, Y) => {
    const K = l[Y];
    if (K === "none") return Y === p ? Lt(Ie(Y, m), P, s.id("General", !0)) : "";
    if (O < U) return "";
    const ue = un(R, z, K), Q = ue !== null && K !== "count" && z.type === "percent" ? ue / 100 : ue, Rt = s.id(K === "count" ? "#,##0" : fn(z), !0), We = `${Ie(Y, U)}:${Ie(Y, O)}`;
    return `<c r="${Ie(Y, m)}" s="${Rt}"><f>SUBTOTAL(${_a[K]},${We})</f>${Q === null ? "" : `<v>${Q}</v>`}</c>`;
  }), w = (P, U) => P.flatMap((O) => {
    if (!Sa(O))
      return b(t.map((Y, K) => Na(Ie(K, m), O[Y.key], Y, s)), U), [O];
    b(k(O.label), U);
    const R = m, z = w(O.children, U + 1);
    return b(L(`${O.label} total`, R, m - 1, z), U), z;
  });
  b(t.map((P, U) => Lt(Ie(U, 1), P.label, s.id("General", !0))), 0);
  const E = w(n, 0);
  (o.totals ?? !0) && m > 2 && l.some((P) => P !== "none") && b(L("Total", 2, m - 1, E), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), M = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${Ie(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, C = t.map((P, U) => {
    const O = Math.round((o.widths?.[U] ?? P.width ?? 140) / 7 * 100) / 100;
    return `<col min="${U + 1}" max="${U + 1}" width="${O}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${pn}" xmlns:r="${pt}"><sheetViews><sheetView workbookViewId="0">${M}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${_ ? ` outlineLevelRow="${_}"` : ""}/>` + (C.length ? `<cols>${C.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Sa(t) {
  return Array.isArray(t.children);
}
function Na(t, n, o, s) {
  return rt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? He(o.type) ? on(t, o.type === "percent" ? n / 100 : n, s.id(fn(o), !1)) : on(t, n, s.id("General", !1)) : o.type === "date" && gt(n) ? on(t, gr(n) + xa, s.id(fn(o), !1)) : Lt(t, String(n), 0);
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
    const L = n.encode(k.name), w = Ma(k.data), E = k.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, w], [4, E], [4, E], [2, L.length], [2, 0]], M = an([[4, 67324752], ...S], L);
    s.push(an([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], L)), o.push(M, k.data), l += M.length + E;
  }
  const p = s.reduce((k, L) => k + L.length, 0), y = an([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, p], [4, l], [2, 0]]), m = [...o, ...s, y], _ = new Uint8Array(m.reduce((k, L) => k + L.length, 0));
  let b = 0;
  for (const k of m)
    _.set(k, b), b += k.length;
  return _;
}
const La = {
  search: Zo,
  "rotate-ccw": Xo,
  "undo-2": Vo,
  "redo-2": jo,
  "list-filter": Yo,
  "columns-3": Go,
  "rows-3": Wo,
  "rows-4": Ho,
  "rows-2": zo,
  download: Ko,
  check: Bo,
  "arrow-up": Oo,
  "chevron-down": Uo,
  "chevron-right": Po,
  "chevron-left": Ao,
  x: Ro,
  copy: qo,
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
function H({ name: t, size: n = 16, strokeWidth: o, ...s }) {
  const l = La[t];
  return /* @__PURE__ */ d(l, { size: n, strokeWidth: o ?? "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s });
}
const Fa = "_root_13q1c_1", Ea = "_popover_13q1c_20", qa = "_toolbar_13q1c_46", Ra = "_toolbarRow_13q1c_57", Aa = "_search_13q1c_66", Pa = "_rowCount_13q1c_111", Ua = "_toolSpacer_13q1c_120", Oa = "_toolGroup_13q1c_125", Ba = "_toolIcon_13q1c_133", Ka = "_toolButton_13q1c_134", za = "_bulkCount_13q1c_194", Ha = "_toolLabel_13q1c_210", Wa = "_scroller_13q1c_223", Ga = "_grid_13q1c_231", Ya = "_head_13q1c_237", ja = "_headRow_13q1c_244", Va = "_filterRow_13q1c_245", Xa = "_gutterHead_13q1c_254", Za = "_headCell_13q1c_266", Ja = "_sortButton_13q1c_281", Qa = "_headLabel_13q1c_317", es = "_sortIcon_13q1c_323", ts = "_sortPriority_13q1c_345", ns = "_headMenuButton_13q1c_369", rs = "_resizer_13q1c_411", os = "_cell_13q1c_449", as = "_totalCell_13q1c_450", ss = "_filterCell_13q1c_451", ls = "_body_13q1c_487", cs = "_row_13q1c_111", is = "_gutter_13q1c_254", ds = "_rowNumber_13q1c_527", us = "_checkbox_13q1c_539", fs = "_checkboxMark_13q1c_588", hs = "_value_13q1c_672", ms = "_groupToggle_13q1c_706", ps = "_groupLabel_13q1c_728", ys = "_groupCount_13q1c_733", gs = "_rectLayer_13q1c_740", bs = "_selection_13q1c_751", ws = "_activeCell_13q1c_752", vs = "_fillPreview_13q1c_753", ks = "_fillHandle_13q1c_817", xs = "_editor_13q1c_845", _s = "_options_13q1c_892", Cs = "_option_13q1c_892", $s = "_foot_13q1c_926", Ss = "_totalsRow_13q1c_932", Ns = "_totalLabel_13q1c_958", Ds = "_totalValue_13q1c_965", Is = "_filterInput_13q1c_991", Ms = "_filterSelect_13q1c_992", Ts = "_filterSelectText_13q1c_1051", Ls = "_empty_13q1c_1062", Fs = "_emptyButton_13q1c_1073", Es = "_skeleton_13q1c_1089", qs = "_statusBar_13q1c_1104", Rs = "_address_13q1c_1119", As = "_stats_13q1c_1125", Ps = "_stat_13q1c_1104", Us = "_statLabel_13q1c_1138", Os = "_statValue_13q1c_1142", Bs = "_status_13q1c_1104", Ks = "_statusText_13q1c_1154", zs = "_statusAction_13q1c_1162", Hs = "_srOnly_13q1c_1177", Ws = "_counter_13q1c_1188", Gs = "_digit_13q1c_1192", Ys = "_digitSizer_13q1c_1198", js = "_glyph_13q1c_1202", Vs = "_menuItem_13q1c_1249", Xs = "_menuSeparator_13q1c_1286", Zs = "_menuScroll_13q1c_1292", Js = "_menuCheck_13q1c_1297", Qs = "_menuText_13q1c_1322", el = "_menuMeta_13q1c_1330", tl = "_menuFooter_13q1c_1337", nl = "_menuLink_13q1c_1345", rl = "_datePopover_13q1c_1368", ol = "_calendar_13q1c_1373", al = "_calendarHeader_13q1c_1377", sl = "_calendarTitle_13q1c_1386", ll = "_calendarNav_13q1c_1395", cl = "_calendarToday_13q1c_1402", il = "_calendarNavButton_13q1c_1403", dl = "_calendarWeekdays_13q1c_1428", ul = "_calendarWeek_13q1c_1428", fl = "_calendarGrid_13q1c_1448", hl = "_calendarDay_13q1c_1453", ml = "_calendarDayNumber_13q1c_1474", u = {
  root: Fa,
  popover: Ea,
  toolbar: qa,
  toolbarRow: Ra,
  search: Aa,
  rowCount: Pa,
  toolSpacer: Ua,
  toolGroup: Oa,
  toolIcon: Ba,
  toolButton: Ka,
  bulkCount: za,
  toolLabel: Ha,
  scroller: Wa,
  grid: Ga,
  head: Ya,
  headRow: ja,
  filterRow: Va,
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
  row: cs,
  gutter: is,
  rowNumber: ds,
  checkbox: us,
  checkboxMark: fs,
  value: hs,
  groupToggle: ms,
  groupLabel: ps,
  groupCount: ys,
  rectLayer: gs,
  selection: bs,
  activeCell: ws,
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
  statusBar: qs,
  address: Rs,
  stats: As,
  stat: Ps,
  statLabel: Us,
  statValue: Os,
  status: Bs,
  statusText: Ks,
  statusAction: zs,
  srOnly: Hs,
  counter: Ws,
  digit: Gs,
  digitSizer: Ys,
  glyph: js,
  menuItem: Vs,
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
  calendarToday: cl,
  calendarNavButton: il,
  calendarWeekdays: dl,
  calendarWeek: ul,
  calendarGrid: fl,
  calendarDay: hl,
  calendarDayNumber: ml
}, qt = "cubic-bezier(0.22, 1, 0.36, 1)", pl = (() => {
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
        { duration: n ? 120 : 240, easing: qt }
      ),
      onExit: (l) => l.animate(
        n ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: n ? 100 : 180, easing: qt, fill: "forwards" }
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
  children: b,
  onKeyDown: k
}) {
  const L = Jo(), w = G(null), [E, S] = Z(null), M = G(n);
  return M.current = n, ze(() => {
    const C = () => {
      const P = w.current;
      if (!P) return;
      const U = t.getBoundingClientRect(), O = P.offsetWidth, R = P.offsetHeight;
      let z = o === "end" ? U.right - O : U.left;
      z = Math.max(8, Math.min(z, innerWidth - O - 8));
      let Y = U.bottom + _, K = !0;
      Y + R > innerHeight - 8 && U.top - _ - R > 8 && (Y = U.top - _ - R, K = !1), S({ left: z, top: Y, origin: `${o === "end" ? "right" : "left"} ${K ? "top" : "bottom"}` });
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [t, o, _]), nt(() => {
    m === "container" ? w.current?.focus({ preventScroll: !0 }) : m && (w.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? w.current)?.focus({ preventScroll: !0 });
  }, [t, m]), ea(!0, w, (C) => M.current(C ? "escape" : "outside"), t), ta(
    /* @__PURE__ */ d(
      "div",
      {
        ...L,
        ref: w,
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
        children: b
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
  const _ = Qo(!0), b = (w) => {
    const E = [...w.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = E.indexOf(document.activeElement), M = (C) => {
      w.preventDefault(), E[Math.max(0, Math.min(E.length - 1, C))]?.focus();
    };
    if (w.key === "ArrowDown") M(S + 1);
    else if (w.key === "ArrowUp") M(S < 0 ? E.length - 1 : S - 1);
    else if (w.key === "Home") M(0);
    else if (w.key === "End") M(E.length - 1);
    else if (w.key !== " " && bo(w.nativeEvent)) {
      const C = _(w.key, E.map(wo), S);
      C >= 0 && M(C);
    }
  }, k = s.some((w) => w.kind === "checkbox"), L = s.map((w, E) => {
    if (w.kind === "separator") return /* @__PURE__ */ d("div", { role: "separator", "aria-orientation": "horizontal", className: u.menuSeparator }, E);
    const S = () => {
      w.disabled || (w.onSelect(), w.keepOpen || n("select"));
    };
    return /* @__PURE__ */ F(
      "div",
      {
        role: gl[w.kind],
        "aria-checked": w.kind === "item" ? void 0 : !!w.checked,
        "aria-disabled": w.disabled || void 0,
        "data-state": w.kind === "item" ? void 0 : w.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: u.menuItem,
        onClick: S,
        onKeyDown: (M) => {
          (M.key === "Enter" || M.key === " ") && (M.preventDefault(), S());
        },
        onPointerMove: (M) => M.currentTarget.focus({ preventScroll: !0 }),
        children: [
          w.kind === "checkbox" ? /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": w.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(H, { name: "check", size: 12, strokeWidth: 2.25 }) }) : w.icon && /* @__PURE__ */ d(H, { name: w.icon }),
          /* @__PURE__ */ d("span", { className: u.menuText, children: w.label }),
          w.trailing && /* @__PURE__ */ d(H, { name: w.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          w.kind === "radio" && w.checked ? /* @__PURE__ */ d("span", { className: u.menuMeta, "data-state": "checked", children: /* @__PURE__ */ d(H, { name: "check", size: 16 }) }) : w.meta && /* @__PURE__ */ d("span", { className: u.menuMeta, children: w.meta })
        ]
      },
      E
    );
  });
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: p, onKeyDown: b, offset: y, focusFirst: m ? "container" : !0, children: k ? /* @__PURE__ */ F(Ke, { children: [
    /* @__PURE__ */ d("div", { className: u.menuScroll, children: L.filter((w, E) => s[E].kind === "checkbox") }),
    L.filter((w, E) => s[E].kind !== "checkbox")
  ] }) : L });
}
const cr = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), ir = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), bl = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ge = 864e5, be = (t) => new Date(t).toISOString().slice(0, 10), Ft = (t) => Date.parse(`${t}T00:00:00Z`), dr = () => {
  const t = /* @__PURE__ */ new Date();
  return be(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Mt = (t, n) => {
  const o = new Date(Ft(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), p = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return be(l + (Math.min(s, p) - 1) * ge);
};
function wl({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, p] = Z(t ?? dr()), y = G(null), m = G(`dg-cal-${Math.random().toString(36).slice(2)}`).current, _ = new Date(Ft(l)), b = Date.UTC(_.getUTCFullYear(), _.getUTCMonth(), 1), k = b - new Date(b).getUTCDay() * ge, L = dr(), w = _.getUTCMonth();
  nt(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const E = (S) => {
    const M = Ft(l), C = new Date(M).getUTCDay(), P = {
      ArrowLeft: () => be(M - ge),
      ArrowRight: () => be(M + ge),
      ArrowUp: () => be(M - 7 * ge),
      ArrowDown: () => be(M + 7 * ge),
      Home: () => be(M - C * ge),
      End: () => be(M + (6 - C) * ge),
      PageUp: () => Mt(l, S.shiftKey ? -12 : -1),
      PageDown: () => Mt(l, S.shiftKey ? 12 : 1)
    };
    P[S.key] ? (S.preventDefault(), p(P[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(l)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), s());
  };
  return /* @__PURE__ */ F("section", { className: u.calendar, "aria-labelledby": m, children: [
    /* @__PURE__ */ F("div", { className: u.calendarHeader, children: [
      /* @__PURE__ */ d("h2", { id: m, className: u.calendarTitle, "aria-live": "polite", children: cr.format(b) }),
      /* @__PURE__ */ F("div", { className: u.calendarNav, children: [
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarToday, "aria-label": `Today, ${ir.format(Ft(L))}`, onClick: () => p(L), children: "Today" }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Previous month", onClick: () => p(Mt(l, -1)), children: /* @__PURE__ */ d(H, { name: "chevron-left" }) }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Next month", onClick: () => p(Mt(l, 1)), children: /* @__PURE__ */ d(H, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: u.calendarWeekdays, "aria-hidden": !0, children: bl.map((S) => /* @__PURE__ */ d("span", { children: S }, S)) }),
    /* @__PURE__ */ d("div", { ref: y, role: "grid", className: u.calendarGrid, "aria-label": `${n}, ${cr.format(b)}`, onKeyDown: E, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ d("div", { role: "row", className: u.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((M) => {
      const C = k + (S * 7 + M) * ge, P = be(C);
      return /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": P,
          "aria-label": ir.format(C),
          "aria-selected": P === t,
          tabIndex: P === l ? 0 : -1,
          "data-outside": new Date(C).getUTCMonth() !== w || void 0,
          "data-today": P === L || void 0,
          className: u.calendarDay,
          onClick: () => o(P),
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
    const b = this.pinRight + this.scrollLeft - p, k = l || b <= 0 ? -8 : b;
    o.style.clipPath = k === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${k}px)`;
  }
}
const Ml = 40, dn = "\0loading:";
function Tl(t, n, o, s) {
  const l = JSON.stringify([n, o, s]), [p, y] = Z({ key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() }), m = G(/* @__PURE__ */ new Map()), _ = p.key === l ? p : { key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  nt(() => {
    const k = m.current;
    return () => {
      for (const L of k.values()) L.abort();
      k.clear();
    };
  }, [l, t]);
  const b = Te((k, L) => {
    if (!t) return;
    const w = t.blockSize ?? 100, E = _.rowCount === null ? 0 : Math.max(0, Math.ceil(_.rowCount / w) - 1), S = se(Math.floor(k / w), 0, E), M = se(Math.floor(Math.max(k, L - 1) / w), 0, E);
    for (let C = S; C <= M; C++) {
      if (_.blocks.has(C) || m.current.has(C)) continue;
      const P = new AbortController();
      m.current.set(C, P), t.getRows({ start: C * w, end: (C + 1) * w, sort: n, filters: o, search: s, signal: P.signal }).then((U) => {
        P.signal.aborted || (m.current.delete(C), y((O) => {
          const R = O.key === l ? O : { blocks: /* @__PURE__ */ new Map() }, z = new Map(R.blocks);
          for (z.set(C, U.rows); z.size > Ml; ) {
            const Y = [...z.keys()].sort((K, ue) => Math.abs(ue - C) - Math.abs(K - C))[0];
            z.delete(Y);
          }
          return { key: l, rowCount: U.rowCount, blocks: z, totals: U.totals ?? R.totals };
        }));
      }).catch(() => m.current.delete(C));
    }
  }, [t, l, _.rowCount, _.blocks]);
  return { remote: _, loadRange: b };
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
              children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(H, { name: "check", size: 12, strokeWidth: 2.25 }) })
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
  const y = G(null), { listStyle: m, mapOptions: _ } = po(y, o.length, s);
  return /* @__PURE__ */ d("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: u.options, children: /* @__PURE__ */ d("div", { style: m, children: _(o, (b, k, L) => /* @__PURE__ */ d(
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
      onPointerDown: (w) => {
        w.preventDefault(), w.stopPropagation(), p(b);
      },
      onPointerMove: () => k !== s && l(k),
      children: b
    },
    b
  )) }) });
}
function ec(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: p = !0,
    selectionStats: y = !0,
    cellSelection: m = !0,
    toolbar: _ = !0,
    totals: b = !0,
    exportFormats: k = ["csv"],
    bulkActions: L,
    canDeleteRows: w = !0,
    exportFileName: E,
    loading: S = !1,
    emptyMessage: M = "No rows yet",
    dataSource: C
  } = t, P = ko().replace(/:/g, ""), U = xo(), O = !!C, R = !m, z = y && !R, Y = O || R || t.rows !== void 0 && !t.onRowsChange, [K, ue] = De(t.rows, () => t.defaultRows ?? $l, t.onRowsChange), [Q, Rt] = De(t.sort, () => t.defaultSort ?? [], t.onSortChange), [We, bn] = De(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [Le, ot] = De(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [Fe, At] = De(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [at, wn] = De(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [bt, Cr] = De(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [vn, $r] = De(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [wt, Pt] = Z(""), [Ee, kn] = Z(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Ut, xn] = Z({}), [st, _n] = Z(() => /* @__PURE__ */ new Set()), [vt, Ot] = Z(() => ye(0, 0)), [Sr, kt] = Z(!1), Bt = G(!1), [B, ae] = Z(null), [W, Cn] = Z(null), [qe, $n] = Z(null), [Nr, Dr] = Z(""), [xt, Sn] = Z(null), [we, Ir] = Z({ height: 400, width: 0 }), j = vl[bt], ve = l ? p ? 48 : 40 : 0, te = ie(() => new Set(Le), [Le]), Mr = ie(() => new Map(K.map((e) => [e.id, e])), [K]), Re = G(K);
  Re.current = K;
  const T = ie(() => {
    const e = new Set(Fe), r = new Set(at), a = n.filter(($) => !e.has($.key)), c = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], f = c.map(($) => Ut[$.key] ?? $.width ?? 140), i = c.filter(($) => r.has($.key)).length, h = f.slice(0, i).reduce(($, I) => $ + I, 0), v = we.width ? we.width * 0.55 - ve : 1 / 0, g = h > v && v > 0 ? v / h : 1, N = f.map(($, I) => I < i ? Math.max(c[I].minWidth ?? 72, Math.floor($ * g)) : $), x = N.reduce(($, I) => $ + I, 0) + ve;
    we.width > x && N.length && (N[N.length - 1] += we.width - x);
    let D = ve;
    return c.map(($, I) => {
      const ee = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: I,
        x: D,
        w: N[I],
        pinned: I < i,
        pinEdge: I === i - 1,
        num: He(ee),
        editable: $.editable !== !1 && !Y,
        options: ee === "select" ? $.options : void 0
      };
      return D += N[I], he;
    });
  }, [n, Fe, at, Ut, ve, we.width, Y]), Kt = T.some((e) => e.editable), ke = G(T);
  ke.current = T;
  const Ae = T.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ve), Tr = T.length ? T[T.length - 1].x + T[T.length - 1].w : ve, Ge = Te(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of K) {
        const c = a[e.key];
        if (c != null && c !== "" && r.add(String(c)), r.size >= 200) break;
      }
      return [...r];
    },
    [K]
  ), zt = Jn(We), Ht = Jn(wt), Lr = ie(() => K.map((e) => e.id).join(""), [K]), { remote: me, loadRange: Nn } = Tl(C, Q, zt, Ht), Dn = ie(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of me.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [me.blocks]), X = C ? Dn : Mr, Fr = T.map((e) => e.key).join(""), In = ie(() => {
    if (C) return [];
    const e = Re.current, r = ke.current.map((i) => i.col), a = fa(n, zt, Ht, r), c = a ? e.filter(a) : e;
    return (Q.length ? rr(c, Q, n) : c).map((i) => i.id);
  }, [n, zt, Ht, Q, Fr, Lr, C]), pe = ie(() => vn.filter((e) => n.some((r) => r.key === e)), [vn, n]), q = ie(() => {
    if (C) {
      const i = C.blockSize ?? 100, h = me.rowCount ?? i, v = Array.from({ length: h }, (g, N) => me.blocks.get(Math.floor(N / i))?.[N % i]?.id ?? `${dn}${N}`);
      return { items: v.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: v, itemOf: v.map((g, N) => N), filteredIds: v };
    }
    const e = In.filter((i) => X.has(i));
    if (!pe.length || O)
      return { items: e.map((i, h) => ({ kind: "row", id: i, r: h, level: 0 })), ids: e, itemOf: e.map((i, h) => h), filteredIds: e };
    const r = [], a = [], c = [], f = (i, h, v) => {
      const g = pe[h], N = n.find((I) => I.key === g), x = /* @__PURE__ */ new Map();
      for (const I of i) {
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
              c.push(r.length), r.push({ kind: "row", id: Qe, r: a.length, level: h + 1 }), a.push(Qe);
      }
    };
    return f(e, 0, ""), { items: r, ids: a, itemOf: c, filteredIds: e };
  }, [In, X, pe, st, n, Q, O, C, me]), xe = G(q);
  xe.current = q;
  const Ye = q.ids.length, Pe = T.length, Er = !C && q.filteredIds.length !== K.length, Ue = ie(() => {
    const e = (r) => ({ r: se(r.r, 0, Math.max(0, Ye - 1)), c: se(r.c, 0, Math.max(0, Pe - 1)) });
    return { anchor: e(vt.anchor), focus: e(vt.focus), active: e(vt.active) };
  }, [vt, Ye, Pe]), A = Sl(Ue), ne = Ue.active, re = Ye === 0 || Pe === 0, Wt = G(null), _e = G(null), je = G(null), lt = G(null), le = G(null);
  le.current || (le.current = new Il()), le.current.reduced = U;
  const Mn = G(null), ce = G({ sel: Ue, edit: B, view: q, cols: T, rows: K, checked: te, range: A });
  ce.current = { sel: Ue, edit: B, view: q, cols: T, rows: K, checked: te, range: A };
  const ct = G([]), Gt = G(null), it = kl + (Ee ? 40 : 0), _t = b ? 40 : 0, { indices: qr, start: Tn, end: Ln, virtual: Rr } = mo(
    _e,
    {
      count: S ? 0 : q.items.length,
      height: j,
      overscan: xl,
      active: q.itemOf[ne.r],
      editing: B ? q.itemOf[B.r] : void 0
    }
  ), Ar = Rr?.size() ?? 0;
  nt(() => {
    Nn(Tn, Ln);
  }, [Nn, Tn, Ln]);
  const Pr = G(0), V = Te((e, r = !1, a) => {
    Dr(e), r && $n({ text: e, key: ++Pr.current, action: a });
  }, []);
  ze(() => {
    const e = _e.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: i, clientWidth: h } = e;
      Ir((v) => v.height === i && v.width === h ? v : { height: i, width: h });
    };
    let a = -1;
    const c = () => {
      a !== e.scrollLeft && (a = e.scrollLeft, le.current.scrollLeft = a, le.current.render(), Wt.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0));
    };
    r(), c();
    const f = new ResizeObserver(r);
    return f.observe(e), e.addEventListener("scroll", c, { passive: !0 }), () => {
      f.disconnect(), e.removeEventListener("scroll", c);
    };
  }, []);
  const Ct = Te(
    (e) => {
      const r = xe.current, a = ke.current;
      if (!r.ids.length || !a.length) return null;
      const c = a[e.c0], f = a[e.c1], i = r.itemOf[e.r0] * j, h = (r.itemOf[e.r1] + 1) * j;
      return { x: c.x, y: i, w: f.x + f.w - c.x, h: h - i, pinned: c.pinned };
    },
    [j]
  ), Yt = `${T.map((e) => `${e.key}:${e.w}`).join(",")}|${j}|${q.items.length}|${Ee}`, Fn = G(Yt);
  ze(() => {
    const e = le.current;
    e.pinRight = Ae, e.scrollLeft = _e.current?.scrollLeft ?? 0;
    const r = Fn.current !== Yt;
    Fn.current = Yt, e.aim(Ct(A), Ct({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), nt(() => () => le.current.stop(), []), ze(() => {
    const e = Mn.current;
    if (!e) return;
    const r = xt ? Ct(xt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [xt, Ct]), ze(() => {
    if (!ct.current.length) return;
    const e = ct.current;
    ct.current = [];
    const r = xe.current, a = new Map(r.ids.map((c, f) => [c, f]));
    for (const { id: c, key: f } of e) {
      const i = a.get(c), h = ke.current.find((v) => v.key === f);
      i === void 0 || !h || document.getElementById(`${P}-${i}-${h.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: U ? 400 : 900, easing: qt, pseudoElement: "::before" });
    }
  }), ze(() => {
    const e = Gt.current;
    if (!e || (Gt.current = null, U)) return;
    const r = je.current?.querySelector(`.${u.body}`);
    if (!r) return;
    const a = xe.current, c = new Map(a.items.map((f, i) => [f.kind === "row" ? f.id : f.path, i]));
    for (const f of r.querySelectorAll("[data-id], [data-key]")) {
      const i = f.dataset.id ?? f.dataset.key, h = c.get(i);
      if (h === void 0) continue;
      const v = e.get(i), g = h * j;
      v === void 0 ? f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: qt }) : v !== g && f.animate([{ transform: `translateY(${v}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: pl });
    }
  }, [q, j, U]);
  const Ur = () => {
    if (!je.current?.querySelector(`.${u.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = xe.current.items, c = _e.current?.scrollTop ?? 0, f = Math.min(a.length - 1, Math.floor((c + we.height + 400) / j));
    for (let i = Math.max(0, Math.ceil((c - 400) / j)); i <= f; i++) {
      const h = a[i];
      r.set(h.kind === "row" ? h.id : h.path, i * j);
    }
    Gt.current = r;
  }, [Ce] = Z(() => go(null, { limit: Cl })), [, En] = Z(0), jt = Te(
    (e, r, a, c) => {
      const f = Re.current;
      Re.current = e, ue(e), Ce.record({ before: f, after: e, cells: r, label: a }), En((i) => i + 1), c && ct.current.push(...r);
    },
    [Ce, ue]
  ), dt = Te(
    (e) => {
      const r = Ce.current, a = e ? Ce.redo() : Ce.undo(), c = a === void 0 ? null : e ? a : r;
      if (!c) {
        V(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const f = e ? c.after : c.before;
      Re.current = f, ue(f), En((i) => i + 1), ct.current.push(...c.cells), V(e ? "Redone" : "Undone", !0);
    },
    [Ce, ue, V]
  ), $t = (e, r, a) => {
    const c = xe.current, f = ke.current, i = /* @__PURE__ */ new Map(), h = [];
    for (const g of e) {
      const N = f[g.c], x = c.ids[g.r];
      if (!N || !x || !N.editable) continue;
      const D = X.get(x);
      if (!D || (D[N.key] ?? null) === g.value) continue;
      let $ = i.get(x);
      $ || i.set(x, $ = {}), $[N.key] = g.value, h.push({ id: x, key: N.key });
    }
    if (!h.length)
      return V(r(0), !0), 0;
    const v = Re.current.map((g) => i.has(g.id) ? { ...g, ...i.get(g.id) } : g);
    return jt(v, h, r(h.length), a), V(r(h.length), !0), h.length;
  }, Vt = Te(
    (e, r, a = !0) => {
      const c = _e.current, f = xe.current, i = ke.current[r];
      if (!c || e < 0 || !i) return;
      const h = f.itemOf[e] * j, v = c.clientHeight - it - _t;
      h < c.scrollTop ? c.scrollTop = h : h + j > c.scrollTop + v && (c.scrollTop = h + j - v), a && !i.pinned && (i.x - Ae < c.scrollLeft ? c.scrollLeft = i.x - Ae : i.x + i.w > c.scrollLeft + c.clientWidth && (c.scrollLeft = i.x + i.w - c.clientWidth));
    },
    [j, it, _t, Ae]
  ), oe = Te(
    (e, r = !0) => {
      Ot(e), r && Vt(e.focus.r, e.focus.c, !R);
    },
    [Vt, R]
  ), $e = () => je.current?.focus({ preventScroll: !0 }), Xt = () => {
    kt(!1), Bt.current = !0, $e(), Bt.current = !1;
  }, Ve = (e, r, a, c, f = {}) => {
    const i = T[r], h = q.ids[e];
    if (!i || !h) return;
    if (!i.editable) {
      V(`${i.col.label} is read only`);
      return;
    }
    const g = X.get(h)[i.key], N = i.col.type === "date" || i.num ? g == null ? "" : String(g) : de(g, i.col), x = c ?? N, D = i.options ?? (i.col.type === "select" ? Ge(i) : []), $ = Math.max(0, D.findIndex((I) => I.toLowerCase() === x.toLowerCase()));
    Ot(ye(e, r)), Vt(e, r), ae({ r: e, c: r, text: x, mode: a, invalid: !1, shake: 0, list: !!f.list || a === "replace" && i.col.type === "select", highlight: $, calendar: !!f.calendar });
  }, Or = () => {
    ae(null), requestAnimationFrame($e);
  }, Oe = (e, r) => {
    const a = ce.current.edit;
    if (!a) return !0;
    const c = T[a.c], f = q.ids[a.r], i = r ?? a.text, h = rn(i, c.col, c.col.type === "select" ? Ge(c) : void 0);
    if (!h.ok)
      return ae({ ...a, invalid: !0, shake: a.shake + 1 }), V(`${c.col.label} needs ${c.col.type === "date" ? "a real day such as 2026-01-31" : c.num ? "a number" : "one of the options"}`), !1;
    const v = X.get(f);
    if (v && (v[c.key] ?? null) !== h.value) {
      const g = Re.current.map((N) => N.id === f ? { ...N, [c.key]: h.value } : N);
      jt(g, [{ id: f, key: c.key }], `Edited ${c.col.label}`, !1), V(`${c.col.label} set to ${de(h.value, c.col) || "empty"}`);
    }
    return ae(null), e && (oe(ye(se(a.r + e.r, 0, Ye - 1), se(a.c + e.c, 0, Pe - 1))), requestAnimationFrame($e)), !0;
  };
  ze(() => {
    if (B && !B.calendar && document.activeElement !== lt.current) {
      const e = lt.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [B]);
  const qn = (e, r = !1) => {
    const a = [];
    for (let c = e.r0; c <= e.r1; c++) {
      const f = X.get(q.ids[c]), i = [];
      for (let h = e.c0; h <= e.c1; h++) {
        const v = T[h], g = f?.[v.key];
        i.push(r && g != null && (v.num || v.col.type === "date") ? String(g) : de(g, v.col));
      }
      a.push(i);
    }
    return a;
  }, Rn = (e, r) => {
    const a = [];
    for (let c = e.r0; c <= e.r1; c++) for (let f = e.c0; f <= e.c1; f++) a.push({ r: c, c: f, value: T[f].col.type === "text" || !T[f].col.type ? "" : null });
    return $t(a, r, !1);
  };
  nt(() => {
    const e = () => document.activeElement === je.current, r = (c) => {
      if (!e() || ce.current.edit || !c.clipboardData) return;
      c.preventDefault();
      const { range: f, sel: i } = ce.current, h = R ? { r0: i.active.r, r1: i.active.r, c0: 0, c1: ke.current.length - 1 } : f;
      c.clipboardData.setData("text/plain", or(qn(h, !0))), c.clipboardData.setData("text/html", ya(qn(h)));
      const v = (h.r1 - h.r0 + 1) * (h.c1 - h.c0 + 1);
      c.type === "cut" && !O && !R ? Rn(h, (g) => `Cleared ${J(g, "cell")}`) : V(R ? "Copied the row" : `Copied ${J(v, "cell")}`, !0);
    }, a = (c) => {
      if (!e() || ce.current.edit || !c.clipboardData || O) return;
      c.preventDefault();
      const f = c.clipboardData.getData("text/html"), i = f && ga(f) || ma(c.clipboardData.getData("text/plain"));
      !i.length || !i[0].length || Br(i);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Br = (e) => {
    const r = ce.current.range, a = e.length, c = Math.max(...e.map((D) => D.length)), f = r.r1 - r.r0 + 1, i = r.c1 - r.c0 + 1, h = f % a === 0 && i % c === 0, v = h ? f : Math.min(a, Ye - r.r0), g = h ? i : Math.min(c, Pe - r.c0), N = [];
    let x = 0;
    for (let D = 0; D < v; D++)
      for (let $ = 0; $ < g; $++) {
        const I = T[r.c0 + $];
        if (!I.editable) continue;
        const ee = e[D % a][$ % c] ?? "", he = rn(ee, I.col, I.col.type === "select" ? Ge(I) : void 0);
        if (!he.ok) {
          x++;
          continue;
        }
        N.push({ r: r.r0 + D, c: r.c0 + $, value: he.value });
      }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + v - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), $t(N, (D) => `Pasted ${J(D, "cell")}${x ? `, skipped ${x} that did not fit` : ""}`, !0);
  }, Kr = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const f = r.r1 > e.r1, i = f ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let h = e.c0; h <= e.c1; h++) {
        const v = T[h], g = [];
        for (let x = e.r0; x <= e.r1; x++) g.push(X.get(q.ids[x])?.[v.key] ?? null);
        ar(g, i, f, v.col.type).forEach((x, D) => a.push({ r: f ? e.r1 + 1 + D : r.r0 + D, c: h, value: x }));
      }
    } else {
      const f = r.c1 > e.c1, i = f ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let h = e.r0; h <= e.r1; h++) {
        const v = X.get(q.ids[h]), g = [];
        for (let x = e.c0; x <= e.c1; x++) g.push(v?.[T[x].key] ?? null);
        ar(g, i, f).forEach((x, D) => {
          const $ = f ? e.c1 + 1 + D : r.c0 + D, I = x === null ? { ok: !0, value: x } : rn(String(x), T[$].col, T[$].col.type === "select" ? Ge(T[$]) : void 0);
          I.ok && a.push({ r: h, c: $, value: I.value });
        });
      }
    }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ce.current.sel.active } }, !1), $t(a, (f) => `Filled ${J(f, "cell")}`, !0);
  }, zr = () => {
    const e = A;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      An({ ...e, r0: e.r0 - 1 });
    } else An(e);
  }, An = (e) => {
    const r = [], a = X.get(q.ids[e.r0]);
    for (let c = e.r0 + 1; c <= e.r1; c++) for (let f = e.c0; f <= e.c1; f++) r.push({ r: c, c: f, value: a?.[T[f].key] ?? null });
    $t(r, (c) => `Filled down ${J(c, "cell")}`, !0);
  }, St = (e) => {
    const a = (C ? [...q.ids, ...Le.filter((c) => !q.ids.includes(c))] : K.map((c) => c.id)).filter((c) => e.has(c) && !c.startsWith(dn));
    ot(a);
  }, Zt = G(null), Pn = (e, r = !1) => {
    const a = q.ids[e];
    if (!a) return;
    const c = new Set(te), f = !c.has(a), i = r && Zt.current ? q.ids.indexOf(Zt.current) : -1, h = i < 0 ? [a] : q.ids.slice(Math.min(i, e), Math.max(i, e) + 1);
    for (const v of h)
      v.startsWith(dn) || (f ? c.add(v) : c.delete(v));
    Zt.current = a, St(c), V(h.length > 1 ? `${f ? "Checked" : "Unchecked"} rows ${Math.min(i, e) + 1} to ${Math.max(i, e) + 1}` : `${f ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, Be = q.filteredIds.length > 0 && q.filteredIds.every((e) => te.has(e)), Jt = !Be && q.filteredIds.some((e) => te.has(e)), Un = () => {
    St(Be ? new Set([...te].filter((e) => !q.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...te, ...q.filteredIds])), V(Be ? "Unchecked all rows" : `Checked ${J(q.filteredIds.length, "row")}`);
  }, Xe = C ? [...Dn.values()].filter((e) => te.has(e.id)) : K.filter((e) => te.has(e.id)), Hr = () => {
    if (!Xe.length) return;
    const e = Xe.length, r = K.filter((a) => !te.has(a.id));
    jt(r, [], `Deleted ${J(e, "row")}`, !1), ot([]), $e(), V(`Deleted ${J(e, "row")}`, !0, { label: "Undo", run: () => dt(!1) });
  }, ut = (e) => {
    Ur(), Rt(e);
    const r = e[0], a = r && n.find((c) => c.key === r.key);
    V(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Wr = (e, r) => {
    const a = Q.findIndex((i) => i.key === e), c = a >= 0 ? Q[a].dir : null, f = c === null ? "asc" : c === "asc" ? "desc" : null;
    if (!r) return ut(f ? [{ key: e, dir: f }] : []);
    if (a < 0) return ut([...Q, { key: e, dir: "asc" }]);
    ut(f ? Q.map((i) => i.key === e ? { key: e, dir: f } : i) : Q.filter((i) => i.key !== e));
  }, Gr = (e, r) => {
    const a = { ...We };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, bn(a);
  }, Yr = () => {
    bn({}), Pt(""), V("Filters cleared");
  }, On = (e, r) => {
    xn((a) => ({ ...a, [e.key]: se(Math.round(r), e.col.minWidth ?? 72, _l) }));
  }, Bn = E ?? Nl(o), Kn = (e, r, a) => {
    const c = T.map((f) => f.col);
    if (e === "csv")
      ur(`${Bn}.csv`, ba(c, r), "text/csv;charset=utf-8");
    else {
      let f = r;
      if (a && pe.length) {
        const h = new Map(r.map((g) => [g.id, g])), v = (g, N) => {
          const x = [];
          let D = g;
          for (; D < q.items.length; ) {
            const $ = q.items[D];
            if ($.level < N) break;
            if ($.kind === "group")
              for (x.push({ label: $.label, children: $.expanded ? v(D + 1, N + 1) : $.ids.map((I) => h.get(I)).filter(Boolean) }), D++; D < q.items.length && q.items[D].level > N; ) D++;
            else
              x.push(h.get($.id)), D++;
          }
          return x;
        };
        f = v(0, 0);
      }
      const i = Ca(c, f, { sheetName: o, freezeColumns: T.filter((h) => h.pinned).length, totals: b, widths: T.map((h) => h.w) });
      ur(`${Bn}.xlsx`, i, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    V(`Exported ${J(r.length, "row")}`, !0);
  }, zn = (e) => Kn(e, q.filteredIds.map((r) => X.get(r)).filter(Boolean), !0), Hn = (e) => Kn(e, Xe, !1), jr = async () => {
    const e = [T.map((r) => r.col.label), ...Xe.map((r) => T.map((a) => de(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(or(e)), V(`Copied ${J(Xe.length, "row")}`, !0);
    } catch {
      V("Copy was blocked by the browser", !0);
    }
  }, Nt = Math.max(1, Math.floor((we.height - it - _t) / j) - 1), Vr = (e) => {
    if (tt(e) || e.target !== e.currentTarget || re) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: c, focus: f, active: i } = Ue, h = Ye - 1, v = Pe - 1, g = (x, D, $) => {
      e.preventDefault(), kt(!0), x = se(x, 0, h), D = se(D, 0, v), oe($ ? { anchor: c, focus: { r: x, c: D }, active: i } : ye(x, D));
    };
    if (R) {
      const x = (D) => {
        e.preventDefault(), kt(!0), oe(ye(se(D, 0, h), 0));
      };
      switch (a) {
        case "ArrowUp":
          return x(r ? 0 : i.r - 1);
        case "ArrowDown":
          return x(r ? h : i.r + 1);
        case "Home":
          return x(0);
        case "End":
          return x(h);
        case "PageUp":
          return x(i.r - Nt);
        case "PageDown":
          return x(i.r + Nt);
        case " ":
          return !l || r ? void 0 : (e.preventDefault(), Pn(i.r, e.shiftKey));
        case "Escape":
          return Le.length ? (e.preventDefault(), ot([]), V("Cleared row checks")) : void 0;
      }
      l && ht(e, "a") && (e.preventDefault(), Be || Un());
      return;
    }
    const N = e.shiftKey ? f : i;
    if (a === "ArrowDown" && e.altKey) {
      const x = T[i.c];
      if (x.col.type === "select") return e.preventDefault(), Ve(i.r, i.c, "edit", void 0, { list: !0 });
      if (x.col.type === "date") return e.preventDefault(), Ve(i.r, i.c, "edit", void 0, { calendar: !0 });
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
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(i.r - 1, i.c, !1) : Ve(i.r, i.c, "edit");
      case "Escape":
        if (A.r0 !== A.r1 || A.c0 !== A.c1) return e.preventDefault(), oe(ye(i.r, i.c), !1);
        Le.length && (e.preventDefault(), ot([]), V("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), O || Rn(A, (x) => `Cleared ${J(x, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), oe({ anchor: { r: 0, c: A.c0 }, focus: { r: h, c: A.c1 }, active: { r: 0, c: A.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const x = q.ids.slice(A.r0, A.r1 + 1), D = x.every((I) => te.has(I)), $ = new Set(te);
      for (const I of x)
        D ? $.delete(I) : $.add(I);
      St($), V(`${D ? "Unchecked" : "Checked"} ${J(x.length, "row")}`);
      return;
    }
    if (r)
      return ht(e, "a") ? (e.preventDefault(), oe({ anchor: { r: 0, c: 0 }, focus: { r: h, c: v }, active: { r: 0, c: 0 } }, !1)) : ht(e, "d") && !O ? (e.preventDefault(), zr()) : ht(e, e.shiftKey ? "shift+z" : "z") && !O ? (e.preventDefault(), dt(e.shiftKey)) : ht(e, "y") && !O ? (e.preventDefault(), dt(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !O && (e.preventDefault(), Ve(i.r, i.c, "replace", a));
  }, Xr = (e) => {
    if (tt(e)) return;
    const r = ce.current.edit;
    if (!r) return;
    const a = T[r.c], c = a.col.type === "select", f = c ? Wn(r) : [];
    if (c && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const h = f.length;
      h && ae({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + h) % h });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), c && ae({ ...r, list: !0 }), a.col.type === "date" && ae({ ...r, calendar: !0 });
      return;
    }
    const i = () => c && r.list && f[r.highlight] !== void 0 ? f[r.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Oe({ r: e.shiftKey ? -1 : 1, c: 0 }, i());
        return;
      case "Tab":
        e.preventDefault(), Oe({ r: 0, c: e.shiftKey ? -1 : 1 }, i());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), r.list && c ? ae({ ...r, list: !1 }) : Or();
        return;
    }
    if (r.mode === "replace" && e.key.startsWith("Arrow") && !(c && r.list)) {
      e.preventDefault();
      const h = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Oe({ r: h[0], c: h[1] });
    }
  }, Wn = (e) => {
    const r = T[e.c], a = Ge(r);
    if (e.mode !== "replace") return a;
    const c = e.text.trim().toLowerCase(), f = a.filter((i) => i.toLowerCase().includes(c));
    return f.length ? f : a;
  }, fe = G(null), Zr = (e, r) => {
    const a = _e.current, c = a.getBoundingClientRect(), f = e - c.left, i = f < Ae ? f : f + a.scrollLeft, h = r - c.top + a.scrollTop - it, v = xe.current;
    let g = se(Math.floor(h / j), 0, v.items.length - 1);
    for (; g < v.items.length - 1 && v.items[g].kind === "group"; ) g++;
    const N = v.items[g];
    let x = N?.kind === "row" ? N.r : v.ids.length - 1;
    x = se(x, 0, v.ids.length - 1);
    const D = ke.current;
    let $ = D.findIndex((I) => i >= I.x && i < I.x + I.w);
    return $ < 0 && ($ = i < ve ? 0 : D.length - 1), f >= Ae && D[$]?.pinned && ($ = D.findIndex((I) => !I.pinned)), { r: x, c: Math.max(0, $) };
  }, Qt = () => {
    const e = fe.current, r = _e.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), c = 28, f = e.y < a.top + it + c ? -1 : e.y > a.bottom - _t - c ? 1 : 0, i = e.x < a.left + Ae + c && r.scrollLeft > 0 ? -1 : e.x > a.right - c ? 1 : 0;
    (f || i) && (r.scrollTop += f * 14, r.scrollLeft += i * 14, Gn(e.x, e.y)), e.raf = requestAnimationFrame(Qt);
  }, Gn = (e, r) => {
    const a = fe.current;
    if (!a) return;
    const c = Zr(e, r), { sel: f, range: i } = ce.current;
    if (a.kind === "range")
      (c.r !== f.focus.r || c.c !== f.focus.c) && Ot({ anchor: f.anchor, focus: c, active: f.active });
    else {
      const h = c.r - i.r1, v = i.r0 - c.r, g = c.c - i.c1, N = i.c0 - c.c, x = Math.max(h, v), D = Math.max(g, N);
      let $ = null;
      x > 0 && x >= D ? $ = h > 0 ? { ...i, r1: c.r } : { ...i, r0: c.r } : D > 0 && ($ = g > 0 ? { ...i, c1: c.c } : { ...i, c0: c.c }), Sn($);
    }
  }, Jr = (e) => {
    if (e.button !== 0 || re) return;
    const r = e.target, a = r.closest("[data-check]");
    if (a) {
      e.preventDefault(), Pn(Number(a.dataset.check), e.shiftKey);
      return;
    }
    if (r.closest(`.${u.groupToggle}`) || r.closest("input")) return;
    const c = e.pointerType === "touch";
    if (r.closest("[data-fill-handle]")) {
      if (O) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), fe.current = { kind: "fill", pointerId: e.pointerId, start: ne, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY }, fe.current.raf = requestAnimationFrame(Qt);
      return;
    }
    const f = r.closest("[data-r]");
    if (!f || B && !Oe(null))
      return;
    const i = { r: Number(f.dataset.r), c: Number(f.dataset.c) };
    if (R) {
      oe(ye(i.r, 0), !1), c || (e.preventDefault(), Xt());
      return;
    }
    if (c) {
      fe.current = { kind: "range", pointerId: e.pointerId, start: i, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), Xt(), e.shiftKey ? oe({ anchor: Ue.anchor, focus: i, active: Ue.active }, !1) : oe(ye(i.r, i.c), !1), e.currentTarget.setPointerCapture(e.pointerId), fe.current = { kind: "range", pointerId: e.pointerId, start: i, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY }, fe.current.raf = requestAnimationFrame(Qt);
  }, Qr = (e) => {
    const r = fe.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Gn(e.clientX, e.clientY)));
  }, Yn = (e) => {
    const r = fe.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), fe.current = null, r.kind === "fill") {
        const a = xt;
        Sn(null), a && Kr(A, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && A.r0 === A.r1 && A.c0 === A.c1 ? Ve(r.start.r, r.start.c, "edit") : oe(ye(r.start.r, r.start.c), !1), Xt());
    }
  }, eo = (e) => {
    const r = e.target.closest("[data-r]");
    !r || B || R || Ve(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, to = yo(), no = (e, r) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget, c = e.clientX;
    a.setAttribute("data-active", ""), to(e, {
      onMove: ({ x: f }) => On(r, r.w + f - c),
      onEnd: (f, i) => {
        a.removeAttribute("data-active"), i && xn(Ut);
      }
    });
  }, Ze = (e, r, a = !0) => Cn((c) => c?.id === e ? null : { id: e, anchor: r, byPointer: a }), ft = (e) => {
    const r = W?.anchor;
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
        kn(!0), requestAnimationFrame(() => Wt.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !He(r.type)) && !O) {
      const f = pe.includes(e.key);
      a.push({ kind: "item", label: f ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => $r(f ? pe.filter((i) => i !== e.key) : [...pe, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => wn(at.filter((f) => f !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => wn([...at, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: T.length <= 1, onSelect: () => At([...Fe, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, oo = (e) => k.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), en = C ? me.rowCount === null ? "Loading rows" : J(me.rowCount, "row") : Er ? `${q.filteredIds.length.toLocaleString("en-US")} of ${J(K.length, "row")}` : J(K.length, "row"), jn = re ? "" : A.r0 === A.r1 && A.c0 === A.c1 ? `${sn(ne.c)}${ne.r + 1}` : `${sn(A.c0)}${A.r0 + 1}:${sn(A.c1)}${A.r1 + 1}`, Je = ie(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const c = /* @__PURE__ */ new Set();
    for (let g = A.r0; g <= A.r1; g++) {
      const N = X.get(q.ids[g]);
      if (N)
        for (let x = A.c0; x <= A.c1; x++) {
          const D = N[T[x].key];
          D == null || D === "" || (e++, typeof D == "number" && T[x].num && (r += D, a++, c.add(T[x].col.type ?? "number")));
        }
    }
    const i = { key: "", label: "", type: c.size === 1 ? [...c][0] : "number", decimals: Math.max(0, ...T.slice(A.c0, A.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, h = i.decimals ?? 0, v = Math.round(r / a * 10 ** (h + 1)) / 10 ** (h + 1);
    return {
      count: e,
      sum: a > 1 ? de(r, i) : null,
      avg: a > 1 ? de(v, { ...i, decimals: Number.isInteger(v * 10 ** h) ? h : h + 1 }) : null
    };
  }, [A.r0, A.r1, A.c0, A.c1, X, q.ids, T, re]), ao = ie(() => {
    if (!b) return [];
    if (C)
      return T.map((r) => {
        const a = cn(r.col), c = me.totals?.[r.key];
        return a === "none" || c === void 0 ? null : { kind: a, value: c };
      });
    const e = q.filteredIds.map((r) => X.get(r)).filter(Boolean);
    return T.map((r) => {
      const a = cn(r.col);
      return a === "none" ? null : { kind: a, value: un(e, r.col, a) };
    });
  }, [b, q.filteredIds, X, T, C, me.totals]), Vn = 2 + (Ee ? 1 : 0), Dt = l ? 2 : 1, tn = pe.length > 0 && !O, Se = B ? T[B.c] : null, Xn = B ? `${P}-editor` : "", so = (() => {
    if (!B || !Se) return null;
    const e = X.get(q.ids[B.r]), r = e ? String(e[T[0]?.key] ?? e.id) : "", a = Se.col.type === "select", c = Se.col.type === "date", f = a ? Wn(B) : [], i = `${Xn}-options`;
    return /* @__PURE__ */ F(Ke, { children: [
      /* @__PURE__ */ d(
        "input",
        {
          ref: lt,
          className: u.editor,
          "aria-label": `${Se.col.label} for ${r}`,
          "aria-invalid": B.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          ...Se.num && Zn("decimal", { enter: "done" }),
          placeholder: c ? "YYYY-MM-DD" : void 0,
          role: a || c ? "combobox" : void 0,
          "aria-haspopup": c ? "dialog" : void 0,
          "aria-expanded": a ? B.list : c ? B.calendar : void 0,
          "aria-controls": a || c ? i : void 0,
          "aria-activedescendant": a && B.list && f.length ? `${i}-${B.highlight}` : void 0,
          value: B.text,
          onChange: (h) => ae({ ...B, text: h.target.value, invalid: !1, highlight: 0, list: a ? B.list || B.mode === "replace" : !1 }),
          onKeyDown: Xr,
          onBlur: (h) => {
            const v = h.relatedTarget;
            v?.closest(`.${u.popover}`) || v === je.current || ce.current.edit?.calendar || ce.current.edit && !Oe(null) && ae(null);
          }
        },
        B.shake
      ),
      a && B.list && /* @__PURE__ */ d(
        Fl,
        {
          id: i,
          label: `${Se.col.label} options`,
          options: f,
          active: B.highlight,
          onHighlight: (h) => ae({ ...B, highlight: h }),
          onSelect: (h) => Oe({ r: 0, c: 0 }, h)
        }
      )
    ] });
  })(), lo = (e) => {
    const r = e.ids.map((a) => X.get(a)).filter(Boolean);
    return T.map((a, c) => {
      const f = cn(a.col), i = c > 0 && f !== "none" ? un(r, a.col, f) : null, h = i === null ? "" : hn(i, a.col, f);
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
          children: c === 0 ? /* @__PURE__ */ F(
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
                /* @__PURE__ */ d(H, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ d("span", { className: u.groupLabel, children: e.label }),
                /* @__PURE__ */ d("span", { className: u.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : h && /* @__PURE__ */ d("span", { className: u.value, "aria-hidden": !0, children: h })
        },
        a.key
      );
    });
  }, nn = Le.length > 0, co = Ce.canUndo() && !O, io = Ce.canRedo() && !O, uo = Object.keys(We).length > 0, fo = { "--row-h": `${j}px`, "--gutter-w": `${ve}px` };
  return /* @__PURE__ */ F(
    "div",
    {
      ref: Wt,
      className: u.root,
      "data-density": bt,
      "data-checking": nn || void 0,
      "data-row-numbers": p ? void 0 : "false",
      "data-cell-selection": R ? "false" : void 0,
      "data-keyboard": Sr || void 0,
      "data-menu-open": W ? "" : void 0,
      "data-locked": Kt ? void 0 : "",
      style: fo,
      children: [
        _ && /* @__PURE__ */ d("div", { className: u.toolbar, children: /* @__PURE__ */ d(lr, { swapKey: nn ? "bulk" : "tools", reduced: U, className: u.toolbarRow, children: nn ? /* @__PURE__ */ F(Ke, { children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                ot([]), $e();
              },
              children: /* @__PURE__ */ d(H, { name: "x" })
            }
          ),
          /* @__PURE__ */ F("span", { className: u.bulkCount, children: [
            /* @__PURE__ */ d(mt, { text: Le.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "aria-label": "Copy", onClick: jr, children: [
            /* @__PURE__ */ d(H, { name: "copy" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ d(fr, { id: "bulk-export", menu: W, formats: k, onOpen: Ze, onExport: Hn }),
          L?.map((e) => /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(Xe), children: [
            e.icon,
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: e.label })
          ] }, e.label)),
          w && !O && /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Hr, children: [
            /* @__PURE__ */ d(H, { name: "trash" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ F(Ke, { children: [
          /* @__PURE__ */ F("label", { className: u.search, children: [
            /* @__PURE__ */ d(H, { name: "search" }),
            /* @__PURE__ */ d(
              "input",
              {
                placeholder: "Search",
                ...Zn("search"),
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: wt,
                onChange: (e) => Pt(e.target.value),
                onKeyDown: (e) => {
                  tt(e) || (e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), $e()) : e.key === "Escape" && (e.preventDefault(), wt ? Pt("") : $e()));
                }
              }
            )
          ] }),
          /* @__PURE__ */ d("span", { className: u.rowCount, "aria-live": "polite", children: en }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          Kt && /* @__PURE__ */ F("span", { className: u.toolGroup, children: [
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Undo", disabled: !co, onClick: () => dt(!1), children: /* @__PURE__ */ d(H, { name: "undo-2" }) }),
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Redo", disabled: !io, onClick: () => dt(!0), children: /* @__PURE__ */ d(H, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ F("button", { type: "button", className: u.toolButton, "aria-pressed": Ee, "aria-label": "Filters", onClick: () => kn(!Ee), children: [
            /* @__PURE__ */ d(H, { name: "list-filter" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": W?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Ze("columns", e.currentTarget, e.detail > 0),
              children: [
                /* @__PURE__ */ d(H, { name: "columns-3" }),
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
              "aria-expanded": W?.id === "density",
              "aria-label": `Row density, ${bt}`,
              onClick: (e) => Ze("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ d(H, { name: "rows-3" })
            }
          ),
          tn && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-label": st.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => _n(st.size ? /* @__PURE__ */ new Set() : new Set(q.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ d(H, { name: st.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !C && /* @__PURE__ */ d(fr, { id: "export", menu: W, formats: k, onOpen: Ze, onExport: zn })
        ] }) }) }),
        /* @__PURE__ */ d("div", { ref: _e, className: u.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ F(
          "div",
          {
            ref: je,
            className: u.grid,
            role: tn ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": q.items.length + 1 + (Ee ? 1 : 0) + (b ? 1 : 0),
            "aria-colcount": Pe + (l ? 1 : 0),
            "aria-busy": S || void 0,
            "aria-activedescendant": !re && !B && !S ? `${P}-${ne.r}-${ne.c}` : void 0,
            style: { width: Tr },
            onKeyDown: Vr,
            onFocus: (e) => {
              e.target === e.currentTarget && !Bt.current && kt(!0);
            },
            children: [
              /* @__PURE__ */ F("div", { role: "rowgroup", className: u.head, children: [
                /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 1, className: u.headRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "columnheader", "aria-colindex": 1, className: u.gutterHead, children: !C && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": Be ? !0 : Jt ? "mixed" : !1,
                      "aria-label": Be ? "Clear row selection" : "Select all rows",
                      className: u.checkbox,
                      "data-state": Be ? "on" : Jt ? "mixed" : "off",
                      onClick: Un,
                      children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(H, { name: Jt ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  T.map((e) => /* @__PURE__ */ d(
                    El,
                    {
                      c: e,
                      ariaCol: e.index + Dt,
                      selected: !R && !re && e.index >= A.c0 && e.index <= A.c1,
                      sort: Q,
                      menuOpen: W?.id === `head:${e.key}`,
                      onSort: (r) => Wr(e.key, r),
                      onMenu: (r, a) => Ze(`head:${e.key}`, r, a),
                      onResize: (r) => On(e, r),
                      onResizeStart: (r) => no(r, e)
                    },
                    e.key
                  ))
                ] }),
                Ee && /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 2, className: u.filterRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                  T.map((e) => /* @__PURE__ */ d(
                    ql,
                    {
                      c: e,
                      ariaCol: e.index + Dt,
                      value: We[e.key],
                      options: e.col.type === "select" ? Ge(e) : [],
                      menu: W,
                      onOpen: Ze,
                      onClose: ft,
                      onChange: (r) => Gr(e.key, r),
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
                  style: { height: S ? 6 * j : re ? 160 : Ar },
                  onPointerDown: Jr,
                  onPointerMove: Qr,
                  onPointerUp: Yn,
                  onPointerCancel: Yn,
                  onDoubleClick: eo,
                  children: [
                    S && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ F("div", { role: "row", "aria-busy": !0, className: u.row, style: { transform: `translateY(${e * j}px)` }, children: [
                      l && /* @__PURE__ */ d("div", { className: u.gutter }),
                      T.map((r) => /* @__PURE__ */ d("div", { className: u.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ d("span", { className: u.skeleton }) }, r.key))
                    ] }, e)),
                    !S && re && /* @__PURE__ */ F("div", { className: u.empty, style: { width: we.width || void 0 }, children: [
                      /* @__PURE__ */ d("span", { children: K.length === 0 ? M : "No rows match" }),
                      K.length > 0 && (uo || wt) && /* @__PURE__ */ d("button", { type: "button", className: u.emptyButton, onClick: Yr, children: "Clear filters" })
                    ] }),
                    qr.map((e) => {
                      const r = q.items[e], a = r.kind === "row" ? r.r : -1, c = a >= A.r0 && a <= A.r1 && !re, f = B && B.r === a ? B.c : -1;
                      return /* @__PURE__ */ d(
                        Ll,
                        {
                          item: r,
                          row: r.kind === "row" ? X.get(r.id) : void 0,
                          cols: T,
                          y: e * j,
                          gutter: l,
                          rowNumbers: p,
                          baseId: P,
                          ariaRow: e + Vn,
                          rangeC0: c && !R ? A.c0 : -1,
                          rangeC1: c && !R ? A.c1 : -1,
                          cellSelection: !R,
                          active: R && a === ne.r,
                          checked: r.kind === "row" && te.has(r.id),
                          editor: f >= 0 ? so : null,
                          editC: f,
                          groupCells: r.kind === "group" ? lo(r) : null,
                          grouped: tn
                        },
                        r.kind === "row" ? r.id : r.path
                      );
                    }),
                    !re && !S && /* @__PURE__ */ F(Ke, { children: [
                      /* @__PURE__ */ F("div", { ref: (e) => {
                        le.current.el.selLayer = e;
                      }, className: u.rectLayer, children: [
                        /* @__PURE__ */ d("div", { ref: (e) => {
                          le.current.el.sel = e;
                        }, className: u.selection, "data-editing": B ? "" : void 0, "aria-hidden": !0, children: !B && Kt && /* @__PURE__ */ d("span", { className: u.fillHandle, "data-fill-handle": "" }) }),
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
              b && /* @__PURE__ */ d("div", { role: "rowgroup", className: u.foot, children: /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": q.items.length + Vn, className: u.totalsRow, children: [
                l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                T.map((e, r) => {
                  const a = ao[r], c = r === 0, f = a ? hn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ d(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + Dt,
                      className: u.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": c ? en : a ? `${e.col.label} ${ln[a.kind].toLowerCase()} ${f}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: c ? /* @__PURE__ */ d("span", { className: u.totalLabel, children: en }) : a && /* @__PURE__ */ F(Ke, { children: [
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
        (z && !re || qe) && /* @__PURE__ */ F("div", { className: u.statusBar, children: [
          z && !re && /* @__PURE__ */ F(Ke, { children: [
            /* @__PURE__ */ d("span", { className: u.address, "aria-label": `Selection ${jn}`, children: jn }),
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
          /* @__PURE__ */ d("span", { className: u.status, children: qe && /* @__PURE__ */ F(lr, { swapKey: String(qe.key), reduced: U, className: u.statusText, children: [
            qe.text,
            qe.action && /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: u.statusAction,
                onClick: () => {
                  qe.action.run(), $n(null);
                },
                children: qe.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ d("p", { className: u.srOnly, "aria-live": "polite", children: Nr }),
        W?.id === "columns" && /* @__PURE__ */ d(
          It,
          {
            anchor: W.anchor,
            onClose: ft,
            label: "Columns",
            offset: 6,
            byPointer: W.byPointer,
            entries: [...n.map((e) => {
              const r = !Fe.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: at.includes(e.key) ? "pin" : void 0,
                disabled: r && T.length <= 1,
                onSelect: () => At(r ? [...Fe, e.key] : Fe.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: Fe.length === 0, onSelect: () => At([]) }]
          }
        ),
        W?.id === "density" && /* @__PURE__ */ d(
          It,
          {
            anchor: W.anchor,
            onClose: ft,
            label: "Row density",
            offset: 6,
            byPointer: W.byPointer,
            entries: ["compact", "standard", "comfortable"].map((e) => ({
              kind: "radio",
              label: e[0].toUpperCase() + e.slice(1),
              icon: e === "compact" ? "rows-4" : e === "standard" ? "rows-3" : "rows-2",
              checked: bt === e,
              onSelect: () => Cr(e)
            }))
          }
        ),
        (W?.id === "export" || W?.id === "bulk-export") && /* @__PURE__ */ d(It, { anchor: W.anchor, onClose: ft, label: "Export", offset: 6, byPointer: W.byPointer, entries: oo(W.id === "export" ? zn : Hn) }),
        W?.id.startsWith("head:") && (() => {
          const e = T.find((r) => `head:${r.key}` === W.id);
          return e ? /* @__PURE__ */ d(It, { anchor: W.anchor, onClose: ft, label: `${e.col.label} column`, byPointer: W.byPointer, entries: ro(e) }) : null;
        })(),
        B?.calendar && Se && /* @__PURE__ */ d(
          Rl,
          {
            anchor: lt.current,
            id: `${Xn}-options`,
            label: `${Se.col.label} calendar`,
            value: B.text,
            onPick: (e) => Oe({ r: 0, c: 0 }, e),
            onCancel: () => {
              ae({ ...B, calendar: !1 }), requestAnimationFrame(() => lt.current?.focus());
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
  const b = s.findIndex((S) => S.key === t.key), k = b >= 0 ? s[b].dir : null, L = t.col.sortable !== !1, w = k === "asc" ? "ascending" : "descending", E = `${t.col.label}${k ? `, sorted ${w}${s.length > 1 ? `, priority ${b + 1}` : ""}` : ""}. ${L ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ F(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": k ? w : void 0,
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
                /* @__PURE__ */ d(H, { name: "arrow-up", size: 14 }),
                k && s.length > 1 && /* @__PURE__ */ d("span", { className: u.sortPriority, children: b + 1 })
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
            children: /* @__PURE__ */ d(H, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ d("div", { className: u.resizer, "aria-hidden": !0, onPointerDown: _ })
      ]
    }
  );
}
function ql({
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
  const b = { width: t.w, left: t.pinned ? t.x : void 0 }, k = t.col.type ?? "text", L = { role: "gridcell", "aria-colindex": n, className: u.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: b };
  if (t.col.filterable === !1) return /* @__PURE__ */ d("div", { ...L });
  if (k === "select") {
    const M = Array.isArray(o) ? o : null, C = M ? M.length === 0 ? "None" : `${M.length} of ${s.length}` : "All", P = l?.id === `filter:${t.key}`, U = new Set(M ?? s), O = (R) => {
      const z = new Set(U);
      z.has(R) ? z.delete(R) : z.add(R), m(z.size === s.length ? void 0 : s.filter((Y) => z.has(Y)));
    };
    return /* @__PURE__ */ F("div", { ...L, children: [
      /* @__PURE__ */ F(
        "button",
        {
          type: "button",
          className: u.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": P,
          "data-filter-key": t.key,
          "data-active": M ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${C}`,
          onClick: (R) => p(`filter:${t.key}`, R.currentTarget, R.detail > 0),
          children: [
            /* @__PURE__ */ d("span", { className: u.filterSelectText, children: C }),
            /* @__PURE__ */ d(H, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      P && l && /* @__PURE__ */ F(gn, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: u.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (R) => {
              ho(R, [...R.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: s.map((R) => /* @__PURE__ */ F("button", { type: "button", role: "checkbox", "aria-checked": U.has(R), className: u.menuItem, onClick: () => O(R), children: [
              /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": U.has(R) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(H, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ d("span", { className: u.menuText, children: R })
            ] }, R))
          }
        ),
        /* @__PURE__ */ F("div", { className: u.menuFooter, children: [
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: !M, onClick: () => m(void 0), children: "Select all" }),
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: M?.length === 0, onClick: () => m([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const w = typeof o == "string" ? o : "", E = He(k), S = w.trim() !== "" && (E ? wr(w) === "invalid" : k === "date" ? vr(w) === "invalid" : !1);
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
      value: w,
      onChange: (M) => m(M.target.value),
      onKeyDown: (M) => {
        tt(M) || (M.key === "Enter" || M.key === "ArrowDown" ? (M.preventDefault(), _()) : M.key === "Escape" && (M.preventDefault(), w ? m(void 0) : _()));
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
        /* @__PURE__ */ d(H, { name: "download" }),
        /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Export" })
      ]
    }
  );
}
function Rl({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: p }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: (m) => m !== "tab" && p(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: u.datePopover, children: /* @__PURE__ */ d(wl, { value: y, label: o, onPick: l, onCancel: p }) });
}
export {
  ec as DataGrid
};
