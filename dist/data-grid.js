import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as F, Fragment as Be } from "react/jsx-runtime";
import { c as $t, f as ao } from "./chunks/keyboard-CWo-RCLL.js";
import { b as so, u as lo } from "./chunks/use-option-window-BevnTUKg.js";
import { u as io } from "./chunks/use-drag-DxpD1QCo.js";
import { c as co } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as et, isTypeaheadKey as uo, labelOf as ho, inputHints as Kn } from "@ui-sdk/core";
import { useRef as G, useState as Z, useLayoutEffect as He, useEffect as tt, memo as mo, useId as fo, useMemo as le, useCallback as De, useDeferredValue as Vn } from "react";
import { S as $e } from "./chunks/spring-D7E6BJgv.js";
import { u as Ne } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as po } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as yo } from "./theme.js";
import { u as go } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as bo } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as wo } from "react-dom";
import { S as vo } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const xo = "−", ar = 864e5, ko = { month: "short", day: "numeric", year: "numeric" }, _o = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Wn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), Gn = /* @__PURE__ */ new Map(), Yn = /* @__PURE__ */ new Map();
function ze(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function nt(t) {
  return t == null || t === "";
}
function ce(t, n) {
  if (nt(t)) return "";
  if (typeof t == "number" && ze(n.type)) {
    const o = Co(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? xo : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && pt(t) ? No(t, n.dateFormat) : String(t);
}
function Co(t, n) {
  let o = Gn.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), Gn.set(n, o)), o.format(t);
}
function Zt(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (ze(l)) {
    const v = sr(s);
    return v === null ? { ok: !1 } : { ok: !0, value: v };
  }
  if (l === "date") {
    const v = lr(s);
    return v === null ? { ok: !1 } : { ok: !0, value: v };
  }
  const p = o ?? n.options;
  if (!p?.length) return { ok: !0, value: s };
  const y = s.toLowerCase(), f = p.find((v) => v.toLowerCase() === y);
  return f === void 0 ? { ok: !1 } : { ok: !0, value: f };
}
function sr(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const s = Number(n);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function lr(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return Mt(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (s) return Mt(+s[3], jn(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return l ? Mt(+l[3], jn(l[2]), +l[1]) : null;
}
function jn(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : _o.findIndex((o) => o.startsWith(n)) + 1;
}
function Mt(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Lt(t, n) ? ft(t, n, o) : null;
}
function ft(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Lt(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function ln(t) {
  const [n, o, s] = t.split("-").map(Number);
  return [n, o, s];
}
function ir(t) {
  const [n, o, s] = ln(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(n, o - 1, s), l;
}
function cr(t) {
  return ir(t).getTime() / ar;
}
function $o(t) {
  const n = new Date(t * ar);
  return ft(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function No(t, n) {
  if (!pt(t)) return t;
  const o = JSON.stringify(n ?? null);
  let s = Yn.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...n ?? ko, timeZone: "UTC" }), Yn.set(o, s)), s.format(ir(t));
}
function pt(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, s] = ln(t);
  return Mt(n, o, s) !== null;
}
function dr(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const b = n(s[0]), x = n(s[1]);
    if (!b || !x) return "invalid";
    const I = b[0] < x[0] ? b[0] : x[0], w = b[1] > x[1] ? b[1] : x[1];
    return (E) => E >= I && E <= w;
  }
  const [, l = "=", p] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(p);
  if (!y) return "invalid";
  const [f, v] = y;
  switch (l) {
    case ">":
      return (b) => b > v;
    case ">=":
      return (b) => b >= f;
    case "<":
      return (b) => b < f;
    case "<=":
      return (b) => b <= v;
    case "!=":
      return (b) => b < f || b > v;
    default:
      return (b) => b >= f && b <= v;
  }
}
function ur(t) {
  return dr(t, (n) => {
    const o = sr(n.trim());
    return o === null ? null : [o, o];
  });
}
function hr(t) {
  return dr(t, So);
}
function So(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [l, p] = [+o[1], +o[2]];
    return p < 1 || p > 12 ? null : [ft(l, p, 1), ft(l, p, Lt(l, p))];
  }
  const s = lr(n);
  return s ? [s, s] : null;
}
function Qe(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function Mo(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", s = Qe(n.slice(o.length).trim());
  return s ? o === "=" ? (l) => Qe(l) === s : o === "!" ? (l) => !Qe(l).includes(s) : (l) => Qe(l).includes(s) : null;
}
function Do(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const s = new Set(n);
    return (l) => s.has(nt(l) ? "" : String(l));
  }
  if (ze(t.type)) {
    const s = ur(n);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = hr(n);
    return typeof s == "function" ? (l) => pt(l) && s(l) : null;
  }
  const o = Mo(n);
  return o ? (s) => o(ce(s, t)) : null;
}
function To(t, n, o, s = t) {
  const l = [];
  for (const y of t) {
    const f = n[y.key], v = f === void 0 ? null : Do(y, f);
    v && l.push((b) => v(b[y.key]));
  }
  const p = Qe(o).split(/\s+/).filter(Boolean);
  return p.length && l.push((y) => {
    const f = Qe(s.map((v) => ce(y[v.key], v)).join(" "));
    return p.every((v) => f.includes(v));
  }), l.length ? (y) => l.every((f) => f(y)) : null;
}
function Lo(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(s)) ?? 1 / 0) || Wn.compare(String(o), String(s));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Wn.compare(String(n), String(o));
}
function qn(t, n, o) {
  const s = n.flatMap(({ key: l, dir: p }) => {
    const y = o.find((f) => f.key === l);
    return y ? [{ key: l, sign: p === "desc" ? -1 : 1, compare: Lo(y) }] : [];
  });
  return [...t].sort((l, p) => {
    for (const { key: y, sign: f, compare: v } of s) {
      const b = l[y], x = p[y], I = nt(b), w = nt(x);
      if (I || w) {
        if (I !== w) return I ? 1 : -1;
        continue;
      }
      const E = v(b, x);
      if (E) return E * f;
    }
    return 0;
  });
}
function mr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function on(t, n, o) {
  if (o === "none") return null;
  const s = t.map((y) => y[n.key]);
  if (o === "count") return s.filter((y) => !nt(y)).length;
  const l = s.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!l.length) return null;
  if (o === "min") return l.reduce((y, f) => Math.min(y, f));
  if (o === "max") return l.reduce((y, f) => Math.max(y, f));
  const p = l.reduce((y, f) => y + f, 0);
  return o === "average" ? p / l.length : p;
}
function fr(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function Xn(t) {
  return t.map((n) => n.map((o) => fr(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function Io(t) {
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
function Eo(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Fo(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${Eo(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function pr(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += pr(o));
  }), n;
}
function Ro(t) {
  if (typeof DOMParser > "u") return null;
  const n = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return n ? Array.from(
    n.rows,
    (o) => Array.from(
      o.cells,
      (s) => pr(s).split(`
`).map((l) => l.trim()).join(`
`)
    )
  ) : null;
}
function Ao(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => fr(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function Po(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, p) => Math.abs(l - (n + p * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function Uo(t) {
  if (t.length < 2 || !t.every(pt)) return null;
  const n = t.map(ln), o = n.map(([b, x]) => b * 12 + x - 1), s = o[1] - o[0], l = n.every(([, , b]) => b === n[0][2]) ? n[0][2] : 0, p = n.every(([b, x, I]) => I === Lt(b, x)), y = l || (p ? 31 : 0);
  if (y && o.every((b, x) => b === o[0] + x * s))
    return (b) => {
      const x = o[0] + b * s, I = Math.floor(x / 12), w = x - I * 12 + 1;
      return ft(I, w, Math.min(y, Lt(I, w)));
    };
  const f = t.map(cr), v = f[1] - f[0];
  return f.every((b, x) => b === f[0] + x * v) ? (b) => $o(f[0] + b * v) : null;
}
function Zn(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const p = (s === "date" ? Uo(t) : Po(t)) ?? ((f) => t[(f % l + l) % l]), y = o ? l : -n;
  return Array.from({ length: n }, (f, v) => p(y + v));
}
const cn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", mt = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", Jn = "http://schemas.openxmlformats.org/package/2006/relationships", Oo = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, Bo = 25569, Ho = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function zo(t, n, o = {}) {
  const s = Go(), l = Ko(t, n, o, s), p = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), f = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${Jn}"><Relationship Id="rId1" Type="${mt}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${cn}" xmlns:r="${mt}"><sheets><sheet name="${dn(p)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${Jn}"><Relationship Id="rId1" Type="${mt}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${mt}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return qo(f.map(([v, b]) => ({ name: v, data: y.encode(Oo + b) })));
}
function Ko(t, n, o, s) {
  const l = t.map(mr), p = Math.max(0, l.findIndex((O) => O !== "count")), y = [];
  let f = 1, v = 0;
  const b = (O, R) => {
    v = Math.max(v, R), y.push(`<row r="${f}"${R ? ` outlineLevel="${R}"` : ""}>${O.join("")}</row>`), f++;
  }, x = (O) => t.map((R, K) => K === p ? Dt(Se(K, f), O, s.id("General", !0)) : ""), I = (O, R, K, A) => t.map((z, H) => {
    const Q = l[H];
    if (Q === "none") return H === p ? Dt(Se(H, f), O, s.id("General", !0)) : "";
    if (K < R) return "";
    const de = on(A, z, Q), rt = de !== null && Q !== "count" && z.type === "percent" ? de / 100 : de, be = s.id(Q === "count" ? "#,##0" : an(z), !0), Ke = `${Se(H, R)}:${Se(H, K)}`;
    return `<c r="${Se(H, f)}" s="${be}"><f>SUBTOTAL(${Ho[Q]},${Ke})</f>${rt === null ? "" : `<v>${rt}</v>`}</c>`;
  }), w = (O, R) => O.flatMap((K) => {
    if (!Vo(K))
      return b(t.map((H, Q) => Wo(Se(Q, f), K[H.key], H, s)), R), [K];
    b(x(K.label), R);
    const A = f, z = w(K.children, R + 1);
    return b(I(`${K.label} total`, A, f - 1, z), R), z;
  });
  b(t.map((O, R) => Dt(Se(R, 1), O.label, s.id("General", !0))), 0);
  const E = w(n, 0);
  (o.totals ?? !0) && f > 2 && l.some((O) => O !== "none") && b(I("Total", 2, f - 1, E), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), _ = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${Se(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, T = t.map((O, R) => {
    const K = Math.round((o.widths?.[R] ?? O.width ?? 140) / 7 * 100) / 100;
    return `<col min="${R + 1}" max="${R + 1}" width="${K}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${cn}" xmlns:r="${mt}"><sheetViews><sheetView workbookViewId="0">${_}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${v ? ` outlineLevelRow="${v}"` : ""}/>` + (T.length ? `<cols>${T.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Vo(t) {
  return Array.isArray(t.children);
}
function Wo(t, n, o, s) {
  return nt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? ze(o.type) ? Jt(t, o.type === "percent" ? n / 100 : n, s.id(an(o), !1)) : Jt(t, n, s.id("General", !1)) : o.type === "date" && pt(n) ? Jt(t, cr(n) + Bo, s.id(an(o), !1)) : Dt(t, String(n), 0);
}
function an(t) {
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
function Jt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""}><v>${n}</v></c>`;
}
function Dt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${dn(n)}</t></is></c>`;
}
function Se(t, n) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${n}`;
}
function dn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Go() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (s) => s === "General" ? 0 : 164 + n.indexOf(s);
  return {
    id(s, l) {
      const p = t.findIndex((y) => y.format === s && y.bold === l);
      return p >= 0 ? p : (s !== "General" && !n.includes(s) && n.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = n.map((p) => `<numFmt numFmtId="${o(p)}" formatCode="${dn(p)}"/>`), l = t.map(
        (p) => `<xf numFmtId="${o(p.format)}" fontId="${p.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${cn}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const Yo = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function jo(t) {
  let n = 4294967295;
  for (const o of t) n = Yo[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function Qt(t, n = new Uint8Array()) {
  const o = t.reduce((y, [f]) => y + f, 0), s = new Uint8Array(o + n.length), l = new DataView(s.buffer);
  let p = 0;
  for (const [y, f] of t)
    y === 2 ? l.setUint16(p, f, !0) : l.setUint32(p, f, !0), p += y;
  return s.set(n, o), s;
}
function qo(t) {
  const n = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const x of t) {
    const I = n.encode(x.name), w = jo(x.data), E = x.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, w], [4, E], [4, E], [2, I.length], [2, 0]], _ = Qt([[4, 67324752], ...S], I);
    s.push(Qt([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], I)), o.push(_, x.data), l += _.length + E;
  }
  const p = s.reduce((x, I) => x + I.length, 0), y = Qt([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, p], [4, l], [2, 0]]), f = [...o, ...s, y], v = new Uint8Array(f.reduce((x, I) => x + I.length, 0));
  let b = 0;
  for (const x of f)
    v.set(x, b), b += x.length;
  return v;
}
const Xo = {
  search: [["path", { d: "m21 21-4.34-4.34" }], ["circle", { cx: "11", cy: "11", r: "8" }]],
  "rotate-ccw": [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]],
  "undo-2": [["path", { d: "M9 14 4 9l5-5" }], ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }]],
  "redo-2": [["path", { d: "m15 14 5-5-5-5" }], ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" }]],
  "list-filter": [["path", { d: "M2 5h20" }], ["path", { d: "M6 12h12" }], ["path", { d: "M9 19h6" }]],
  "columns-3": [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }], ["path", { d: "M15 3v18" }]],
  "rows-3": [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M21 9H3" }], ["path", { d: "M21 15H3" }]],
  "rows-4": [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M21 7.5H3" }], ["path", { d: "M21 12H3" }], ["path", { d: "M21 16.5H3" }]],
  "rows-2": [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 12h18" }]],
  download: [["path", { d: "M12 15V3" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }], ["path", { d: "m7 10 5 5 5-5" }]],
  check: [["path", { d: "M20 6 9 17l-5-5" }]],
  "arrow-up": [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]],
  "chevron-down": [["path", { d: "m6 9 6 6 6-6" }]],
  "chevron-right": [["path", { d: "m9 18 6-6-6-6" }]],
  "chevron-left": [["path", { d: "m15 18-6-6 6-6" }]],
  x: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]],
  copy: [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]],
  trash: [["path", { d: "M10 11v6" }], ["path", { d: "M14 11v6" }], ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }], ["path", { d: "M3 6h18" }], ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]],
  minus: [["path", { d: "M5 12h14" }]],
  pin: [["path", { d: "M12 17v5" }], ["path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }]],
  "pin-off": [["path", { d: "M12 17v5" }], ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" }]],
  "eye-off": [["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }], ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }], ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }], ["path", { d: "m2 2 20 20" }]],
  eye: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", { cx: "12", cy: "12", r: "3" }]],
  group: [["path", { d: "M3 7V5c0-1.1.9-2 2-2h2" }], ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2" }], ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2" }], ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2" }], ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1" }], ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1" }]],
  "arrow-up-narrow-wide": [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M11 12h4" }], ["path", { d: "M11 16h7" }], ["path", { d: "M11 20h10" }]],
  "arrow-down-wide-narrow": [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "M11 4h10" }], ["path", { d: "M11 8h7" }], ["path", { d: "M11 12h4" }]],
  "file-text": [["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }], ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }], ["path", { d: "M10 9H8" }], ["path", { d: "M16 13H8" }], ["path", { d: "M16 17H8" }]],
  "file-spreadsheet": [["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }], ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }], ["path", { d: "M8 13h2" }], ["path", { d: "M14 13h2" }], ["path", { d: "M8 17h2" }], ["path", { d: "M14 17h2" }]],
  "chevrons-up-down": [["path", { d: "m7 15 5 5 5-5" }], ["path", { d: "m7 9 5-5 5 5" }]],
  "chevrons-down-up": [["path", { d: "m7 20 5-5 5 5" }], ["path", { d: "m7 4 5 5 5-5" }]]
};
function V({ name: t, size: n = 16, strokeWidth: o = 1.75, ...s }) {
  return /* @__PURE__ */ u(
    "svg",
    {
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: o,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": !0,
      ...s,
      children: Xo[t].map(([l, p], y) => /* @__PURE__ */ u(l, { ...p }, y))
    }
  );
}
const Zo = "_root_886mx_1", Jo = "_popover_886mx_20", Qo = "_toolbar_886mx_46", ea = "_toolbarRow_886mx_56", ta = "_search_886mx_65", na = "_rowCount_886mx_110", ra = "_toolSpacer_886mx_119", oa = "_toolGroup_886mx_124", aa = "_toolIcon_886mx_132", sa = "_toolButton_886mx_133", la = "_bulkCount_886mx_193", ia = "_toolLabel_886mx_209", ca = "_scroller_886mx_222", da = "_grid_886mx_230", ua = "_head_886mx_236", ha = "_headRow_886mx_243", ma = "_filterRow_886mx_244", fa = "_gutterHead_886mx_253", pa = "_headCell_886mx_265", ya = "_sortButton_886mx_279", ga = "_headLabel_886mx_315", ba = "_sortIcon_886mx_321", wa = "_sortPriority_886mx_343", va = "_headMenuButton_886mx_367", xa = "_resizer_886mx_409", ka = "_cell_886mx_447", _a = "_totalCell_886mx_448", Ca = "_filterCell_886mx_449", $a = "_body_886mx_485", Na = "_row_886mx_110", Sa = "_gutter_886mx_253", Ma = "_rowNumber_886mx_524", Da = "_checkbox_886mx_536", Ta = "_checkboxMark_886mx_585", La = "_value_886mx_656", Ia = "_groupToggle_886mx_690", Ea = "_groupLabel_886mx_712", Fa = "_groupCount_886mx_717", Ra = "_rectLayer_886mx_724", Aa = "_selection_886mx_735", Pa = "_activeCell_886mx_736", Ua = "_fillPreview_886mx_737", Oa = "_fillHandle_886mx_775", Ba = "_editor_886mx_803", Ha = "_options_886mx_850", za = "_option_886mx_850", Ka = "_foot_886mx_884", Va = "_totalsRow_886mx_890", Wa = "_totalLabel_886mx_915", Ga = "_totalValue_886mx_922", Ya = "_filterInput_886mx_948", ja = "_filterSelect_886mx_949", qa = "_filterSelectText_886mx_1008", Xa = "_empty_886mx_1019", Za = "_emptyButton_886mx_1030", Ja = "_skeleton_886mx_1046", Qa = "_statusBar_886mx_1061", es = "_address_886mx_1076", ts = "_stats_886mx_1082", ns = "_stat_886mx_1061", rs = "_statLabel_886mx_1095", os = "_statValue_886mx_1099", as = "_status_886mx_1061", ss = "_statusText_886mx_1111", ls = "_statusAction_886mx_1119", is = "_srOnly_886mx_1134", cs = "_counter_886mx_1145", ds = "_digit_886mx_1149", us = "_digitSizer_886mx_1155", hs = "_glyph_886mx_1159", ms = "_menuItem_886mx_1206", fs = "_menuSeparator_886mx_1243", ps = "_menuScroll_886mx_1249", ys = "_menuCheck_886mx_1254", gs = "_menuText_886mx_1279", bs = "_menuMeta_886mx_1287", ws = "_menuFooter_886mx_1294", vs = "_menuLink_886mx_1302", xs = "_datePopover_886mx_1325", ks = "_calendar_886mx_1330", _s = "_calendarHeader_886mx_1334", Cs = "_calendarTitle_886mx_1343", $s = "_calendarNav_886mx_1352", Ns = "_calendarToday_886mx_1359", Ss = "_calendarNavButton_886mx_1360", Ms = "_calendarWeekdays_886mx_1385", Ds = "_calendarWeek_886mx_1385", Ts = "_calendarGrid_886mx_1405", Ls = "_calendarDay_886mx_1410", Is = "_calendarDayNumber_886mx_1431", h = {
  root: Zo,
  popover: Jo,
  toolbar: Qo,
  toolbarRow: ea,
  search: ta,
  rowCount: na,
  toolSpacer: ra,
  toolGroup: oa,
  toolIcon: aa,
  toolButton: sa,
  bulkCount: la,
  toolLabel: ia,
  scroller: ca,
  grid: da,
  head: ua,
  headRow: ha,
  filterRow: ma,
  gutterHead: fa,
  headCell: pa,
  sortButton: ya,
  headLabel: ga,
  sortIcon: ba,
  sortPriority: wa,
  headMenuButton: va,
  resizer: xa,
  cell: ka,
  totalCell: _a,
  filterCell: Ca,
  body: $a,
  row: Na,
  gutter: Sa,
  rowNumber: Ma,
  checkbox: Da,
  checkboxMark: Ta,
  value: La,
  groupToggle: Ia,
  groupLabel: Ea,
  groupCount: Fa,
  rectLayer: Ra,
  selection: Aa,
  activeCell: Pa,
  fillPreview: Ua,
  fillHandle: Oa,
  editor: Ba,
  options: Ha,
  option: za,
  foot: Ka,
  totalsRow: Va,
  totalLabel: Wa,
  totalValue: Ga,
  filterInput: Ya,
  filterSelect: ja,
  filterSelectText: qa,
  empty: Xa,
  emptyButton: Za,
  skeleton: Ja,
  statusBar: Qa,
  address: es,
  stats: ts,
  stat: ns,
  statLabel: rs,
  statValue: os,
  status: as,
  statusText: ss,
  statusAction: ls,
  srOnly: is,
  counter: cs,
  digit: ds,
  digitSizer: us,
  glyph: hs,
  menuItem: ms,
  menuSeparator: fs,
  menuScroll: ps,
  menuCheck: ys,
  menuText: gs,
  menuMeta: bs,
  menuFooter: ws,
  menuLink: vs,
  datePopover: xs,
  calendar: ks,
  calendarHeader: _s,
  calendarTitle: Cs,
  calendarNav: $s,
  calendarToday: Ns,
  calendarNavButton: Ss,
  calendarWeekdays: Ms,
  calendarWeek: Ds,
  calendarGrid: Ts,
  calendarDay: Ls,
  calendarDayNumber: Is
}, It = "cubic-bezier(0.22, 1, 0.36, 1)", Es = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    n.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function ht({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ F("span", { className: h.counter, children: [
    /* @__PURE__ */ u("span", { className: h.srOnly, children: t }),
    /* @__PURE__ */ u("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ F("span", { className: h.digit, children: [
        /* @__PURE__ */ u("span", { className: h.digitSizer, children: "0" }),
        Fs.map((l, p) => /* @__PURE__ */ u("span", { className: h.glyph, "data-on": p === Number(o) || void 0, style: { transform: p === Number(o) ? "none" : `translateY(${(p - Number(o)) * 100}%)` }, children: l }, l))
      ] }, n.length - s) : /* @__PURE__ */ u("span", { children: o }, n.length - s)
    ) })
  ] });
}
const Fs = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function Qn({ swapKey: t, reduced: n, className: o, children: s }) {
  return /* @__PURE__ */ u(
    vo,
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
        { duration: n ? 120 : 240, easing: It }
      ),
      onExit: (l) => l.animate(
        n ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: n ? 100 : 180, easing: It, fill: "forwards" }
      ),
      children: s
    }
  );
}
function un({
  anchor: t,
  onClose: n,
  align: o = "start",
  role: s,
  label: l,
  id: p,
  className: y,
  focusFirst: f = !0,
  offset: v = 4,
  children: b,
  onKeyDown: x
}) {
  const I = yo(), w = G(null), [E, S] = Z(null), _ = G(n);
  return _.current = n, He(() => {
    const T = () => {
      const O = w.current;
      if (!O) return;
      const R = t.getBoundingClientRect(), K = O.offsetWidth, A = O.offsetHeight;
      let z = o === "end" ? R.right - K : R.left;
      z = Math.max(8, Math.min(z, innerWidth - K - 8));
      let H = R.bottom + v, Q = !0;
      H + A > innerHeight - 8 && R.top - v - A > 8 && (H = R.top - v - A, Q = !1), S({ left: z, top: H, origin: `${o === "end" ? "right" : "left"} ${Q ? "top" : "bottom"}` });
    };
    return T(), addEventListener("resize", T), addEventListener("scroll", T, !0), () => {
      removeEventListener("resize", T), removeEventListener("scroll", T, !0);
    };
  }, [t, o, v]), tt(() => {
    f === "container" ? w.current?.focus({ preventScroll: !0 }) : f && (w.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? w.current)?.focus({ preventScroll: !0 });
  }, [t, f]), bo(!0, w, (T) => _.current(T ? "escape" : "outside"), t), wo(
    /* @__PURE__ */ u(
      "div",
      {
        ...I,
        ref: w,
        id: p,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${h.popover} ${y ?? ""}`,
        "data-state": "open",
        style: { ...I.style, left: E?.left ?? 0, top: E?.top ?? 0, transformOrigin: E?.origin, opacity: E ? void 0 : 0 },
        onKeyDown: (T) => {
          et(T) || (x?.(T), !T.defaultPrevented && (T.key === "Escape" ? (T.preventDefault(), T.stopPropagation(), _.current("escape")) : T.key === "Tab" && (T.preventDefault(), _.current("tab"))));
        },
        children: b
      }
    ),
    document.body
  );
}
const Rs = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function Nt({
  anchor: t,
  onClose: n,
  label: o,
  entries: s,
  align: l = "end",
  id: p,
  offset: y,
  byPointer: f = !1
}) {
  const v = go(!0), b = (w) => {
    const E = [...w.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = E.indexOf(document.activeElement), _ = (T) => {
      w.preventDefault(), E[Math.max(0, Math.min(E.length - 1, T))]?.focus();
    };
    if (w.key === "ArrowDown") _(S + 1);
    else if (w.key === "ArrowUp") _(S < 0 ? E.length - 1 : S - 1);
    else if (w.key === "Home") _(0);
    else if (w.key === "End") _(E.length - 1);
    else if (w.key !== " " && uo(w.nativeEvent)) {
      const T = v(w.key, E.map(ho), S);
      T >= 0 && _(T);
    }
  }, x = s.some((w) => w.kind === "checkbox"), I = s.map((w, E) => {
    if (w.kind === "separator") return /* @__PURE__ */ u("div", { role: "separator", "aria-orientation": "horizontal", className: h.menuSeparator }, E);
    const S = () => {
      w.disabled || (w.onSelect(), w.keepOpen || n("select"));
    };
    return /* @__PURE__ */ F(
      "div",
      {
        role: Rs[w.kind],
        "aria-checked": w.kind === "item" ? void 0 : !!w.checked,
        "aria-disabled": w.disabled || void 0,
        "data-state": w.kind === "item" ? void 0 : w.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: h.menuItem,
        onClick: S,
        onKeyDown: (_) => {
          (_.key === "Enter" || _.key === " ") && (_.preventDefault(), S());
        },
        onPointerMove: (_) => _.currentTarget.focus({ preventScroll: !0 }),
        children: [
          w.kind === "checkbox" ? /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": w.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: "check", size: 12, strokeWidth: 2.25 }) }) : w.icon && /* @__PURE__ */ u(V, { name: w.icon }),
          /* @__PURE__ */ u("span", { className: h.menuText, children: w.label }),
          w.trailing && /* @__PURE__ */ u(V, { name: w.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          w.kind === "radio" && w.checked ? /* @__PURE__ */ u("span", { className: h.menuMeta, "data-state": "checked", children: /* @__PURE__ */ u(V, { name: "check", size: 16 }) }) : w.meta && /* @__PURE__ */ u("span", { className: h.menuMeta, children: w.meta })
        ]
      },
      E
    );
  });
  return /* @__PURE__ */ u(un, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: p, onKeyDown: b, offset: y, focusFirst: f ? "container" : !0, children: x ? /* @__PURE__ */ F(Be, { children: [
    /* @__PURE__ */ u("div", { className: h.menuScroll, children: I.filter((w, E) => s[E].kind === "checkbox") }),
    I.filter((w, E) => s[E].kind !== "checkbox")
  ] }) : I });
}
const er = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), tr = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), As = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ye = 864e5, ge = (t) => new Date(t).toISOString().slice(0, 10), Tt = (t) => Date.parse(`${t}T00:00:00Z`), nr = () => {
  const t = /* @__PURE__ */ new Date();
  return ge(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, St = (t, n) => {
  const o = new Date(Tt(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), p = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return ge(l + (Math.min(s, p) - 1) * ye);
};
function Ps({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, p] = Z(t ?? nr()), y = G(null), f = G(`dg-cal-${Math.random().toString(36).slice(2)}`).current, v = new Date(Tt(l)), b = Date.UTC(v.getUTCFullYear(), v.getUTCMonth(), 1), x = b - new Date(b).getUTCDay() * ye, I = nr(), w = v.getUTCMonth();
  tt(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const E = (S) => {
    const _ = Tt(l), T = new Date(_).getUTCDay(), O = {
      ArrowLeft: () => ge(_ - ye),
      ArrowRight: () => ge(_ + ye),
      ArrowUp: () => ge(_ - 7 * ye),
      ArrowDown: () => ge(_ + 7 * ye),
      Home: () => ge(_ - T * ye),
      End: () => ge(_ + (6 - T) * ye),
      PageUp: () => St(l, S.shiftKey ? -12 : -1),
      PageDown: () => St(l, S.shiftKey ? 12 : 1)
    };
    O[S.key] ? (S.preventDefault(), p(O[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(l)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), s());
  };
  return /* @__PURE__ */ F("section", { className: h.calendar, "aria-labelledby": f, children: [
    /* @__PURE__ */ F("div", { className: h.calendarHeader, children: [
      /* @__PURE__ */ u("h2", { id: f, className: h.calendarTitle, "aria-live": "polite", children: er.format(b) }),
      /* @__PURE__ */ F("div", { className: h.calendarNav, children: [
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarToday, "aria-label": `Today, ${tr.format(Tt(I))}`, onClick: () => p(I), children: "Today" }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Previous month", onClick: () => p(St(l, -1)), children: /* @__PURE__ */ u(V, { name: "chevron-left" }) }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Next month", onClick: () => p(St(l, 1)), children: /* @__PURE__ */ u(V, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: h.calendarWeekdays, "aria-hidden": !0, children: As.map((S) => /* @__PURE__ */ u("span", { children: S }, S)) }),
    /* @__PURE__ */ u("div", { ref: y, role: "grid", className: h.calendarGrid, "aria-label": `${n}, ${er.format(b)}`, onKeyDown: E, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ u("div", { role: "row", className: h.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((_) => {
      const T = x + (S * 7 + _) * ye, O = ge(T);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": O,
          "aria-label": tr.format(T),
          "aria-selected": O === t,
          tabIndex: O === l ? 0 : -1,
          "data-outside": new Date(T).getUTCMonth() !== w || void 0,
          "data-today": O === I || void 0,
          className: h.calendarDay,
          onClick: () => o(O),
          children: /* @__PURE__ */ u("span", { className: h.calendarDayNumber, children: new Date(T).getUTCDate() })
        },
        _
      );
    }) }, S)) })
  ] });
}
const Us = { compact: 32, standard: 40, comfortable: 48 }, Os = 40, Bs = 6, Hs = 560, zs = 100, Ks = [], Vs = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), Oe = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), ie = (t, n, o) => Math.max(n, Math.min(o, t)), X = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, en = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, Ws = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", tn = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function nn(t) {
  return t.aggregate ?? mr(t);
}
function sn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return ce(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...n, decimals: s });
}
function Gs(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return sn(t, n, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${s}`;
}
function rr(t, n, o) {
  const s = URL.createObjectURL(new Blob([n], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
const Me = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class Ys {
  sel = [new $e(0, Me), new $e(0, Me), new $e(0, Me), new $e(0, Me)];
  act = [new $e(0, Me), new $e(0, Me), new $e(0, Me), new $e(0, Me)];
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
    const l = (y, f) => {
      y[0].target = f.x, y[1].target = f.y, y[2].target = f.w, y[3].target = f.h;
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
    const [p, y, f, v] = s.map((I) => Math.round(I.x * 1e3) / 1e3);
    l ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${f}px`, o.style.height = `${v}px`, o.style.transform = `translateX(${p}px) translateY(${y}px)`;
    const b = this.pinRight + this.scrollLeft - p, x = l || b <= 0 ? -8 : b;
    o.style.clipPath = x === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${x}px)`;
  }
}
const js = 40, rn = "\0loading:";
function qs(t, n, o, s) {
  const l = JSON.stringify([n, o, s]), [p, y] = Z({ key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() }), f = G(/* @__PURE__ */ new Map()), v = p.key === l ? p : { key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  tt(() => {
    const x = f.current;
    return () => {
      for (const I of x.values()) I.abort();
      x.clear();
    };
  }, [l, t]);
  const b = De((x, I) => {
    if (!t) return;
    const w = t.blockSize ?? 100, E = v.rowCount === null ? 0 : Math.max(0, Math.ceil(v.rowCount / w) - 1), S = ie(Math.floor(x / w), 0, E), _ = ie(Math.floor(Math.max(x, I - 1) / w), 0, E);
    for (let T = S; T <= _; T++) {
      if (v.blocks.has(T) || f.current.has(T)) continue;
      const O = new AbortController();
      f.current.set(T, O), t.getRows({ start: T * w, end: (T + 1) * w, sort: n, filters: o, search: s, signal: O.signal }).then((R) => {
        O.signal.aborted || (f.current.delete(T), y((K) => {
          const A = K.key === l ? K : { blocks: /* @__PURE__ */ new Map() }, z = new Map(A.blocks);
          for (z.set(T, R.rows); z.size > js; ) {
            const H = [...z.keys()].sort((Q, de) => Math.abs(de - T) - Math.abs(Q - T))[0];
            z.delete(H);
          }
          return { key: l, rowCount: R.rowCount, blocks: z, totals: R.totals ?? A.totals };
        }));
      }).catch(() => f.current.delete(T));
    }
  }, [t, l, v.rowCount, v.blocks]);
  return { remote: v, loadRange: b };
}
const Xs = mo(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const f = n.item;
    return /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": f.level + 1, "aria-expanded": f.expanded, className: h.row, "data-group-row": "", "data-key": f.path, style: o, children: [
      n.gutter && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter }),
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
      className: h.row,
      "data-id": n.item.id,
      "data-editing": n.editC >= 0 || void 0,
      style: o,
      children: [
        n.gutter && /* @__PURE__ */ F("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter, "data-in-range": n.rangeC0 >= 0 || void 0, children: [
          n.rowNumbers && /* @__PURE__ */ u("span", { className: h.rowNumber, "aria-hidden": !0, children: s + 1 }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              role: "checkbox",
              "aria-checked": n.checked,
              "aria-label": `Select ${y}`,
              tabIndex: -1,
              className: h.checkbox,
              "data-state": n.checked ? "on" : "off",
              "data-check": s,
              children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        n.cols.map((f) => {
          const v = n.editC === f.index;
          return /* @__PURE__ */ u(
            "div",
            {
              id: `${n.baseId}-${s}-${f.index}`,
              role: "gridcell",
              "aria-colindex": f.index + p,
              "aria-selected": n.rangeC0 >= 0 && f.index >= n.rangeC0 && f.index <= n.rangeC1,
              "aria-readonly": f.editable ? void 0 : !0,
              className: h.cell,
              "data-pinned": f.pinned || void 0,
              "data-pin-edge": f.pinEdge || void 0,
              "data-num": f.num || void 0,
              "data-editing": v || void 0,
              "data-r": s,
              "data-c": f.index,
              style: { width: f.w, left: f.pinned ? f.x : void 0 },
              children: v ? n.editor : l ? /* @__PURE__ */ u("span", { className: h.value, children: ce(l[f.key], f.col) }) : /* @__PURE__ */ u("span", { className: h.skeleton })
            },
            f.key
          );
        })
      ]
    }
  );
});
function Zs({ id: t, label: n, options: o, active: s, onHighlight: l, onSelect: p }) {
  const y = G(null), { listStyle: f, mapOptions: v } = lo(y, o.length, s);
  return /* @__PURE__ */ u("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: h.options, children: /* @__PURE__ */ u("div", { style: f, children: v(o, (b, x, I) => /* @__PURE__ */ u(
    "div",
    {
      id: `${t}-${x}`,
      role: "option",
      "aria-selected": x === s,
      "aria-posinset": x + 1,
      "aria-setsize": o.length,
      className: h.option,
      style: I,
      "data-active": x === s || void 0,
      onPointerDown: (w) => {
        w.preventDefault(), w.stopPropagation(), p(b);
      },
      onPointerMove: () => x !== s && l(x),
      children: b
    },
    b
  )) }) });
}
function gl(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: p = !0,
    selectionStats: y = !0,
    toolbar: f = !0,
    totals: v = !0,
    exportFormats: b = ["csv"],
    bulkActions: x,
    canDeleteRows: I = !0,
    exportFileName: w,
    loading: E = !1,
    emptyMessage: S = "No rows yet",
    dataSource: _
  } = t, T = fo().replace(/:/g, ""), O = po(), R = !!_, K = R || t.rows !== void 0 && !t.onRowsChange, [A, z] = Ne(t.rows, () => t.defaultRows ?? Ks, t.onRowsChange), [H, Q] = Ne(t.sort, () => t.defaultSort ?? [], t.onSortChange), [de, rt] = Ne(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [be, Ke] = Ne(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [Te, Et] = Ne(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [ot, hn] = Ne(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [yt, yr] = Ne(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [mn, gr] = Ne(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [gt, Ft] = Z(""), [Le, fn] = Z(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Rt, pn] = Z({}), [at, yn] = Z(() => /* @__PURE__ */ new Set()), [bt, At] = Z(() => Oe(0, 0)), [B, ne] = Z(null), [W, gn] = Z(null), [Ie, bn] = Z(null), [br, wr] = Z(""), [wt, wn] = Z(null), [we, vr] = Z({ height: 400, width: 0 }), Y = Us[yt], ve = l ? p ? 48 : 40 : 0, ee = le(() => new Set(be), [be]), xr = le(() => new Map(A.map((e) => [e.id, e])), [A]), Ee = G(A);
  Ee.current = A;
  const L = le(() => {
    const e = new Set(Te), r = new Set(ot), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], d = i.map(($) => Rt[$.key] ?? $.width ?? 140), c = i.filter(($) => r.has($.key)).length, m = d.slice(0, c).reduce(($, D) => $ + D, 0), k = we.width ? we.width * 0.55 - ve : 1 / 0, g = m > k && k > 0 ? k / m : 1, N = d.map(($, D) => D < c ? Math.max(i[D].minWidth ?? 72, Math.floor($ * g)) : $), C = N.reduce(($, D) => $ + D, 0) + ve;
    we.width > C && N.length && (N[N.length - 1] += we.width - C);
    let M = ve;
    return i.map(($, D) => {
      const J = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: D,
        x: M,
        w: N[D],
        pinned: D < c,
        pinEdge: D === c - 1,
        num: ze(J),
        editable: $.editable !== !1 && !K,
        options: J === "select" ? $.options : void 0
      };
      return M += N[D], he;
    });
  }, [n, Te, ot, Rt, ve, we.width, K]), Pt = L.some((e) => e.editable), Fe = G(L);
  Fe.current = L;
  const Re = L.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ve), kr = L.length ? L[L.length - 1].x + L[L.length - 1].w : ve, Ve = De(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of A) {
        const i = a[e.key];
        if (i != null && i !== "" && r.add(String(i)), r.size >= 200) break;
      }
      return [...r];
    },
    [A]
  ), Ut = Vn(de), Ot = Vn(gt), _r = le(() => A.map((e) => e.id).join(""), [A]), { remote: me, loadRange: vn } = qs(_, H, Ut, Ot), xn = le(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of me.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [me.blocks]), q = _ ? xn : xr, Cr = L.map((e) => e.key).join(""), kn = le(() => {
    if (_) return [];
    const e = Ee.current, r = Fe.current.map((c) => c.col), a = To(n, Ut, Ot, r), i = a ? e.filter(a) : e;
    return (H.length ? qn(i, H, n) : i).map((c) => c.id);
  }, [n, Ut, Ot, H, Cr, _r, _]), fe = le(() => mn.filter((e) => n.some((r) => r.key === e)), [mn, n]), P = le(() => {
    if (_) {
      const c = _.blockSize ?? 100, m = me.rowCount ?? c, k = Array.from({ length: m }, (g, N) => me.blocks.get(Math.floor(N / c))?.[N % c]?.id ?? `${rn}${N}`);
      return { items: k.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: k, itemOf: k.map((g, N) => N), filteredIds: k };
    }
    const e = kn.filter((c) => q.has(c));
    if (!fe.length || R)
      return { items: e.map((c, m) => ({ kind: "row", id: c, r: m, level: 0 })), ids: e, itemOf: e.map((c, m) => m), filteredIds: e };
    const r = [], a = [], i = [], d = (c, m, k) => {
      const g = fe[m], N = n.find((D) => D.key === g), C = /* @__PURE__ */ new Map();
      for (const D of c) {
        const J = q.get(D)[g] ?? null, he = J === null || J === "" ? "" : String(J);
        let Je = C.get(he);
        Je || C.set(he, Je = { value: J, ids: [] }), Je.ids.push(D);
      }
      const M = H.find((D) => D.key === g)?.dir ?? "asc", $ = qn(
        [...C.values()].map((D, J) => ({ id: String(J), [g]: D.value })),
        [{ key: g, dir: M }],
        n
      ).map((D) => [...C.values()][Number(D.id)]);
      for (const D of $) {
        const J = `${k}${g}=${D.value ?? ""}`, he = !at.has(J);
        if (r.push({ kind: "group", path: J, key: g, value: D.value, label: D.value === null || D.value === "" ? "(Empty)" : ce(D.value, N), level: m, ids: D.ids, expanded: he }), !!he)
          if (m + 1 < fe.length) d(D.ids, m + 1, J);
          else
            for (const Je of D.ids)
              i.push(r.length), r.push({ kind: "row", id: Je, r: a.length, level: m + 1 }), a.push(Je);
      }
    };
    return d(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [kn, q, fe, at, n, H, R, _, me]), xe = G(P);
  xe.current = P;
  const We = P.ids.length, Ae = L.length, $r = !_ && P.filteredIds.length !== A.length, Pe = le(() => {
    const e = (r) => ({ r: ie(r.r, 0, Math.max(0, We - 1)), c: ie(r.c, 0, Math.max(0, Ae - 1)) });
    return { anchor: e(bt.anchor), focus: e(bt.focus), active: e(bt.active) };
  }, [bt, We, Ae]), U = Vs(Pe), re = Pe.active, te = We === 0 || Ae === 0, Bt = G(null), ke = G(null), Ge = G(null), st = G(null), oe = G(null);
  oe.current || (oe.current = new Ys()), oe.current.reduced = O;
  const _n = G(null), ae = G({ sel: Pe, edit: B, view: P, cols: L, rows: A, checked: ee, range: U });
  ae.current = { sel: Pe, edit: B, view: P, cols: L, rows: A, checked: ee, range: U };
  const lt = G([]), Ht = G(null), it = Os + (Le ? 40 : 0), vt = v ? 40 : 0, { indices: Nr, start: Cn, end: $n, virtual: Sr } = so(
    ke,
    {
      count: E ? 0 : P.items.length,
      height: Y,
      overscan: Bs,
      active: P.itemOf[re.r],
      editing: B ? P.itemOf[B.r] : void 0
    }
  ), Mr = Sr?.size() ?? 0;
  tt(() => {
    vn(Cn, $n);
  }, [vn, Cn, $n]);
  const Dr = G(0), j = De((e, r = !1, a) => {
    wr(e), r && bn({ text: e, key: ++Dr.current, action: a });
  }, []);
  He(() => {
    const e = ke.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: c, clientWidth: m } = e;
      vr((k) => k.height === c && k.width === m ? k : { height: c, width: m });
    };
    let a = -1;
    const i = () => {
      a !== e.scrollLeft && (a = e.scrollLeft, oe.current.scrollLeft = a, oe.current.render(), Bt.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0));
    };
    r(), i();
    const d = new ResizeObserver(r);
    return d.observe(e), e.addEventListener("scroll", i, { passive: !0 }), () => {
      d.disconnect(), e.removeEventListener("scroll", i);
    };
  }, []);
  const xt = De(
    (e) => {
      const r = xe.current, a = Fe.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], d = a[e.c1], c = r.itemOf[e.r0] * Y, m = (r.itemOf[e.r1] + 1) * Y;
      return { x: i.x, y: c, w: d.x + d.w - i.x, h: m - c, pinned: i.pinned };
    },
    [Y]
  ), zt = `${L.map((e) => `${e.key}:${e.w}`).join(",")}|${Y}|${P.items.length}|${Le}`, Nn = G(zt);
  He(() => {
    const e = oe.current;
    e.pinRight = Re, e.scrollLeft = ke.current?.scrollLeft ?? 0;
    const r = Nn.current !== zt;
    Nn.current = zt, e.aim(xt(U), xt({ r0: re.r, r1: re.r, c0: re.c, c1: re.c }), r);
  }), tt(() => () => oe.current.stop(), []), He(() => {
    const e = _n.current;
    if (!e) return;
    const r = wt ? xt(wt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [wt, xt]), He(() => {
    if (!lt.current.length) return;
    const e = lt.current;
    lt.current = [];
    const r = xe.current, a = new Map(r.ids.map((i, d) => [i, d]));
    for (const { id: i, key: d } of e) {
      const c = a.get(i), m = Fe.current.find((k) => k.key === d);
      c === void 0 || !m || document.getElementById(`${T}-${c}-${m.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: O ? 400 : 900, easing: It, pseudoElement: "::before" });
    }
  }), He(() => {
    const e = Ht.current;
    if (!e || (Ht.current = null, O)) return;
    const r = Ge.current?.querySelector(`.${h.body}`);
    if (!r) return;
    const a = xe.current, i = new Map(a.items.map((d, c) => [d.kind === "row" ? d.id : d.path, c]));
    for (const d of r.querySelectorAll("[data-id], [data-key]")) {
      const c = d.dataset.id ?? d.dataset.key, m = i.get(c);
      if (m === void 0) continue;
      const k = e.get(c), g = m * Y;
      k === void 0 ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: It }) : k !== g && d.animate([{ transform: `translateY(${k}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: Es });
    }
  }, [P, Y, O]);
  const Tr = () => {
    if (!Ge.current?.querySelector(`.${h.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = xe.current.items, i = ke.current?.scrollTop ?? 0, d = Math.min(a.length - 1, Math.floor((i + we.height + 400) / Y));
    for (let c = Math.max(0, Math.ceil((i - 400) / Y)); c <= d; c++) {
      const m = a[c];
      r.set(m.kind === "row" ? m.id : m.path, c * Y);
    }
    Ht.current = r;
  }, [_e] = Z(() => co(null, { limit: zs })), [, Sn] = Z(0), Kt = De(
    (e, r, a, i) => {
      const d = Ee.current;
      Ee.current = e, z(e), _e.record({ before: d, after: e, cells: r, label: a }), Sn((c) => c + 1), i && lt.current.push(...r);
    },
    [_e, z]
  ), ct = De(
    (e) => {
      const r = _e.current, a = e ? _e.redo() : _e.undo(), i = a === void 0 ? null : e ? a : r;
      if (!i) {
        j(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const d = e ? i.after : i.before;
      Ee.current = d, z(d), Sn((c) => c + 1), lt.current.push(...i.cells), j(e ? "Redone" : "Undone", !0);
    },
    [_e, z, j]
  ), kt = (e, r, a) => {
    const i = xe.current, d = Fe.current, c = /* @__PURE__ */ new Map(), m = [];
    for (const g of e) {
      const N = d[g.c], C = i.ids[g.r];
      if (!N || !C || !N.editable) continue;
      const M = q.get(C);
      if (!M || (M[N.key] ?? null) === g.value) continue;
      let $ = c.get(C);
      $ || c.set(C, $ = {}), $[N.key] = g.value, m.push({ id: C, key: N.key });
    }
    if (!m.length)
      return j(r(0), !0), 0;
    const k = Ee.current.map((g) => c.has(g.id) ? { ...g, ...c.get(g.id) } : g);
    return Kt(k, m, r(m.length), a), j(r(m.length), !0), m.length;
  }, Vt = De(
    (e, r) => {
      const a = ke.current, i = xe.current, d = Fe.current[r];
      if (!a || e < 0 || !d) return;
      const c = i.itemOf[e] * Y, m = a.clientHeight - it - vt;
      c < a.scrollTop ? a.scrollTop = c : c + Y > a.scrollTop + m && (a.scrollTop = c + Y - m), d.pinned || (d.x - Re < a.scrollLeft ? a.scrollLeft = d.x - Re : d.x + d.w > a.scrollLeft + a.clientWidth && (a.scrollLeft = d.x + d.w - a.clientWidth));
    },
    [Y, it, vt, Re]
  ), se = De(
    (e, r = !0) => {
      At(e), r && Vt(e.focus.r, e.focus.c);
    },
    [Vt]
  ), pe = () => Ge.current?.focus({ preventScroll: !0 }), Ye = (e, r, a, i, d = {}) => {
    const c = L[r], m = P.ids[e];
    if (!c || !m) return;
    if (!c.editable) {
      j(`${c.col.label} is read only`);
      return;
    }
    const g = q.get(m)[c.key], N = c.col.type === "date" || c.num ? g == null ? "" : String(g) : ce(g, c.col), C = i ?? N, M = c.options ?? (c.col.type === "select" ? Ve(c) : []), $ = Math.max(0, M.findIndex((D) => D.toLowerCase() === C.toLowerCase()));
    At(Oe(e, r)), Vt(e, r), ne({ r: e, c: r, text: C, mode: a, invalid: !1, shake: 0, list: !!d.list || a === "replace" && c.col.type === "select", highlight: $, calendar: !!d.calendar });
  }, Lr = () => {
    ne(null), requestAnimationFrame(pe);
  }, Ue = (e, r) => {
    const a = ae.current.edit;
    if (!a) return !0;
    const i = L[a.c], d = P.ids[a.r], c = r ?? a.text, m = Zt(c, i.col, i.col.type === "select" ? Ve(i) : void 0);
    if (!m.ok)
      return ne({ ...a, invalid: !0, shake: a.shake + 1 }), j(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const k = q.get(d);
    if (k && (k[i.key] ?? null) !== m.value) {
      const g = Ee.current.map((N) => N.id === d ? { ...N, [i.key]: m.value } : N);
      Kt(g, [{ id: d, key: i.key }], `Edited ${i.col.label}`, !1), j(`${i.col.label} set to ${ce(m.value, i.col) || "empty"}`);
    }
    return ne(null), e && (se(Oe(ie(a.r + e.r, 0, We - 1), ie(a.c + e.c, 0, Ae - 1))), requestAnimationFrame(pe)), !0;
  };
  He(() => {
    if (B && !B.calendar && document.activeElement !== st.current) {
      const e = st.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [B]);
  const Mn = (e, r = !1) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) {
      const d = q.get(P.ids[i]), c = [];
      for (let m = e.c0; m <= e.c1; m++) {
        const k = L[m], g = d?.[k.key];
        c.push(r && g != null && (k.num || k.col.type === "date") ? String(g) : ce(g, k.col));
      }
      a.push(c);
    }
    return a;
  }, Dn = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) a.push({ r: i, c: d, value: L[d].col.type === "text" || !L[d].col.type ? "" : null });
    return kt(a, r, !1);
  };
  tt(() => {
    const e = () => document.activeElement === Ge.current, r = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const d = ae.current.range;
      i.clipboardData.setData("text/plain", Xn(Mn(d, !0))), i.clipboardData.setData("text/html", Fo(Mn(d)));
      const c = (d.r1 - d.r0 + 1) * (d.c1 - d.c0 + 1);
      i.type === "cut" && !R ? Dn(d, (m) => `Cleared ${X(m, "cell")}`) : j(`Copied ${X(c, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData || R) return;
      i.preventDefault();
      const d = i.clipboardData.getData("text/html"), c = d && Ro(d) || Io(i.clipboardData.getData("text/plain"));
      !c.length || !c[0].length || Ir(c);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Ir = (e) => {
    const r = ae.current.range, a = e.length, i = Math.max(...e.map((M) => M.length)), d = r.r1 - r.r0 + 1, c = r.c1 - r.c0 + 1, m = d % a === 0 && c % i === 0, k = m ? d : Math.min(a, We - r.r0), g = m ? c : Math.min(i, Ae - r.c0), N = [];
    let C = 0;
    for (let M = 0; M < k; M++)
      for (let $ = 0; $ < g; $++) {
        const D = L[r.c0 + $];
        if (!D.editable) continue;
        const J = e[M % a][$ % i] ?? "", he = Zt(J, D.col, D.col.type === "select" ? Ve(D) : void 0);
        if (!he.ok) {
          C++;
          continue;
        }
        N.push({ r: r.r0 + M, c: r.c0 + $, value: he.value });
      }
    se({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + k - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), kt(N, (M) => `Pasted ${X(M, "cell")}${C ? `, skipped ${C} that did not fit` : ""}`, !0);
  }, Er = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const d = r.r1 > e.r1, c = d ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let m = e.c0; m <= e.c1; m++) {
        const k = L[m], g = [];
        for (let C = e.r0; C <= e.r1; C++) g.push(q.get(P.ids[C])?.[k.key] ?? null);
        Zn(g, c, d, k.col.type).forEach((C, M) => a.push({ r: d ? e.r1 + 1 + M : r.r0 + M, c: m, value: C }));
      }
    } else {
      const d = r.c1 > e.c1, c = d ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let m = e.r0; m <= e.r1; m++) {
        const k = q.get(P.ids[m]), g = [];
        for (let C = e.c0; C <= e.c1; C++) g.push(k?.[L[C].key] ?? null);
        Zn(g, c, d).forEach((C, M) => {
          const $ = d ? e.c1 + 1 + M : r.c0 + M, D = C === null ? { ok: !0, value: C } : Zt(String(C), L[$].col, L[$].col.type === "select" ? Ve(L[$]) : void 0);
          D.ok && a.push({ r: m, c: $, value: D.value });
        });
      }
    }
    se({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ae.current.sel.active } }, !1), kt(a, (d) => `Filled ${X(d, "cell")}`, !0);
  }, Fr = () => {
    const e = U;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Tn({ ...e, r0: e.r0 - 1 });
    } else Tn(e);
  }, Tn = (e) => {
    const r = [], a = q.get(P.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) r.push({ r: i, c: d, value: a?.[L[d].key] ?? null });
    kt(r, (i) => `Filled down ${X(i, "cell")}`, !0);
  }, _t = (e) => {
    const a = (_ ? [...P.ids, ...be.filter((i) => !P.ids.includes(i))] : A.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(rn));
    Ke(a);
  }, Wt = G(null), Rr = (e, r = !1) => {
    const a = P.ids[e];
    if (!a) return;
    const i = new Set(ee), d = !i.has(a), c = r && Wt.current ? P.ids.indexOf(Wt.current) : -1, m = c < 0 ? [a] : P.ids.slice(Math.min(c, e), Math.max(c, e) + 1);
    for (const k of m)
      k.startsWith(rn) || (d ? i.add(k) : i.delete(k));
    Wt.current = a, _t(i), j(m.length > 1 ? `${d ? "Checked" : "Unchecked"} rows ${Math.min(c, e) + 1} to ${Math.max(c, e) + 1}` : `${d ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, je = P.filteredIds.length > 0 && P.filteredIds.every((e) => ee.has(e)), Gt = !je && P.filteredIds.some((e) => ee.has(e)), Ar = () => {
    _t(je ? new Set([...ee].filter((e) => !P.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...ee, ...P.filteredIds])), j(je ? "Unchecked all rows" : `Checked ${X(P.filteredIds.length, "row")}`);
  }, qe = _ ? [...xn.values()].filter((e) => ee.has(e.id)) : A.filter((e) => ee.has(e.id)), Pr = () => {
    if (!qe.length) return;
    const e = qe.length, r = A.filter((a) => !ee.has(a.id));
    Kt(r, [], `Deleted ${X(e, "row")}`, !1), Ke([]), pe(), j(`Deleted ${X(e, "row")}`, !0, { label: "Undo", run: () => ct(!1) });
  }, dt = (e) => {
    Tr(), Q(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    j(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Ur = (e, r) => {
    const a = H.findIndex((c) => c.key === e), i = a >= 0 ? H[a].dir : null, d = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return dt(d ? [{ key: e, dir: d }] : []);
    if (a < 0) return dt([...H, { key: e, dir: "asc" }]);
    dt(d ? H.map((c) => c.key === e ? { key: e, dir: d } : c) : H.filter((c) => c.key !== e));
  }, Or = (e, r) => {
    const a = { ...de };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, rt(a);
  }, Br = () => {
    rt({}), Ft(""), j("Filters cleared");
  }, Ln = (e, r) => {
    pn((a) => ({ ...a, [e.key]: ie(Math.round(r), e.col.minWidth ?? 72, Hs) }));
  }, In = w ?? Ws(o), En = (e, r, a) => {
    const i = L.map((d) => d.col);
    if (e === "csv")
      rr(`${In}.csv`, Ao(i, r), "text/csv;charset=utf-8");
    else {
      let d = r;
      if (a && fe.length) {
        const m = new Map(r.map((g) => [g.id, g])), k = (g, N) => {
          const C = [];
          let M = g;
          for (; M < P.items.length; ) {
            const $ = P.items[M];
            if ($.level < N) break;
            if ($.kind === "group")
              for (C.push({ label: $.label, children: $.expanded ? k(M + 1, N + 1) : $.ids.map((D) => m.get(D)).filter(Boolean) }), M++; M < P.items.length && P.items[M].level > N; ) M++;
            else
              C.push(m.get($.id)), M++;
          }
          return C;
        };
        d = k(0, 0);
      }
      const c = zo(i, d, { sheetName: o, freezeColumns: L.filter((m) => m.pinned).length, totals: v, widths: L.map((m) => m.w) });
      rr(`${In}.xlsx`, c, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    j(`Exported ${X(r.length, "row")}`, !0);
  }, Fn = (e) => En(e, P.filteredIds.map((r) => q.get(r)).filter(Boolean), !0), Rn = (e) => En(e, qe, !1), Hr = async () => {
    const e = [L.map((r) => r.col.label), ...qe.map((r) => L.map((a) => ce(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(Xn(e)), j(`Copied ${X(qe.length, "row")}`, !0);
    } catch {
      j("Copy was blocked by the browser", !0);
    }
  }, An = Math.max(1, Math.floor((we.height - it - vt) / Y) - 1), zr = (e) => {
    if (et(e) || e.target !== e.currentTarget || te) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: i, focus: d, active: c } = Pe, m = We - 1, k = Ae - 1, g = (C, M, $) => {
      e.preventDefault(), C = ie(C, 0, m), M = ie(M, 0, k), se($ ? { anchor: i, focus: { r: C, c: M }, active: c } : Oe(C, M));
    }, N = e.shiftKey ? d : c;
    if (a === "ArrowDown" && e.altKey) {
      const C = L[c.c];
      if (C.col.type === "select") return e.preventDefault(), Ye(c.r, c.c, "edit", void 0, { list: !0 });
      if (C.col.type === "date") return e.preventDefault(), Ye(c.r, c.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return g(r ? 0 : N.r - 1, N.c, e.shiftKey);
      case "ArrowDown":
        return g(r ? m : N.r + 1, N.c, e.shiftKey);
      case "ArrowLeft":
        return g(N.r, r ? 0 : N.c - 1, e.shiftKey);
      case "ArrowRight":
        return g(N.r, r ? k : N.c + 1, e.shiftKey);
      case "Home":
        return g(r ? 0 : N.r, 0, e.shiftKey);
      case "End":
        return g(r ? m : N.r, k, e.shiftKey);
      case "PageUp":
        return g(N.r - An, N.c, e.shiftKey);
      case "PageDown":
        return g(N.r + An, N.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(c.r - 1, c.c, !1) : Ye(c.r, c.c, "edit");
      case "Escape":
        if (U.r0 !== U.r1 || U.c0 !== U.c1) return e.preventDefault(), se(Oe(c.r, c.c), !1);
        be.length && (e.preventDefault(), Ke([]), j("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), R || Dn(U, (C) => `Cleared ${X(C, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), se({ anchor: { r: 0, c: U.c0 }, focus: { r: m, c: U.c1 }, active: { r: 0, c: U.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const C = P.ids.slice(U.r0, U.r1 + 1), M = C.every((D) => ee.has(D)), $ = new Set(ee);
      for (const D of C)
        M ? $.delete(D) : $.add(D);
      _t($), j(`${M ? "Unchecked" : "Checked"} ${X(C.length, "row")}`);
      return;
    }
    if (r)
      return $t(e, "a") ? (e.preventDefault(), se({ anchor: { r: 0, c: 0 }, focus: { r: m, c: k }, active: { r: 0, c: 0 } }, !1)) : $t(e, "d") && !R ? (e.preventDefault(), Fr()) : $t(e, e.shiftKey ? "shift+z" : "z") && !R ? (e.preventDefault(), ct(e.shiftKey)) : $t(e, "y") && !R ? (e.preventDefault(), ct(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !R && (e.preventDefault(), Ye(c.r, c.c, "replace", a));
  }, Kr = (e) => {
    if (et(e)) return;
    const r = ae.current.edit;
    if (!r) return;
    const a = L[r.c], i = a.col.type === "select", d = i ? Pn(r) : [];
    if (i && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const m = d.length;
      m && ne({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + m) % m });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), i && ne({ ...r, list: !0 }), a.col.type === "date" && ne({ ...r, calendar: !0 });
      return;
    }
    const c = () => i && r.list && d[r.highlight] !== void 0 ? d[r.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Ue({ r: e.shiftKey ? -1 : 1, c: 0 }, c());
        return;
      case "Tab":
        e.preventDefault(), Ue({ r: 0, c: e.shiftKey ? -1 : 1 }, c());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), r.list && i ? ne({ ...r, list: !1 }) : Lr();
        return;
    }
    if (r.mode === "replace" && e.key.startsWith("Arrow") && !(i && r.list)) {
      e.preventDefault();
      const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Ue({ r: m[0], c: m[1] });
    }
  }, Pn = (e) => {
    const r = L[e.c], a = Ve(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), d = a.filter((c) => c.toLowerCase().includes(i));
    return d.length ? d : a;
  }, ue = G(null), Vr = (e, r) => {
    const a = ke.current, i = a.getBoundingClientRect(), d = e - i.left, c = d < Re ? d : d + a.scrollLeft, m = r - i.top + a.scrollTop - it, k = xe.current;
    let g = ie(Math.floor(m / Y), 0, k.items.length - 1);
    for (; g < k.items.length - 1 && k.items[g].kind === "group"; ) g++;
    const N = k.items[g];
    let C = N?.kind === "row" ? N.r : k.ids.length - 1;
    C = ie(C, 0, k.ids.length - 1);
    const M = Fe.current;
    let $ = M.findIndex((D) => c >= D.x && c < D.x + D.w);
    return $ < 0 && ($ = c < ve ? 0 : M.length - 1), d >= Re && M[$]?.pinned && ($ = M.findIndex((D) => !D.pinned)), { r: C, c: Math.max(0, $) };
  }, Yt = () => {
    const e = ue.current, r = ke.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, d = e.y < a.top + it + i ? -1 : e.y > a.bottom - vt - i ? 1 : 0, c = e.x < a.left + Re + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (d || c) && (r.scrollTop += d * 14, r.scrollLeft += c * 14, Un(e.x, e.y)), e.raf = requestAnimationFrame(Yt);
  }, Un = (e, r) => {
    const a = ue.current;
    if (!a) return;
    const i = Vr(e, r), { sel: d, range: c } = ae.current;
    if (a.kind === "range")
      (i.r !== d.focus.r || i.c !== d.focus.c) && At({ anchor: d.anchor, focus: i, active: d.active });
    else {
      const m = i.r - c.r1, k = c.r0 - i.r, g = i.c - c.c1, N = c.c0 - i.c, C = Math.max(m, k), M = Math.max(g, N);
      let $ = null;
      C > 0 && C >= M ? $ = m > 0 ? { ...c, r1: i.r } : { ...c, r0: i.r } : M > 0 && ($ = g > 0 ? { ...c, c1: i.c } : { ...c, c0: i.c }), wn($);
    }
  }, Wr = (e) => {
    if (e.button !== 0 || te) return;
    const r = e.target, a = r.closest("[data-check]");
    if (a) {
      e.preventDefault(), Rr(Number(a.dataset.check), e.shiftKey);
      return;
    }
    if (r.closest(`.${h.groupToggle}`) || r.closest("input")) return;
    const i = e.pointerType === "touch";
    if (r.closest("[data-fill-handle]")) {
      if (R) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "fill", pointerId: e.pointerId, start: re, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(Yt);
      return;
    }
    const d = r.closest("[data-r]");
    if (!d || B && !Ue(null))
      return;
    const c = { r: Number(d.dataset.r), c: Number(d.dataset.c) };
    if (i) {
      ue.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), pe(), e.shiftKey ? se({ anchor: Pe.anchor, focus: c, active: Pe.active }, !1) : se(Oe(c.r, c.c), !1), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(Yt);
  }, Gr = (e) => {
    const r = ue.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Un(e.clientX, e.clientY)));
  }, On = (e) => {
    const r = ue.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), ue.current = null, r.kind === "fill") {
        const a = wt;
        wn(null), a && Er(U, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === re.r && r.start.c === re.c && U.r0 === U.r1 && U.c0 === U.c1 ? Ye(r.start.r, r.start.c, "edit") : se(Oe(r.start.r, r.start.c), !1), pe());
    }
  }, Yr = (e) => {
    const r = e.target.closest("[data-r]");
    !r || B || Ye(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, jr = io(), qr = (e, r) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget, i = e.clientX;
    a.setAttribute("data-active", ""), jr(e, {
      onMove: ({ x: d }) => Ln(r, r.w + d - i),
      onEnd: (d, c) => {
        a.removeAttribute("data-active"), c && pn(Rt);
      }
    });
  }, Xe = (e, r, a = !0) => gn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), ut = (e) => {
    const r = W?.anchor;
    gn(null), e !== "outside" && e !== "select" && r?.focus(), e === "select" && r && document.contains(r) && r.focus();
  }, Xr = (e) => {
    const r = e.col, a = [];
    if (r.sortable !== !1 && a.push(
      { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => dt([{ key: e.key, dir: "asc" }]) },
      { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => dt([{ key: e.key, dir: "desc" }]) },
      { kind: "separator" }
    ), r.filterable !== !1 && a.push({
      kind: "item",
      label: "Filter",
      icon: "list-filter",
      onSelect: () => {
        fn(!0), requestAnimationFrame(() => Bt.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !ze(r.type)) && !R) {
      const d = fe.includes(e.key);
      a.push({ kind: "item", label: d ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => gr(d ? fe.filter((c) => c !== e.key) : [...fe, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => hn(ot.filter((d) => d !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => hn([...ot, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: L.length <= 1, onSelect: () => Et([...Te, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, Zr = (e) => b.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), jt = _ ? me.rowCount === null ? "Loading rows" : X(me.rowCount, "row") : $r ? `${P.filteredIds.length.toLocaleString("en-US")} of ${X(A.length, "row")}` : X(A.length, "row"), Bn = te ? "" : U.r0 === U.r1 && U.c0 === U.c1 ? `${en(re.c)}${re.r + 1}` : `${en(U.c0)}${U.r0 + 1}:${en(U.c1)}${U.r1 + 1}`, Ze = le(() => {
    if (te) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let g = U.r0; g <= U.r1; g++) {
      const N = q.get(P.ids[g]);
      if (N)
        for (let C = U.c0; C <= U.c1; C++) {
          const M = N[L[C].key];
          M == null || M === "" || (e++, typeof M == "number" && L[C].num && (r += M, a++, i.add(L[C].col.type ?? "number")));
        }
    }
    const c = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...L.slice(U.c0, U.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, m = c.decimals ?? 0, k = Math.round(r / a * 10 ** (m + 1)) / 10 ** (m + 1);
    return {
      count: e,
      sum: a > 1 ? ce(r, c) : null,
      avg: a > 1 ? ce(k, { ...c, decimals: Number.isInteger(k * 10 ** m) ? m : m + 1 }) : null
    };
  }, [U.r0, U.r1, U.c0, U.c1, q, P.ids, L, te]), Jr = le(() => {
    if (!v) return [];
    if (_)
      return L.map((r) => {
        const a = nn(r.col), i = me.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = P.filteredIds.map((r) => q.get(r)).filter(Boolean);
    return L.map((r) => {
      const a = nn(r.col);
      return a === "none" ? null : { kind: a, value: on(e, r.col, a) };
    });
  }, [v, P.filteredIds, q, L, _, me.totals]), Hn = 2 + (Le ? 1 : 0), Ct = l ? 2 : 1, qt = fe.length > 0 && !R, Ce = B ? L[B.c] : null, zn = B ? `${T}-editor` : "", Qr = (() => {
    if (!B || !Ce) return null;
    const e = q.get(P.ids[B.r]), r = e ? String(e[L[0]?.key] ?? e.id) : "", a = Ce.col.type === "select", i = Ce.col.type === "date", d = a ? Pn(B) : [], c = `${zn}-options`;
    return /* @__PURE__ */ F(Be, { children: [
      /* @__PURE__ */ u(
        "input",
        {
          ref: st,
          className: h.editor,
          "aria-label": `${Ce.col.label} for ${r}`,
          "aria-invalid": B.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          ...Ce.num && Kn("decimal", { enter: "done" }),
          placeholder: i ? "YYYY-MM-DD" : void 0,
          role: a || i ? "combobox" : void 0,
          "aria-haspopup": i ? "dialog" : void 0,
          "aria-expanded": a ? B.list : i ? B.calendar : void 0,
          "aria-controls": a || i ? c : void 0,
          "aria-activedescendant": a && B.list && d.length ? `${c}-${B.highlight}` : void 0,
          value: B.text,
          onChange: (m) => ne({ ...B, text: m.target.value, invalid: !1, highlight: 0, list: a ? B.list || B.mode === "replace" : !1 }),
          onKeyDown: Kr,
          onBlur: (m) => {
            const k = m.relatedTarget;
            k?.closest(`.${h.popover}`) || k === Ge.current || ae.current.edit?.calendar || ae.current.edit && !Ue(null) && ne(null);
          }
        },
        B.shake
      ),
      a && B.list && /* @__PURE__ */ u(
        Zs,
        {
          id: c,
          label: `${Ce.col.label} options`,
          options: d,
          active: B.highlight,
          onHighlight: (m) => ne({ ...B, highlight: m }),
          onSelect: (m) => Ue({ r: 0, c: 0 }, m)
        }
      )
    ] });
  })(), eo = (e) => {
    const r = e.ids.map((a) => q.get(a)).filter(Boolean);
    return L.map((a, i) => {
      const d = nn(a.col), c = i > 0 && d !== "none" ? on(r, a.col, d) : null, m = c === null ? "" : sn(c, a.col, d);
      return /* @__PURE__ */ u(
        "div",
        {
          role: "gridcell",
          "aria-colindex": a.index + Ct,
          className: h.cell,
          "data-group-cell": "",
          "data-pinned": a.pinned || void 0,
          "data-pin-edge": a.pinEdge || void 0,
          "data-num": a.num || void 0,
          "aria-label": m ? `${e.label} ${a.col.label} ${tn[d].toLowerCase()} ${m}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: h.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((k) => k.key === e.key)?.label} ${e.label}, ${X(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => yn((k) => {
                const g = new Set(k);
                return g.has(e.path) ? g.delete(e.path) : g.add(e.path), g;
              }),
              children: [
                /* @__PURE__ */ u(V, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ u("span", { className: h.groupLabel, children: e.label }),
                /* @__PURE__ */ u("span", { className: h.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : m && /* @__PURE__ */ u("span", { className: h.value, "aria-hidden": !0, children: m })
        },
        a.key
      );
    });
  }, Xt = be.length > 0, to = _e.canUndo() && !R, no = _e.canRedo() && !R, ro = Object.keys(de).length > 0, oo = { "--row-h": `${Y}px`, "--gutter-w": `${ve}px` };
  return /* @__PURE__ */ F(
    "div",
    {
      ref: Bt,
      className: h.root,
      "data-density": yt,
      "data-checking": Xt || void 0,
      "data-row-numbers": p ? void 0 : "false",
      "data-menu-open": W ? "" : void 0,
      "data-locked": Pt ? void 0 : "",
      style: oo,
      children: [
        f && /* @__PURE__ */ u("div", { className: h.toolbar, children: /* @__PURE__ */ u(Qn, { swapKey: Xt ? "bulk" : "tools", reduced: O, className: h.toolbarRow, children: Xt ? /* @__PURE__ */ F(Be, { children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                Ke([]), pe();
              },
              children: /* @__PURE__ */ u(V, { name: "x" })
            }
          ),
          /* @__PURE__ */ F("span", { className: h.bulkCount, children: [
            /* @__PURE__ */ u(ht, { text: be.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "aria-label": "Copy", onClick: Hr, children: [
            /* @__PURE__ */ u(V, { name: "copy" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ u(or, { id: "bulk-export", menu: W, formats: b, onOpen: Xe, onExport: Rn }),
          x?.map((e) => /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(qe), children: [
            e.icon,
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: e.label })
          ] }, e.label)),
          I && !R && /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Pr, children: [
            /* @__PURE__ */ u(V, { name: "trash" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ F(Be, { children: [
          /* @__PURE__ */ F("label", { className: h.search, children: [
            /* @__PURE__ */ u(V, { name: "search" }),
            /* @__PURE__ */ u(
              "input",
              {
                placeholder: "Search",
                ...Kn("search"),
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: gt,
                onChange: (e) => Ft(e.target.value),
                onKeyDown: (e) => {
                  et(e) || (e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), pe()) : e.key === "Escape" && (e.preventDefault(), gt ? Ft("") : pe()));
                }
              }
            )
          ] }),
          /* @__PURE__ */ u("span", { className: h.rowCount, "aria-live": "polite", children: jt }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          Pt && /* @__PURE__ */ F("span", { className: h.toolGroup, children: [
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Undo", disabled: !to, onClick: () => ct(!1), children: /* @__PURE__ */ u(V, { name: "undo-2" }) }),
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Redo", disabled: !no, onClick: () => ct(!0), children: /* @__PURE__ */ u(V, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "aria-pressed": Le, "aria-label": "Filters", onClick: () => fn(!Le), children: [
            /* @__PURE__ */ u(V, { name: "list-filter" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": W?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Xe("columns", e.currentTarget, e.detail > 0),
              children: [
                /* @__PURE__ */ u(V, { name: "columns-3" }),
                /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Columns" })
              ]
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": W?.id === "density",
              "aria-label": `Row density, ${yt}`,
              onClick: (e) => Xe("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ u(V, { name: "rows-3" })
            }
          ),
          qt && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-label": at.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => yn(at.size ? /* @__PURE__ */ new Set() : new Set(P.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ u(V, { name: at.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !_ && /* @__PURE__ */ u(or, { id: "export", menu: W, formats: b, onOpen: Xe, onExport: Fn })
        ] }) }) }),
        /* @__PURE__ */ u("div", { ref: ke, className: h.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ F(
          "div",
          {
            ref: Ge,
            className: h.grid,
            role: qt ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": P.items.length + 1 + (Le ? 1 : 0) + (v ? 1 : 0),
            "aria-colcount": Ae + (l ? 1 : 0),
            "aria-busy": E || void 0,
            "aria-activedescendant": !te && !B && !E ? `${T}-${re.r}-${re.c}` : void 0,
            style: { width: kr },
            onKeyDown: zr,
            children: [
              /* @__PURE__ */ F("div", { role: "rowgroup", className: h.head, children: [
                /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 1, className: h.headRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "columnheader", "aria-colindex": 1, className: h.gutterHead, children: !_ && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": je ? !0 : Gt ? "mixed" : !1,
                      "aria-label": je ? "Clear row selection" : "Select all rows",
                      className: h.checkbox,
                      "data-state": je ? "on" : Gt ? "mixed" : "off",
                      onClick: Ar,
                      children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: Gt ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  L.map((e) => /* @__PURE__ */ u(
                    Js,
                    {
                      c: e,
                      ariaCol: e.index + Ct,
                      selected: !te && e.index >= U.c0 && e.index <= U.c1,
                      sort: H,
                      menuOpen: W?.id === `head:${e.key}`,
                      onSort: (r) => Ur(e.key, r),
                      onMenu: (r, a) => Xe(`head:${e.key}`, r, a),
                      onResize: (r) => Ln(e, r),
                      onResizeStart: (r) => qr(r, e)
                    },
                    e.key
                  ))
                ] }),
                Le && /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 2, className: h.filterRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                  L.map((e) => /* @__PURE__ */ u(
                    Qs,
                    {
                      c: e,
                      ariaCol: e.index + Ct,
                      value: de[e.key],
                      options: e.col.type === "select" ? Ve(e) : [],
                      menu: W,
                      onOpen: Xe,
                      onClose: ut,
                      onChange: (r) => Or(e.key, r),
                      onDone: pe
                    },
                    e.key
                  ))
                ] })
              ] }),
              /* @__PURE__ */ F(
                "div",
                {
                  role: "rowgroup",
                  className: h.body,
                  style: { height: E ? 6 * Y : te ? 160 : Mr },
                  onPointerDown: Wr,
                  onPointerMove: Gr,
                  onPointerUp: On,
                  onPointerCancel: On,
                  onDoubleClick: Yr,
                  children: [
                    E && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ F("div", { role: "row", "aria-busy": !0, className: h.row, style: { transform: `translateY(${e * Y}px)` }, children: [
                      l && /* @__PURE__ */ u("div", { className: h.gutter }),
                      L.map((r) => /* @__PURE__ */ u("div", { className: h.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ u("span", { className: h.skeleton }) }, r.key))
                    ] }, e)),
                    !E && te && /* @__PURE__ */ F("div", { className: h.empty, style: { width: we.width || void 0 }, children: [
                      /* @__PURE__ */ u("span", { children: A.length === 0 ? S : "No rows match" }),
                      A.length > 0 && (ro || gt) && /* @__PURE__ */ u("button", { type: "button", className: h.emptyButton, onClick: Br, children: "Clear filters" })
                    ] }),
                    Nr.map((e) => {
                      const r = P.items[e], a = r.kind === "row" ? r.r : -1, i = a >= U.r0 && a <= U.r1 && !te, d = B && B.r === a ? B.c : -1;
                      return /* @__PURE__ */ u(
                        Xs,
                        {
                          item: r,
                          row: r.kind === "row" ? q.get(r.id) : void 0,
                          cols: L,
                          y: e * Y,
                          gutter: l,
                          rowNumbers: p,
                          baseId: T,
                          ariaRow: e + Hn,
                          rangeC0: i ? U.c0 : -1,
                          rangeC1: i ? U.c1 : -1,
                          checked: r.kind === "row" && ee.has(r.id),
                          editor: d >= 0 ? Qr : null,
                          editC: d,
                          groupCells: r.kind === "group" ? eo(r) : null,
                          grouped: qt
                        },
                        r.kind === "row" ? r.id : r.path
                      );
                    }),
                    !te && !E && /* @__PURE__ */ F(Be, { children: [
                      /* @__PURE__ */ F("div", { ref: (e) => {
                        oe.current.el.selLayer = e;
                      }, className: h.rectLayer, children: [
                        /* @__PURE__ */ u("div", { ref: (e) => {
                          oe.current.el.sel = e;
                        }, className: h.selection, "data-editing": B ? "" : void 0, "aria-hidden": !0, children: !B && Pt && /* @__PURE__ */ u("span", { className: h.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ u("div", { ref: _n, className: h.fillPreview, "aria-hidden": !0, style: { display: "none" } })
                      ] }),
                      /* @__PURE__ */ u("div", { ref: (e) => {
                        oe.current.el.actLayer = e;
                      }, className: h.rectLayer, children: /* @__PURE__ */ u("div", { ref: (e) => {
                        oe.current.el.act = e;
                      }, className: h.activeCell, "aria-hidden": !0 }) })
                    ] })
                  ]
                }
              ),
              v && /* @__PURE__ */ u("div", { role: "rowgroup", className: h.foot, children: /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": P.items.length + Hn, className: h.totalsRow, children: [
                l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                L.map((e, r) => {
                  const a = Jr[r], i = r === 0, d = a ? sn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ u(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + Ct,
                      className: h.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": i ? jt : a ? `${e.col.label} ${tn[a.kind].toLowerCase()} ${d}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: i ? /* @__PURE__ */ u("span", { className: h.totalLabel, children: jt }) : a && /* @__PURE__ */ F(Be, { children: [
                        /* @__PURE__ */ u("span", { className: h.totalLabel, "aria-hidden": !0, children: tn[a.kind] }),
                        /* @__PURE__ */ u("span", { className: h.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ u(ht, { text: Gs(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        (y && !te || Ie) && /* @__PURE__ */ F("div", { className: h.statusBar, children: [
          y && !te && /* @__PURE__ */ F(Be, { children: [
            /* @__PURE__ */ u("span", { className: h.address, "aria-label": `Selection ${Bn}`, children: Bn }),
            Ze && /* @__PURE__ */ F("span", { className: h.stats, children: [
              Ze.sum !== null && /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Sum" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ht, { text: Ze.sum }) })
              ] }),
              Ze.avg !== null && /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Average" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ht, { text: Ze.avg }) })
              ] }),
              /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Count" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ht, { text: Ze.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u("span", { className: h.status, children: Ie && /* @__PURE__ */ F(Qn, { swapKey: String(Ie.key), reduced: O, className: h.statusText, children: [
            Ie.text,
            Ie.action && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: h.statusAction,
                onClick: () => {
                  Ie.action.run(), bn(null);
                },
                children: Ie.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ u("p", { className: h.srOnly, "aria-live": "polite", children: br }),
        W?.id === "columns" && /* @__PURE__ */ u(
          Nt,
          {
            anchor: W.anchor,
            onClose: ut,
            label: "Columns",
            offset: 6,
            byPointer: W.byPointer,
            entries: [...n.map((e) => {
              const r = !Te.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: ot.includes(e.key) ? "pin" : void 0,
                disabled: r && L.length <= 1,
                onSelect: () => Et(r ? [...Te, e.key] : Te.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: Te.length === 0, onSelect: () => Et([]) }]
          }
        ),
        W?.id === "density" && /* @__PURE__ */ u(
          Nt,
          {
            anchor: W.anchor,
            onClose: ut,
            label: "Row density",
            offset: 6,
            byPointer: W.byPointer,
            entries: ["compact", "standard", "comfortable"].map((e) => ({
              kind: "radio",
              label: e[0].toUpperCase() + e.slice(1),
              icon: e === "compact" ? "rows-4" : e === "standard" ? "rows-3" : "rows-2",
              checked: yt === e,
              onSelect: () => yr(e)
            }))
          }
        ),
        (W?.id === "export" || W?.id === "bulk-export") && /* @__PURE__ */ u(Nt, { anchor: W.anchor, onClose: ut, label: "Export", offset: 6, byPointer: W.byPointer, entries: Zr(W.id === "export" ? Fn : Rn) }),
        W?.id.startsWith("head:") && (() => {
          const e = L.find((r) => `head:${r.key}` === W.id);
          return e ? /* @__PURE__ */ u(Nt, { anchor: W.anchor, onClose: ut, label: `${e.col.label} column`, byPointer: W.byPointer, entries: Xr(e) }) : null;
        })(),
        B?.calendar && Ce && /* @__PURE__ */ u(
          el,
          {
            anchor: st.current,
            id: `${zn}-options`,
            label: `${Ce.col.label} calendar`,
            value: B.text,
            onPick: (e) => Ue({ r: 0, c: 0 }, e),
            onCancel: () => {
              ne({ ...B, calendar: !1 }), requestAnimationFrame(() => st.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function Js({
  c: t,
  ariaCol: n,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: p,
  onMenu: y,
  onResize: f,
  onResizeStart: v
}) {
  const b = s.findIndex((S) => S.key === t.key), x = b >= 0 ? s[b].dir : null, I = t.col.sortable !== !1, w = x === "asc" ? "ascending" : "descending", E = `${t.col.label}${x ? `, sorted ${w}${s.length > 1 ? `, priority ${b + 1}` : ""}` : ""}. ${I ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ F(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": x ? w : void 0,
      className: h.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": x ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ F(
          "button",
          {
            type: "button",
            className: h.sortButton,
            "aria-label": E,
            "aria-disabled": !I || void 0,
            onClick: (S) => I && p(S.shiftKey),
            onKeyDown: (S) => {
              et(S) || S.altKey && (S.key === "ArrowLeft" || S.key === "ArrowRight") && (S.preventDefault(), f(t.w + (S.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ u("span", { className: h.headLabel, children: t.col.label }),
              /* @__PURE__ */ F("span", { className: h.sortIcon, "aria-hidden": !0, "data-dir": x ?? void 0, children: [
                /* @__PURE__ */ u(V, { name: "arrow-up", size: 14 }),
                x && s.length > 1 && /* @__PURE__ */ u("span", { className: h.sortPriority, children: b + 1 })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: h.headMenuButton,
            "aria-haspopup": "menu",
            "aria-expanded": l,
            "aria-label": `${t.col.label} column options`,
            onClick: (S) => y(S.currentTarget, S.detail > 0),
            children: /* @__PURE__ */ u(V, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ u("div", { className: h.resizer, "aria-hidden": !0, onPointerDown: v })
      ]
    }
  );
}
function Qs({
  c: t,
  ariaCol: n,
  value: o,
  options: s,
  menu: l,
  onOpen: p,
  onClose: y,
  onChange: f,
  onDone: v
}) {
  const b = { width: t.w, left: t.pinned ? t.x : void 0 }, x = t.col.type ?? "text", I = { role: "gridcell", "aria-colindex": n, className: h.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: b };
  if (t.col.filterable === !1) return /* @__PURE__ */ u("div", { ...I });
  if (x === "select") {
    const _ = Array.isArray(o) ? o : null, T = _ ? _.length === 0 ? "None" : `${_.length} of ${s.length}` : "All", O = l?.id === `filter:${t.key}`, R = new Set(_ ?? s), K = (A) => {
      const z = new Set(R);
      z.has(A) ? z.delete(A) : z.add(A), f(z.size === s.length ? void 0 : s.filter((H) => z.has(H)));
    };
    return /* @__PURE__ */ F("div", { ...I, children: [
      /* @__PURE__ */ F(
        "button",
        {
          type: "button",
          className: h.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": O,
          "data-filter-key": t.key,
          "data-active": _ ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${T}`,
          onClick: (A) => p(`filter:${t.key}`, A.currentTarget, A.detail > 0),
          children: [
            /* @__PURE__ */ u("span", { className: h.filterSelectText, children: T }),
            /* @__PURE__ */ u(V, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      O && l && /* @__PURE__ */ F(un, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: h.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (A) => {
              ao(A, [...A.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: s.map((A) => /* @__PURE__ */ F("button", { type: "button", role: "checkbox", "aria-checked": R.has(A), className: h.menuItem, onClick: () => K(A), children: [
              /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": R.has(A) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ u("span", { className: h.menuText, children: A })
            ] }, A))
          }
        ),
        /* @__PURE__ */ F("div", { className: h.menuFooter, children: [
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: !_, onClick: () => f(void 0), children: "Select all" }),
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: _?.length === 0, onClick: () => f([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const w = typeof o == "string" ? o : "", E = ze(x), S = w.trim() !== "" && (E ? ur(w) === "invalid" : x === "date" ? hr(w) === "invalid" : !1);
  return /* @__PURE__ */ u("div", { ...I, children: /* @__PURE__ */ u(
    "input",
    {
      className: h.filterInput,
      "data-filter-key": t.key,
      "data-num": E || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: E ? "> 100, 10..50" : x === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": E ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : x === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": S || void 0,
      value: w,
      onChange: (_) => f(_.target.value),
      onKeyDown: (_) => {
        et(_) || (_.key === "Enter" || _.key === "ArrowDown" ? (_.preventDefault(), v()) : _.key === "Escape" && (_.preventDefault(), w ? f(void 0) : v()));
      }
    }
  ) });
}
function or({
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
      className: h.toolButton,
      "aria-haspopup": p ? "menu" : void 0,
      "aria-expanded": p ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => p ? s(t, y.currentTarget, y.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ u(V, { name: "download" }),
        /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Export" })
      ]
    }
  );
}
function el({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: p }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ u(un, { anchor: t, onClose: (f) => f !== "tab" && p(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: h.datePopover, children: /* @__PURE__ */ u(Ps, { value: y, label: o, onPick: l, onCancel: p }) });
}
export {
  gl as DataGrid
};
