import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as I, Fragment as Oe } from "react/jsx-runtime";
import { c as Ct, f as no } from "./chunks/keyboard-CWo-RCLL.js";
import { b as ro, u as oo } from "./chunks/use-option-window-BevnTUKg.js";
import { u as ao } from "./chunks/use-drag-DxpD1QCo.js";
import { c as so } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as et, isTypeaheadKey as lo, labelOf as io, inputHints as On } from "@ui-sdk/core";
import { useRef as G, useState as Z, useLayoutEffect as Be, useEffect as tt, memo as co, useId as uo, useMemo as le, useCallback as Te, useDeferredValue as Bn } from "react";
import { S as Ne } from "./chunks/spring-D7E6BJgv.js";
import { u as Se } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as ho } from "./chunks/use-reduced-motion-D6botKIT.js";
import { u as mo } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as fo } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as po } from "react-dom";
import { S as yo } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const go = "−", nr = 864e5, bo = { month: "short", day: "numeric", year: "numeric" }, wo = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Hn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), zn = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map();
function He(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function nt(t) {
  return t == null || t === "";
}
function ce(t, n) {
  if (nt(t)) return "";
  if (typeof t == "number" && He(n.type)) {
    const o = vo(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? go : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && ft(t) ? xo(t, n.dateFormat) : String(t);
}
function vo(t, n) {
  let o = zn.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), zn.set(n, o)), o.format(t);
}
function jt(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (He(l)) {
    const k = rr(s);
    return k === null ? { ok: !1 } : { ok: !0, value: k };
  }
  if (l === "date") {
    const k = or(s);
    return k === null ? { ok: !1 } : { ok: !0, value: k };
  }
  const p = o ?? n.options;
  if (!p?.length) return { ok: !0, value: s };
  const y = s.toLowerCase(), m = p.find((k) => k.toLowerCase() === y);
  return m === void 0 ? { ok: !1 } : { ok: !0, value: m };
}
function rr(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const s = Number(n);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function or(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return St(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (s) return St(+s[3], Vn(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return l ? St(+l[3], Vn(l[2]), +l[1]) : null;
}
function Vn(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : wo.findIndex((o) => o.startsWith(n)) + 1;
}
function St(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Tt(t, n) ? mt(t, n, o) : null;
}
function mt(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Tt(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function rn(t) {
  const [n, o, s] = t.split("-").map(Number);
  return [n, o, s];
}
function ar(t) {
  const [n, o, s] = rn(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(n, o - 1, s), l;
}
function sr(t) {
  return ar(t).getTime() / nr;
}
function ko(t) {
  const n = new Date(t * nr);
  return mt(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function xo(t, n) {
  if (!ft(t)) return t;
  const o = JSON.stringify(n ?? null);
  let s = Kn.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...n ?? bo, timeZone: "UTC" }), Kn.set(o, s)), s.format(ar(t));
}
function ft(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, s] = rn(t);
  return St(n, o, s) !== null;
}
function lr(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const w = n(s[0]), x = n(s[1]);
    if (!w || !x) return "invalid";
    const M = w[0] < x[0] ? w[0] : x[0], v = w[1] > x[1] ? w[1] : x[1];
    return (F) => F >= M && F <= v;
  }
  const [, l = "=", p] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(p);
  if (!y) return "invalid";
  const [m, k] = y;
  switch (l) {
    case ">":
      return (w) => w > k;
    case ">=":
      return (w) => w >= m;
    case "<":
      return (w) => w < m;
    case "<=":
      return (w) => w <= k;
    case "!=":
      return (w) => w < m || w > k;
    default:
      return (w) => w >= m && w <= k;
  }
}
function ir(t) {
  return lr(t, (n) => {
    const o = rr(n.trim());
    return o === null ? null : [o, o];
  });
}
function cr(t) {
  return lr(t, _o);
}
function _o(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [l, p] = [+o[1], +o[2]];
    return p < 1 || p > 12 ? null : [mt(l, p, 1), mt(l, p, Tt(l, p))];
  }
  const s = or(n);
  return s ? [s, s] : null;
}
function Qe(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function Co(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", s = Qe(n.slice(o.length).trim());
  return s ? o === "=" ? (l) => Qe(l) === s : o === "!" ? (l) => !Qe(l).includes(s) : (l) => Qe(l).includes(s) : null;
}
function $o(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const s = new Set(n);
    return (l) => s.has(nt(l) ? "" : String(l));
  }
  if (He(t.type)) {
    const s = ir(n);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = cr(n);
    return typeof s == "function" ? (l) => ft(l) && s(l) : null;
  }
  const o = Co(n);
  return o ? (s) => o(ce(s, t)) : null;
}
function No(t, n, o, s = t) {
  const l = [];
  for (const y of t) {
    const m = n[y.key], k = m === void 0 ? null : $o(y, m);
    k && l.push((w) => k(w[y.key]));
  }
  const p = Qe(o).split(/\s+/).filter(Boolean);
  return p.length && l.push((y) => {
    const m = Qe(s.map((k) => ce(y[k.key], k)).join(" "));
    return p.every((k) => m.includes(k));
  }), l.length ? (y) => l.every((m) => m(y)) : null;
}
function So(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(s)) ?? 1 / 0) || Hn.compare(String(o), String(s));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Hn.compare(String(n), String(o));
}
function Gn(t, n, o) {
  const s = n.flatMap(({ key: l, dir: p }) => {
    const y = o.find((m) => m.key === l);
    return y ? [{ key: l, sign: p === "desc" ? -1 : 1, compare: So(y) }] : [];
  });
  return [...t].sort((l, p) => {
    for (const { key: y, sign: m, compare: k } of s) {
      const w = l[y], x = p[y], M = nt(w), v = nt(x);
      if (M || v) {
        if (M !== v) return M ? 1 : -1;
        continue;
      }
      const F = k(w, x);
      if (F) return F * m;
    }
    return 0;
  });
}
function dr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function en(t, n, o) {
  if (o === "none") return null;
  const s = t.map((y) => y[n.key]);
  if (o === "count") return s.filter((y) => !nt(y)).length;
  const l = s.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!l.length) return null;
  if (o === "min") return l.reduce((y, m) => Math.min(y, m));
  if (o === "max") return l.reduce((y, m) => Math.max(y, m));
  const p = l.reduce((y, m) => y + m, 0);
  return o === "average" ? p / l.length : p;
}
function ur(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function Wn(t) {
  return t.map((n) => n.map((o) => ur(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function Mo(t) {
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
function Do(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function To(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${Do(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function hr(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += hr(o));
  }), n;
}
function Lo(t) {
  if (typeof DOMParser > "u") return null;
  const n = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return n ? Array.from(
    n.rows,
    (o) => Array.from(
      o.cells,
      (s) => hr(s).split(`
`).map((l) => l.trim()).join(`
`)
    )
  ) : null;
}
function Io(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => ur(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function Eo(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, p) => Math.abs(l - (n + p * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function Fo(t) {
  if (t.length < 2 || !t.every(ft)) return null;
  const n = t.map(rn), o = n.map(([w, x]) => w * 12 + x - 1), s = o[1] - o[0], l = n.every(([, , w]) => w === n[0][2]) ? n[0][2] : 0, p = n.every(([w, x, M]) => M === Tt(w, x)), y = l || (p ? 31 : 0);
  if (y && o.every((w, x) => w === o[0] + x * s))
    return (w) => {
      const x = o[0] + w * s, M = Math.floor(x / 12), v = x - M * 12 + 1;
      return mt(M, v, Math.min(y, Tt(M, v)));
    };
  const m = t.map(sr), k = m[1] - m[0];
  return m.every((w, x) => w === m[0] + x * k) ? (w) => ko(m[0] + w * k) : null;
}
function Yn(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const p = (s === "date" ? Fo(t) : Eo(t)) ?? ((m) => t[(m % l + l) % l]), y = o ? l : -n;
  return Array.from({ length: n }, (m, k) => p(y + k));
}
const on = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ht = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", jn = "http://schemas.openxmlformats.org/package/2006/relationships", Ro = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, Ao = 25569, Po = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function Uo(t, n, o = {}) {
  const s = zo(), l = Oo(t, n, o, s), p = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), m = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${jn}"><Relationship Id="rId1" Type="${ht}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${on}" xmlns:r="${ht}"><sheets><sheet name="${an(p)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${jn}"><Relationship Id="rId1" Type="${ht}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ht}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return Go(m.map(([k, w]) => ({ name: k, data: y.encode(Ro + w) })));
}
function Oo(t, n, o, s) {
  const l = t.map(dr), p = Math.max(0, l.findIndex((R) => R !== "count")), y = [];
  let m = 1, k = 0;
  const w = (R, E) => {
    k = Math.max(k, E), y.push(`<row r="${m}"${E ? ` outlineLevel="${E}"` : ""}>${R.join("")}</row>`), m++;
  }, x = (R) => t.map((E, P) => P === p ? Mt(Me(P, m), R, s.id("General", !0)) : ""), M = (R, E, P, z) => t.map((H, j) => {
    const Q = l[j];
    if (Q === "none") return j === p ? Mt(Me(j, m), R, s.id("General", !0)) : "";
    if (P < E) return "";
    const we = en(z, H, Q), he = we !== null && Q !== "count" && H.type === "percent" ? we / 100 : we, ze = s.id(Q === "count" ? "#,##0" : tn(H), !0), me = `${Me(j, E)}:${Me(j, P)}`;
    return `<c r="${Me(j, m)}" s="${ze}"><f>SUBTOTAL(${Po[Q]},${me})</f>${he === null ? "" : `<v>${he}</v>`}</c>`;
  }), v = (R, E) => R.flatMap((P) => {
    if (!Bo(P))
      return w(t.map((j, Q) => Ho(Me(Q, m), P[j.key], j, s)), E), [P];
    w(x(P.label), E);
    const z = m, H = v(P.children, E + 1);
    return w(M(`${P.label} total`, z, m - 1, H), E), H;
  });
  w(t.map((R, E) => Mt(Me(E, 1), R.label, s.id("General", !0))), 0);
  const F = v(n, 0);
  (o.totals ?? !0) && m > 2 && l.some((R) => R !== "none") && w(M("Total", 2, m - 1, F), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), b = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${Me(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, O = t.map((R, E) => {
    const P = Math.round((o.widths?.[E] ?? R.width ?? 140) / 7 * 100) / 100;
    return `<col min="${E + 1}" max="${E + 1}" width="${P}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${on}" xmlns:r="${ht}"><sheetViews><sheetView workbookViewId="0">${b}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${k ? ` outlineLevelRow="${k}"` : ""}/>` + (O.length ? `<cols>${O.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Bo(t) {
  return Array.isArray(t.children);
}
function Ho(t, n, o, s) {
  return nt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? He(o.type) ? qt(t, o.type === "percent" ? n / 100 : n, s.id(tn(o), !1)) : qt(t, n, s.id("General", !1)) : o.type === "date" && ft(n) ? qt(t, sr(n) + Ao, s.id(tn(o), !1)) : Mt(t, String(n), 0);
}
function tn(t) {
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
function qt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""}><v>${n}</v></c>`;
}
function Mt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${an(n)}</t></is></c>`;
}
function Me(t, n) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${n}`;
}
function an(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function zo() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (s) => s === "General" ? 0 : 164 + n.indexOf(s);
  return {
    id(s, l) {
      const p = t.findIndex((y) => y.format === s && y.bold === l);
      return p >= 0 ? p : (s !== "General" && !n.includes(s) && n.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = n.map((p) => `<numFmt numFmtId="${o(p)}" formatCode="${an(p)}"/>`), l = t.map(
        (p) => `<xf numFmtId="${o(p.format)}" fontId="${p.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${on}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const Ko = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function Vo(t) {
  let n = 4294967295;
  for (const o of t) n = Ko[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function Xt(t, n = new Uint8Array()) {
  const o = t.reduce((y, [m]) => y + m, 0), s = new Uint8Array(o + n.length), l = new DataView(s.buffer);
  let p = 0;
  for (const [y, m] of t)
    y === 2 ? l.setUint16(p, m, !0) : l.setUint32(p, m, !0), p += y;
  return s.set(n, o), s;
}
function Go(t) {
  const n = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const x of t) {
    const M = n.encode(x.name), v = Vo(x.data), F = x.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, v], [4, F], [4, F], [2, M.length], [2, 0]], b = Xt([[4, 67324752], ...S], M);
    s.push(Xt([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], M)), o.push(b, x.data), l += b.length + F;
  }
  const p = s.reduce((x, M) => x + M.length, 0), y = Xt([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, p], [4, l], [2, 0]]), m = [...o, ...s, y], k = new Uint8Array(m.reduce((x, M) => x + M.length, 0));
  let w = 0;
  for (const x of m)
    k.set(x, w), w += x.length;
  return k;
}
const Wo = {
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
function K({ name: t, size: n = 16, strokeWidth: o = 1.75, ...s }) {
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
      children: Wo[t].map(([l, p], y) => /* @__PURE__ */ u(l, { ...p }, y))
    }
  );
}
const Yo = "_root_t1m1y_1", jo = "_popover_t1m1y_21", qo = "_toolbar_t1m1y_52", Xo = "_toolbarRow_t1m1y_62", Zo = "_search_t1m1y_71", Jo = "_rowCount_t1m1y_116", Qo = "_toolSpacer_t1m1y_125", ea = "_toolGroup_t1m1y_130", ta = "_toolIcon_t1m1y_138", na = "_toolButton_t1m1y_139", ra = "_bulkCount_t1m1y_199", oa = "_toolLabel_t1m1y_215", aa = "_scroller_t1m1y_228", sa = "_grid_t1m1y_236", la = "_head_t1m1y_242", ia = "_headRow_t1m1y_249", ca = "_filterRow_t1m1y_250", da = "_gutterHead_t1m1y_259", ua = "_headCell_t1m1y_271", ha = "_sortButton_t1m1y_285", ma = "_headLabel_t1m1y_321", fa = "_sortIcon_t1m1y_327", pa = "_sortPriority_t1m1y_349", ya = "_headMenuButton_t1m1y_373", ga = "_resizer_t1m1y_415", ba = "_cell_t1m1y_453", wa = "_totalCell_t1m1y_454", va = "_filterCell_t1m1y_455", ka = "_body_t1m1y_491", xa = "_row_t1m1y_116", _a = "_gutter_t1m1y_259", Ca = "_rowNumber_t1m1y_530", $a = "_checkbox_t1m1y_542", Na = "_checkboxMark_t1m1y_591", Sa = "_value_t1m1y_662", Ma = "_groupToggle_t1m1y_696", Da = "_groupLabel_t1m1y_718", Ta = "_groupCount_t1m1y_723", La = "_rectLayer_t1m1y_730", Ia = "_selection_t1m1y_741", Ea = "_activeCell_t1m1y_742", Fa = "_fillPreview_t1m1y_743", Ra = "_fillHandle_t1m1y_774", Aa = "_editor_t1m1y_802", Pa = "_options_t1m1y_849", Ua = "_option_t1m1y_849", Oa = "_foot_t1m1y_883", Ba = "_totalsRow_t1m1y_889", Ha = "_totalLabel_t1m1y_914", za = "_totalValue_t1m1y_921", Ka = "_filterInput_t1m1y_947", Va = "_filterSelect_t1m1y_948", Ga = "_filterSelectText_t1m1y_1007", Wa = "_empty_t1m1y_1018", Ya = "_emptyButton_t1m1y_1029", ja = "_skeleton_t1m1y_1045", qa = "_statusBar_t1m1y_1060", Xa = "_address_t1m1y_1075", Za = "_stats_t1m1y_1081", Ja = "_stat_t1m1y_1060", Qa = "_statLabel_t1m1y_1094", es = "_statValue_t1m1y_1098", ts = "_status_t1m1y_1060", ns = "_statusText_t1m1y_1110", rs = "_statusAction_t1m1y_1118", os = "_srOnly_t1m1y_1133", as = "_counter_t1m1y_1144", ss = "_digit_t1m1y_1148", ls = "_digitSizer_t1m1y_1154", is = "_glyph_t1m1y_1158", cs = "_menuItem_t1m1y_1205", ds = "_menuSeparator_t1m1y_1242", us = "_menuScroll_t1m1y_1248", hs = "_menuCheck_t1m1y_1253", ms = "_menuText_t1m1y_1278", fs = "_menuMeta_t1m1y_1286", ps = "_menuFooter_t1m1y_1293", ys = "_menuLink_t1m1y_1301", gs = "_datePopover_t1m1y_1324", bs = "_calendar_t1m1y_1329", ws = "_calendarHeader_t1m1y_1333", vs = "_calendarTitle_t1m1y_1342", ks = "_calendarNav_t1m1y_1351", xs = "_calendarToday_t1m1y_1358", _s = "_calendarNavButton_t1m1y_1359", Cs = "_calendarWeekdays_t1m1y_1384", $s = "_calendarWeek_t1m1y_1384", Ns = "_calendarGrid_t1m1y_1404", Ss = "_calendarDay_t1m1y_1409", Ms = "_calendarDayNumber_t1m1y_1430", h = {
  root: Yo,
  popover: jo,
  toolbar: qo,
  toolbarRow: Xo,
  search: Zo,
  rowCount: Jo,
  toolSpacer: Qo,
  toolGroup: ea,
  toolIcon: ta,
  toolButton: na,
  bulkCount: ra,
  toolLabel: oa,
  scroller: aa,
  grid: sa,
  head: la,
  headRow: ia,
  filterRow: ca,
  gutterHead: da,
  headCell: ua,
  sortButton: ha,
  headLabel: ma,
  sortIcon: fa,
  sortPriority: pa,
  headMenuButton: ya,
  resizer: ga,
  cell: ba,
  totalCell: wa,
  filterCell: va,
  body: ka,
  row: xa,
  gutter: _a,
  rowNumber: Ca,
  checkbox: $a,
  checkboxMark: Na,
  value: Sa,
  groupToggle: Ma,
  groupLabel: Da,
  groupCount: Ta,
  rectLayer: La,
  selection: Ia,
  activeCell: Ea,
  fillPreview: Fa,
  fillHandle: Ra,
  editor: Aa,
  options: Pa,
  option: Ua,
  foot: Oa,
  totalsRow: Ba,
  totalLabel: Ha,
  totalValue: za,
  filterInput: Ka,
  filterSelect: Va,
  filterSelectText: Ga,
  empty: Wa,
  emptyButton: Ya,
  skeleton: ja,
  statusBar: qa,
  address: Xa,
  stats: Za,
  stat: Ja,
  statLabel: Qa,
  statValue: es,
  status: ts,
  statusText: ns,
  statusAction: rs,
  srOnly: os,
  counter: as,
  digit: ss,
  digitSizer: ls,
  glyph: is,
  menuItem: cs,
  menuSeparator: ds,
  menuScroll: us,
  menuCheck: hs,
  menuText: ms,
  menuMeta: fs,
  menuFooter: ps,
  menuLink: ys,
  datePopover: gs,
  calendar: bs,
  calendarHeader: ws,
  calendarTitle: vs,
  calendarNav: ks,
  calendarToday: xs,
  calendarNavButton: _s,
  calendarWeekdays: Cs,
  calendarWeek: $s,
  calendarGrid: Ns,
  calendarDay: Ss,
  calendarDayNumber: Ms
}, Lt = "cubic-bezier(0.22, 1, 0.36, 1)", Ds = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    n.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function ut({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ I("span", { className: h.counter, children: [
    /* @__PURE__ */ u("span", { className: h.srOnly, children: t }),
    /* @__PURE__ */ u("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ I("span", { className: h.digit, children: [
        /* @__PURE__ */ u("span", { className: h.digitSizer, children: "0" }),
        Ts.map((l, p) => /* @__PURE__ */ u("span", { className: h.glyph, "data-on": p === Number(o) || void 0, style: { transform: p === Number(o) ? "none" : `translateY(${(p - Number(o)) * 100}%)` }, children: l }, l))
      ] }, n.length - s) : /* @__PURE__ */ u("span", { children: o }, n.length - s)
    ) })
  ] });
}
const Ts = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function qn({ swapKey: t, reduced: n, className: o, children: s }) {
  return /* @__PURE__ */ u(
    yo,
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
        { duration: n ? 120 : 240, easing: Lt }
      ),
      onExit: (l) => l.animate(
        n ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: n ? 100 : 180, easing: Lt, fill: "forwards" }
      ),
      children: s
    }
  );
}
function sn({
  anchor: t,
  onClose: n,
  align: o = "start",
  role: s,
  label: l,
  id: p,
  className: y,
  focusFirst: m = !0,
  offset: k = 4,
  children: w,
  onKeyDown: x
}) {
  const M = G(null), [v, F] = Z(null), S = G(n);
  return S.current = n, Be(() => {
    const b = () => {
      const O = M.current;
      if (!O) return;
      const R = t.getBoundingClientRect(), E = O.offsetWidth, P = O.offsetHeight;
      let z = o === "end" ? R.right - E : R.left;
      z = Math.max(8, Math.min(z, innerWidth - E - 8));
      let H = R.bottom + k, j = !0;
      H + P > innerHeight - 8 && R.top - k - P > 8 && (H = R.top - k - P, j = !1), F({ left: z, top: H, origin: `${o === "end" ? "right" : "left"} ${j ? "top" : "bottom"}` });
    };
    return b(), addEventListener("resize", b), addEventListener("scroll", b, !0), () => {
      removeEventListener("resize", b), removeEventListener("scroll", b, !0);
    };
  }, [t, o, k]), tt(() => {
    m === "container" ? M.current?.focus({ preventScroll: !0 }) : m && (M.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? M.current)?.focus({ preventScroll: !0 });
  }, [t, m]), fo(!0, M, (b) => S.current(b ? "escape" : "outside"), t), po(
    /* @__PURE__ */ u(
      "div",
      {
        ref: M,
        id: p,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${h.popover} ${y ?? ""}`,
        "data-state": "open",
        style: { left: v?.left ?? 0, top: v?.top ?? 0, transformOrigin: v?.origin, opacity: v ? void 0 : 0 },
        onKeyDown: (b) => {
          et(b) || (x?.(b), !b.defaultPrevented && (b.key === "Escape" ? (b.preventDefault(), b.stopPropagation(), S.current("escape")) : b.key === "Tab" && (b.preventDefault(), S.current("tab"))));
        },
        children: w
      }
    ),
    document.body
  );
}
const Ls = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function $t({
  anchor: t,
  onClose: n,
  label: o,
  entries: s,
  align: l = "end",
  id: p,
  offset: y,
  byPointer: m = !1
}) {
  const k = mo(!0), w = (v) => {
    const F = [...v.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = F.indexOf(document.activeElement), b = (O) => {
      v.preventDefault(), F[Math.max(0, Math.min(F.length - 1, O))]?.focus();
    };
    if (v.key === "ArrowDown") b(S + 1);
    else if (v.key === "ArrowUp") b(S < 0 ? F.length - 1 : S - 1);
    else if (v.key === "Home") b(0);
    else if (v.key === "End") b(F.length - 1);
    else if (v.key !== " " && lo(v.nativeEvent)) {
      const O = k(v.key, F.map(io), S);
      O >= 0 && b(O);
    }
  }, x = s.some((v) => v.kind === "checkbox"), M = s.map((v, F) => {
    if (v.kind === "separator") return /* @__PURE__ */ u("div", { role: "separator", "aria-orientation": "horizontal", className: h.menuSeparator }, F);
    const S = () => {
      v.disabled || (v.onSelect(), v.keepOpen || n("select"));
    };
    return /* @__PURE__ */ I(
      "div",
      {
        role: Ls[v.kind],
        "aria-checked": v.kind === "item" ? void 0 : !!v.checked,
        "aria-disabled": v.disabled || void 0,
        "data-state": v.kind === "item" ? void 0 : v.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: h.menuItem,
        onClick: S,
        onKeyDown: (b) => {
          (b.key === "Enter" || b.key === " ") && (b.preventDefault(), S());
        },
        onPointerMove: (b) => b.currentTarget.focus({ preventScroll: !0 }),
        children: [
          v.kind === "checkbox" ? /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": v.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }) : v.icon && /* @__PURE__ */ u(K, { name: v.icon }),
          /* @__PURE__ */ u("span", { className: h.menuText, children: v.label }),
          v.trailing && /* @__PURE__ */ u(K, { name: v.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          v.kind === "radio" && v.checked ? /* @__PURE__ */ u("span", { className: h.menuMeta, "data-state": "checked", children: /* @__PURE__ */ u(K, { name: "check", size: 16 }) }) : v.meta && /* @__PURE__ */ u("span", { className: h.menuMeta, children: v.meta })
        ]
      },
      F
    );
  });
  return /* @__PURE__ */ u(sn, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: p, onKeyDown: w, offset: y, focusFirst: m ? "container" : !0, children: x ? /* @__PURE__ */ I(Oe, { children: [
    /* @__PURE__ */ u("div", { className: h.menuScroll, children: M.filter((v, F) => s[F].kind === "checkbox") }),
    M.filter((v, F) => s[F].kind !== "checkbox")
  ] }) : M });
}
const Xn = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), Zn = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), Is = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ge = 864e5, be = (t) => new Date(t).toISOString().slice(0, 10), Dt = (t) => Date.parse(`${t}T00:00:00Z`), Jn = () => {
  const t = /* @__PURE__ */ new Date();
  return be(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Nt = (t, n) => {
  const o = new Date(Dt(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), p = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return be(l + (Math.min(s, p) - 1) * ge);
};
function Es({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, p] = Z(t ?? Jn()), y = G(null), m = G(`dg-cal-${Math.random().toString(36).slice(2)}`).current, k = new Date(Dt(l)), w = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), 1), x = w - new Date(w).getUTCDay() * ge, M = Jn(), v = k.getUTCMonth();
  tt(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const F = (S) => {
    const b = Dt(l), O = new Date(b).getUTCDay(), R = {
      ArrowLeft: () => be(b - ge),
      ArrowRight: () => be(b + ge),
      ArrowUp: () => be(b - 7 * ge),
      ArrowDown: () => be(b + 7 * ge),
      Home: () => be(b - O * ge),
      End: () => be(b + (6 - O) * ge),
      PageUp: () => Nt(l, S.shiftKey ? -12 : -1),
      PageDown: () => Nt(l, S.shiftKey ? 12 : 1)
    };
    R[S.key] ? (S.preventDefault(), p(R[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(l)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), s());
  };
  return /* @__PURE__ */ I("section", { className: h.calendar, "aria-labelledby": m, children: [
    /* @__PURE__ */ I("div", { className: h.calendarHeader, children: [
      /* @__PURE__ */ u("h2", { id: m, className: h.calendarTitle, "aria-live": "polite", children: Xn.format(w) }),
      /* @__PURE__ */ I("div", { className: h.calendarNav, children: [
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarToday, "aria-label": `Today, ${Zn.format(Dt(M))}`, onClick: () => p(M), children: "Today" }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Previous month", onClick: () => p(Nt(l, -1)), children: /* @__PURE__ */ u(K, { name: "chevron-left" }) }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Next month", onClick: () => p(Nt(l, 1)), children: /* @__PURE__ */ u(K, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: h.calendarWeekdays, "aria-hidden": !0, children: Is.map((S) => /* @__PURE__ */ u("span", { children: S }, S)) }),
    /* @__PURE__ */ u("div", { ref: y, role: "grid", className: h.calendarGrid, "aria-label": `${n}, ${Xn.format(w)}`, onKeyDown: F, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ u("div", { role: "row", className: h.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((b) => {
      const O = x + (S * 7 + b) * ge, R = be(O);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": R,
          "aria-label": Zn.format(O),
          "aria-selected": R === t,
          tabIndex: R === l ? 0 : -1,
          "data-outside": new Date(O).getUTCMonth() !== v || void 0,
          "data-today": R === M || void 0,
          className: h.calendarDay,
          onClick: () => o(R),
          children: /* @__PURE__ */ u("span", { className: h.calendarDayNumber, children: new Date(O).getUTCDate() })
        },
        b
      );
    }) }, S)) })
  ] });
}
const Fs = { compact: 32, standard: 40, comfortable: 48 }, Rs = 40, As = 6, Ps = 560, Us = 100, Os = [], Bs = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), Ue = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), ie = (t, n, o) => Math.max(n, Math.min(o, t)), X = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, Zt = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, Hs = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", Jt = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function Qt(t) {
  return t.aggregate ?? dr(t);
}
function nn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return ce(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...n, decimals: s });
}
function zs(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return nn(t, n, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${s}`;
}
function Qn(t, n, o) {
  const s = URL.createObjectURL(new Blob([n], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
const De = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class Ks {
  sel = [new Ne(0, De), new Ne(0, De), new Ne(0, De), new Ne(0, De)];
  act = [new Ne(0, De), new Ne(0, De), new Ne(0, De), new Ne(0, De)];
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
    const [p, y, m, k] = s.map((M) => Math.round(M.x * 1e3) / 1e3);
    l ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${m}px`, o.style.height = `${k}px`, o.style.transform = `translateX(${p}px) translateY(${y}px)`;
    const w = this.pinRight + this.scrollLeft - p, x = l || w <= 0 ? -8 : w;
    o.style.clipPath = x === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${x}px)`;
  }
}
const Vs = 40, er = "\0loading:";
function Gs(t, n, o, s) {
  const l = JSON.stringify([n, o, s]), [p, y] = Z({ key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() }), m = G(/* @__PURE__ */ new Map()), k = p.key === l ? p : { key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  tt(() => {
    const x = m.current;
    return () => {
      for (const M of x.values()) M.abort();
      x.clear();
    };
  }, [l, t]);
  const w = Te((x, M) => {
    if (!t) return;
    const v = t.blockSize ?? 100, F = k.rowCount === null ? 0 : Math.max(0, Math.ceil(k.rowCount / v) - 1), S = ie(Math.floor(x / v), 0, F), b = ie(Math.floor(Math.max(x, M - 1) / v), 0, F);
    for (let O = S; O <= b; O++) {
      if (k.blocks.has(O) || m.current.has(O)) continue;
      const R = new AbortController();
      m.current.set(O, R), t.getRows({ start: O * v, end: (O + 1) * v, sort: n, filters: o, search: s, signal: R.signal }).then((E) => {
        R.signal.aborted || (m.current.delete(O), y((P) => {
          const z = P.key === l ? P : { blocks: /* @__PURE__ */ new Map() }, H = new Map(z.blocks);
          for (H.set(O, E.rows); H.size > Vs; ) {
            const j = [...H.keys()].sort((Q, we) => Math.abs(we - O) - Math.abs(Q - O))[0];
            H.delete(j);
          }
          return { key: l, rowCount: E.rowCount, blocks: H, totals: E.totals ?? z.totals };
        }));
      }).catch(() => m.current.delete(O));
    }
  }, [t, l, k.rowCount, k.blocks]);
  return { remote: k, loadRange: w };
}
const Ws = co(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const m = n.item;
    return /* @__PURE__ */ I("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": m.level + 1, "aria-expanded": m.expanded, className: h.row, "data-group-row": "", "data-key": m.path, style: o, children: [
      n.gutter && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter }),
      n.groupCells
    ] });
  }
  const { r: s } = n.item, l = n.row, p = n.gutter ? 2 : 1, y = l ? String(l[n.cols[0]?.key] ?? l.id) : "";
  return /* @__PURE__ */ I(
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
        n.gutter && /* @__PURE__ */ I("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter, "data-in-range": n.rangeC0 >= 0 || void 0, children: [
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
              children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        n.cols.map((m) => {
          const k = n.editC === m.index;
          return /* @__PURE__ */ u(
            "div",
            {
              id: `${n.baseId}-${s}-${m.index}`,
              role: "gridcell",
              "aria-colindex": m.index + p,
              "aria-selected": n.rangeC0 >= 0 && m.index >= n.rangeC0 && m.index <= n.rangeC1,
              "aria-readonly": m.editable ? void 0 : !0,
              className: h.cell,
              "data-pinned": m.pinned || void 0,
              "data-pin-edge": m.pinEdge || void 0,
              "data-num": m.num || void 0,
              "data-editing": k || void 0,
              "data-r": s,
              "data-c": m.index,
              style: { width: m.w, left: m.pinned ? m.x : void 0 },
              children: k ? n.editor : l ? /* @__PURE__ */ u("span", { className: h.value, children: ce(l[m.key], m.col) }) : /* @__PURE__ */ u("span", { className: h.skeleton })
            },
            m.key
          );
        })
      ]
    }
  );
});
function Ys({ id: t, label: n, options: o, active: s, onHighlight: l, onSelect: p }) {
  const y = G(null), { listStyle: m, mapOptions: k } = oo(y, o.length, s);
  return /* @__PURE__ */ u("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: h.options, children: /* @__PURE__ */ u("div", { style: m, children: k(o, (w, x, M) => /* @__PURE__ */ u(
    "div",
    {
      id: `${t}-${x}`,
      role: "option",
      "aria-selected": x === s,
      "aria-posinset": x + 1,
      "aria-setsize": o.length,
      className: h.option,
      style: M,
      "data-active": x === s || void 0,
      onPointerDown: (v) => {
        v.preventDefault(), v.stopPropagation(), p(w);
      },
      onPointerMove: () => x !== s && l(x),
      children: w
    },
    w
  )) }) });
}
function hl(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: p = !0,
    selectionStats: y = !0,
    toolbar: m = !0,
    totals: k = !0,
    exportFormats: w = ["csv"],
    bulkActions: x,
    canDeleteRows: M = !0,
    exportFileName: v,
    loading: F = !1,
    emptyMessage: S = "No rows yet",
    dataSource: b
  } = t, O = uo().replace(/:/g, ""), R = ho(), E = !!b, [P, z] = Se(t.rows, () => t.defaultRows ?? Os, t.onRowsChange), [H, j] = Se(t.sort, () => t.defaultSort ?? [], t.onSortChange), [Q, we] = Se(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [he, ze] = Se(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [me, It] = Se(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [rt, ln] = Se(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [pt, mr] = Se(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [cn, fr] = Se(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [yt, Et] = Z(""), [Le, dn] = Z(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Ft, un] = Z({}), [ot, hn] = Z(() => /* @__PURE__ */ new Set()), [gt, Rt] = Z(() => Ue(0, 0)), [B, te] = Z(null), [V, mn] = Z(null), [Ke, fn] = Z(null), [pr, yr] = Z(""), [bt, pn] = Z(null), [ve, gr] = Z({ height: 400, width: 0 }), W = Fs[pt], ke = l ? p ? 48 : 40 : 0, ee = le(() => new Set(he), [he]), br = le(() => new Map(P.map((e) => [e.id, e])), [P]), Ie = G(P);
  Ie.current = P;
  const L = le(() => {
    const e = new Set(me), r = new Set(rt), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], d = i.map(($) => Ft[$.key] ?? $.width ?? 140), c = i.filter(($) => r.has($.key)).length, f = d.slice(0, c).reduce(($, T) => $ + T, 0), _ = ve.width ? ve.width * 0.55 - ke : 1 / 0, g = f > _ && _ > 0 ? _ / f : 1, N = d.map(($, T) => T < c ? Math.max(i[T].minWidth ?? 72, Math.floor($ * g)) : $), C = N.reduce(($, T) => $ + T, 0) + ke;
    ve.width > C && N.length && (N[N.length - 1] += ve.width - C);
    let D = ke;
    return i.map(($, T) => {
      const J = $.type ?? "text", ue = {
        col: $,
        key: $.key,
        index: T,
        x: D,
        w: N[T],
        pinned: T < c,
        pinEdge: T === c - 1,
        num: He(J),
        editable: $.editable !== !1 && !E,
        options: J === "select" ? $.options : void 0
      };
      return D += N[T], ue;
    });
  }, [n, me, rt, Ft, ke, ve.width, E]), Ee = G(L);
  Ee.current = L;
  const Fe = L.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ke), wr = L.length ? L[L.length - 1].x + L[L.length - 1].w : ke, Ve = Te(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of P) {
        const i = a[e.key];
        if (i != null && i !== "" && r.add(String(i)), r.size >= 200) break;
      }
      return [...r];
    },
    [P]
  ), At = Bn(Q), Pt = Bn(yt), vr = le(() => P.map((e) => e.id).join(""), [P]), { remote: fe, loadRange: yn } = Gs(b, H, At, Pt), gn = le(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of fe.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [fe.blocks]), q = b ? gn : br, kr = L.map((e) => e.key).join(""), bn = le(() => {
    if (b) return [];
    const e = Ie.current, r = Ee.current.map((c) => c.col), a = No(n, At, Pt, r), i = a ? e.filter(a) : e;
    return (H.length ? Gn(i, H, n) : i).map((c) => c.id);
  }, [n, At, Pt, H, kr, vr, b]), pe = le(() => cn.filter((e) => n.some((r) => r.key === e)), [cn, n]), U = le(() => {
    if (b) {
      const c = b.blockSize ?? 100, f = fe.rowCount ?? c, _ = Array.from({ length: f }, (g, N) => fe.blocks.get(Math.floor(N / c))?.[N % c]?.id ?? `${er}${N}`);
      return { items: _.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: _, itemOf: _.map((g, N) => N), filteredIds: _ };
    }
    const e = bn.filter((c) => q.has(c));
    if (!pe.length || E)
      return { items: e.map((c, f) => ({ kind: "row", id: c, r: f, level: 0 })), ids: e, itemOf: e.map((c, f) => f), filteredIds: e };
    const r = [], a = [], i = [], d = (c, f, _) => {
      const g = pe[f], N = n.find((T) => T.key === g), C = /* @__PURE__ */ new Map();
      for (const T of c) {
        const J = q.get(T)[g] ?? null, ue = J === null || J === "" ? "" : String(J);
        let Je = C.get(ue);
        Je || C.set(ue, Je = { value: J, ids: [] }), Je.ids.push(T);
      }
      const D = H.find((T) => T.key === g)?.dir ?? "asc", $ = Gn(
        [...C.values()].map((T, J) => ({ id: String(J), [g]: T.value })),
        [{ key: g, dir: D }],
        n
      ).map((T) => [...C.values()][Number(T.id)]);
      for (const T of $) {
        const J = `${_}${g}=${T.value ?? ""}`, ue = !ot.has(J);
        if (r.push({ kind: "group", path: J, key: g, value: T.value, label: T.value === null || T.value === "" ? "(Empty)" : ce(T.value, N), level: f, ids: T.ids, expanded: ue }), !!ue)
          if (f + 1 < pe.length) d(T.ids, f + 1, J);
          else
            for (const Je of T.ids)
              i.push(r.length), r.push({ kind: "row", id: Je, r: a.length, level: f + 1 }), a.push(Je);
      }
    };
    return d(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [bn, q, pe, ot, n, H, E, b, fe]), xe = G(U);
  xe.current = U;
  const Ge = U.ids.length, Re = L.length, xr = !b && U.filteredIds.length !== P.length, Ae = le(() => {
    const e = (r) => ({ r: ie(r.r, 0, Math.max(0, Ge - 1)), c: ie(r.c, 0, Math.max(0, Re - 1)) });
    return { anchor: e(gt.anchor), focus: e(gt.focus), active: e(gt.active) };
  }, [gt, Ge, Re]), A = Bs(Ae), ne = Ae.active, re = Ge === 0 || Re === 0, Ut = G(null), _e = G(null), We = G(null), at = G(null), oe = G(null);
  oe.current || (oe.current = new Ks()), oe.current.reduced = R;
  const wn = G(null), ae = G({ sel: Ae, edit: B, view: U, cols: L, rows: P, checked: ee, range: A });
  ae.current = { sel: Ae, edit: B, view: U, cols: L, rows: P, checked: ee, range: A };
  const st = G([]), Ot = G(null), lt = Rs + (Le ? 40 : 0), wt = k ? 40 : 0, { indices: _r, start: vn, end: kn, virtual: Cr } = ro(
    _e,
    {
      count: F ? 0 : U.items.length,
      height: W,
      overscan: As,
      active: U.itemOf[ne.r],
      editing: B ? U.itemOf[B.r] : void 0
    }
  ), $r = Cr?.size() ?? 0;
  tt(() => {
    yn(vn, kn);
  }, [yn, vn, kn]);
  const Nr = G(0), Y = Te((e, r = !1, a) => {
    yr(e), r && fn({ text: e, key: ++Nr.current, action: a });
  }, []);
  Be(() => {
    const e = _e.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: c, clientWidth: f } = e;
      gr((_) => _.height === c && _.width === f ? _ : { height: c, width: f });
    };
    let a = -1;
    const i = () => {
      a !== e.scrollLeft && (a = e.scrollLeft, oe.current.scrollLeft = a, oe.current.render(), Ut.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0));
    };
    r(), i();
    const d = new ResizeObserver(r);
    return d.observe(e), e.addEventListener("scroll", i, { passive: !0 }), () => {
      d.disconnect(), e.removeEventListener("scroll", i);
    };
  }, []);
  const vt = Te(
    (e) => {
      const r = xe.current, a = Ee.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], d = a[e.c1], c = r.itemOf[e.r0] * W, f = (r.itemOf[e.r1] + 1) * W;
      return { x: i.x, y: c, w: d.x + d.w - i.x, h: f - c, pinned: i.pinned };
    },
    [W]
  ), Bt = `${L.map((e) => `${e.key}:${e.w}`).join(",")}|${W}|${U.items.length}|${Le}`, xn = G(Bt);
  Be(() => {
    const e = oe.current;
    e.pinRight = Fe, e.scrollLeft = _e.current?.scrollLeft ?? 0;
    const r = xn.current !== Bt;
    xn.current = Bt, e.aim(vt(A), vt({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), tt(() => () => oe.current.stop(), []), Be(() => {
    const e = wn.current;
    if (!e) return;
    const r = bt ? vt(bt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [bt, vt]), Be(() => {
    if (!st.current.length) return;
    const e = st.current;
    st.current = [];
    const r = xe.current, a = new Map(r.ids.map((i, d) => [i, d]));
    for (const { id: i, key: d } of e) {
      const c = a.get(i), f = Ee.current.find((_) => _.key === d);
      c === void 0 || !f || document.getElementById(`${O}-${c}-${f.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: R ? 400 : 900, easing: Lt, pseudoElement: "::before" });
    }
  }), Be(() => {
    const e = Ot.current;
    if (!e || (Ot.current = null, R)) return;
    const r = We.current?.querySelector(`.${h.body}`);
    if (!r) return;
    const a = xe.current, i = new Map(a.items.map((d, c) => [d.kind === "row" ? d.id : d.path, c]));
    for (const d of r.querySelectorAll("[data-id], [data-key]")) {
      const c = d.dataset.id ?? d.dataset.key, f = i.get(c);
      if (f === void 0) continue;
      const _ = e.get(c), g = f * W;
      _ === void 0 ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Lt }) : _ !== g && d.animate([{ transform: `translateY(${_}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: Ds });
    }
  }, [U, W, R]);
  const Sr = () => {
    if (!We.current?.querySelector(`.${h.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = xe.current.items, i = _e.current?.scrollTop ?? 0, d = Math.min(a.length - 1, Math.floor((i + ve.height + 400) / W));
    for (let c = Math.max(0, Math.ceil((i - 400) / W)); c <= d; c++) {
      const f = a[c];
      r.set(f.kind === "row" ? f.id : f.path, c * W);
    }
    Ot.current = r;
  }, [Ce] = Z(() => so(null, { limit: Us })), [, _n] = Z(0), Ht = Te(
    (e, r, a, i) => {
      const d = Ie.current;
      Ie.current = e, z(e), Ce.record({ before: d, after: e, cells: r, label: a }), _n((c) => c + 1), i && st.current.push(...r);
    },
    [Ce, z]
  ), it = Te(
    (e) => {
      const r = Ce.current, a = e ? Ce.redo() : Ce.undo(), i = a === void 0 ? null : e ? a : r;
      if (!i) {
        Y(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const d = e ? i.after : i.before;
      Ie.current = d, z(d), _n((c) => c + 1), st.current.push(...i.cells), Y(e ? "Redone" : "Undone", !0);
    },
    [Ce, z, Y]
  ), kt = (e, r, a) => {
    const i = xe.current, d = Ee.current, c = /* @__PURE__ */ new Map(), f = [];
    for (const g of e) {
      const N = d[g.c], C = i.ids[g.r];
      if (!N || !C || !N.editable) continue;
      const D = q.get(C);
      if (!D || (D[N.key] ?? null) === g.value) continue;
      let $ = c.get(C);
      $ || c.set(C, $ = {}), $[N.key] = g.value, f.push({ id: C, key: N.key });
    }
    if (!f.length)
      return Y(r(0), !0), 0;
    const _ = Ie.current.map((g) => c.has(g.id) ? { ...g, ...c.get(g.id) } : g);
    return Ht(_, f, r(f.length), a), Y(r(f.length), !0), f.length;
  }, zt = Te(
    (e, r) => {
      const a = _e.current, i = xe.current, d = Ee.current[r];
      if (!a || e < 0 || !d) return;
      const c = i.itemOf[e] * W, f = a.clientHeight - lt - wt;
      c < a.scrollTop ? a.scrollTop = c : c + W > a.scrollTop + f && (a.scrollTop = c + W - f), d.pinned || (d.x - Fe < a.scrollLeft ? a.scrollLeft = d.x - Fe : d.x + d.w > a.scrollLeft + a.clientWidth && (a.scrollLeft = d.x + d.w - a.clientWidth));
    },
    [W, lt, wt, Fe]
  ), se = Te(
    (e, r = !0) => {
      Rt(e), r && zt(e.focus.r, e.focus.c);
    },
    [zt]
  ), ye = () => We.current?.focus({ preventScroll: !0 }), Ye = (e, r, a, i, d = {}) => {
    const c = L[r], f = U.ids[e];
    if (!c || !f) return;
    if (!c.editable) {
      Y(`${c.col.label} is read only`);
      return;
    }
    const g = q.get(f)[c.key], N = c.col.type === "date" || c.num ? g == null ? "" : String(g) : ce(g, c.col), C = i ?? N, D = c.options ?? (c.col.type === "select" ? Ve(c) : []), $ = Math.max(0, D.findIndex((T) => T.toLowerCase() === C.toLowerCase()));
    Rt(Ue(e, r)), zt(e, r), te({ r: e, c: r, text: C, mode: a, invalid: !1, shake: 0, list: !!d.list || a === "replace" && c.col.type === "select", highlight: $, calendar: !!d.calendar });
  }, Mr = () => {
    te(null), requestAnimationFrame(ye);
  }, Pe = (e, r) => {
    const a = ae.current.edit;
    if (!a) return !0;
    const i = L[a.c], d = U.ids[a.r], c = r ?? a.text, f = jt(c, i.col, i.col.type === "select" ? Ve(i) : void 0);
    if (!f.ok)
      return te({ ...a, invalid: !0, shake: a.shake + 1 }), Y(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const _ = q.get(d);
    if (_ && (_[i.key] ?? null) !== f.value) {
      const g = Ie.current.map((N) => N.id === d ? { ...N, [i.key]: f.value } : N);
      Ht(g, [{ id: d, key: i.key }], `Edited ${i.col.label}`, !1), Y(`${i.col.label} set to ${ce(f.value, i.col) || "empty"}`);
    }
    return te(null), e && (se(Ue(ie(a.r + e.r, 0, Ge - 1), ie(a.c + e.c, 0, Re - 1))), requestAnimationFrame(ye)), !0;
  };
  Be(() => {
    if (B && !B.calendar && document.activeElement !== at.current) {
      const e = at.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [B]);
  const Cn = (e, r = !1) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) {
      const d = q.get(U.ids[i]), c = [];
      for (let f = e.c0; f <= e.c1; f++) {
        const _ = L[f], g = d?.[_.key];
        c.push(r && g != null && (_.num || _.col.type === "date") ? String(g) : ce(g, _.col));
      }
      a.push(c);
    }
    return a;
  }, $n = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) a.push({ r: i, c: d, value: L[d].col.type === "text" || !L[d].col.type ? "" : null });
    return kt(a, r, !1);
  };
  tt(() => {
    const e = () => document.activeElement === We.current, r = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const d = ae.current.range;
      i.clipboardData.setData("text/plain", Wn(Cn(d, !0))), i.clipboardData.setData("text/html", To(Cn(d)));
      const c = (d.r1 - d.r0 + 1) * (d.c1 - d.c0 + 1);
      i.type === "cut" && !E ? $n(d, (f) => `Cleared ${X(f, "cell")}`) : Y(`Copied ${X(c, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData || E) return;
      i.preventDefault();
      const d = i.clipboardData.getData("text/html"), c = d && Lo(d) || Mo(i.clipboardData.getData("text/plain"));
      !c.length || !c[0].length || Dr(c);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Dr = (e) => {
    const r = ae.current.range, a = e.length, i = Math.max(...e.map((D) => D.length)), d = r.r1 - r.r0 + 1, c = r.c1 - r.c0 + 1, f = d % a === 0 && c % i === 0, _ = f ? d : Math.min(a, Ge - r.r0), g = f ? c : Math.min(i, Re - r.c0), N = [];
    let C = 0;
    for (let D = 0; D < _; D++)
      for (let $ = 0; $ < g; $++) {
        const T = L[r.c0 + $];
        if (!T.editable) continue;
        const J = e[D % a][$ % i] ?? "", ue = jt(J, T.col, T.col.type === "select" ? Ve(T) : void 0);
        if (!ue.ok) {
          C++;
          continue;
        }
        N.push({ r: r.r0 + D, c: r.c0 + $, value: ue.value });
      }
    se({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + _ - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), kt(N, (D) => `Pasted ${X(D, "cell")}${C ? `, skipped ${C} that did not fit` : ""}`, !0);
  }, Tr = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const d = r.r1 > e.r1, c = d ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let f = e.c0; f <= e.c1; f++) {
        const _ = L[f], g = [];
        for (let C = e.r0; C <= e.r1; C++) g.push(q.get(U.ids[C])?.[_.key] ?? null);
        Yn(g, c, d, _.col.type).forEach((C, D) => a.push({ r: d ? e.r1 + 1 + D : r.r0 + D, c: f, value: C }));
      }
    } else {
      const d = r.c1 > e.c1, c = d ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let f = e.r0; f <= e.r1; f++) {
        const _ = q.get(U.ids[f]), g = [];
        for (let C = e.c0; C <= e.c1; C++) g.push(_?.[L[C].key] ?? null);
        Yn(g, c, d).forEach((C, D) => {
          const $ = d ? e.c1 + 1 + D : r.c0 + D, T = C === null ? { ok: !0, value: C } : jt(String(C), L[$].col, L[$].col.type === "select" ? Ve(L[$]) : void 0);
          T.ok && a.push({ r: f, c: $, value: T.value });
        });
      }
    }
    se({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ae.current.sel.active } }, !1), kt(a, (d) => `Filled ${X(d, "cell")}`, !0);
  }, Lr = () => {
    const e = A;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Nn({ ...e, r0: e.r0 - 1 });
    } else Nn(e);
  }, Nn = (e) => {
    const r = [], a = q.get(U.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) r.push({ r: i, c: d, value: a?.[L[d].key] ?? null });
    kt(r, (i) => `Filled down ${X(i, "cell")}`, !0);
  }, xt = (e) => {
    const a = (b ? [...U.ids, ...he.filter((i) => !U.ids.includes(i))] : P.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(er));
    ze(a);
  }, Ir = (e) => {
    const r = U.ids[e];
    if (!r) return;
    const a = new Set(ee);
    a.has(r) ? a.delete(r) : a.add(r), xt(a), Y(`${a.has(r) ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, je = U.filteredIds.length > 0 && U.filteredIds.every((e) => ee.has(e)), Kt = !je && U.filteredIds.some((e) => ee.has(e)), Er = () => {
    xt(je ? new Set([...ee].filter((e) => !U.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...ee, ...U.filteredIds])), Y(je ? "Unchecked all rows" : `Checked ${X(U.filteredIds.length, "row")}`);
  }, qe = b ? [...gn.values()].filter((e) => ee.has(e.id)) : P.filter((e) => ee.has(e.id)), Fr = () => {
    if (!qe.length) return;
    const e = qe.length, r = P.filter((a) => !ee.has(a.id));
    Ht(r, [], `Deleted ${X(e, "row")}`, !1), ze([]), ye(), Y(`Deleted ${X(e, "row")}`, !0, { label: "Undo", run: () => it(!1) });
  }, ct = (e) => {
    Sr(), j(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    Y(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Rr = (e, r) => {
    const a = H.findIndex((c) => c.key === e), i = a >= 0 ? H[a].dir : null, d = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return ct(d ? [{ key: e, dir: d }] : []);
    if (a < 0) return ct([...H, { key: e, dir: "asc" }]);
    ct(d ? H.map((c) => c.key === e ? { key: e, dir: d } : c) : H.filter((c) => c.key !== e));
  }, Ar = (e, r) => {
    const a = { ...Q };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, we(a);
  }, Pr = () => {
    we({}), Et(""), Y("Filters cleared");
  }, Sn = (e, r) => {
    un((a) => ({ ...a, [e.key]: ie(Math.round(r), e.col.minWidth ?? 72, Ps) }));
  }, Mn = v ?? Hs(o), Dn = (e, r, a) => {
    const i = L.map((d) => d.col);
    if (e === "csv")
      Qn(`${Mn}.csv`, Io(i, r), "text/csv;charset=utf-8");
    else {
      let d = r;
      if (a && pe.length) {
        const f = new Map(r.map((g) => [g.id, g])), _ = (g, N) => {
          const C = [];
          let D = g;
          for (; D < U.items.length; ) {
            const $ = U.items[D];
            if ($.level < N) break;
            if ($.kind === "group")
              for (C.push({ label: $.label, children: $.expanded ? _(D + 1, N + 1) : $.ids.map((T) => f.get(T)).filter(Boolean) }), D++; D < U.items.length && U.items[D].level > N; ) D++;
            else
              C.push(f.get($.id)), D++;
          }
          return C;
        };
        d = _(0, 0);
      }
      const c = Uo(i, d, { sheetName: o, freezeColumns: L.filter((f) => f.pinned).length, totals: k, widths: L.map((f) => f.w) });
      Qn(`${Mn}.xlsx`, c, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    Y(`Exported ${X(r.length, "row")}`, !0);
  }, Tn = (e) => Dn(e, U.filteredIds.map((r) => q.get(r)).filter(Boolean), !0), Ln = (e) => Dn(e, qe, !1), Ur = async () => {
    const e = [L.map((r) => r.col.label), ...qe.map((r) => L.map((a) => ce(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(Wn(e)), Y(`Copied ${X(qe.length, "row")}`, !0);
    } catch {
      Y("Copy was blocked by the browser", !0);
    }
  }, In = Math.max(1, Math.floor((ve.height - lt - wt) / W) - 1), Or = (e) => {
    if (et(e) || e.target !== e.currentTarget || re) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: i, focus: d, active: c } = Ae, f = Ge - 1, _ = Re - 1, g = (C, D, $) => {
      e.preventDefault(), C = ie(C, 0, f), D = ie(D, 0, _), se($ ? { anchor: i, focus: { r: C, c: D }, active: c } : Ue(C, D));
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
        return g(r ? f : N.r + 1, N.c, e.shiftKey);
      case "ArrowLeft":
        return g(N.r, r ? 0 : N.c - 1, e.shiftKey);
      case "ArrowRight":
        return g(N.r, r ? _ : N.c + 1, e.shiftKey);
      case "Home":
        return g(r ? 0 : N.r, 0, e.shiftKey);
      case "End":
        return g(r ? f : N.r, _, e.shiftKey);
      case "PageUp":
        return g(N.r - In, N.c, e.shiftKey);
      case "PageDown":
        return g(N.r + In, N.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(c.r - 1, c.c, !1) : Ye(c.r, c.c, "edit");
      case "Escape":
        if (A.r0 !== A.r1 || A.c0 !== A.c1) return e.preventDefault(), se(Ue(c.r, c.c), !1);
        he.length && (e.preventDefault(), ze([]), Y("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), E || $n(A, (C) => `Cleared ${X(C, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), se({ anchor: { r: 0, c: A.c0 }, focus: { r: f, c: A.c1 }, active: { r: 0, c: A.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const C = U.ids.slice(A.r0, A.r1 + 1), D = C.every((T) => ee.has(T)), $ = new Set(ee);
      for (const T of C)
        D ? $.delete(T) : $.add(T);
      xt($), Y(`${D ? "Unchecked" : "Checked"} ${X(C.length, "row")}`);
      return;
    }
    if (r)
      return Ct(e, "a") ? (e.preventDefault(), se({ anchor: { r: 0, c: 0 }, focus: { r: f, c: _ }, active: { r: 0, c: 0 } }, !1)) : Ct(e, "d") && !E ? (e.preventDefault(), Lr()) : Ct(e, e.shiftKey ? "shift+z" : "z") && !E ? (e.preventDefault(), it(e.shiftKey)) : Ct(e, "y") && !E ? (e.preventDefault(), it(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !E && (e.preventDefault(), Ye(c.r, c.c, "replace", a));
  }, Br = (e) => {
    if (et(e)) return;
    const r = ae.current.edit;
    if (!r) return;
    const a = L[r.c], i = a.col.type === "select", d = i ? En(r) : [];
    if (i && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const f = d.length;
      f && te({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + f) % f });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), i && te({ ...r, list: !0 }), a.col.type === "date" && te({ ...r, calendar: !0 });
      return;
    }
    const c = () => i && r.list && d[r.highlight] !== void 0 ? d[r.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Pe({ r: e.shiftKey ? -1 : 1, c: 0 }, c());
        return;
      case "Tab":
        e.preventDefault(), Pe({ r: 0, c: e.shiftKey ? -1 : 1 }, c());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), r.list && i ? te({ ...r, list: !1 }) : Mr();
        return;
    }
    if (r.mode === "replace" && e.key.startsWith("Arrow") && !(i && r.list)) {
      e.preventDefault();
      const f = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Pe({ r: f[0], c: f[1] });
    }
  }, En = (e) => {
    const r = L[e.c], a = Ve(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), d = a.filter((c) => c.toLowerCase().includes(i));
    return d.length ? d : a;
  }, de = G(null), Hr = (e, r) => {
    const a = _e.current, i = a.getBoundingClientRect(), d = e - i.left, c = d < Fe ? d : d + a.scrollLeft, f = r - i.top + a.scrollTop - lt, _ = xe.current;
    let g = ie(Math.floor(f / W), 0, _.items.length - 1);
    for (; g < _.items.length - 1 && _.items[g].kind === "group"; ) g++;
    const N = _.items[g];
    let C = N?.kind === "row" ? N.r : _.ids.length - 1;
    C = ie(C, 0, _.ids.length - 1);
    const D = Ee.current;
    let $ = D.findIndex((T) => c >= T.x && c < T.x + T.w);
    return $ < 0 && ($ = c < ke ? 0 : D.length - 1), d >= Fe && D[$]?.pinned && ($ = D.findIndex((T) => !T.pinned)), { r: C, c: Math.max(0, $) };
  }, Vt = () => {
    const e = de.current, r = _e.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, d = e.y < a.top + lt + i ? -1 : e.y > a.bottom - wt - i ? 1 : 0, c = e.x < a.left + Fe + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (d || c) && (r.scrollTop += d * 14, r.scrollLeft += c * 14, Fn(e.x, e.y)), e.raf = requestAnimationFrame(Vt);
  }, Fn = (e, r) => {
    const a = de.current;
    if (!a) return;
    const i = Hr(e, r), { sel: d, range: c } = ae.current;
    if (a.kind === "range")
      (i.r !== d.focus.r || i.c !== d.focus.c) && Rt({ anchor: d.anchor, focus: i, active: d.active });
    else {
      const f = i.r - c.r1, _ = c.r0 - i.r, g = i.c - c.c1, N = c.c0 - i.c, C = Math.max(f, _), D = Math.max(g, N);
      let $ = null;
      C > 0 && C >= D ? $ = f > 0 ? { ...c, r1: i.r } : { ...c, r0: i.r } : D > 0 && ($ = g > 0 ? { ...c, c1: i.c } : { ...c, c0: i.c }), pn($);
    }
  }, zr = (e) => {
    if (e.button !== 0 || re) return;
    const r = e.target, a = r.closest("[data-check]");
    if (a) {
      e.preventDefault(), Ir(Number(a.dataset.check));
      return;
    }
    if (r.closest(`.${h.groupToggle}`) || r.closest("input")) return;
    const i = e.pointerType === "touch";
    if (r.closest("[data-fill-handle]")) {
      if (E) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), de.current = { kind: "fill", pointerId: e.pointerId, start: ne, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, de.current.raf = requestAnimationFrame(Vt);
      return;
    }
    const d = r.closest("[data-r]");
    if (!d || B && !Pe(null))
      return;
    const c = { r: Number(d.dataset.r), c: Number(d.dataset.c) };
    if (i) {
      de.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), ye(), e.shiftKey ? se({ anchor: Ae.anchor, focus: c, active: Ae.active }, !1) : se(Ue(c.r, c.c), !1), e.currentTarget.setPointerCapture(e.pointerId), de.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, de.current.raf = requestAnimationFrame(Vt);
  }, Kr = (e) => {
    const r = de.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Fn(e.clientX, e.clientY)));
  }, Rn = (e) => {
    const r = de.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), de.current = null, r.kind === "fill") {
        const a = bt;
        pn(null), a && Tr(A, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && A.r0 === A.r1 && A.c0 === A.c1 ? Ye(r.start.r, r.start.c, "edit") : se(Ue(r.start.r, r.start.c), !1), ye());
    }
  }, Vr = (e) => {
    const r = e.target.closest("[data-r]");
    !r || B || Ye(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, Gr = ao(), Wr = (e, r) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget, i = e.clientX;
    a.setAttribute("data-active", ""), Gr(e, {
      onMove: ({ x: d }) => Sn(r, r.w + d - i),
      onEnd: (d, c) => {
        a.removeAttribute("data-active"), c && un(Ft);
      }
    });
  }, Xe = (e, r, a = !0) => mn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), dt = (e) => {
    const r = V?.anchor;
    mn(null), e !== "outside" && e !== "select" && r?.focus(), e === "select" && r && document.contains(r) && r.focus();
  }, Yr = (e) => {
    const r = e.col, a = [];
    if (r.sortable !== !1 && a.push(
      { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => ct([{ key: e.key, dir: "asc" }]) },
      { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => ct([{ key: e.key, dir: "desc" }]) },
      { kind: "separator" }
    ), r.filterable !== !1 && a.push({
      kind: "item",
      label: "Filter",
      icon: "list-filter",
      onSelect: () => {
        dn(!0), requestAnimationFrame(() => Ut.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !He(r.type)) && !E) {
      const d = pe.includes(e.key);
      a.push({ kind: "item", label: d ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => fr(d ? pe.filter((c) => c !== e.key) : [...pe, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => ln(rt.filter((d) => d !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => ln([...rt, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: L.length <= 1, onSelect: () => It([...me, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, jr = (e) => w.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), Gt = b ? fe.rowCount === null ? "Loading rows" : X(fe.rowCount, "row") : xr ? `${U.filteredIds.length.toLocaleString("en-US")} of ${X(P.length, "row")}` : X(P.length, "row"), An = re ? "" : A.r0 === A.r1 && A.c0 === A.c1 ? `${Zt(ne.c)}${ne.r + 1}` : `${Zt(A.c0)}${A.r0 + 1}:${Zt(A.c1)}${A.r1 + 1}`, Ze = le(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let g = A.r0; g <= A.r1; g++) {
      const N = q.get(U.ids[g]);
      if (N)
        for (let C = A.c0; C <= A.c1; C++) {
          const D = N[L[C].key];
          D == null || D === "" || (e++, typeof D == "number" && L[C].num && (r += D, a++, i.add(L[C].col.type ?? "number")));
        }
    }
    const c = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...L.slice(A.c0, A.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, f = c.decimals ?? 0, _ = Math.round(r / a * 10 ** (f + 1)) / 10 ** (f + 1);
    return {
      count: e,
      sum: a > 1 ? ce(r, c) : null,
      avg: a > 1 ? ce(_, { ...c, decimals: Number.isInteger(_ * 10 ** f) ? f : f + 1 }) : null
    };
  }, [A.r0, A.r1, A.c0, A.c1, q, U.ids, L, re]), qr = le(() => {
    if (!k) return [];
    if (b)
      return L.map((r) => {
        const a = Qt(r.col), i = fe.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = U.filteredIds.map((r) => q.get(r)).filter(Boolean);
    return L.map((r) => {
      const a = Qt(r.col);
      return a === "none" ? null : { kind: a, value: en(e, r.col, a) };
    });
  }, [k, U.filteredIds, q, L, b, fe.totals]), Pn = 2 + (Le ? 1 : 0), _t = l ? 2 : 1, Wt = pe.length > 0 && !E, $e = B ? L[B.c] : null, Un = B ? `${O}-editor` : "", Xr = (() => {
    if (!B || !$e) return null;
    const e = q.get(U.ids[B.r]), r = e ? String(e[L[0]?.key] ?? e.id) : "", a = $e.col.type === "select", i = $e.col.type === "date", d = a ? En(B) : [], c = `${Un}-options`;
    return /* @__PURE__ */ I(Oe, { children: [
      /* @__PURE__ */ u(
        "input",
        {
          ref: at,
          className: h.editor,
          "aria-label": `${$e.col.label} for ${r}`,
          "aria-invalid": B.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          ...$e.num && On("decimal", { enter: "done" }),
          placeholder: i ? "YYYY-MM-DD" : void 0,
          role: a || i ? "combobox" : void 0,
          "aria-haspopup": i ? "dialog" : void 0,
          "aria-expanded": a ? B.list : i ? B.calendar : void 0,
          "aria-controls": a || i ? c : void 0,
          "aria-activedescendant": a && B.list && d.length ? `${c}-${B.highlight}` : void 0,
          value: B.text,
          onChange: (f) => te({ ...B, text: f.target.value, invalid: !1, highlight: 0, list: a ? B.list || B.mode === "replace" : !1 }),
          onKeyDown: Br,
          onBlur: (f) => {
            const _ = f.relatedTarget;
            _?.closest(`.${h.popover}`) || _ === We.current || ae.current.edit?.calendar || ae.current.edit && !Pe(null) && te(null);
          }
        },
        B.shake
      ),
      a && B.list && /* @__PURE__ */ u(
        Ys,
        {
          id: c,
          label: `${$e.col.label} options`,
          options: d,
          active: B.highlight,
          onHighlight: (f) => te({ ...B, highlight: f }),
          onSelect: (f) => Pe({ r: 0, c: 0 }, f)
        }
      )
    ] });
  })(), Zr = (e) => {
    const r = e.ids.map((a) => q.get(a)).filter(Boolean);
    return L.map((a, i) => {
      const d = Qt(a.col), c = i > 0 && d !== "none" ? en(r, a.col, d) : null, f = c === null ? "" : nn(c, a.col, d);
      return /* @__PURE__ */ u(
        "div",
        {
          role: "gridcell",
          "aria-colindex": a.index + _t,
          className: h.cell,
          "data-group-cell": "",
          "data-pinned": a.pinned || void 0,
          "data-pin-edge": a.pinEdge || void 0,
          "data-num": a.num || void 0,
          "aria-label": f ? `${e.label} ${a.col.label} ${Jt[d].toLowerCase()} ${f}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              className: h.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((_) => _.key === e.key)?.label} ${e.label}, ${X(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => hn((_) => {
                const g = new Set(_);
                return g.has(e.path) ? g.delete(e.path) : g.add(e.path), g;
              }),
              children: [
                /* @__PURE__ */ u(K, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ u("span", { className: h.groupLabel, children: e.label }),
                /* @__PURE__ */ u("span", { className: h.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : f && /* @__PURE__ */ u("span", { className: h.value, "aria-hidden": !0, children: f })
        },
        a.key
      );
    });
  }, Yt = he.length > 0, Jr = Ce.canUndo() && !E, Qr = Ce.canRedo() && !E, eo = Object.keys(Q).length > 0, to = { "--row-h": `${W}px`, "--gutter-w": `${ke}px` };
  return /* @__PURE__ */ I(
    "div",
    {
      ref: Ut,
      className: h.root,
      "data-density": pt,
      "data-checking": Yt || void 0,
      "data-row-numbers": p ? void 0 : "false",
      "data-menu-open": V ? "" : void 0,
      style: to,
      children: [
        m && /* @__PURE__ */ u("div", { className: h.toolbar, children: /* @__PURE__ */ u(qn, { swapKey: Yt ? "bulk" : "tools", reduced: R, className: h.toolbarRow, children: Yt ? /* @__PURE__ */ I(Oe, { children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                ze([]), ye();
              },
              children: /* @__PURE__ */ u(K, { name: "x" })
            }
          ),
          /* @__PURE__ */ I("span", { className: h.bulkCount, children: [
            /* @__PURE__ */ u(ut, { text: he.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          /* @__PURE__ */ I("button", { type: "button", className: h.toolButton, "aria-label": "Copy", onClick: Ur, children: [
            /* @__PURE__ */ u(K, { name: "copy" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ u(tr, { id: "bulk-export", menu: V, formats: w, onOpen: Xe, onExport: Ln }),
          x?.map((e) => /* @__PURE__ */ I("button", { type: "button", className: h.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(qe), children: [
            e.icon,
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: e.label })
          ] }, e.label)),
          M && !E && /* @__PURE__ */ I("button", { type: "button", className: h.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Fr, children: [
            /* @__PURE__ */ u(K, { name: "trash" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ I(Oe, { children: [
          /* @__PURE__ */ I("label", { className: h.search, children: [
            /* @__PURE__ */ u(K, { name: "search" }),
            /* @__PURE__ */ u(
              "input",
              {
                placeholder: "Search",
                ...On("search"),
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: yt,
                onChange: (e) => Et(e.target.value),
                onKeyDown: (e) => {
                  et(e) || (e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), ye()) : e.key === "Escape" && (e.preventDefault(), yt ? Et("") : ye()));
                }
              }
            )
          ] }),
          /* @__PURE__ */ u("span", { className: h.rowCount, "aria-live": "polite", children: Gt }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          !E && /* @__PURE__ */ I("span", { className: h.toolGroup, children: [
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Undo", disabled: !Jr, onClick: () => it(!1), children: /* @__PURE__ */ u(K, { name: "undo-2" }) }),
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Redo", disabled: !Qr, onClick: () => it(!0), children: /* @__PURE__ */ u(K, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ I("button", { type: "button", className: h.toolButton, "aria-pressed": Le, "aria-label": "Filters", onClick: () => dn(!Le), children: [
            /* @__PURE__ */ u(K, { name: "list-filter" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": V?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Xe("columns", e.currentTarget, e.detail > 0),
              children: [
                /* @__PURE__ */ u(K, { name: "columns-3" }),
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
              "aria-expanded": V?.id === "density",
              "aria-label": `Row density, ${pt}`,
              onClick: (e) => Xe("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ u(K, { name: "rows-3" })
            }
          ),
          Wt && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-label": ot.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => hn(ot.size ? /* @__PURE__ */ new Set() : new Set(U.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ u(K, { name: ot.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !b && /* @__PURE__ */ u(tr, { id: "export", menu: V, formats: w, onOpen: Xe, onExport: Tn })
        ] }) }) }),
        /* @__PURE__ */ u("div", { ref: _e, className: h.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ I(
          "div",
          {
            ref: We,
            className: h.grid,
            role: Wt ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": U.items.length + 1 + (Le ? 1 : 0) + (k ? 1 : 0),
            "aria-colcount": Re + (l ? 1 : 0),
            "aria-busy": F || void 0,
            "aria-activedescendant": !re && !B && !F ? `${O}-${ne.r}-${ne.c}` : void 0,
            style: { width: wr },
            onKeyDown: Or,
            children: [
              /* @__PURE__ */ I("div", { role: "rowgroup", className: h.head, children: [
                /* @__PURE__ */ I("div", { role: "row", "aria-rowindex": 1, className: h.headRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "columnheader", "aria-colindex": 1, className: h.gutterHead, children: !b && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": je ? !0 : Kt ? "mixed" : !1,
                      "aria-label": je ? "Clear row selection" : "Select all rows",
                      className: h.checkbox,
                      "data-state": je ? "on" : Kt ? "mixed" : "off",
                      onClick: Er,
                      children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: Kt ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  L.map((e) => /* @__PURE__ */ u(
                    js,
                    {
                      c: e,
                      ariaCol: e.index + _t,
                      selected: !re && e.index >= A.c0 && e.index <= A.c1,
                      sort: H,
                      menuOpen: V?.id === `head:${e.key}`,
                      onSort: (r) => Rr(e.key, r),
                      onMenu: (r, a) => Xe(`head:${e.key}`, r, a),
                      onResize: (r) => Sn(e, r),
                      onResizeStart: (r) => Wr(r, e)
                    },
                    e.key
                  ))
                ] }),
                Le && /* @__PURE__ */ I("div", { role: "row", "aria-rowindex": 2, className: h.filterRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                  L.map((e) => /* @__PURE__ */ u(
                    qs,
                    {
                      c: e,
                      ariaCol: e.index + _t,
                      value: Q[e.key],
                      options: e.col.type === "select" ? Ve(e) : [],
                      menu: V,
                      onOpen: Xe,
                      onClose: dt,
                      onChange: (r) => Ar(e.key, r),
                      onDone: ye
                    },
                    e.key
                  ))
                ] })
              ] }),
              /* @__PURE__ */ I(
                "div",
                {
                  role: "rowgroup",
                  className: h.body,
                  style: { height: F ? 6 * W : re ? 160 : $r },
                  onPointerDown: zr,
                  onPointerMove: Kr,
                  onPointerUp: Rn,
                  onPointerCancel: Rn,
                  onDoubleClick: Vr,
                  children: [
                    F && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ I("div", { role: "row", "aria-busy": !0, className: h.row, style: { transform: `translateY(${e * W}px)` }, children: [
                      l && /* @__PURE__ */ u("div", { className: h.gutter }),
                      L.map((r) => /* @__PURE__ */ u("div", { className: h.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ u("span", { className: h.skeleton }) }, r.key))
                    ] }, e)),
                    !F && re && /* @__PURE__ */ I("div", { className: h.empty, style: { width: ve.width || void 0 }, children: [
                      /* @__PURE__ */ u("span", { children: P.length === 0 ? S : "No rows match" }),
                      P.length > 0 && (eo || yt) && /* @__PURE__ */ u("button", { type: "button", className: h.emptyButton, onClick: Pr, children: "Clear filters" })
                    ] }),
                    _r.map((e) => {
                      const r = U.items[e], a = r.kind === "row" ? r.r : -1, i = a >= A.r0 && a <= A.r1 && !re, d = B && B.r === a ? B.c : -1;
                      return /* @__PURE__ */ u(
                        Ws,
                        {
                          item: r,
                          row: r.kind === "row" ? q.get(r.id) : void 0,
                          cols: L,
                          y: e * W,
                          gutter: l,
                          rowNumbers: p,
                          baseId: O,
                          ariaRow: e + Pn,
                          rangeC0: i ? A.c0 : -1,
                          rangeC1: i ? A.c1 : -1,
                          checked: r.kind === "row" && ee.has(r.id),
                          editor: d >= 0 ? Xr : null,
                          editC: d,
                          groupCells: r.kind === "group" ? Zr(r) : null,
                          grouped: Wt
                        },
                        r.kind === "row" ? r.id : r.path
                      );
                    }),
                    !re && !F && /* @__PURE__ */ I(Oe, { children: [
                      /* @__PURE__ */ I("div", { ref: (e) => {
                        oe.current.el.selLayer = e;
                      }, className: h.rectLayer, children: [
                        /* @__PURE__ */ u("div", { ref: (e) => {
                          oe.current.el.sel = e;
                        }, className: h.selection, "data-editing": B ? "" : void 0, "aria-hidden": !0, children: !B && !E && /* @__PURE__ */ u("span", { className: h.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ u("div", { ref: wn, className: h.fillPreview, "aria-hidden": !0, style: { display: "none" } })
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
              k && /* @__PURE__ */ u("div", { role: "rowgroup", className: h.foot, children: /* @__PURE__ */ I("div", { role: "row", "aria-rowindex": U.items.length + Pn, className: h.totalsRow, children: [
                l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                L.map((e, r) => {
                  const a = qr[r], i = r === 0, d = a ? nn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ u(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + _t,
                      className: h.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": i ? Gt : a ? `${e.col.label} ${Jt[a.kind].toLowerCase()} ${d}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: i ? /* @__PURE__ */ u("span", { className: h.totalLabel, children: Gt }) : a && /* @__PURE__ */ I(Oe, { children: [
                        /* @__PURE__ */ u("span", { className: h.totalLabel, "aria-hidden": !0, children: Jt[a.kind] }),
                        /* @__PURE__ */ u("span", { className: h.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ u(ut, { text: zs(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        /* @__PURE__ */ I("div", { className: h.statusBar, children: [
          y && !re && /* @__PURE__ */ I(Oe, { children: [
            /* @__PURE__ */ u("span", { className: h.address, "aria-label": `Selection ${An}`, children: An }),
            Ze && /* @__PURE__ */ I("span", { className: h.stats, children: [
              Ze.sum !== null && /* @__PURE__ */ I("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Sum" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.sum }) })
              ] }),
              Ze.avg !== null && /* @__PURE__ */ I("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Average" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.avg }) })
              ] }),
              /* @__PURE__ */ I("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Count" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u("span", { className: h.status, children: Ke && /* @__PURE__ */ I(qn, { swapKey: String(Ke.key), reduced: R, className: h.statusText, children: [
            Ke.text,
            Ke.action && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: h.statusAction,
                onClick: () => {
                  Ke.action.run(), fn(null);
                },
                children: Ke.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ u("p", { className: h.srOnly, "aria-live": "polite", children: pr }),
        V?.id === "columns" && /* @__PURE__ */ u(
          $t,
          {
            anchor: V.anchor,
            onClose: dt,
            label: "Columns",
            offset: 6,
            byPointer: V.byPointer,
            entries: [...n.map((e) => {
              const r = !me.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: rt.includes(e.key) ? "pin" : void 0,
                disabled: r && L.length <= 1,
                onSelect: () => It(r ? [...me, e.key] : me.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: me.length === 0, onSelect: () => It([]) }]
          }
        ),
        V?.id === "density" && /* @__PURE__ */ u(
          $t,
          {
            anchor: V.anchor,
            onClose: dt,
            label: "Row density",
            offset: 6,
            byPointer: V.byPointer,
            entries: ["compact", "standard", "comfortable"].map((e) => ({
              kind: "radio",
              label: e[0].toUpperCase() + e.slice(1),
              icon: e === "compact" ? "rows-4" : e === "standard" ? "rows-3" : "rows-2",
              checked: pt === e,
              onSelect: () => mr(e)
            }))
          }
        ),
        (V?.id === "export" || V?.id === "bulk-export") && /* @__PURE__ */ u($t, { anchor: V.anchor, onClose: dt, label: "Export", offset: 6, byPointer: V.byPointer, entries: jr(V.id === "export" ? Tn : Ln) }),
        V?.id.startsWith("head:") && (() => {
          const e = L.find((r) => `head:${r.key}` === V.id);
          return e ? /* @__PURE__ */ u($t, { anchor: V.anchor, onClose: dt, label: `${e.col.label} column`, byPointer: V.byPointer, entries: Yr(e) }) : null;
        })(),
        B?.calendar && $e && /* @__PURE__ */ u(
          Xs,
          {
            anchor: at.current,
            id: `${Un}-options`,
            label: `${$e.col.label} calendar`,
            value: B.text,
            onPick: (e) => Pe({ r: 0, c: 0 }, e),
            onCancel: () => {
              te({ ...B, calendar: !1 }), requestAnimationFrame(() => at.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function js({
  c: t,
  ariaCol: n,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: p,
  onMenu: y,
  onResize: m,
  onResizeStart: k
}) {
  const w = s.findIndex((S) => S.key === t.key), x = w >= 0 ? s[w].dir : null, M = t.col.sortable !== !1, v = x === "asc" ? "ascending" : "descending", F = `${t.col.label}${x ? `, sorted ${v}${s.length > 1 ? `, priority ${w + 1}` : ""}` : ""}. ${M ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ I(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": x ? v : void 0,
      className: h.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": x ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            className: h.sortButton,
            "aria-label": F,
            "aria-disabled": !M || void 0,
            onClick: (S) => M && p(S.shiftKey),
            onKeyDown: (S) => {
              et(S) || S.altKey && (S.key === "ArrowLeft" || S.key === "ArrowRight") && (S.preventDefault(), m(t.w + (S.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ u("span", { className: h.headLabel, children: t.col.label }),
              /* @__PURE__ */ I("span", { className: h.sortIcon, "aria-hidden": !0, "data-dir": x ?? void 0, children: [
                /* @__PURE__ */ u(K, { name: "arrow-up", size: 14 }),
                x && s.length > 1 && /* @__PURE__ */ u("span", { className: h.sortPriority, children: w + 1 })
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
            children: /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ u("div", { className: h.resizer, "aria-hidden": !0, onPointerDown: k })
      ]
    }
  );
}
function qs({
  c: t,
  ariaCol: n,
  value: o,
  options: s,
  menu: l,
  onOpen: p,
  onClose: y,
  onChange: m,
  onDone: k
}) {
  const w = { width: t.w, left: t.pinned ? t.x : void 0 }, x = t.col.type ?? "text", M = { role: "gridcell", "aria-colindex": n, className: h.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: w };
  if (t.col.filterable === !1) return /* @__PURE__ */ u("div", { ...M });
  if (x === "select") {
    const b = Array.isArray(o) ? o : null, O = b ? b.length === 0 ? "None" : `${b.length} of ${s.length}` : "All", R = l?.id === `filter:${t.key}`, E = new Set(b ?? s), P = (z) => {
      const H = new Set(E);
      H.has(z) ? H.delete(z) : H.add(z), m(H.size === s.length ? void 0 : s.filter((j) => H.has(j)));
    };
    return /* @__PURE__ */ I("div", { ...M, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          className: h.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": R,
          "data-filter-key": t.key,
          "data-active": b ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${O}`,
          onClick: (z) => p(`filter:${t.key}`, z.currentTarget, z.detail > 0),
          children: [
            /* @__PURE__ */ u("span", { className: h.filterSelectText, children: O }),
            /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      R && l && /* @__PURE__ */ I(sn, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: h.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (z) => {
              no(z, [...z.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: s.map((z) => /* @__PURE__ */ I("button", { type: "button", role: "checkbox", "aria-checked": E.has(z), className: h.menuItem, onClick: () => P(z), children: [
              /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": E.has(z) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ u("span", { className: h.menuText, children: z })
            ] }, z))
          }
        ),
        /* @__PURE__ */ I("div", { className: h.menuFooter, children: [
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: !b, onClick: () => m(void 0), children: "Select all" }),
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: b?.length === 0, onClick: () => m([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const v = typeof o == "string" ? o : "", F = He(x), S = v.trim() !== "" && (F ? ir(v) === "invalid" : x === "date" ? cr(v) === "invalid" : !1);
  return /* @__PURE__ */ u("div", { ...M, children: /* @__PURE__ */ u(
    "input",
    {
      className: h.filterInput,
      "data-filter-key": t.key,
      "data-num": F || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: F ? "> 100, 10..50" : x === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": F ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : x === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": S || void 0,
      value: v,
      onChange: (b) => m(b.target.value),
      onKeyDown: (b) => {
        et(b) || (b.key === "Enter" || b.key === "ArrowDown" ? (b.preventDefault(), k()) : b.key === "Escape" && (b.preventDefault(), v ? m(void 0) : k()));
      }
    }
  ) });
}
function tr({
  id: t,
  menu: n,
  formats: o,
  onOpen: s,
  onExport: l
}) {
  const p = o.length > 1;
  return /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      className: h.toolButton,
      "aria-haspopup": p ? "menu" : void 0,
      "aria-expanded": p ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => p ? s(t, y.currentTarget, y.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ u(K, { name: "download" }),
        /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Export" })
      ]
    }
  );
}
function Xs({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: p }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ u(sn, { anchor: t, onClose: (m) => m !== "tab" && p(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: h.datePopover, children: /* @__PURE__ */ u(Es, { value: y, label: o, onPick: l, onCancel: p }) });
}
export {
  hl as DataGrid
};
