import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as d, jsxs as E, Fragment as Ke } from "react/jsx-runtime";
import { c as ht, f as ho } from "./chunks/keyboard-CWo-RCLL.js";
import { b as po, u as mo } from "./chunks/use-option-window-BevnTUKg.js";
import { u as yo } from "./chunks/use-drag-DxpD1QCo.js";
import { c as go } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as tt, isTypeaheadKey as bo, labelOf as vo, inputHints as Zn } from "@ui-sdk/core";
import { useRef as G, useState as Z, useLayoutEffect as ze, useEffect as nt, memo as wo, useId as xo, useMemo as ce, useCallback as Le, useDeferredValue as Jn } from "react";
import { S as Ne } from "./chunks/spring-D7E6BJgv.js";
import { u as Me } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as ko } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as _o } from "./theme.js";
import { u as Co } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as $o } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as So } from "react-dom";
import { S as No } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const Mo = "−", hr = 864e5, Do = { month: "short", day: "numeric", year: "numeric" }, To = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Qn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), er = /* @__PURE__ */ new Map(), tr = /* @__PURE__ */ new Map();
function Ve(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function rt(t) {
  return t == null || t === "";
}
function de(t, n) {
  if (rt(t)) return "";
  if (typeof t == "number" && Ve(n.type)) {
    const o = Lo(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? Mo : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && gt(t) ? Eo(t, n.dateFormat) : String(t);
}
function Lo(t, n) {
  let o = er.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), er.set(n, o)), o.format(t);
}
function rn(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (Ve(l)) {
    const _ = pr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  if (l === "date") {
    const _ = mr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  const m = o ?? n.options;
  if (!m?.length) return { ok: !0, value: s };
  const y = s.toLowerCase(), p = m.find((_) => _.toLowerCase() === y);
  return p === void 0 ? { ok: !1 } : { ok: !0, value: p };
}
function pr(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const s = Number(n);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function mr(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return Lt(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (s) return Lt(+s[3], nr(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return l ? Lt(+l[3], nr(l[2]), +l[1]) : null;
}
function nr(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : To.findIndex((o) => o.startsWith(n)) + 1;
}
function Lt(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Ft(t, n) ? yt(t, n, o) : null;
}
function yt(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Ft(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function pn(t) {
  const [n, o, s] = t.split("-").map(Number);
  return [n, o, s];
}
function yr(t) {
  const [n, o, s] = pn(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(n, o - 1, s), l;
}
function gr(t) {
  return yr(t).getTime() / hr;
}
function Io(t) {
  const n = new Date(t * hr);
  return yt(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function Eo(t, n) {
  if (!gt(t)) return t;
  const o = JSON.stringify(n ?? null);
  let s = tr.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...n ?? Do, timeZone: "UTC" }), tr.set(o, s)), s.format(yr(t));
}
function gt(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, s] = pn(t);
  return Lt(n, o, s) !== null;
}
function br(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const b = n(s[0]), x = n(s[1]);
    if (!b || !x) return "invalid";
    const I = b[0] < x[0] ? b[0] : x[0], v = b[1] > x[1] ? b[1] : x[1];
    return (F) => F >= I && F <= v;
  }
  const [, l = "=", m] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(m);
  if (!y) return "invalid";
  const [p, _] = y;
  switch (l) {
    case ">":
      return (b) => b > _;
    case ">=":
      return (b) => b >= p;
    case "<":
      return (b) => b < p;
    case "<=":
      return (b) => b <= _;
    case "!=":
      return (b) => b < p || b > _;
    default:
      return (b) => b >= p && b <= _;
  }
}
function vr(t) {
  return br(t, (n) => {
    const o = pr(n.trim());
    return o === null ? null : [o, o];
  });
}
function wr(t) {
  return br(t, Fo);
}
function Fo(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [l, m] = [+o[1], +o[2]];
    return m < 1 || m > 12 ? null : [yt(l, m, 1), yt(l, m, Ft(l, m))];
  }
  const s = mr(n);
  return s ? [s, s] : null;
}
function et(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function Ro(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", s = et(n.slice(o.length).trim());
  return s ? o === "=" ? (l) => et(l) === s : o === "!" ? (l) => !et(l).includes(s) : (l) => et(l).includes(s) : null;
}
function Ao(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const s = new Set(n);
    return (l) => s.has(rt(l) ? "" : String(l));
  }
  if (Ve(t.type)) {
    const s = vr(n);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = wr(n);
    return typeof s == "function" ? (l) => gt(l) && s(l) : null;
  }
  const o = Ro(n);
  return o ? (s) => o(de(s, t)) : null;
}
function Po(t, n, o, s = t) {
  const l = [];
  for (const y of t) {
    const p = n[y.key], _ = p === void 0 ? null : Ao(y, p);
    _ && l.push((b) => _(b[y.key]));
  }
  const m = et(o).split(/\s+/).filter(Boolean);
  return m.length && l.push((y) => {
    const p = et(s.map((_) => de(y[_.key], _)).join(" "));
    return m.every((_) => p.includes(_));
  }), l.length ? (y) => l.every((p) => p(y)) : null;
}
function Uo(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(s)) ?? 1 / 0) || Qn.compare(String(o), String(s));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Qn.compare(String(n), String(o));
}
function rr(t, n, o) {
  const s = n.flatMap(({ key: l, dir: m }) => {
    const y = o.find((p) => p.key === l);
    return y ? [{ key: l, sign: m === "desc" ? -1 : 1, compare: Uo(y) }] : [];
  });
  return [...t].sort((l, m) => {
    for (const { key: y, sign: p, compare: _ } of s) {
      const b = l[y], x = m[y], I = rt(b), v = rt(x);
      if (I || v) {
        if (I !== v) return I ? 1 : -1;
        continue;
      }
      const F = _(b, x);
      if (F) return F * p;
    }
    return 0;
  });
}
function xr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function un(t, n, o) {
  if (o === "none") return null;
  const s = t.map((y) => y[n.key]);
  if (o === "count") return s.filter((y) => !rt(y)).length;
  const l = s.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!l.length) return null;
  if (o === "min") return l.reduce((y, p) => Math.min(y, p));
  if (o === "max") return l.reduce((y, p) => Math.max(y, p));
  const m = l.reduce((y, p) => y + p, 0);
  return o === "average" ? m / l.length : m;
}
function kr(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function or(t) {
  return t.map((n) => n.map((o) => kr(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function Oo(t) {
  const n = t.replace(/\r\n?/g, `
`).replace(/\n$/, ""), o = [];
  let s = [], l = 0;
  for (; ; ) {
    let m = "";
    if (n[l] === '"')
      for (l++; l < n.length; ) {
        if (n[l] === '"') {
          if (n[l + 1] !== '"') {
            l++;
            break;
          }
          l++;
        }
        m += n[l++];
      }
    for (; l < n.length && n[l] !== "	" && n[l] !== `
`; ) m += n[l++];
    if (s.push(m), n[l] === "	") {
      l++;
      continue;
    }
    if (o.push(s), l >= n.length) return o;
    s = [], l++;
  }
}
function Bo(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ho(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${Bo(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function _r(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += _r(o));
  }), n;
}
function Ko(t) {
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
function zo(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => kr(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function Vo(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, m) => Math.abs(l - (n + m * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function Wo(t) {
  if (t.length < 2 || !t.every(gt)) return null;
  const n = t.map(pn), o = n.map(([b, x]) => b * 12 + x - 1), s = o[1] - o[0], l = n.every(([, , b]) => b === n[0][2]) ? n[0][2] : 0, m = n.every(([b, x, I]) => I === Ft(b, x)), y = l || (m ? 31 : 0);
  if (y && o.every((b, x) => b === o[0] + x * s))
    return (b) => {
      const x = o[0] + b * s, I = Math.floor(x / 12), v = x - I * 12 + 1;
      return yt(I, v, Math.min(y, Ft(I, v)));
    };
  const p = t.map(gr), _ = p[1] - p[0];
  return p.every((b, x) => b === p[0] + x * _) ? (b) => Io(p[0] + b * _) : null;
}
function ar(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const m = (s === "date" ? Wo(t) : Vo(t)) ?? ((p) => t[(p % l + l) % l]), y = o ? l : -n;
  return Array.from({ length: n }, (p, _) => m(y + _));
}
const mn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", mt = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", sr = "http://schemas.openxmlformats.org/package/2006/relationships", Go = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, Yo = 25569, jo = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function qo(t, n, o = {}) {
  const s = Qo(), l = Xo(t, n, o, s), m = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), p = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${sr}"><Relationship Id="rId1" Type="${mt}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${mn}" xmlns:r="${mt}"><sheets><sheet name="${yn(m)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${sr}"><Relationship Id="rId1" Type="${mt}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${mt}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return na(p.map(([_, b]) => ({ name: _, data: y.encode(Go + b) })));
}
function Xo(t, n, o, s) {
  const l = t.map(xr), m = Math.max(0, l.findIndex((U) => U !== "count")), y = [];
  let p = 1, _ = 0;
  const b = (U, O) => {
    _ = Math.max(_, O), y.push(`<row r="${p}"${O ? ` outlineLevel="${O}"` : ""}>${U.join("")}</row>`), p++;
  }, x = (U) => t.map((O, B) => B === m ? It(De(B, p), U, s.id("General", !0)) : ""), I = (U, O, B, A) => t.map((z, Y) => {
    const K = l[Y];
    if (K === "none") return Y === m ? It(De(Y, p), U, s.id("General", !0)) : "";
    if (B < O) return "";
    const ue = un(A, z, K), Q = ue !== null && K !== "count" && z.type === "percent" ? ue / 100 : ue, At = s.id(K === "count" ? "#,##0" : fn(z), !0), We = `${De(Y, O)}:${De(Y, B)}`;
    return `<c r="${De(Y, p)}" s="${At}"><f>SUBTOTAL(${jo[K]},${We})</f>${Q === null ? "" : `<v>${Q}</v>`}</c>`;
  }), v = (U, O) => U.flatMap((B) => {
    if (!Zo(B))
      return b(t.map((Y, K) => Jo(De(K, p), B[Y.key], Y, s)), O), [B];
    b(x(B.label), O);
    const A = p, z = v(B.children, O + 1);
    return b(I(`${B.label} total`, A, p - 1, z), O), z;
  });
  b(t.map((U, O) => It(De(O, 1), U.label, s.id("General", !0))), 0);
  const F = v(n, 0);
  (o.totals ?? !0) && p > 2 && l.some((U) => U !== "none") && b(I("Total", 2, p - 1, F), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), T = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${De(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, C = t.map((U, O) => {
    const B = Math.round((o.widths?.[O] ?? U.width ?? 140) / 7 * 100) / 100;
    return `<col min="${O + 1}" max="${O + 1}" width="${B}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${mn}" xmlns:r="${mt}"><sheetViews><sheetView workbookViewId="0">${T}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${_ ? ` outlineLevelRow="${_}"` : ""}/>` + (C.length ? `<cols>${C.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Zo(t) {
  return Array.isArray(t.children);
}
function Jo(t, n, o, s) {
  return rt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? Ve(o.type) ? on(t, o.type === "percent" ? n / 100 : n, s.id(fn(o), !1)) : on(t, n, s.id("General", !1)) : o.type === "date" && gt(n) ? on(t, gr(n) + Yo, s.id(fn(o), !1)) : It(t, String(n), 0);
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
function It(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${yn(n)}</t></is></c>`;
}
function De(t, n) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${n}`;
}
function yn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Qo() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (s) => s === "General" ? 0 : 164 + n.indexOf(s);
  return {
    id(s, l) {
      const m = t.findIndex((y) => y.format === s && y.bold === l);
      return m >= 0 ? m : (s !== "General" && !n.includes(s) && n.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = n.map((m) => `<numFmt numFmtId="${o(m)}" formatCode="${yn(m)}"/>`), l = t.map(
        (m) => `<xf numFmtId="${o(m.format)}" fontId="${m.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${mn}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const ea = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function ta(t) {
  let n = 4294967295;
  for (const o of t) n = ea[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function an(t, n = new Uint8Array()) {
  const o = t.reduce((y, [p]) => y + p, 0), s = new Uint8Array(o + n.length), l = new DataView(s.buffer);
  let m = 0;
  for (const [y, p] of t)
    y === 2 ? l.setUint16(m, p, !0) : l.setUint32(m, p, !0), m += y;
  return s.set(n, o), s;
}
function na(t) {
  const n = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const x of t) {
    const I = n.encode(x.name), v = ta(x.data), F = x.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, v], [4, F], [4, F], [2, I.length], [2, 0]], T = an([[4, 67324752], ...S], I);
    s.push(an([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], I)), o.push(T, x.data), l += T.length + F;
  }
  const m = s.reduce((x, I) => x + I.length, 0), y = an([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, m], [4, l], [2, 0]]), p = [...o, ...s, y], _ = new Uint8Array(p.reduce((x, I) => x + I.length, 0));
  let b = 0;
  for (const x of p)
    _.set(x, b), b += x.length;
  return _;
}
const ra = {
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
  return /* @__PURE__ */ d(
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
      children: ra[t].map(([l, m], y) => /* @__PURE__ */ d(l, { ...m }, y))
    }
  );
}
const oa = "_root_1fx0f_1", aa = "_popover_1fx0f_20", sa = "_toolbar_1fx0f_46", la = "_toolbarRow_1fx0f_56", ia = "_search_1fx0f_65", ca = "_rowCount_1fx0f_110", da = "_toolSpacer_1fx0f_119", ua = "_toolGroup_1fx0f_124", fa = "_toolIcon_1fx0f_132", ha = "_toolButton_1fx0f_133", pa = "_bulkCount_1fx0f_193", ma = "_toolLabel_1fx0f_209", ya = "_scroller_1fx0f_222", ga = "_grid_1fx0f_230", ba = "_head_1fx0f_236", va = "_headRow_1fx0f_243", wa = "_filterRow_1fx0f_244", xa = "_gutterHead_1fx0f_253", ka = "_headCell_1fx0f_265", _a = "_sortButton_1fx0f_279", Ca = "_headLabel_1fx0f_315", $a = "_sortIcon_1fx0f_321", Sa = "_sortPriority_1fx0f_343", Na = "_headMenuButton_1fx0f_367", Ma = "_resizer_1fx0f_409", Da = "_cell_1fx0f_447", Ta = "_totalCell_1fx0f_448", La = "_filterCell_1fx0f_449", Ia = "_body_1fx0f_485", Ea = "_row_1fx0f_110", Fa = "_gutter_1fx0f_253", Ra = "_rowNumber_1fx0f_524", Aa = "_checkbox_1fx0f_536", Pa = "_checkboxMark_1fx0f_585", Ua = "_value_1fx0f_656", Oa = "_groupToggle_1fx0f_690", Ba = "_groupLabel_1fx0f_712", Ha = "_groupCount_1fx0f_717", Ka = "_rectLayer_1fx0f_724", za = "_selection_1fx0f_735", Va = "_activeCell_1fx0f_736", Wa = "_fillPreview_1fx0f_737", Ga = "_fillHandle_1fx0f_801", Ya = "_editor_1fx0f_829", ja = "_options_1fx0f_876", qa = "_option_1fx0f_876", Xa = "_foot_1fx0f_910", Za = "_totalsRow_1fx0f_916", Ja = "_totalLabel_1fx0f_941", Qa = "_totalValue_1fx0f_948", es = "_filterInput_1fx0f_974", ts = "_filterSelect_1fx0f_975", ns = "_filterSelectText_1fx0f_1034", rs = "_empty_1fx0f_1045", os = "_emptyButton_1fx0f_1056", as = "_skeleton_1fx0f_1072", ss = "_statusBar_1fx0f_1087", ls = "_address_1fx0f_1102", is = "_stats_1fx0f_1108", cs = "_stat_1fx0f_1087", ds = "_statLabel_1fx0f_1121", us = "_statValue_1fx0f_1125", fs = "_status_1fx0f_1087", hs = "_statusText_1fx0f_1137", ps = "_statusAction_1fx0f_1145", ms = "_srOnly_1fx0f_1160", ys = "_counter_1fx0f_1171", gs = "_digit_1fx0f_1175", bs = "_digitSizer_1fx0f_1181", vs = "_glyph_1fx0f_1185", ws = "_menuItem_1fx0f_1232", xs = "_menuSeparator_1fx0f_1269", ks = "_menuScroll_1fx0f_1275", _s = "_menuCheck_1fx0f_1280", Cs = "_menuText_1fx0f_1305", $s = "_menuMeta_1fx0f_1313", Ss = "_menuFooter_1fx0f_1320", Ns = "_menuLink_1fx0f_1328", Ms = "_datePopover_1fx0f_1351", Ds = "_calendar_1fx0f_1356", Ts = "_calendarHeader_1fx0f_1360", Ls = "_calendarTitle_1fx0f_1369", Is = "_calendarNav_1fx0f_1378", Es = "_calendarToday_1fx0f_1385", Fs = "_calendarNavButton_1fx0f_1386", Rs = "_calendarWeekdays_1fx0f_1411", As = "_calendarWeek_1fx0f_1411", Ps = "_calendarGrid_1fx0f_1431", Us = "_calendarDay_1fx0f_1436", Os = "_calendarDayNumber_1fx0f_1457", u = {
  root: oa,
  popover: aa,
  toolbar: sa,
  toolbarRow: la,
  search: ia,
  rowCount: ca,
  toolSpacer: da,
  toolGroup: ua,
  toolIcon: fa,
  toolButton: ha,
  bulkCount: pa,
  toolLabel: ma,
  scroller: ya,
  grid: ga,
  head: ba,
  headRow: va,
  filterRow: wa,
  gutterHead: xa,
  headCell: ka,
  sortButton: _a,
  headLabel: Ca,
  sortIcon: $a,
  sortPriority: Sa,
  headMenuButton: Na,
  resizer: Ma,
  cell: Da,
  totalCell: Ta,
  filterCell: La,
  body: Ia,
  row: Ea,
  gutter: Fa,
  rowNumber: Ra,
  checkbox: Aa,
  checkboxMark: Pa,
  value: Ua,
  groupToggle: Oa,
  groupLabel: Ba,
  groupCount: Ha,
  rectLayer: Ka,
  selection: za,
  activeCell: Va,
  fillPreview: Wa,
  fillHandle: Ga,
  editor: Ya,
  options: ja,
  option: qa,
  foot: Xa,
  totalsRow: Za,
  totalLabel: Ja,
  totalValue: Qa,
  filterInput: es,
  filterSelect: ts,
  filterSelectText: ns,
  empty: rs,
  emptyButton: os,
  skeleton: as,
  statusBar: ss,
  address: ls,
  stats: is,
  stat: cs,
  statLabel: ds,
  statValue: us,
  status: fs,
  statusText: hs,
  statusAction: ps,
  srOnly: ms,
  counter: ys,
  digit: gs,
  digitSizer: bs,
  glyph: vs,
  menuItem: ws,
  menuSeparator: xs,
  menuScroll: ks,
  menuCheck: _s,
  menuText: Cs,
  menuMeta: $s,
  menuFooter: Ss,
  menuLink: Ns,
  datePopover: Ms,
  calendar: Ds,
  calendarHeader: Ts,
  calendarTitle: Ls,
  calendarNav: Is,
  calendarToday: Es,
  calendarNavButton: Fs,
  calendarWeekdays: Rs,
  calendarWeek: As,
  calendarGrid: Ps,
  calendarDay: Us,
  calendarDayNumber: Os
}, Rt = "cubic-bezier(0.22, 1, 0.36, 1)", Bs = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    n.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function pt({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ E("span", { className: u.counter, children: [
    /* @__PURE__ */ d("span", { className: u.srOnly, children: t }),
    /* @__PURE__ */ d("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ E("span", { className: u.digit, children: [
        /* @__PURE__ */ d("span", { className: u.digitSizer, children: "0" }),
        Hs.map((l, m) => /* @__PURE__ */ d("span", { className: u.glyph, "data-on": m === Number(o) || void 0, style: { transform: m === Number(o) ? "none" : `translateY(${(m - Number(o)) * 100}%)` }, children: l }, l))
      ] }, n.length - s) : /* @__PURE__ */ d("span", { children: o }, n.length - s)
    ) })
  ] });
}
const Hs = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function lr({ swapKey: t, reduced: n, className: o, children: s }) {
  return /* @__PURE__ */ d(
    No,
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
  id: m,
  className: y,
  focusFirst: p = !0,
  offset: _ = 4,
  children: b,
  onKeyDown: x
}) {
  const I = _o(), v = G(null), [F, S] = Z(null), T = G(n);
  return T.current = n, ze(() => {
    const C = () => {
      const U = v.current;
      if (!U) return;
      const O = t.getBoundingClientRect(), B = U.offsetWidth, A = U.offsetHeight;
      let z = o === "end" ? O.right - B : O.left;
      z = Math.max(8, Math.min(z, innerWidth - B - 8));
      let Y = O.bottom + _, K = !0;
      Y + A > innerHeight - 8 && O.top - _ - A > 8 && (Y = O.top - _ - A, K = !1), S({ left: z, top: Y, origin: `${o === "end" ? "right" : "left"} ${K ? "top" : "bottom"}` });
    };
    return C(), addEventListener("resize", C), addEventListener("scroll", C, !0), () => {
      removeEventListener("resize", C), removeEventListener("scroll", C, !0);
    };
  }, [t, o, _]), nt(() => {
    p === "container" ? v.current?.focus({ preventScroll: !0 }) : p && (v.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? v.current)?.focus({ preventScroll: !0 });
  }, [t, p]), $o(!0, v, (C) => T.current(C ? "escape" : "outside"), t), So(
    /* @__PURE__ */ d(
      "div",
      {
        ...I,
        ref: v,
        id: m,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${u.popover} ${y ?? ""}`,
        "data-state": "open",
        style: { ...I.style, left: F?.left ?? 0, top: F?.top ?? 0, transformOrigin: F?.origin, opacity: F ? void 0 : 0 },
        onKeyDown: (C) => {
          tt(C) || (x?.(C), !C.defaultPrevented && (C.key === "Escape" ? (C.preventDefault(), C.stopPropagation(), T.current("escape")) : C.key === "Tab" && (C.preventDefault(), T.current("tab"))));
        },
        children: b
      }
    ),
    document.body
  );
}
const Ks = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function Dt({
  anchor: t,
  onClose: n,
  label: o,
  entries: s,
  align: l = "end",
  id: m,
  offset: y,
  byPointer: p = !1
}) {
  const _ = Co(!0), b = (v) => {
    const F = [...v.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = F.indexOf(document.activeElement), T = (C) => {
      v.preventDefault(), F[Math.max(0, Math.min(F.length - 1, C))]?.focus();
    };
    if (v.key === "ArrowDown") T(S + 1);
    else if (v.key === "ArrowUp") T(S < 0 ? F.length - 1 : S - 1);
    else if (v.key === "Home") T(0);
    else if (v.key === "End") T(F.length - 1);
    else if (v.key !== " " && bo(v.nativeEvent)) {
      const C = _(v.key, F.map(vo), S);
      C >= 0 && T(C);
    }
  }, x = s.some((v) => v.kind === "checkbox"), I = s.map((v, F) => {
    if (v.kind === "separator") return /* @__PURE__ */ d("div", { role: "separator", "aria-orientation": "horizontal", className: u.menuSeparator }, F);
    const S = () => {
      v.disabled || (v.onSelect(), v.keepOpen || n("select"));
    };
    return /* @__PURE__ */ E(
      "div",
      {
        role: Ks[v.kind],
        "aria-checked": v.kind === "item" ? void 0 : !!v.checked,
        "aria-disabled": v.disabled || void 0,
        "data-state": v.kind === "item" ? void 0 : v.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: u.menuItem,
        onClick: S,
        onKeyDown: (T) => {
          (T.key === "Enter" || T.key === " ") && (T.preventDefault(), S());
        },
        onPointerMove: (T) => T.currentTarget.focus({ preventScroll: !0 }),
        children: [
          v.kind === "checkbox" ? /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": v.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(V, { name: "check", size: 12, strokeWidth: 2.25 }) }) : v.icon && /* @__PURE__ */ d(V, { name: v.icon }),
          /* @__PURE__ */ d("span", { className: u.menuText, children: v.label }),
          v.trailing && /* @__PURE__ */ d(V, { name: v.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          v.kind === "radio" && v.checked ? /* @__PURE__ */ d("span", { className: u.menuMeta, "data-state": "checked", children: /* @__PURE__ */ d(V, { name: "check", size: 16 }) }) : v.meta && /* @__PURE__ */ d("span", { className: u.menuMeta, children: v.meta })
        ]
      },
      F
    );
  });
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: m, onKeyDown: b, offset: y, focusFirst: p ? "container" : !0, children: x ? /* @__PURE__ */ E(Ke, { children: [
    /* @__PURE__ */ d("div", { className: u.menuScroll, children: I.filter((v, F) => s[F].kind === "checkbox") }),
    I.filter((v, F) => s[F].kind !== "checkbox")
  ] }) : I });
}
const ir = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), cr = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), zs = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ge = 864e5, be = (t) => new Date(t).toISOString().slice(0, 10), Et = (t) => Date.parse(`${t}T00:00:00Z`), dr = () => {
  const t = /* @__PURE__ */ new Date();
  return be(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Tt = (t, n) => {
  const o = new Date(Et(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), m = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return be(l + (Math.min(s, m) - 1) * ge);
};
function Vs({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, m] = Z(t ?? dr()), y = G(null), p = G(`dg-cal-${Math.random().toString(36).slice(2)}`).current, _ = new Date(Et(l)), b = Date.UTC(_.getUTCFullYear(), _.getUTCMonth(), 1), x = b - new Date(b).getUTCDay() * ge, I = dr(), v = _.getUTCMonth();
  nt(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const F = (S) => {
    const T = Et(l), C = new Date(T).getUTCDay(), U = {
      ArrowLeft: () => be(T - ge),
      ArrowRight: () => be(T + ge),
      ArrowUp: () => be(T - 7 * ge),
      ArrowDown: () => be(T + 7 * ge),
      Home: () => be(T - C * ge),
      End: () => be(T + (6 - C) * ge),
      PageUp: () => Tt(l, S.shiftKey ? -12 : -1),
      PageDown: () => Tt(l, S.shiftKey ? 12 : 1)
    };
    U[S.key] ? (S.preventDefault(), m(U[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(l)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), s());
  };
  return /* @__PURE__ */ E("section", { className: u.calendar, "aria-labelledby": p, children: [
    /* @__PURE__ */ E("div", { className: u.calendarHeader, children: [
      /* @__PURE__ */ d("h2", { id: p, className: u.calendarTitle, "aria-live": "polite", children: ir.format(b) }),
      /* @__PURE__ */ E("div", { className: u.calendarNav, children: [
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarToday, "aria-label": `Today, ${cr.format(Et(I))}`, onClick: () => m(I), children: "Today" }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Previous month", onClick: () => m(Tt(l, -1)), children: /* @__PURE__ */ d(V, { name: "chevron-left" }) }),
        /* @__PURE__ */ d("button", { type: "button", className: u.calendarNavButton, "aria-label": "Next month", onClick: () => m(Tt(l, 1)), children: /* @__PURE__ */ d(V, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: u.calendarWeekdays, "aria-hidden": !0, children: zs.map((S) => /* @__PURE__ */ d("span", { children: S }, S)) }),
    /* @__PURE__ */ d("div", { ref: y, role: "grid", className: u.calendarGrid, "aria-label": `${n}, ${ir.format(b)}`, onKeyDown: F, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ d("div", { role: "row", className: u.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((T) => {
      const C = x + (S * 7 + T) * ge, U = be(C);
      return /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": U,
          "aria-label": cr.format(C),
          "aria-selected": U === t,
          tabIndex: U === l ? 0 : -1,
          "data-outside": new Date(C).getUTCMonth() !== v || void 0,
          "data-today": U === I || void 0,
          className: u.calendarDay,
          onClick: () => o(U),
          children: /* @__PURE__ */ d("span", { className: u.calendarDayNumber, children: new Date(C).getUTCDate() })
        },
        T
      );
    }) }, S)) })
  ] });
}
const Ws = { compact: 32, standard: 40, comfortable: 48 }, Gs = 40, Ys = 6, js = 560, qs = 100, Xs = [], Zs = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), ye = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), se = (t, n, o) => Math.max(n, Math.min(o, t)), J = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, sn = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, Js = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", ln = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function cn(t) {
  return t.aggregate ?? xr(t);
}
function hn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return de(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...n, decimals: s });
}
function Qs(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return hn(t, n, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${s}`;
}
function ur(t, n, o) {
  const s = URL.createObjectURL(new Blob([n], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
const Te = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class el {
  sel = [new Ne(0, Te), new Ne(0, Te), new Ne(0, Te), new Ne(0, Te)];
  act = [new Ne(0, Te), new Ne(0, Te), new Ne(0, Te), new Ne(0, Te)];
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
    const l = (y, p) => {
      y[0].target = p.x, y[1].target = p.y, y[2].target = p.w, y[3].target = p.h;
    };
    n && l(this.sel, n), o && l(this.act, o);
    const m = n && n.pinned !== this.selPinned || o && o.pinned !== this.actPinned;
    if (this.selPinned = n?.pinned ?? !1, this.actPinned = o?.pinned ?? !1, s || this.reduced || !this.started || m) {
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
      const m = Math.min(o, 0.004166666666666667);
      for (const y of s) y.step(m);
      o -= m;
    }
    const l = s.some((m) => !m.resting);
    if (!l) for (const m of s) m.snap();
    this.render(), l && (this.raf = requestAnimationFrame(this.frame));
  };
  render() {
    this.write(this.el.selLayer, this.el.sel, this.sel, this.selPinned), this.write(this.el.actLayer, this.el.act, this.act, this.actPinned);
  }
  write(n, o, s, l) {
    if (!o || !n) return;
    const [m, y, p, _] = s.map((I) => Math.round(I.x * 1e3) / 1e3);
    l ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${p}px`, o.style.height = `${_}px`, o.style.transform = `translateX(${m}px) translateY(${y}px)`;
    const b = this.pinRight + this.scrollLeft - m, x = l || b <= 0 ? -8 : b;
    o.style.clipPath = x === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${x}px)`;
  }
}
const tl = 40, dn = "\0loading:";
function nl(t, n, o, s) {
  const l = JSON.stringify([n, o, s]), [m, y] = Z({ key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() }), p = G(/* @__PURE__ */ new Map()), _ = m.key === l ? m : { key: l, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  nt(() => {
    const x = p.current;
    return () => {
      for (const I of x.values()) I.abort();
      x.clear();
    };
  }, [l, t]);
  const b = Le((x, I) => {
    if (!t) return;
    const v = t.blockSize ?? 100, F = _.rowCount === null ? 0 : Math.max(0, Math.ceil(_.rowCount / v) - 1), S = se(Math.floor(x / v), 0, F), T = se(Math.floor(Math.max(x, I - 1) / v), 0, F);
    for (let C = S; C <= T; C++) {
      if (_.blocks.has(C) || p.current.has(C)) continue;
      const U = new AbortController();
      p.current.set(C, U), t.getRows({ start: C * v, end: (C + 1) * v, sort: n, filters: o, search: s, signal: U.signal }).then((O) => {
        U.signal.aborted || (p.current.delete(C), y((B) => {
          const A = B.key === l ? B : { blocks: /* @__PURE__ */ new Map() }, z = new Map(A.blocks);
          for (z.set(C, O.rows); z.size > tl; ) {
            const Y = [...z.keys()].sort((K, ue) => Math.abs(ue - C) - Math.abs(K - C))[0];
            z.delete(Y);
          }
          return { key: l, rowCount: O.rowCount, blocks: z, totals: O.totals ?? A.totals };
        }));
      }).catch(() => p.current.delete(C));
    }
  }, [t, l, _.rowCount, _.blocks]);
  return { remote: _, loadRange: b };
}
const rl = wo(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const p = n.item;
    return /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": p.level + 1, "aria-expanded": p.expanded, className: u.row, "data-group-row": "", "data-key": p.path, style: o, children: [
      n.gutter && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutter }),
      n.groupCells
    ] });
  }
  const { r: s } = n.item, l = n.row, m = n.gutter ? 2 : 1, y = l ? String(l[n.cols[0]?.key] ?? l.id) : "";
  return /* @__PURE__ */ E(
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
        n.gutter && /* @__PURE__ */ E("div", { role: "gridcell", "aria-colindex": 1, className: u.gutter, "data-in-range": n.rangeC0 >= 0 || void 0, children: [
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
              children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(V, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        n.cols.map((p) => {
          const _ = n.editC === p.index;
          return /* @__PURE__ */ d(
            "div",
            {
              id: `${n.baseId}-${s}-${p.index}`,
              role: "gridcell",
              "aria-colindex": p.index + m,
              "aria-selected": n.cellSelection ? n.rangeC0 >= 0 && p.index >= n.rangeC0 && p.index <= n.rangeC1 : void 0,
              "aria-readonly": p.editable ? void 0 : !0,
              className: u.cell,
              "data-pinned": p.pinned || void 0,
              "data-pin-edge": p.pinEdge || void 0,
              "data-num": p.num || void 0,
              "data-editing": _ || void 0,
              "data-r": s,
              "data-c": p.index,
              style: { width: p.w, left: p.pinned ? p.x : void 0 },
              children: _ ? n.editor : l ? /* @__PURE__ */ d("span", { className: u.value, children: de(l[p.key], p.col) }) : /* @__PURE__ */ d("span", { className: u.skeleton })
            },
            p.key
          );
        })
      ]
    }
  );
});
function ol({ id: t, label: n, options: o, active: s, onHighlight: l, onSelect: m }) {
  const y = G(null), { listStyle: p, mapOptions: _ } = mo(y, o.length, s);
  return /* @__PURE__ */ d("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: u.options, children: /* @__PURE__ */ d("div", { style: p, children: _(o, (b, x, I) => /* @__PURE__ */ d(
    "div",
    {
      id: `${t}-${x}`,
      role: "option",
      "aria-selected": x === s,
      "aria-posinset": x + 1,
      "aria-setsize": o.length,
      className: u.option,
      style: I,
      "data-active": x === s || void 0,
      onPointerDown: (v) => {
        v.preventDefault(), v.stopPropagation(), m(b);
      },
      onPointerMove: () => x !== s && l(x),
      children: b
    },
    b
  )) }) });
}
function Cl(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: m = !0,
    selectionStats: y = !0,
    cellSelection: p = !0,
    toolbar: _ = !0,
    totals: b = !0,
    exportFormats: x = ["csv"],
    bulkActions: I,
    canDeleteRows: v = !0,
    exportFileName: F,
    loading: S = !1,
    emptyMessage: T = "No rows yet",
    dataSource: C
  } = t, U = xo().replace(/:/g, ""), O = ko(), B = !!C, A = !p, z = y && !A, Y = B || A || t.rows !== void 0 && !t.onRowsChange, [K, ue] = Me(t.rows, () => t.defaultRows ?? Xs, t.onRowsChange), [Q, At] = Me(t.sort, () => t.defaultSort ?? [], t.onSortChange), [We, bn] = Me(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [Ie, ot] = Me(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [Ee, Pt] = Me(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [at, vn] = Me(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [bt, Cr] = Me(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [wn, $r] = Me(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [vt, Ut] = Z(""), [Fe, xn] = Z(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Ot, kn] = Z({}), [st, _n] = Z(() => /* @__PURE__ */ new Set()), [wt, Bt] = Z(() => ye(0, 0)), [Sr, xt] = Z(!1), Ht = G(!1), [H, ae] = Z(null), [W, Cn] = Z(null), [Re, $n] = Z(null), [Nr, Mr] = Z(""), [kt, Sn] = Z(null), [ve, Dr] = Z({ height: 400, width: 0 }), j = Ws[bt], we = l ? m ? 48 : 40 : 0, te = ce(() => new Set(Ie), [Ie]), Tr = ce(() => new Map(K.map((e) => [e.id, e])), [K]), Ae = G(K);
  Ae.current = K;
  const L = ce(() => {
    const e = new Set(Ee), r = new Set(at), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], f = i.map(($) => Ot[$.key] ?? $.width ?? 140), c = i.filter(($) => r.has($.key)).length, h = f.slice(0, c).reduce(($, D) => $ + D, 0), w = ve.width ? ve.width * 0.55 - we : 1 / 0, g = h > w && w > 0 ? w / h : 1, N = f.map(($, D) => D < c ? Math.max(i[D].minWidth ?? 72, Math.floor($ * g)) : $), k = N.reduce(($, D) => $ + D, 0) + we;
    ve.width > k && N.length && (N[N.length - 1] += ve.width - k);
    let M = we;
    return i.map(($, D) => {
      const ee = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: D,
        x: M,
        w: N[D],
        pinned: D < c,
        pinEdge: D === c - 1,
        num: Ve(ee),
        editable: $.editable !== !1 && !Y,
        options: ee === "select" ? $.options : void 0
      };
      return M += N[D], he;
    });
  }, [n, Ee, at, Ot, we, ve.width, Y]), Kt = L.some((e) => e.editable), xe = G(L);
  xe.current = L;
  const Pe = L.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), we), Lr = L.length ? L[L.length - 1].x + L[L.length - 1].w : we, Ge = Le(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of K) {
        const i = a[e.key];
        if (i != null && i !== "" && r.add(String(i)), r.size >= 200) break;
      }
      return [...r];
    },
    [K]
  ), zt = Jn(We), Vt = Jn(vt), Ir = ce(() => K.map((e) => e.id).join(""), [K]), { remote: pe, loadRange: Nn } = nl(C, Q, zt, Vt), Mn = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of pe.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [pe.blocks]), X = C ? Mn : Tr, Er = L.map((e) => e.key).join(""), Dn = ce(() => {
    if (C) return [];
    const e = Ae.current, r = xe.current.map((c) => c.col), a = Po(n, zt, Vt, r), i = a ? e.filter(a) : e;
    return (Q.length ? rr(i, Q, n) : i).map((c) => c.id);
  }, [n, zt, Vt, Q, Er, Ir, C]), me = ce(() => wn.filter((e) => n.some((r) => r.key === e)), [wn, n]), R = ce(() => {
    if (C) {
      const c = C.blockSize ?? 100, h = pe.rowCount ?? c, w = Array.from({ length: h }, (g, N) => pe.blocks.get(Math.floor(N / c))?.[N % c]?.id ?? `${dn}${N}`);
      return { items: w.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: w, itemOf: w.map((g, N) => N), filteredIds: w };
    }
    const e = Dn.filter((c) => X.has(c));
    if (!me.length || B)
      return { items: e.map((c, h) => ({ kind: "row", id: c, r: h, level: 0 })), ids: e, itemOf: e.map((c, h) => h), filteredIds: e };
    const r = [], a = [], i = [], f = (c, h, w) => {
      const g = me[h], N = n.find((D) => D.key === g), k = /* @__PURE__ */ new Map();
      for (const D of c) {
        const ee = X.get(D)[g] ?? null, he = ee === null || ee === "" ? "" : String(ee);
        let Qe = k.get(he);
        Qe || k.set(he, Qe = { value: ee, ids: [] }), Qe.ids.push(D);
      }
      const M = Q.find((D) => D.key === g)?.dir ?? "asc", $ = rr(
        [...k.values()].map((D, ee) => ({ id: String(ee), [g]: D.value })),
        [{ key: g, dir: M }],
        n
      ).map((D) => [...k.values()][Number(D.id)]);
      for (const D of $) {
        const ee = `${w}${g}=${D.value ?? ""}`, he = !st.has(ee);
        if (r.push({ kind: "group", path: ee, key: g, value: D.value, label: D.value === null || D.value === "" ? "(Empty)" : de(D.value, N), level: h, ids: D.ids, expanded: he }), !!he)
          if (h + 1 < me.length) f(D.ids, h + 1, ee);
          else
            for (const Qe of D.ids)
              i.push(r.length), r.push({ kind: "row", id: Qe, r: a.length, level: h + 1 }), a.push(Qe);
      }
    };
    return f(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [Dn, X, me, st, n, Q, B, C, pe]), ke = G(R);
  ke.current = R;
  const Ye = R.ids.length, Ue = L.length, Fr = !C && R.filteredIds.length !== K.length, Oe = ce(() => {
    const e = (r) => ({ r: se(r.r, 0, Math.max(0, Ye - 1)), c: se(r.c, 0, Math.max(0, Ue - 1)) });
    return { anchor: e(wt.anchor), focus: e(wt.focus), active: e(wt.active) };
  }, [wt, Ye, Ue]), P = Zs(Oe), ne = Oe.active, re = Ye === 0 || Ue === 0, Wt = G(null), _e = G(null), je = G(null), lt = G(null), le = G(null);
  le.current || (le.current = new el()), le.current.reduced = O;
  const Tn = G(null), ie = G({ sel: Oe, edit: H, view: R, cols: L, rows: K, checked: te, range: P });
  ie.current = { sel: Oe, edit: H, view: R, cols: L, rows: K, checked: te, range: P };
  const it = G([]), Gt = G(null), ct = Gs + (Fe ? 40 : 0), _t = b ? 40 : 0, { indices: Rr, start: Ln, end: In, virtual: Ar } = po(
    _e,
    {
      count: S ? 0 : R.items.length,
      height: j,
      overscan: Ys,
      active: R.itemOf[ne.r],
      editing: H ? R.itemOf[H.r] : void 0
    }
  ), Pr = Ar?.size() ?? 0;
  nt(() => {
    Nn(Ln, In);
  }, [Nn, Ln, In]);
  const Ur = G(0), q = Le((e, r = !1, a) => {
    Mr(e), r && $n({ text: e, key: ++Ur.current, action: a });
  }, []);
  ze(() => {
    const e = _e.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: c, clientWidth: h } = e;
      Dr((w) => w.height === c && w.width === h ? w : { height: c, width: h });
    };
    let a = -1;
    const i = () => {
      a !== e.scrollLeft && (a = e.scrollLeft, le.current.scrollLeft = a, le.current.render(), Wt.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0));
    };
    r(), i();
    const f = new ResizeObserver(r);
    return f.observe(e), e.addEventListener("scroll", i, { passive: !0 }), () => {
      f.disconnect(), e.removeEventListener("scroll", i);
    };
  }, []);
  const Ct = Le(
    (e) => {
      const r = ke.current, a = xe.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], f = a[e.c1], c = r.itemOf[e.r0] * j, h = (r.itemOf[e.r1] + 1) * j;
      return { x: i.x, y: c, w: f.x + f.w - i.x, h: h - c, pinned: i.pinned };
    },
    [j]
  ), Yt = `${L.map((e) => `${e.key}:${e.w}`).join(",")}|${j}|${R.items.length}|${Fe}`, En = G(Yt);
  ze(() => {
    const e = le.current;
    e.pinRight = Pe, e.scrollLeft = _e.current?.scrollLeft ?? 0;
    const r = En.current !== Yt;
    En.current = Yt, e.aim(Ct(P), Ct({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), nt(() => () => le.current.stop(), []), ze(() => {
    const e = Tn.current;
    if (!e) return;
    const r = kt ? Ct(kt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [kt, Ct]), ze(() => {
    if (!it.current.length) return;
    const e = it.current;
    it.current = [];
    const r = ke.current, a = new Map(r.ids.map((i, f) => [i, f]));
    for (const { id: i, key: f } of e) {
      const c = a.get(i), h = xe.current.find((w) => w.key === f);
      c === void 0 || !h || document.getElementById(`${U}-${c}-${h.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: O ? 400 : 900, easing: Rt, pseudoElement: "::before" });
    }
  }), ze(() => {
    const e = Gt.current;
    if (!e || (Gt.current = null, O)) return;
    const r = je.current?.querySelector(`.${u.body}`);
    if (!r) return;
    const a = ke.current, i = new Map(a.items.map((f, c) => [f.kind === "row" ? f.id : f.path, c]));
    for (const f of r.querySelectorAll("[data-id], [data-key]")) {
      const c = f.dataset.id ?? f.dataset.key, h = i.get(c);
      if (h === void 0) continue;
      const w = e.get(c), g = h * j;
      w === void 0 ? f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Rt }) : w !== g && f.animate([{ transform: `translateY(${w}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: Bs });
    }
  }, [R, j, O]);
  const Or = () => {
    if (!je.current?.querySelector(`.${u.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = ke.current.items, i = _e.current?.scrollTop ?? 0, f = Math.min(a.length - 1, Math.floor((i + ve.height + 400) / j));
    for (let c = Math.max(0, Math.ceil((i - 400) / j)); c <= f; c++) {
      const h = a[c];
      r.set(h.kind === "row" ? h.id : h.path, c * j);
    }
    Gt.current = r;
  }, [Ce] = Z(() => go(null, { limit: qs })), [, Fn] = Z(0), jt = Le(
    (e, r, a, i) => {
      const f = Ae.current;
      Ae.current = e, ue(e), Ce.record({ before: f, after: e, cells: r, label: a }), Fn((c) => c + 1), i && it.current.push(...r);
    },
    [Ce, ue]
  ), dt = Le(
    (e) => {
      const r = Ce.current, a = e ? Ce.redo() : Ce.undo(), i = a === void 0 ? null : e ? a : r;
      if (!i) {
        q(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const f = e ? i.after : i.before;
      Ae.current = f, ue(f), Fn((c) => c + 1), it.current.push(...i.cells), q(e ? "Redone" : "Undone", !0);
    },
    [Ce, ue, q]
  ), $t = (e, r, a) => {
    const i = ke.current, f = xe.current, c = /* @__PURE__ */ new Map(), h = [];
    for (const g of e) {
      const N = f[g.c], k = i.ids[g.r];
      if (!N || !k || !N.editable) continue;
      const M = X.get(k);
      if (!M || (M[N.key] ?? null) === g.value) continue;
      let $ = c.get(k);
      $ || c.set(k, $ = {}), $[N.key] = g.value, h.push({ id: k, key: N.key });
    }
    if (!h.length)
      return q(r(0), !0), 0;
    const w = Ae.current.map((g) => c.has(g.id) ? { ...g, ...c.get(g.id) } : g);
    return jt(w, h, r(h.length), a), q(r(h.length), !0), h.length;
  }, qt = Le(
    (e, r, a = !0) => {
      const i = _e.current, f = ke.current, c = xe.current[r];
      if (!i || e < 0 || !c) return;
      const h = f.itemOf[e] * j, w = i.clientHeight - ct - _t;
      h < i.scrollTop ? i.scrollTop = h : h + j > i.scrollTop + w && (i.scrollTop = h + j - w), a && !c.pinned && (c.x - Pe < i.scrollLeft ? i.scrollLeft = c.x - Pe : c.x + c.w > i.scrollLeft + i.clientWidth && (i.scrollLeft = c.x + c.w - i.clientWidth));
    },
    [j, ct, _t, Pe]
  ), oe = Le(
    (e, r = !0) => {
      Bt(e), r && qt(e.focus.r, e.focus.c, !A);
    },
    [qt, A]
  ), $e = () => je.current?.focus({ preventScroll: !0 }), Xt = () => {
    xt(!1), Ht.current = !0, $e(), Ht.current = !1;
  }, qe = (e, r, a, i, f = {}) => {
    const c = L[r], h = R.ids[e];
    if (!c || !h) return;
    if (!c.editable) {
      q(`${c.col.label} is read only`);
      return;
    }
    const g = X.get(h)[c.key], N = c.col.type === "date" || c.num ? g == null ? "" : String(g) : de(g, c.col), k = i ?? N, M = c.options ?? (c.col.type === "select" ? Ge(c) : []), $ = Math.max(0, M.findIndex((D) => D.toLowerCase() === k.toLowerCase()));
    Bt(ye(e, r)), qt(e, r), ae({ r: e, c: r, text: k, mode: a, invalid: !1, shake: 0, list: !!f.list || a === "replace" && c.col.type === "select", highlight: $, calendar: !!f.calendar });
  }, Br = () => {
    ae(null), requestAnimationFrame($e);
  }, Be = (e, r) => {
    const a = ie.current.edit;
    if (!a) return !0;
    const i = L[a.c], f = R.ids[a.r], c = r ?? a.text, h = rn(c, i.col, i.col.type === "select" ? Ge(i) : void 0);
    if (!h.ok)
      return ae({ ...a, invalid: !0, shake: a.shake + 1 }), q(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const w = X.get(f);
    if (w && (w[i.key] ?? null) !== h.value) {
      const g = Ae.current.map((N) => N.id === f ? { ...N, [i.key]: h.value } : N);
      jt(g, [{ id: f, key: i.key }], `Edited ${i.col.label}`, !1), q(`${i.col.label} set to ${de(h.value, i.col) || "empty"}`);
    }
    return ae(null), e && (oe(ye(se(a.r + e.r, 0, Ye - 1), se(a.c + e.c, 0, Ue - 1))), requestAnimationFrame($e)), !0;
  };
  ze(() => {
    if (H && !H.calendar && document.activeElement !== lt.current) {
      const e = lt.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [H]);
  const Rn = (e, r = !1) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) {
      const f = X.get(R.ids[i]), c = [];
      for (let h = e.c0; h <= e.c1; h++) {
        const w = L[h], g = f?.[w.key];
        c.push(r && g != null && (w.num || w.col.type === "date") ? String(g) : de(g, w.col));
      }
      a.push(c);
    }
    return a;
  }, An = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let f = e.c0; f <= e.c1; f++) a.push({ r: i, c: f, value: L[f].col.type === "text" || !L[f].col.type ? "" : null });
    return $t(a, r, !1);
  };
  nt(() => {
    const e = () => document.activeElement === je.current, r = (i) => {
      if (!e() || ie.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const { range: f, sel: c } = ie.current, h = A ? { r0: c.active.r, r1: c.active.r, c0: 0, c1: xe.current.length - 1 } : f;
      i.clipboardData.setData("text/plain", or(Rn(h, !0))), i.clipboardData.setData("text/html", Ho(Rn(h)));
      const w = (h.r1 - h.r0 + 1) * (h.c1 - h.c0 + 1);
      i.type === "cut" && !B && !A ? An(h, (g) => `Cleared ${J(g, "cell")}`) : q(A ? "Copied the row" : `Copied ${J(w, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || ie.current.edit || !i.clipboardData || B) return;
      i.preventDefault();
      const f = i.clipboardData.getData("text/html"), c = f && Ko(f) || Oo(i.clipboardData.getData("text/plain"));
      !c.length || !c[0].length || Hr(c);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Hr = (e) => {
    const r = ie.current.range, a = e.length, i = Math.max(...e.map((M) => M.length)), f = r.r1 - r.r0 + 1, c = r.c1 - r.c0 + 1, h = f % a === 0 && c % i === 0, w = h ? f : Math.min(a, Ye - r.r0), g = h ? c : Math.min(i, Ue - r.c0), N = [];
    let k = 0;
    for (let M = 0; M < w; M++)
      for (let $ = 0; $ < g; $++) {
        const D = L[r.c0 + $];
        if (!D.editable) continue;
        const ee = e[M % a][$ % i] ?? "", he = rn(ee, D.col, D.col.type === "select" ? Ge(D) : void 0);
        if (!he.ok) {
          k++;
          continue;
        }
        N.push({ r: r.r0 + M, c: r.c0 + $, value: he.value });
      }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + w - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), $t(N, (M) => `Pasted ${J(M, "cell")}${k ? `, skipped ${k} that did not fit` : ""}`, !0);
  }, Kr = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const f = r.r1 > e.r1, c = f ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let h = e.c0; h <= e.c1; h++) {
        const w = L[h], g = [];
        for (let k = e.r0; k <= e.r1; k++) g.push(X.get(R.ids[k])?.[w.key] ?? null);
        ar(g, c, f, w.col.type).forEach((k, M) => a.push({ r: f ? e.r1 + 1 + M : r.r0 + M, c: h, value: k }));
      }
    } else {
      const f = r.c1 > e.c1, c = f ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let h = e.r0; h <= e.r1; h++) {
        const w = X.get(R.ids[h]), g = [];
        for (let k = e.c0; k <= e.c1; k++) g.push(w?.[L[k].key] ?? null);
        ar(g, c, f).forEach((k, M) => {
          const $ = f ? e.c1 + 1 + M : r.c0 + M, D = k === null ? { ok: !0, value: k } : rn(String(k), L[$].col, L[$].col.type === "select" ? Ge(L[$]) : void 0);
          D.ok && a.push({ r: h, c: $, value: D.value });
        });
      }
    }
    oe({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ie.current.sel.active } }, !1), $t(a, (f) => `Filled ${J(f, "cell")}`, !0);
  }, zr = () => {
    const e = P;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Pn({ ...e, r0: e.r0 - 1 });
    } else Pn(e);
  }, Pn = (e) => {
    const r = [], a = X.get(R.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let f = e.c0; f <= e.c1; f++) r.push({ r: i, c: f, value: a?.[L[f].key] ?? null });
    $t(r, (i) => `Filled down ${J(i, "cell")}`, !0);
  }, St = (e) => {
    const a = (C ? [...R.ids, ...Ie.filter((i) => !R.ids.includes(i))] : K.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(dn));
    ot(a);
  }, Zt = G(null), Un = (e, r = !1) => {
    const a = R.ids[e];
    if (!a) return;
    const i = new Set(te), f = !i.has(a), c = r && Zt.current ? R.ids.indexOf(Zt.current) : -1, h = c < 0 ? [a] : R.ids.slice(Math.min(c, e), Math.max(c, e) + 1);
    for (const w of h)
      w.startsWith(dn) || (f ? i.add(w) : i.delete(w));
    Zt.current = a, St(i), q(h.length > 1 ? `${f ? "Checked" : "Unchecked"} rows ${Math.min(c, e) + 1} to ${Math.max(c, e) + 1}` : `${f ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, He = R.filteredIds.length > 0 && R.filteredIds.every((e) => te.has(e)), Jt = !He && R.filteredIds.some((e) => te.has(e)), On = () => {
    St(He ? new Set([...te].filter((e) => !R.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...te, ...R.filteredIds])), q(He ? "Unchecked all rows" : `Checked ${J(R.filteredIds.length, "row")}`);
  }, Xe = C ? [...Mn.values()].filter((e) => te.has(e.id)) : K.filter((e) => te.has(e.id)), Vr = () => {
    if (!Xe.length) return;
    const e = Xe.length, r = K.filter((a) => !te.has(a.id));
    jt(r, [], `Deleted ${J(e, "row")}`, !1), ot([]), $e(), q(`Deleted ${J(e, "row")}`, !0, { label: "Undo", run: () => dt(!1) });
  }, ut = (e) => {
    Or(), At(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    q(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Wr = (e, r) => {
    const a = Q.findIndex((c) => c.key === e), i = a >= 0 ? Q[a].dir : null, f = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return ut(f ? [{ key: e, dir: f }] : []);
    if (a < 0) return ut([...Q, { key: e, dir: "asc" }]);
    ut(f ? Q.map((c) => c.key === e ? { key: e, dir: f } : c) : Q.filter((c) => c.key !== e));
  }, Gr = (e, r) => {
    const a = { ...We };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, bn(a);
  }, Yr = () => {
    bn({}), Ut(""), q("Filters cleared");
  }, Bn = (e, r) => {
    kn((a) => ({ ...a, [e.key]: se(Math.round(r), e.col.minWidth ?? 72, js) }));
  }, Hn = F ?? Js(o), Kn = (e, r, a) => {
    const i = L.map((f) => f.col);
    if (e === "csv")
      ur(`${Hn}.csv`, zo(i, r), "text/csv;charset=utf-8");
    else {
      let f = r;
      if (a && me.length) {
        const h = new Map(r.map((g) => [g.id, g])), w = (g, N) => {
          const k = [];
          let M = g;
          for (; M < R.items.length; ) {
            const $ = R.items[M];
            if ($.level < N) break;
            if ($.kind === "group")
              for (k.push({ label: $.label, children: $.expanded ? w(M + 1, N + 1) : $.ids.map((D) => h.get(D)).filter(Boolean) }), M++; M < R.items.length && R.items[M].level > N; ) M++;
            else
              k.push(h.get($.id)), M++;
          }
          return k;
        };
        f = w(0, 0);
      }
      const c = qo(i, f, { sheetName: o, freezeColumns: L.filter((h) => h.pinned).length, totals: b, widths: L.map((h) => h.w) });
      ur(`${Hn}.xlsx`, c, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    q(`Exported ${J(r.length, "row")}`, !0);
  }, zn = (e) => Kn(e, R.filteredIds.map((r) => X.get(r)).filter(Boolean), !0), Vn = (e) => Kn(e, Xe, !1), jr = async () => {
    const e = [L.map((r) => r.col.label), ...Xe.map((r) => L.map((a) => de(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(or(e)), q(`Copied ${J(Xe.length, "row")}`, !0);
    } catch {
      q("Copy was blocked by the browser", !0);
    }
  }, Nt = Math.max(1, Math.floor((ve.height - ct - _t) / j) - 1), qr = (e) => {
    if (tt(e) || e.target !== e.currentTarget || re) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: i, focus: f, active: c } = Oe, h = Ye - 1, w = Ue - 1, g = (k, M, $) => {
      e.preventDefault(), xt(!0), k = se(k, 0, h), M = se(M, 0, w), oe($ ? { anchor: i, focus: { r: k, c: M }, active: c } : ye(k, M));
    };
    if (A) {
      const k = (M) => {
        e.preventDefault(), xt(!0), oe(ye(se(M, 0, h), 0));
      };
      switch (a) {
        case "ArrowUp":
          return k(r ? 0 : c.r - 1);
        case "ArrowDown":
          return k(r ? h : c.r + 1);
        case "Home":
          return k(0);
        case "End":
          return k(h);
        case "PageUp":
          return k(c.r - Nt);
        case "PageDown":
          return k(c.r + Nt);
        case " ":
          return !l || r ? void 0 : (e.preventDefault(), Un(c.r, e.shiftKey));
        case "Escape":
          return Ie.length ? (e.preventDefault(), ot([]), q("Cleared row checks")) : void 0;
      }
      l && ht(e, "a") && (e.preventDefault(), He || On());
      return;
    }
    const N = e.shiftKey ? f : c;
    if (a === "ArrowDown" && e.altKey) {
      const k = L[c.c];
      if (k.col.type === "select") return e.preventDefault(), qe(c.r, c.c, "edit", void 0, { list: !0 });
      if (k.col.type === "date") return e.preventDefault(), qe(c.r, c.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return g(r ? 0 : N.r - 1, N.c, e.shiftKey);
      case "ArrowDown":
        return g(r ? h : N.r + 1, N.c, e.shiftKey);
      case "ArrowLeft":
        return g(N.r, r ? 0 : N.c - 1, e.shiftKey);
      case "ArrowRight":
        return g(N.r, r ? w : N.c + 1, e.shiftKey);
      case "Home":
        return g(r ? 0 : N.r, 0, e.shiftKey);
      case "End":
        return g(r ? h : N.r, w, e.shiftKey);
      case "PageUp":
        return g(N.r - Nt, N.c, e.shiftKey);
      case "PageDown":
        return g(N.r + Nt, N.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(c.r - 1, c.c, !1) : qe(c.r, c.c, "edit");
      case "Escape":
        if (P.r0 !== P.r1 || P.c0 !== P.c1) return e.preventDefault(), oe(ye(c.r, c.c), !1);
        Ie.length && (e.preventDefault(), ot([]), q("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), B || An(P, (k) => `Cleared ${J(k, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), oe({ anchor: { r: 0, c: P.c0 }, focus: { r: h, c: P.c1 }, active: { r: 0, c: P.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const k = R.ids.slice(P.r0, P.r1 + 1), M = k.every((D) => te.has(D)), $ = new Set(te);
      for (const D of k)
        M ? $.delete(D) : $.add(D);
      St($), q(`${M ? "Unchecked" : "Checked"} ${J(k.length, "row")}`);
      return;
    }
    if (r)
      return ht(e, "a") ? (e.preventDefault(), oe({ anchor: { r: 0, c: 0 }, focus: { r: h, c: w }, active: { r: 0, c: 0 } }, !1)) : ht(e, "d") && !B ? (e.preventDefault(), zr()) : ht(e, e.shiftKey ? "shift+z" : "z") && !B ? (e.preventDefault(), dt(e.shiftKey)) : ht(e, "y") && !B ? (e.preventDefault(), dt(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !B && (e.preventDefault(), qe(c.r, c.c, "replace", a));
  }, Xr = (e) => {
    if (tt(e)) return;
    const r = ie.current.edit;
    if (!r) return;
    const a = L[r.c], i = a.col.type === "select", f = i ? Wn(r) : [];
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
  }, Wn = (e) => {
    const r = L[e.c], a = Ge(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), f = a.filter((c) => c.toLowerCase().includes(i));
    return f.length ? f : a;
  }, fe = G(null), Zr = (e, r) => {
    const a = _e.current, i = a.getBoundingClientRect(), f = e - i.left, c = f < Pe ? f : f + a.scrollLeft, h = r - i.top + a.scrollTop - ct, w = ke.current;
    let g = se(Math.floor(h / j), 0, w.items.length - 1);
    for (; g < w.items.length - 1 && w.items[g].kind === "group"; ) g++;
    const N = w.items[g];
    let k = N?.kind === "row" ? N.r : w.ids.length - 1;
    k = se(k, 0, w.ids.length - 1);
    const M = xe.current;
    let $ = M.findIndex((D) => c >= D.x && c < D.x + D.w);
    return $ < 0 && ($ = c < we ? 0 : M.length - 1), f >= Pe && M[$]?.pinned && ($ = M.findIndex((D) => !D.pinned)), { r: k, c: Math.max(0, $) };
  }, Qt = () => {
    const e = fe.current, r = _e.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, f = e.y < a.top + ct + i ? -1 : e.y > a.bottom - _t - i ? 1 : 0, c = e.x < a.left + Pe + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (f || c) && (r.scrollTop += f * 14, r.scrollLeft += c * 14, Gn(e.x, e.y)), e.raf = requestAnimationFrame(Qt);
  }, Gn = (e, r) => {
    const a = fe.current;
    if (!a) return;
    const i = Zr(e, r), { sel: f, range: c } = ie.current;
    if (a.kind === "range")
      (i.r !== f.focus.r || i.c !== f.focus.c) && Bt({ anchor: f.anchor, focus: i, active: f.active });
    else {
      const h = i.r - c.r1, w = c.r0 - i.r, g = i.c - c.c1, N = c.c0 - i.c, k = Math.max(h, w), M = Math.max(g, N);
      let $ = null;
      k > 0 && k >= M ? $ = h > 0 ? { ...c, r1: i.r } : { ...c, r0: i.r } : M > 0 && ($ = g > 0 ? { ...c, c1: i.c } : { ...c, c0: i.c }), Sn($);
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
    if (!f || H && !Be(null))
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
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Gn(e.clientX, e.clientY)));
  }, Yn = (e) => {
    const r = fe.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), fe.current = null, r.kind === "fill") {
        const a = kt;
        Sn(null), a && Kr(P, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && P.r0 === P.r1 && P.c0 === P.c1 ? qe(r.start.r, r.start.c, "edit") : oe(ye(r.start.r, r.start.c), !1), Xt());
    }
  }, eo = (e) => {
    const r = e.target.closest("[data-r]");
    !r || H || A || qe(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, to = yo(), no = (e, r) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget, i = e.clientX;
    a.setAttribute("data-active", ""), to(e, {
      onMove: ({ x: f }) => Bn(r, r.w + f - i),
      onEnd: (f, c) => {
        a.removeAttribute("data-active"), c && kn(Ot);
      }
    });
  }, Ze = (e, r, a = !0) => Cn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), ft = (e) => {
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
        xn(!0), requestAnimationFrame(() => Wt.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !Ve(r.type)) && !B) {
      const f = me.includes(e.key);
      a.push({ kind: "item", label: f ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => $r(f ? me.filter((c) => c !== e.key) : [...me, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => vn(at.filter((f) => f !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => vn([...at, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: L.length <= 1, onSelect: () => Pt([...Ee, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, oo = (e) => x.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), en = C ? pe.rowCount === null ? "Loading rows" : J(pe.rowCount, "row") : Fr ? `${R.filteredIds.length.toLocaleString("en-US")} of ${J(K.length, "row")}` : J(K.length, "row"), jn = re ? "" : P.r0 === P.r1 && P.c0 === P.c1 ? `${sn(ne.c)}${ne.r + 1}` : `${sn(P.c0)}${P.r0 + 1}:${sn(P.c1)}${P.r1 + 1}`, Je = ce(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let g = P.r0; g <= P.r1; g++) {
      const N = X.get(R.ids[g]);
      if (N)
        for (let k = P.c0; k <= P.c1; k++) {
          const M = N[L[k].key];
          M == null || M === "" || (e++, typeof M == "number" && L[k].num && (r += M, a++, i.add(L[k].col.type ?? "number")));
        }
    }
    const c = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...L.slice(P.c0, P.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, h = c.decimals ?? 0, w = Math.round(r / a * 10 ** (h + 1)) / 10 ** (h + 1);
    return {
      count: e,
      sum: a > 1 ? de(r, c) : null,
      avg: a > 1 ? de(w, { ...c, decimals: Number.isInteger(w * 10 ** h) ? h : h + 1 }) : null
    };
  }, [P.r0, P.r1, P.c0, P.c1, X, R.ids, L, re]), ao = ce(() => {
    if (!b) return [];
    if (C)
      return L.map((r) => {
        const a = cn(r.col), i = pe.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = R.filteredIds.map((r) => X.get(r)).filter(Boolean);
    return L.map((r) => {
      const a = cn(r.col);
      return a === "none" ? null : { kind: a, value: un(e, r.col, a) };
    });
  }, [b, R.filteredIds, X, L, C, pe.totals]), qn = 2 + (Fe ? 1 : 0), Mt = l ? 2 : 1, tn = me.length > 0 && !B, Se = H ? L[H.c] : null, Xn = H ? `${U}-editor` : "", so = (() => {
    if (!H || !Se) return null;
    const e = X.get(R.ids[H.r]), r = e ? String(e[L[0]?.key] ?? e.id) : "", a = Se.col.type === "select", i = Se.col.type === "date", f = a ? Wn(H) : [], c = `${Xn}-options`;
    return /* @__PURE__ */ E(Ke, { children: [
      /* @__PURE__ */ d(
        "input",
        {
          ref: lt,
          className: u.editor,
          "aria-label": `${Se.col.label} for ${r}`,
          "aria-invalid": H.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          ...Se.num && Zn("decimal", { enter: "done" }),
          placeholder: i ? "YYYY-MM-DD" : void 0,
          role: a || i ? "combobox" : void 0,
          "aria-haspopup": i ? "dialog" : void 0,
          "aria-expanded": a ? H.list : i ? H.calendar : void 0,
          "aria-controls": a || i ? c : void 0,
          "aria-activedescendant": a && H.list && f.length ? `${c}-${H.highlight}` : void 0,
          value: H.text,
          onChange: (h) => ae({ ...H, text: h.target.value, invalid: !1, highlight: 0, list: a ? H.list || H.mode === "replace" : !1 }),
          onKeyDown: Xr,
          onBlur: (h) => {
            const w = h.relatedTarget;
            w?.closest(`.${u.popover}`) || w === je.current || ie.current.edit?.calendar || ie.current.edit && !Be(null) && ae(null);
          }
        },
        H.shake
      ),
      a && H.list && /* @__PURE__ */ d(
        ol,
        {
          id: c,
          label: `${Se.col.label} options`,
          options: f,
          active: H.highlight,
          onHighlight: (h) => ae({ ...H, highlight: h }),
          onSelect: (h) => Be({ r: 0, c: 0 }, h)
        }
      )
    ] });
  })(), lo = (e) => {
    const r = e.ids.map((a) => X.get(a)).filter(Boolean);
    return L.map((a, i) => {
      const f = cn(a.col), c = i > 0 && f !== "none" ? un(r, a.col, f) : null, h = c === null ? "" : hn(c, a.col, f);
      return /* @__PURE__ */ d(
        "div",
        {
          role: "gridcell",
          "aria-colindex": a.index + Mt,
          className: u.cell,
          "data-group-cell": "",
          "data-pinned": a.pinned || void 0,
          "data-pin-edge": a.pinEdge || void 0,
          "data-num": a.num || void 0,
          "aria-label": h ? `${e.label} ${a.col.label} ${ln[f].toLowerCase()} ${h}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              className: u.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((w) => w.key === e.key)?.label} ${e.label}, ${J(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => _n((w) => {
                const g = new Set(w);
                return g.has(e.path) ? g.delete(e.path) : g.add(e.path), g;
              }),
              children: [
                /* @__PURE__ */ d(V, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ d("span", { className: u.groupLabel, children: e.label }),
                /* @__PURE__ */ d("span", { className: u.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : h && /* @__PURE__ */ d("span", { className: u.value, "aria-hidden": !0, children: h })
        },
        a.key
      );
    });
  }, nn = Ie.length > 0, io = Ce.canUndo() && !B, co = Ce.canRedo() && !B, uo = Object.keys(We).length > 0, fo = { "--row-h": `${j}px`, "--gutter-w": `${we}px` };
  return /* @__PURE__ */ E(
    "div",
    {
      ref: Wt,
      className: u.root,
      "data-density": bt,
      "data-checking": nn || void 0,
      "data-row-numbers": m ? void 0 : "false",
      "data-cell-selection": A ? "false" : void 0,
      "data-keyboard": Sr || void 0,
      "data-menu-open": W ? "" : void 0,
      "data-locked": Kt ? void 0 : "",
      style: fo,
      children: [
        _ && /* @__PURE__ */ d("div", { className: u.toolbar, children: /* @__PURE__ */ d(lr, { swapKey: nn ? "bulk" : "tools", reduced: O, className: u.toolbarRow, children: nn ? /* @__PURE__ */ E(Ke, { children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                ot([]), $e();
              },
              children: /* @__PURE__ */ d(V, { name: "x" })
            }
          ),
          /* @__PURE__ */ E("span", { className: u.bulkCount, children: [
            /* @__PURE__ */ d(pt, { text: Ie.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          /* @__PURE__ */ E("button", { type: "button", className: u.toolButton, "aria-label": "Copy", onClick: jr, children: [
            /* @__PURE__ */ d(V, { name: "copy" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ d(fr, { id: "bulk-export", menu: W, formats: x, onOpen: Ze, onExport: Vn }),
          I?.map((e) => /* @__PURE__ */ E("button", { type: "button", className: u.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(Xe), children: [
            e.icon,
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: e.label })
          ] }, e.label)),
          v && !B && /* @__PURE__ */ E("button", { type: "button", className: u.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Vr, children: [
            /* @__PURE__ */ d(V, { name: "trash" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ E(Ke, { children: [
          /* @__PURE__ */ E("label", { className: u.search, children: [
            /* @__PURE__ */ d(V, { name: "search" }),
            /* @__PURE__ */ d(
              "input",
              {
                placeholder: "Search",
                ...Zn("search"),
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: vt,
                onChange: (e) => Ut(e.target.value),
                onKeyDown: (e) => {
                  tt(e) || (e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), $e()) : e.key === "Escape" && (e.preventDefault(), vt ? Ut("") : $e()));
                }
              }
            )
          ] }),
          /* @__PURE__ */ d("span", { className: u.rowCount, "aria-live": "polite", children: en }),
          /* @__PURE__ */ d("span", { className: u.toolSpacer }),
          Kt && /* @__PURE__ */ E("span", { className: u.toolGroup, children: [
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Undo", disabled: !io, onClick: () => dt(!1), children: /* @__PURE__ */ d(V, { name: "undo-2" }) }),
            /* @__PURE__ */ d("button", { type: "button", className: u.toolIcon, "aria-label": "Redo", disabled: !co, onClick: () => dt(!0), children: /* @__PURE__ */ d(V, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ E("button", { type: "button", className: u.toolButton, "aria-pressed": Fe, "aria-label": "Filters", onClick: () => xn(!Fe), children: [
            /* @__PURE__ */ d(V, { name: "list-filter" }),
            /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": W?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Ze("columns", e.currentTarget, e.detail > 0),
              children: [
                /* @__PURE__ */ d(V, { name: "columns-3" }),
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
              children: /* @__PURE__ */ d(V, { name: "rows-3" })
            }
          ),
          tn && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              className: u.toolButton,
              "aria-label": st.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => _n(st.size ? /* @__PURE__ */ new Set() : new Set(R.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ d(V, { name: st.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !C && /* @__PURE__ */ d(fr, { id: "export", menu: W, formats: x, onOpen: Ze, onExport: zn })
        ] }) }) }),
        /* @__PURE__ */ d("div", { ref: _e, className: u.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ E(
          "div",
          {
            ref: je,
            className: u.grid,
            role: tn ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": R.items.length + 1 + (Fe ? 1 : 0) + (b ? 1 : 0),
            "aria-colcount": Ue + (l ? 1 : 0),
            "aria-busy": S || void 0,
            "aria-activedescendant": !re && !H && !S ? `${U}-${ne.r}-${ne.c}` : void 0,
            style: { width: Lr },
            onKeyDown: qr,
            onFocus: (e) => {
              e.target === e.currentTarget && !Ht.current && xt(!0);
            },
            children: [
              /* @__PURE__ */ E("div", { role: "rowgroup", className: u.head, children: [
                /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": 1, className: u.headRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "columnheader", "aria-colindex": 1, className: u.gutterHead, children: !C && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": He ? !0 : Jt ? "mixed" : !1,
                      "aria-label": He ? "Clear row selection" : "Select all rows",
                      className: u.checkbox,
                      "data-state": He ? "on" : Jt ? "mixed" : "off",
                      onClick: On,
                      children: /* @__PURE__ */ d("span", { className: u.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ d(V, { name: Jt ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  L.map((e) => /* @__PURE__ */ d(
                    al,
                    {
                      c: e,
                      ariaCol: e.index + Mt,
                      selected: !A && !re && e.index >= P.c0 && e.index <= P.c1,
                      sort: Q,
                      menuOpen: W?.id === `head:${e.key}`,
                      onSort: (r) => Wr(e.key, r),
                      onMenu: (r, a) => Ze(`head:${e.key}`, r, a),
                      onResize: (r) => Bn(e, r),
                      onResizeStart: (r) => no(r, e)
                    },
                    e.key
                  ))
                ] }),
                Fe && /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": 2, className: u.filterRow, children: [
                  l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                  L.map((e) => /* @__PURE__ */ d(
                    sl,
                    {
                      c: e,
                      ariaCol: e.index + Mt,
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
              /* @__PURE__ */ E(
                "div",
                {
                  role: "rowgroup",
                  className: u.body,
                  style: { height: S ? 6 * j : re ? 160 : Pr },
                  onPointerDown: Jr,
                  onPointerMove: Qr,
                  onPointerUp: Yn,
                  onPointerCancel: Yn,
                  onDoubleClick: eo,
                  children: [
                    S && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ E("div", { role: "row", "aria-busy": !0, className: u.row, style: { transform: `translateY(${e * j}px)` }, children: [
                      l && /* @__PURE__ */ d("div", { className: u.gutter }),
                      L.map((r) => /* @__PURE__ */ d("div", { className: u.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ d("span", { className: u.skeleton }) }, r.key))
                    ] }, e)),
                    !S && re && /* @__PURE__ */ E("div", { className: u.empty, style: { width: ve.width || void 0 }, children: [
                      /* @__PURE__ */ d("span", { children: K.length === 0 ? T : "No rows match" }),
                      K.length > 0 && (uo || vt) && /* @__PURE__ */ d("button", { type: "button", className: u.emptyButton, onClick: Yr, children: "Clear filters" })
                    ] }),
                    Rr.map((e) => {
                      const r = R.items[e], a = r.kind === "row" ? r.r : -1, i = a >= P.r0 && a <= P.r1 && !re, f = H && H.r === a ? H.c : -1;
                      return /* @__PURE__ */ d(
                        rl,
                        {
                          item: r,
                          row: r.kind === "row" ? X.get(r.id) : void 0,
                          cols: L,
                          y: e * j,
                          gutter: l,
                          rowNumbers: m,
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
                    !re && !S && /* @__PURE__ */ E(Ke, { children: [
                      /* @__PURE__ */ E("div", { ref: (e) => {
                        le.current.el.selLayer = e;
                      }, className: u.rectLayer, children: [
                        /* @__PURE__ */ d("div", { ref: (e) => {
                          le.current.el.sel = e;
                        }, className: u.selection, "data-editing": H ? "" : void 0, "aria-hidden": !0, children: !H && Kt && /* @__PURE__ */ d("span", { className: u.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ d("div", { ref: Tn, className: u.fillPreview, "aria-hidden": !0, style: { display: "none" } })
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
              b && /* @__PURE__ */ d("div", { role: "rowgroup", className: u.foot, children: /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": R.items.length + qn, className: u.totalsRow, children: [
                l && /* @__PURE__ */ d("div", { role: "gridcell", "aria-colindex": 1, className: u.gutterHead }),
                L.map((e, r) => {
                  const a = ao[r], i = r === 0, f = a ? hn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ d(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + Mt,
                      className: u.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": i ? en : a ? `${e.col.label} ${ln[a.kind].toLowerCase()} ${f}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: i ? /* @__PURE__ */ d("span", { className: u.totalLabel, children: en }) : a && /* @__PURE__ */ E(Ke, { children: [
                        /* @__PURE__ */ d("span", { className: u.totalLabel, "aria-hidden": !0, children: ln[a.kind] }),
                        /* @__PURE__ */ d("span", { className: u.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ d(pt, { text: Qs(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        (z && !re || Re) && /* @__PURE__ */ E("div", { className: u.statusBar, children: [
          z && !re && /* @__PURE__ */ E(Ke, { children: [
            /* @__PURE__ */ d("span", { className: u.address, "aria-label": `Selection ${jn}`, children: jn }),
            Je && /* @__PURE__ */ E("span", { className: u.stats, children: [
              Je.sum !== null && /* @__PURE__ */ E("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Sum" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(pt, { text: Je.sum }) })
              ] }),
              Je.avg !== null && /* @__PURE__ */ E("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Average" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(pt, { text: Je.avg }) })
              ] }),
              /* @__PURE__ */ E("span", { className: u.stat, children: [
                /* @__PURE__ */ d("span", { className: u.statLabel, children: "Count" }),
                /* @__PURE__ */ d("span", { className: u.statValue, children: /* @__PURE__ */ d(pt, { text: Je.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ d("span", { className: u.status, children: Re && /* @__PURE__ */ E(lr, { swapKey: String(Re.key), reduced: O, className: u.statusText, children: [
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
        W?.id === "columns" && /* @__PURE__ */ d(
          Dt,
          {
            anchor: W.anchor,
            onClose: ft,
            label: "Columns",
            offset: 6,
            byPointer: W.byPointer,
            entries: [...n.map((e) => {
              const r = !Ee.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: at.includes(e.key) ? "pin" : void 0,
                disabled: r && L.length <= 1,
                onSelect: () => Pt(r ? [...Ee, e.key] : Ee.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: Ee.length === 0, onSelect: () => Pt([]) }]
          }
        ),
        W?.id === "density" && /* @__PURE__ */ d(
          Dt,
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
        (W?.id === "export" || W?.id === "bulk-export") && /* @__PURE__ */ d(Dt, { anchor: W.anchor, onClose: ft, label: "Export", offset: 6, byPointer: W.byPointer, entries: oo(W.id === "export" ? zn : Vn) }),
        W?.id.startsWith("head:") && (() => {
          const e = L.find((r) => `head:${r.key}` === W.id);
          return e ? /* @__PURE__ */ d(Dt, { anchor: W.anchor, onClose: ft, label: `${e.col.label} column`, byPointer: W.byPointer, entries: ro(e) }) : null;
        })(),
        H?.calendar && Se && /* @__PURE__ */ d(
          ll,
          {
            anchor: lt.current,
            id: `${Xn}-options`,
            label: `${Se.col.label} calendar`,
            value: H.text,
            onPick: (e) => Be({ r: 0, c: 0 }, e),
            onCancel: () => {
              ae({ ...H, calendar: !1 }), requestAnimationFrame(() => lt.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function al({
  c: t,
  ariaCol: n,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: m,
  onMenu: y,
  onResize: p,
  onResizeStart: _
}) {
  const b = s.findIndex((S) => S.key === t.key), x = b >= 0 ? s[b].dir : null, I = t.col.sortable !== !1, v = x === "asc" ? "ascending" : "descending", F = `${t.col.label}${x ? `, sorted ${v}${s.length > 1 ? `, priority ${b + 1}` : ""}` : ""}. ${I ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ E(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": x ? v : void 0,
      className: u.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": x ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ E(
          "button",
          {
            type: "button",
            className: u.sortButton,
            "aria-label": F,
            "aria-disabled": !I || void 0,
            onClick: (S) => I && m(S.shiftKey),
            onKeyDown: (S) => {
              tt(S) || S.altKey && (S.key === "ArrowLeft" || S.key === "ArrowRight") && (S.preventDefault(), p(t.w + (S.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ d("span", { className: u.headLabel, children: t.col.label }),
              /* @__PURE__ */ E("span", { className: u.sortIcon, "aria-hidden": !0, "data-dir": x ?? void 0, children: [
                /* @__PURE__ */ d(V, { name: "arrow-up", size: 14 }),
                x && s.length > 1 && /* @__PURE__ */ d("span", { className: u.sortPriority, children: b + 1 })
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
            children: /* @__PURE__ */ d(V, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ d("div", { className: u.resizer, "aria-hidden": !0, onPointerDown: _ })
      ]
    }
  );
}
function sl({
  c: t,
  ariaCol: n,
  value: o,
  options: s,
  menu: l,
  onOpen: m,
  onClose: y,
  onChange: p,
  onDone: _
}) {
  const b = { width: t.w, left: t.pinned ? t.x : void 0 }, x = t.col.type ?? "text", I = { role: "gridcell", "aria-colindex": n, className: u.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: b };
  if (t.col.filterable === !1) return /* @__PURE__ */ d("div", { ...I });
  if (x === "select") {
    const T = Array.isArray(o) ? o : null, C = T ? T.length === 0 ? "None" : `${T.length} of ${s.length}` : "All", U = l?.id === `filter:${t.key}`, O = new Set(T ?? s), B = (A) => {
      const z = new Set(O);
      z.has(A) ? z.delete(A) : z.add(A), p(z.size === s.length ? void 0 : s.filter((Y) => z.has(Y)));
    };
    return /* @__PURE__ */ E("div", { ...I, children: [
      /* @__PURE__ */ E(
        "button",
        {
          type: "button",
          className: u.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": U,
          "data-filter-key": t.key,
          "data-active": T ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${C}`,
          onClick: (A) => m(`filter:${t.key}`, A.currentTarget, A.detail > 0),
          children: [
            /* @__PURE__ */ d("span", { className: u.filterSelectText, children: C }),
            /* @__PURE__ */ d(V, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      U && l && /* @__PURE__ */ E(gn, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: u.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (A) => {
              ho(A, [...A.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: s.map((A) => /* @__PURE__ */ E("button", { type: "button", role: "checkbox", "aria-checked": O.has(A), className: u.menuItem, onClick: () => B(A), children: [
              /* @__PURE__ */ d("span", { className: u.menuCheck, "data-on": O.has(A) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ d(V, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ d("span", { className: u.menuText, children: A })
            ] }, A))
          }
        ),
        /* @__PURE__ */ E("div", { className: u.menuFooter, children: [
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: !T, onClick: () => p(void 0), children: "Select all" }),
          /* @__PURE__ */ d("button", { type: "button", className: u.menuLink, disabled: T?.length === 0, onClick: () => p([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const v = typeof o == "string" ? o : "", F = Ve(x), S = v.trim() !== "" && (F ? vr(v) === "invalid" : x === "date" ? wr(v) === "invalid" : !1);
  return /* @__PURE__ */ d("div", { ...I, children: /* @__PURE__ */ d(
    "input",
    {
      className: u.filterInput,
      "data-filter-key": t.key,
      "data-num": F || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: F ? "> 100, 10..50" : x === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": F ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : x === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": S || void 0,
      value: v,
      onChange: (T) => p(T.target.value),
      onKeyDown: (T) => {
        tt(T) || (T.key === "Enter" || T.key === "ArrowDown" ? (T.preventDefault(), _()) : T.key === "Escape" && (T.preventDefault(), v ? p(void 0) : _()));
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
  const m = o.length > 1;
  return /* @__PURE__ */ E(
    "button",
    {
      type: "button",
      className: u.toolButton,
      "aria-haspopup": m ? "menu" : void 0,
      "aria-expanded": m ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => m ? s(t, y.currentTarget, y.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ d(V, { name: "download" }),
        /* @__PURE__ */ d("span", { className: u.toolLabel, children: "Export" })
      ]
    }
  );
}
function ll({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: m }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ d(gn, { anchor: t, onClose: (p) => p !== "tab" && m(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: u.datePopover, children: /* @__PURE__ */ d(Vs, { value: y, label: o, onPick: l, onCancel: m }) });
}
export {
  Cl as DataGrid
};
