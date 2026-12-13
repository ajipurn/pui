import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as R, Fragment as Oe } from "react/jsx-runtime";
import { c as Ct, f as no } from "./chunks/keyboard-CWo-RCLL.js";
import { b as ro, u as oo } from "./chunks/use-option-window-BevnTUKg.js";
import { u as ao } from "./chunks/use-drag-DxpD1QCo.js";
import { c as lo } from "./chunks/edit-history-eSAt38Ga.js";
import { isComposing as et, isTypeaheadKey as so, labelOf as io, inputHints as On } from "@ui-sdk/core";
import { useRef as G, useState as J, useLayoutEffect as Be, useEffect as tt, memo as co, useId as uo, useMemo as se, useCallback as Te, useDeferredValue as Bn } from "react";
import { S as Ne } from "./chunks/spring-D7E6BJgv.js";
import { u as Se } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as ho } from "./chunks/use-reduced-motion-D6botKIT.js";
import { usePuiPortalProps as fo } from "./theme.js";
import { u as po } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as mo } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { createPortal as yo } from "react-dom";
import { S as go } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const xo = "−", nr = 864e5, bo = { month: "short", day: "numeric", year: "numeric" }, wo = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Hn = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), zn = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map();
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
    return `${t < 0 && /[1-9]/.test(o) ? xo : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && pt(t) ? _o(t, n.dateFormat) : String(t);
}
function vo(t, n) {
  let o = zn.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), zn.set(n, o)), o.format(t);
}
function jt(t, n, o) {
  const l = t.trim(), s = n.type ?? "text";
  if (s === "text") return { ok: !0, value: l };
  if (l === "") return { ok: !0, value: null };
  if (He(s)) {
    const w = rr(l);
    return w === null ? { ok: !1 } : { ok: !0, value: w };
  }
  if (s === "date") {
    const w = or(l);
    return w === null ? { ok: !1 } : { ok: !0, value: w };
  }
  const m = o ?? n.options;
  if (!m?.length) return { ok: !0, value: l };
  const y = l.toLowerCase(), f = m.find((w) => w.toLowerCase() === y);
  return f === void 0 ? { ok: !1 } : { ok: !0, value: f };
}
function rr(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const l = Number(n);
  return Number.isFinite(l) ? o ? -l : l : null;
}
function or(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return St(+o[1], +o[2], +o[3]);
  const l = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (l) return St(+l[3], Vn(l[1]), +l[2]);
  const s = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return s ? St(+s[3], Vn(s[2]), +s[1]) : null;
}
function Vn(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : wo.findIndex((o) => o.startsWith(n)) + 1;
}
function St(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Tt(t, n) ? ft(t, n, o) : null;
}
function ft(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Tt(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function rn(t) {
  const [n, o, l] = t.split("-").map(Number);
  return [n, o, l];
}
function ar(t) {
  const [n, o, l] = rn(t), s = /* @__PURE__ */ new Date(0);
  return s.setUTCFullYear(n, o - 1, l), s;
}
function lr(t) {
  return ar(t).getTime() / nr;
}
function ko(t) {
  const n = new Date(t * nr);
  return ft(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function _o(t, n) {
  if (!pt(t)) return t;
  const o = JSON.stringify(n ?? null);
  let l = Kn.get(o);
  return l || (l = new Intl.DateTimeFormat("en-US", { ...n ?? bo, timeZone: "UTC" }), Kn.set(o, l)), l.format(ar(t));
}
function pt(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, l] = rn(t);
  return St(n, o, l) !== null;
}
function sr(t, n) {
  const o = t.trim();
  if (!o) return null;
  const l = o.split("..");
  if (l.length === 2) {
    const x = n(l[0]), v = n(l[1]);
    if (!x || !v) return "invalid";
    const E = x[0] < v[0] ? x[0] : v[0], b = x[1] > v[1] ? x[1] : v[1];
    return (F) => F >= E && F <= b;
  }
  const [, s = "=", m] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(m);
  if (!y) return "invalid";
  const [f, w] = y;
  switch (s) {
    case ">":
      return (x) => x > w;
    case ">=":
      return (x) => x >= f;
    case "<":
      return (x) => x < f;
    case "<=":
      return (x) => x <= w;
    case "!=":
      return (x) => x < f || x > w;
    default:
      return (x) => x >= f && x <= w;
  }
}
function ir(t) {
  return sr(t, (n) => {
    const o = rr(n.trim());
    return o === null ? null : [o, o];
  });
}
function cr(t) {
  return sr(t, Co);
}
function Co(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [s, m] = [+o[1], +o[2]];
    return m < 1 || m > 12 ? null : [ft(s, m, 1), ft(s, m, Tt(s, m))];
  }
  const l = or(n);
  return l ? [l, l] : null;
}
function Qe(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function $o(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", l = Qe(n.slice(o.length).trim());
  return l ? o === "=" ? (s) => Qe(s) === l : o === "!" ? (s) => !Qe(s).includes(l) : (s) => Qe(s).includes(l) : null;
}
function No(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const l = new Set(n);
    return (s) => l.has(nt(s) ? "" : String(s));
  }
  if (He(t.type)) {
    const l = ir(n);
    return typeof l == "function" ? (s) => typeof s == "number" && l(s) : null;
  }
  if (t.type === "date") {
    const l = cr(n);
    return typeof l == "function" ? (s) => pt(s) && l(s) : null;
  }
  const o = $o(n);
  return o ? (l) => o(ce(l, t)) : null;
}
function So(t, n, o, l = t) {
  const s = [];
  for (const y of t) {
    const f = n[y.key], w = f === void 0 ? null : No(y, f);
    w && s.push((x) => w(x[y.key]));
  }
  const m = Qe(o).split(/\s+/).filter(Boolean);
  return m.length && s.push((y) => {
    const f = Qe(l.map((w) => ce(y[w.key], w)).join(" "));
    return m.every((w) => f.includes(w));
  }), s.length ? (y) => s.every((f) => f(y)) : null;
}
function Mo(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, l) => [o, l]));
    return (o, l) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(l)) ?? 1 / 0) || Hn.compare(String(o), String(l));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Hn.compare(String(n), String(o));
}
function Gn(t, n, o) {
  const l = n.flatMap(({ key: s, dir: m }) => {
    const y = o.find((f) => f.key === s);
    return y ? [{ key: s, sign: m === "desc" ? -1 : 1, compare: Mo(y) }] : [];
  });
  return [...t].sort((s, m) => {
    for (const { key: y, sign: f, compare: w } of l) {
      const x = s[y], v = m[y], E = nt(x), b = nt(v);
      if (E || b) {
        if (E !== b) return E ? 1 : -1;
        continue;
      }
      const F = w(x, v);
      if (F) return F * f;
    }
    return 0;
  });
}
function dr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function en(t, n, o) {
  if (o === "none") return null;
  const l = t.map((y) => y[n.key]);
  if (o === "count") return l.filter((y) => !nt(y)).length;
  const s = l.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!s.length) return null;
  if (o === "min") return s.reduce((y, f) => Math.min(y, f));
  if (o === "max") return s.reduce((y, f) => Math.max(y, f));
  const m = s.reduce((y, f) => y + f, 0);
  return o === "average" ? m / s.length : m;
}
function ur(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function Wn(t) {
  return t.map((n) => n.map((o) => ur(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function Do(t) {
  const n = t.replace(/\r\n?/g, `
`).replace(/\n$/, ""), o = [];
  let l = [], s = 0;
  for (; ; ) {
    let m = "";
    if (n[s] === '"')
      for (s++; s < n.length; ) {
        if (n[s] === '"') {
          if (n[s + 1] !== '"') {
            s++;
            break;
          }
          s++;
        }
        m += n[s++];
      }
    for (; s < n.length && n[s] !== "	" && n[s] !== `
`; ) m += n[s++];
    if (l.push(m), n[s] === "	") {
      s++;
      continue;
    }
    if (o.push(l), s >= n.length) return o;
    l = [], s++;
  }
}
function To(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Lo(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((s) => `<td>${To(s).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function hr(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += hr(o));
  }), n;
}
function Io(t) {
  if (typeof DOMParser > "u") return null;
  const n = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return n ? Array.from(
    n.rows,
    (o) => Array.from(
      o.cells,
      (l) => hr(l).split(`
`).map((s) => s.trim()).join(`
`)
    )
  ) : null;
}
function Eo(t, n) {
  return `\uFEFF${[
    t.map((l) => l.label),
    ...n.map((l) => t.map((s) => String(l[s.key] ?? "")))
  ].map((l) => l.map((s) => ur(s, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function Fo(t) {
  if (t.length < 2 || !t.every((s) => typeof s == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((s, m) => Math.abs(s - (n + m * o)) <= 1e-9 * Math.max(1, Math.abs(s))) ? (s) => Number((n + s * o).toPrecision(15)) : null;
}
function Ro(t) {
  if (t.length < 2 || !t.every(pt)) return null;
  const n = t.map(rn), o = n.map(([x, v]) => x * 12 + v - 1), l = o[1] - o[0], s = n.every(([, , x]) => x === n[0][2]) ? n[0][2] : 0, m = n.every(([x, v, E]) => E === Tt(x, v)), y = s || (m ? 31 : 0);
  if (y && o.every((x, v) => x === o[0] + v * l))
    return (x) => {
      const v = o[0] + x * l, E = Math.floor(v / 12), b = v - E * 12 + 1;
      return ft(E, b, Math.min(y, Tt(E, b)));
    };
  const f = t.map(lr), w = f[1] - f[0];
  return f.every((x, v) => x === f[0] + v * w) ? (x) => ko(f[0] + x * w) : null;
}
function Yn(t, n, o, l) {
  const s = t.length;
  if (!s || n <= 0) return [];
  const m = (l === "date" ? Ro(t) : Fo(t)) ?? ((f) => t[(f % s + s) % s]), y = o ? s : -n;
  return Array.from({ length: n }, (f, w) => m(y + w));
}
const on = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ht = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", jn = "http://schemas.openxmlformats.org/package/2006/relationships", Ao = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, Po = 25569, Uo = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function Oo(t, n, o = {}) {
  const l = Ko(), s = Bo(t, n, o, l), m = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), f = [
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
      `<workbook xmlns="${on}" xmlns:r="${ht}"><sheets><sheet name="${an(m)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${jn}"><Relationship Id="rId1" Type="${ht}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ht}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", l.xml()],
    ["xl/worksheets/sheet1.xml", s]
  ];
  return Wo(f.map(([w, x]) => ({ name: w, data: y.encode(Ao + x) })));
}
function Bo(t, n, o, l) {
  const s = t.map(dr), m = Math.max(0, s.findIndex((P) => P !== "count")), y = [];
  let f = 1, w = 0;
  const x = (P, L) => {
    w = Math.max(w, L), y.push(`<row r="${f}"${L ? ` outlineLevel="${L}"` : ""}>${P.join("")}</row>`), f++;
  }, v = (P) => t.map((L, O) => O === m ? Mt(Me(O, f), P, l.id("General", !0)) : ""), E = (P, L, O, z) => t.map((H, Y) => {
    const X = s[Y];
    if (X === "none") return Y === m ? Mt(Me(Y, f), P, l.id("General", !0)) : "";
    if (O < L) return "";
    const be = en(z, H, X), he = be !== null && X !== "count" && H.type === "percent" ? be / 100 : be, ze = l.id(X === "count" ? "#,##0" : tn(H), !0), fe = `${Me(Y, L)}:${Me(Y, O)}`;
    return `<c r="${Me(Y, f)}" s="${ze}"><f>SUBTOTAL(${Uo[X]},${fe})</f>${he === null ? "" : `<v>${he}</v>`}</c>`;
  }), b = (P, L) => P.flatMap((O) => {
    if (!Ho(O))
      return x(t.map((Y, X) => zo(Me(X, f), O[Y.key], Y, l)), L), [O];
    x(v(O.label), L);
    const z = f, H = b(O.children, L + 1);
    return x(E(`${O.label} total`, z, f - 1, H), L), H;
  });
  x(t.map((P, L) => Mt(Me(L, 1), P.label, l.id("General", !0))), 0);
  const F = b(n, 0);
  (o.totals ?? !0) && f > 2 && s.some((P) => P !== "none") && x(E("Total", 2, f - 1, F), 0);
  const S = Math.max(0, o.freezeColumns ?? 0), k = `<pane${S ? ` xSplit="${S}"` : ""} ySplit="1" topLeftCell="${Me(S, 2)}" activePane="${S ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, T = t.map((P, L) => {
    const O = Math.round((o.widths?.[L] ?? P.width ?? 140) / 7 * 100) / 100;
    return `<col min="${L + 1}" max="${L + 1}" width="${O}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${on}" xmlns:r="${ht}"><sheetViews><sheetView workbookViewId="0">${k}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${w ? ` outlineLevelRow="${w}"` : ""}/>` + (T.length ? `<cols>${T.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function Ho(t) {
  return Array.isArray(t.children);
}
function zo(t, n, o, l) {
  return nt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? He(o.type) ? qt(t, o.type === "percent" ? n / 100 : n, l.id(tn(o), !1)) : qt(t, n, l.id("General", !1)) : o.type === "date" && pt(n) ? qt(t, lr(n) + Po, l.id(tn(o), !1)) : Mt(t, String(n), 0);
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
  for (let l = t + 1; l > 0; l = Math.floor((l - 1) / 26)) o = String.fromCharCode(65 + (l - 1) % 26) + o;
  return `${o}${n}`;
}
function an(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ko() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (l) => l === "General" ? 0 : 164 + n.indexOf(l);
  return {
    id(l, s) {
      const m = t.findIndex((y) => y.format === l && y.bold === s);
      return m >= 0 ? m : (l !== "General" && !n.includes(l) && n.push(l), t.push({ format: l, bold: s }) - 1);
    },
    xml() {
      const l = n.map((m) => `<numFmt numFmtId="${o(m)}" formatCode="${an(m)}"/>`), s = t.map(
        (m) => `<xf numFmtId="${o(m.format)}" fontId="${m.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${on}">` + (l.length ? `<numFmts count="${l.length}">${l.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${s.length}">${s.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const Vo = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let l = 0; l < 8; l++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function Go(t) {
  let n = 4294967295;
  for (const o of t) n = Vo[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function Xt(t, n = new Uint8Array()) {
  const o = t.reduce((y, [f]) => y + f, 0), l = new Uint8Array(o + n.length), s = new DataView(l.buffer);
  let m = 0;
  for (const [y, f] of t)
    y === 2 ? s.setUint16(m, f, !0) : s.setUint32(m, f, !0), m += y;
  return l.set(n, o), l;
}
function Wo(t) {
  const n = new TextEncoder(), o = [], l = [];
  let s = 0;
  for (const v of t) {
    const E = n.encode(v.name), b = Go(v.data), F = v.data.length, S = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, b], [4, F], [4, F], [2, E.length], [2, 0]], k = Xt([[4, 67324752], ...S], E);
    l.push(Xt([[4, 33639248], [2, 20], ...S, [2, 0], [2, 0], [2, 0], [4, 0], [4, s]], E)), o.push(k, v.data), s += k.length + F;
  }
  const m = l.reduce((v, E) => v + E.length, 0), y = Xt([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, m], [4, s], [2, 0]]), f = [...o, ...l, y], w = new Uint8Array(f.reduce((v, E) => v + E.length, 0));
  let x = 0;
  for (const v of f)
    w.set(v, x), x += v.length;
  return w;
}
const Yo = {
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
function K({ name: t, size: n = 16, strokeWidth: o = 1.75, ...l }) {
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
      ...l,
      children: Yo[t].map(([s, m], y) => /* @__PURE__ */ u(s, { ...m }, y))
    }
  );
}
const jo = "_root_1uxxl_1", qo = "_popover_1uxxl_20", Xo = "_toolbar_1uxxl_46", Zo = "_toolbarRow_1uxxl_56", Jo = "_search_1uxxl_65", Qo = "_rowCount_1uxxl_110", ea = "_toolSpacer_1uxxl_119", ta = "_toolGroup_1uxxl_124", na = "_toolIcon_1uxxl_132", ra = "_toolButton_1uxxl_133", oa = "_bulkCount_1uxxl_193", aa = "_toolLabel_1uxxl_209", la = "_scroller_1uxxl_222", sa = "_grid_1uxxl_230", ia = "_head_1uxxl_236", ca = "_headRow_1uxxl_243", da = "_filterRow_1uxxl_244", ua = "_gutterHead_1uxxl_253", ha = "_headCell_1uxxl_265", fa = "_sortButton_1uxxl_279", pa = "_headLabel_1uxxl_315", ma = "_sortIcon_1uxxl_321", ya = "_sortPriority_1uxxl_343", ga = "_headMenuButton_1uxxl_367", xa = "_resizer_1uxxl_409", ba = "_cell_1uxxl_447", wa = "_totalCell_1uxxl_448", va = "_filterCell_1uxxl_449", ka = "_body_1uxxl_485", _a = "_row_1uxxl_110", Ca = "_gutter_1uxxl_253", $a = "_rowNumber_1uxxl_524", Na = "_checkbox_1uxxl_536", Sa = "_checkboxMark_1uxxl_585", Ma = "_value_1uxxl_656", Da = "_groupToggle_1uxxl_690", Ta = "_groupLabel_1uxxl_712", La = "_groupCount_1uxxl_717", Ia = "_rectLayer_1uxxl_724", Ea = "_selection_1uxxl_735", Fa = "_activeCell_1uxxl_736", Ra = "_fillPreview_1uxxl_737", Aa = "_fillHandle_1uxxl_768", Pa = "_editor_1uxxl_796", Ua = "_options_1uxxl_843", Oa = "_option_1uxxl_843", Ba = "_foot_1uxxl_877", Ha = "_totalsRow_1uxxl_883", za = "_totalLabel_1uxxl_908", Ka = "_totalValue_1uxxl_915", Va = "_filterInput_1uxxl_941", Ga = "_filterSelect_1uxxl_942", Wa = "_filterSelectText_1uxxl_1001", Ya = "_empty_1uxxl_1012", ja = "_emptyButton_1uxxl_1023", qa = "_skeleton_1uxxl_1039", Xa = "_statusBar_1uxxl_1054", Za = "_address_1uxxl_1069", Ja = "_stats_1uxxl_1075", Qa = "_stat_1uxxl_1054", el = "_statLabel_1uxxl_1088", tl = "_statValue_1uxxl_1092", nl = "_status_1uxxl_1054", rl = "_statusText_1uxxl_1104", ol = "_statusAction_1uxxl_1112", al = "_srOnly_1uxxl_1127", ll = "_counter_1uxxl_1138", sl = "_digit_1uxxl_1142", il = "_digitSizer_1uxxl_1148", cl = "_glyph_1uxxl_1152", dl = "_menuItem_1uxxl_1199", ul = "_menuSeparator_1uxxl_1236", hl = "_menuScroll_1uxxl_1242", fl = "_menuCheck_1uxxl_1247", pl = "_menuText_1uxxl_1272", ml = "_menuMeta_1uxxl_1280", yl = "_menuFooter_1uxxl_1287", gl = "_menuLink_1uxxl_1295", xl = "_datePopover_1uxxl_1318", bl = "_calendar_1uxxl_1323", wl = "_calendarHeader_1uxxl_1327", vl = "_calendarTitle_1uxxl_1336", kl = "_calendarNav_1uxxl_1345", _l = "_calendarToday_1uxxl_1352", Cl = "_calendarNavButton_1uxxl_1353", $l = "_calendarWeekdays_1uxxl_1378", Nl = "_calendarWeek_1uxxl_1378", Sl = "_calendarGrid_1uxxl_1398", Ml = "_calendarDay_1uxxl_1403", Dl = "_calendarDayNumber_1uxxl_1424", h = {
  root: jo,
  popover: qo,
  toolbar: Xo,
  toolbarRow: Zo,
  search: Jo,
  rowCount: Qo,
  toolSpacer: ea,
  toolGroup: ta,
  toolIcon: na,
  toolButton: ra,
  bulkCount: oa,
  toolLabel: aa,
  scroller: la,
  grid: sa,
  head: ia,
  headRow: ca,
  filterRow: da,
  gutterHead: ua,
  headCell: ha,
  sortButton: fa,
  headLabel: pa,
  sortIcon: ma,
  sortPriority: ya,
  headMenuButton: ga,
  resizer: xa,
  cell: ba,
  totalCell: wa,
  filterCell: va,
  body: ka,
  row: _a,
  gutter: Ca,
  rowNumber: $a,
  checkbox: Na,
  checkboxMark: Sa,
  value: Ma,
  groupToggle: Da,
  groupLabel: Ta,
  groupCount: La,
  rectLayer: Ia,
  selection: Ea,
  activeCell: Fa,
  fillPreview: Ra,
  fillHandle: Aa,
  editor: Pa,
  options: Ua,
  option: Oa,
  foot: Ba,
  totalsRow: Ha,
  totalLabel: za,
  totalValue: Ka,
  filterInput: Va,
  filterSelect: Ga,
  filterSelectText: Wa,
  empty: Ya,
  emptyButton: ja,
  skeleton: qa,
  statusBar: Xa,
  address: Za,
  stats: Ja,
  stat: Qa,
  statLabel: el,
  statValue: tl,
  status: nl,
  statusText: rl,
  statusAction: ol,
  srOnly: al,
  counter: ll,
  digit: sl,
  digitSizer: il,
  glyph: cl,
  menuItem: dl,
  menuSeparator: ul,
  menuScroll: hl,
  menuCheck: fl,
  menuText: pl,
  menuMeta: ml,
  menuFooter: yl,
  menuLink: gl,
  datePopover: xl,
  calendar: bl,
  calendarHeader: wl,
  calendarTitle: vl,
  calendarNav: kl,
  calendarToday: _l,
  calendarNavButton: Cl,
  calendarWeekdays: $l,
  calendarWeek: Nl,
  calendarGrid: Sl,
  calendarDay: Ml,
  calendarDayNumber: Dl
}, Lt = "cubic-bezier(0.22, 1, 0.36, 1)", Tl = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const l = o / 36 * 0.44 * 2, s = o === 36 ? 1 : 1 - (1 + t * l) * Math.exp(-t * l);
    n.push(`${s.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function ut({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ R("span", { className: h.counter, children: [
    /* @__PURE__ */ u("span", { className: h.srOnly, children: t }),
    /* @__PURE__ */ u("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, l) => /\d/.test(o) ? /* @__PURE__ */ R("span", { className: h.digit, children: [
        /* @__PURE__ */ u("span", { className: h.digitSizer, children: "0" }),
        Ll.map((s, m) => /* @__PURE__ */ u("span", { className: h.glyph, "data-on": m === Number(o) || void 0, style: { transform: m === Number(o) ? "none" : `translateY(${(m - Number(o)) * 100}%)` }, children: s }, s))
      ] }, n.length - l) : /* @__PURE__ */ u("span", { children: o }, n.length - l)
    ) })
  ] });
}
const Ll = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function qn({ swapKey: t, reduced: n, className: o, children: l }) {
  return /* @__PURE__ */ u(
    go,
    {
      swapKey: t,
      reduced: !1,
      bare: !0,
      as: "div",
      itemClassName: o,
      onEnter: (s) => s.animate(
        n ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: n ? 120 : 240, easing: Lt }
      ),
      onExit: (s) => s.animate(
        n ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: n ? 100 : 180, easing: Lt, fill: "forwards" }
      ),
      children: l
    }
  );
}
function ln({
  anchor: t,
  onClose: n,
  align: o = "start",
  role: l,
  label: s,
  id: m,
  className: y,
  focusFirst: f = !0,
  offset: w = 4,
  children: x,
  onKeyDown: v
}) {
  const E = fo(), b = G(null), [F, S] = J(null), k = G(n);
  return k.current = n, Be(() => {
    const T = () => {
      const P = b.current;
      if (!P) return;
      const L = t.getBoundingClientRect(), O = P.offsetWidth, z = P.offsetHeight;
      let H = o === "end" ? L.right - O : L.left;
      H = Math.max(8, Math.min(H, innerWidth - O - 8));
      let Y = L.bottom + w, X = !0;
      Y + z > innerHeight - 8 && L.top - w - z > 8 && (Y = L.top - w - z, X = !1), S({ left: H, top: Y, origin: `${o === "end" ? "right" : "left"} ${X ? "top" : "bottom"}` });
    };
    return T(), addEventListener("resize", T), addEventListener("scroll", T, !0), () => {
      removeEventListener("resize", T), removeEventListener("scroll", T, !0);
    };
  }, [t, o, w]), tt(() => {
    f === "container" ? b.current?.focus({ preventScroll: !0 }) : f && (b.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? b.current)?.focus({ preventScroll: !0 });
  }, [t, f]), mo(!0, b, (T) => k.current(T ? "escape" : "outside"), t), yo(
    /* @__PURE__ */ u(
      "div",
      {
        ...E,
        ref: b,
        id: m,
        role: l,
        "aria-label": s,
        tabIndex: -1,
        className: `${h.popover} ${y ?? ""}`,
        "data-state": "open",
        style: { ...E.style, left: F?.left ?? 0, top: F?.top ?? 0, transformOrigin: F?.origin, opacity: F ? void 0 : 0 },
        onKeyDown: (T) => {
          et(T) || (v?.(T), !T.defaultPrevented && (T.key === "Escape" ? (T.preventDefault(), T.stopPropagation(), k.current("escape")) : T.key === "Tab" && (T.preventDefault(), k.current("tab"))));
        },
        children: x
      }
    ),
    document.body
  );
}
const Il = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function $t({
  anchor: t,
  onClose: n,
  label: o,
  entries: l,
  align: s = "end",
  id: m,
  offset: y,
  byPointer: f = !1
}) {
  const w = po(!0), x = (b) => {
    const F = [...b.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], S = F.indexOf(document.activeElement), k = (T) => {
      b.preventDefault(), F[Math.max(0, Math.min(F.length - 1, T))]?.focus();
    };
    if (b.key === "ArrowDown") k(S + 1);
    else if (b.key === "ArrowUp") k(S < 0 ? F.length - 1 : S - 1);
    else if (b.key === "Home") k(0);
    else if (b.key === "End") k(F.length - 1);
    else if (b.key !== " " && so(b.nativeEvent)) {
      const T = w(b.key, F.map(io), S);
      T >= 0 && k(T);
    }
  }, v = l.some((b) => b.kind === "checkbox"), E = l.map((b, F) => {
    if (b.kind === "separator") return /* @__PURE__ */ u("div", { role: "separator", "aria-orientation": "horizontal", className: h.menuSeparator }, F);
    const S = () => {
      b.disabled || (b.onSelect(), b.keepOpen || n("select"));
    };
    return /* @__PURE__ */ R(
      "div",
      {
        role: Il[b.kind],
        "aria-checked": b.kind === "item" ? void 0 : !!b.checked,
        "aria-disabled": b.disabled || void 0,
        "data-state": b.kind === "item" ? void 0 : b.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: h.menuItem,
        onClick: S,
        onKeyDown: (k) => {
          (k.key === "Enter" || k.key === " ") && (k.preventDefault(), S());
        },
        onPointerMove: (k) => k.currentTarget.focus({ preventScroll: !0 }),
        children: [
          b.kind === "checkbox" ? /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": b.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }) : b.icon && /* @__PURE__ */ u(K, { name: b.icon }),
          /* @__PURE__ */ u("span", { className: h.menuText, children: b.label }),
          b.trailing && /* @__PURE__ */ u(K, { name: b.trailing, size: 14, style: { color: "var(--pui-text-muted)" } }),
          b.kind === "radio" && b.checked ? /* @__PURE__ */ u("span", { className: h.menuMeta, "data-state": "checked", children: /* @__PURE__ */ u(K, { name: "check", size: 16 }) }) : b.meta && /* @__PURE__ */ u("span", { className: h.menuMeta, children: b.meta })
        ]
      },
      F
    );
  });
  return /* @__PURE__ */ u(ln, { anchor: t, onClose: n, align: s, role: "menu", label: o, id: m, onKeyDown: x, offset: y, focusFirst: f ? "container" : !0, children: v ? /* @__PURE__ */ R(Oe, { children: [
    /* @__PURE__ */ u("div", { className: h.menuScroll, children: E.filter((b, F) => l[F].kind === "checkbox") }),
    E.filter((b, F) => l[F].kind !== "checkbox")
  ] }) : E });
}
const Xn = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), Zn = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), El = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ge = 864e5, xe = (t) => new Date(t).toISOString().slice(0, 10), Dt = (t) => Date.parse(`${t}T00:00:00Z`), Jn = () => {
  const t = /* @__PURE__ */ new Date();
  return xe(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Nt = (t, n) => {
  const o = new Date(Dt(t)), l = o.getUTCDate(), s = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), m = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return xe(s + (Math.min(l, m) - 1) * ge);
};
function Fl({ value: t, label: n, onPick: o, onCancel: l }) {
  const [s, m] = J(t ?? Jn()), y = G(null), f = G(`dg-cal-${Math.random().toString(36).slice(2)}`).current, w = new Date(Dt(s)), x = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), 1), v = x - new Date(x).getUTCDay() * ge, E = Jn(), b = w.getUTCMonth();
  tt(() => {
    y.current?.querySelector(`[data-date="${s}"]`)?.focus({ preventScroll: !0 });
  }, [s]);
  const F = (S) => {
    const k = Dt(s), T = new Date(k).getUTCDay(), P = {
      ArrowLeft: () => xe(k - ge),
      ArrowRight: () => xe(k + ge),
      ArrowUp: () => xe(k - 7 * ge),
      ArrowDown: () => xe(k + 7 * ge),
      Home: () => xe(k - T * ge),
      End: () => xe(k + (6 - T) * ge),
      PageUp: () => Nt(s, S.shiftKey ? -12 : -1),
      PageDown: () => Nt(s, S.shiftKey ? 12 : 1)
    };
    P[S.key] ? (S.preventDefault(), m(P[S.key]())) : S.key === "Enter" || S.key === " " ? (S.preventDefault(), o(s)) : S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), l());
  };
  return /* @__PURE__ */ R("section", { className: h.calendar, "aria-labelledby": f, children: [
    /* @__PURE__ */ R("div", { className: h.calendarHeader, children: [
      /* @__PURE__ */ u("h2", { id: f, className: h.calendarTitle, "aria-live": "polite", children: Xn.format(x) }),
      /* @__PURE__ */ R("div", { className: h.calendarNav, children: [
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarToday, "aria-label": `Today, ${Zn.format(Dt(E))}`, onClick: () => m(E), children: "Today" }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Previous month", onClick: () => m(Nt(s, -1)), children: /* @__PURE__ */ u(K, { name: "chevron-left" }) }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Next month", onClick: () => m(Nt(s, 1)), children: /* @__PURE__ */ u(K, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: h.calendarWeekdays, "aria-hidden": !0, children: El.map((S) => /* @__PURE__ */ u("span", { children: S }, S)) }),
    /* @__PURE__ */ u("div", { ref: y, role: "grid", className: h.calendarGrid, "aria-label": `${n}, ${Xn.format(x)}`, onKeyDown: F, children: [0, 1, 2, 3, 4, 5].map((S) => /* @__PURE__ */ u("div", { role: "row", className: h.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((k) => {
      const T = v + (S * 7 + k) * ge, P = xe(T);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": P,
          "aria-label": Zn.format(T),
          "aria-selected": P === t,
          tabIndex: P === s ? 0 : -1,
          "data-outside": new Date(T).getUTCMonth() !== b || void 0,
          "data-today": P === E || void 0,
          className: h.calendarDay,
          onClick: () => o(P),
          children: /* @__PURE__ */ u("span", { className: h.calendarDayNumber, children: new Date(T).getUTCDate() })
        },
        k
      );
    }) }, S)) })
  ] });
}
const Rl = { compact: 32, standard: 40, comfortable: 48 }, Al = 40, Pl = 6, Ul = 560, Ol = 100, Bl = [], Hl = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), Ue = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), ie = (t, n, o) => Math.max(n, Math.min(o, t)), Z = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, Zt = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, zl = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", Jt = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function Qt(t) {
  return t.aggregate ?? dr(t);
}
function nn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const l = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return ce(o === "average" ? Math.round(t * 10 ** (l ?? 0)) / 10 ** (l ?? 0) : t, { ...n, decimals: l });
}
function Kl(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return nn(t, n, o);
  const l = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${l}`;
}
function Qn(t, n, o) {
  const l = URL.createObjectURL(new Blob([n], { type: o })), s = document.createElement("a");
  s.href = l, s.download = t, document.body.append(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
}
const De = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class Vl {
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
  aim(n, o, l) {
    const s = (y, f) => {
      y[0].target = f.x, y[1].target = f.y, y[2].target = f.w, y[3].target = f.h;
    };
    n && s(this.sel, n), o && s(this.act, o);
    const m = n && n.pinned !== this.selPinned || o && o.pinned !== this.actPinned;
    if (this.selPinned = n?.pinned ?? !1, this.actPinned = o?.pinned ?? !1, l || this.reduced || !this.started || m) {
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
    const l = [...this.sel, ...this.act];
    for (; o > 0; ) {
      const m = Math.min(o, 0.004166666666666667);
      for (const y of l) y.step(m);
      o -= m;
    }
    const s = l.some((m) => !m.resting);
    if (!s) for (const m of l) m.snap();
    this.render(), s && (this.raf = requestAnimationFrame(this.frame));
  };
  render() {
    this.write(this.el.selLayer, this.el.sel, this.sel, this.selPinned), this.write(this.el.actLayer, this.el.act, this.act, this.actPinned);
  }
  write(n, o, l, s) {
    if (!o || !n) return;
    const [m, y, f, w] = l.map((E) => Math.round(E.x * 1e3) / 1e3);
    s ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${f}px`, o.style.height = `${w}px`, o.style.transform = `translateX(${m}px) translateY(${y}px)`;
    const x = this.pinRight + this.scrollLeft - m, v = s || x <= 0 ? -8 : x;
    o.style.clipPath = v === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${v}px)`;
  }
}
const Gl = 40, er = "\0loading:";
function Wl(t, n, o, l) {
  const s = JSON.stringify([n, o, l]), [m, y] = J({ key: s, rowCount: null, blocks: /* @__PURE__ */ new Map() }), f = G(/* @__PURE__ */ new Map()), w = m.key === s ? m : { key: s, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  tt(() => {
    const v = f.current;
    return () => {
      for (const E of v.values()) E.abort();
      v.clear();
    };
  }, [s, t]);
  const x = Te((v, E) => {
    if (!t) return;
    const b = t.blockSize ?? 100, F = w.rowCount === null ? 0 : Math.max(0, Math.ceil(w.rowCount / b) - 1), S = ie(Math.floor(v / b), 0, F), k = ie(Math.floor(Math.max(v, E - 1) / b), 0, F);
    for (let T = S; T <= k; T++) {
      if (w.blocks.has(T) || f.current.has(T)) continue;
      const P = new AbortController();
      f.current.set(T, P), t.getRows({ start: T * b, end: (T + 1) * b, sort: n, filters: o, search: l, signal: P.signal }).then((L) => {
        P.signal.aborted || (f.current.delete(T), y((O) => {
          const z = O.key === s ? O : { blocks: /* @__PURE__ */ new Map() }, H = new Map(z.blocks);
          for (H.set(T, L.rows); H.size > Gl; ) {
            const Y = [...H.keys()].sort((X, be) => Math.abs(be - T) - Math.abs(X - T))[0];
            H.delete(Y);
          }
          return { key: s, rowCount: L.rowCount, blocks: H, totals: L.totals ?? z.totals };
        }));
      }).catch(() => f.current.delete(T));
    }
  }, [t, s, w.rowCount, w.blocks]);
  return { remote: w, loadRange: x };
}
const Yl = co(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const f = n.item;
    return /* @__PURE__ */ R("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": f.level + 1, "aria-expanded": f.expanded, className: h.row, "data-group-row": "", "data-key": f.path, style: o, children: [
      n.gutter && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter }),
      n.groupCells
    ] });
  }
  const { r: l } = n.item, s = n.row, m = n.gutter ? 2 : 1, y = s ? String(s[n.cols[0]?.key] ?? s.id) : "";
  return /* @__PURE__ */ R(
    "div",
    {
      role: "row",
      "aria-rowindex": n.ariaRow,
      "aria-selected": n.gutter ? n.checked : void 0,
      "aria-level": n.grouped ? n.item.level + 1 : void 0,
      "aria-busy": s ? void 0 : !0,
      className: h.row,
      "data-id": n.item.id,
      "data-editing": n.editC >= 0 || void 0,
      style: o,
      children: [
        n.gutter && /* @__PURE__ */ R("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter, "data-in-range": n.rangeC0 >= 0 || void 0, children: [
          n.rowNumbers && /* @__PURE__ */ u("span", { className: h.rowNumber, "aria-hidden": !0, children: l + 1 }),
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
              "data-check": l,
              children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        n.cols.map((f) => {
          const w = n.editC === f.index;
          return /* @__PURE__ */ u(
            "div",
            {
              id: `${n.baseId}-${l}-${f.index}`,
              role: "gridcell",
              "aria-colindex": f.index + m,
              "aria-selected": n.rangeC0 >= 0 && f.index >= n.rangeC0 && f.index <= n.rangeC1,
              "aria-readonly": f.editable ? void 0 : !0,
              className: h.cell,
              "data-pinned": f.pinned || void 0,
              "data-pin-edge": f.pinEdge || void 0,
              "data-num": f.num || void 0,
              "data-editing": w || void 0,
              "data-r": l,
              "data-c": f.index,
              style: { width: f.w, left: f.pinned ? f.x : void 0 },
              children: w ? n.editor : s ? /* @__PURE__ */ u("span", { className: h.value, children: ce(s[f.key], f.col) }) : /* @__PURE__ */ u("span", { className: h.skeleton })
            },
            f.key
          );
        })
      ]
    }
  );
});
function jl({ id: t, label: n, options: o, active: l, onHighlight: s, onSelect: m }) {
  const y = G(null), { listStyle: f, mapOptions: w } = oo(y, o.length, l);
  return /* @__PURE__ */ u("div", { ref: y, id: t, role: "listbox", "aria-label": n, className: h.options, children: /* @__PURE__ */ u("div", { style: f, children: w(o, (x, v, E) => /* @__PURE__ */ u(
    "div",
    {
      id: `${t}-${v}`,
      role: "option",
      "aria-selected": v === l,
      "aria-posinset": v + 1,
      "aria-setsize": o.length,
      className: h.option,
      style: E,
      "data-active": v === l || void 0,
      onPointerDown: (b) => {
        b.preventDefault(), b.stopPropagation(), m(x);
      },
      onPointerMove: () => v !== l && s(v),
      children: x
    },
    x
  )) }) });
}
function ps(t) {
  const {
    columns: n,
    label: o,
    maxHeight: l = 400,
    rowSelection: s = !0,
    rowNumbers: m = !0,
    selectionStats: y = !0,
    toolbar: f = !0,
    totals: w = !0,
    exportFormats: x = ["csv"],
    bulkActions: v,
    canDeleteRows: E = !0,
    exportFileName: b,
    loading: F = !1,
    emptyMessage: S = "No rows yet",
    dataSource: k
  } = t, T = uo().replace(/:/g, ""), P = ho(), L = !!k, [O, z] = Se(t.rows, () => t.defaultRows ?? Bl, t.onRowsChange), [H, Y] = Se(t.sort, () => t.defaultSort ?? [], t.onSortChange), [X, be] = Se(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [he, ze] = Se(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [fe, It] = Se(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [rt, sn] = Se(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [mt, fr] = Se(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [cn, pr] = Se(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [yt, Et] = J(""), [Le, dn] = J(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [Ft, un] = J({}), [ot, hn] = J(() => /* @__PURE__ */ new Set()), [gt, Rt] = J(() => Ue(0, 0)), [B, te] = J(null), [V, fn] = J(null), [Ke, pn] = J(null), [mr, yr] = J(""), [xt, mn] = J(null), [we, gr] = J({ height: 400, width: 0 }), W = Rl[mt], ve = s ? m ? 48 : 40 : 0, ee = se(() => new Set(he), [he]), xr = se(() => new Map(O.map((e) => [e.id, e])), [O]), Ie = G(O);
  Ie.current = O;
  const I = se(() => {
    const e = new Set(fe), r = new Set(rt), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], d = i.map(($) => Ft[$.key] ?? $.width ?? 140), c = i.filter(($) => r.has($.key)).length, p = d.slice(0, c).reduce(($, D) => $ + D, 0), _ = we.width ? we.width * 0.55 - ve : 1 / 0, g = p > _ && _ > 0 ? _ / p : 1, N = d.map(($, D) => D < c ? Math.max(i[D].minWidth ?? 72, Math.floor($ * g)) : $), C = N.reduce(($, D) => $ + D, 0) + ve;
    we.width > C && N.length && (N[N.length - 1] += we.width - C);
    let M = ve;
    return i.map(($, D) => {
      const Q = $.type ?? "text", ue = {
        col: $,
        key: $.key,
        index: D,
        x: M,
        w: N[D],
        pinned: D < c,
        pinEdge: D === c - 1,
        num: He(Q),
        editable: $.editable !== !1 && !L,
        options: Q === "select" ? $.options : void 0
      };
      return M += N[D], ue;
    });
  }, [n, fe, rt, Ft, ve, we.width, L]), Ee = G(I);
  Ee.current = I;
  const Fe = I.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ve), br = I.length ? I[I.length - 1].x + I[I.length - 1].w : ve, Ve = Te(
    (e) => {
      if (e.col.options) return e.col.options;
      const r = /* @__PURE__ */ new Set();
      for (const a of O) {
        const i = a[e.key];
        if (i != null && i !== "" && r.add(String(i)), r.size >= 200) break;
      }
      return [...r];
    },
    [O]
  ), At = Bn(X), Pt = Bn(yt), wr = se(() => O.map((e) => e.id).join(""), [O]), { remote: pe, loadRange: yn } = Wl(k, H, At, Pt), gn = se(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of pe.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [pe.blocks]), q = k ? gn : xr, vr = I.map((e) => e.key).join(""), xn = se(() => {
    if (k) return [];
    const e = Ie.current, r = Ee.current.map((c) => c.col), a = So(n, At, Pt, r), i = a ? e.filter(a) : e;
    return (H.length ? Gn(i, H, n) : i).map((c) => c.id);
  }, [n, At, Pt, H, vr, wr, k]), me = se(() => cn.filter((e) => n.some((r) => r.key === e)), [cn, n]), U = se(() => {
    if (k) {
      const c = k.blockSize ?? 100, p = pe.rowCount ?? c, _ = Array.from({ length: p }, (g, N) => pe.blocks.get(Math.floor(N / c))?.[N % c]?.id ?? `${er}${N}`);
      return { items: _.map((g, N) => ({ kind: "row", id: g, r: N, level: 0 })), ids: _, itemOf: _.map((g, N) => N), filteredIds: _ };
    }
    const e = xn.filter((c) => q.has(c));
    if (!me.length || L)
      return { items: e.map((c, p) => ({ kind: "row", id: c, r: p, level: 0 })), ids: e, itemOf: e.map((c, p) => p), filteredIds: e };
    const r = [], a = [], i = [], d = (c, p, _) => {
      const g = me[p], N = n.find((D) => D.key === g), C = /* @__PURE__ */ new Map();
      for (const D of c) {
        const Q = q.get(D)[g] ?? null, ue = Q === null || Q === "" ? "" : String(Q);
        let Je = C.get(ue);
        Je || C.set(ue, Je = { value: Q, ids: [] }), Je.ids.push(D);
      }
      const M = H.find((D) => D.key === g)?.dir ?? "asc", $ = Gn(
        [...C.values()].map((D, Q) => ({ id: String(Q), [g]: D.value })),
        [{ key: g, dir: M }],
        n
      ).map((D) => [...C.values()][Number(D.id)]);
      for (const D of $) {
        const Q = `${_}${g}=${D.value ?? ""}`, ue = !ot.has(Q);
        if (r.push({ kind: "group", path: Q, key: g, value: D.value, label: D.value === null || D.value === "" ? "(Empty)" : ce(D.value, N), level: p, ids: D.ids, expanded: ue }), !!ue)
          if (p + 1 < me.length) d(D.ids, p + 1, Q);
          else
            for (const Je of D.ids)
              i.push(r.length), r.push({ kind: "row", id: Je, r: a.length, level: p + 1 }), a.push(Je);
      }
    };
    return d(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [xn, q, me, ot, n, H, L, k, pe]), ke = G(U);
  ke.current = U;
  const Ge = U.ids.length, Re = I.length, kr = !k && U.filteredIds.length !== O.length, Ae = se(() => {
    const e = (r) => ({ r: ie(r.r, 0, Math.max(0, Ge - 1)), c: ie(r.c, 0, Math.max(0, Re - 1)) });
    return { anchor: e(gt.anchor), focus: e(gt.focus), active: e(gt.active) };
  }, [gt, Ge, Re]), A = Hl(Ae), ne = Ae.active, re = Ge === 0 || Re === 0, Ut = G(null), _e = G(null), We = G(null), at = G(null), oe = G(null);
  oe.current || (oe.current = new Vl()), oe.current.reduced = P;
  const bn = G(null), ae = G({ sel: Ae, edit: B, view: U, cols: I, rows: O, checked: ee, range: A });
  ae.current = { sel: Ae, edit: B, view: U, cols: I, rows: O, checked: ee, range: A };
  const lt = G([]), Ot = G(null), st = Al + (Le ? 40 : 0), bt = w ? 40 : 0, { indices: _r, start: wn, end: vn, virtual: Cr } = ro(
    _e,
    {
      count: F ? 0 : U.items.length,
      height: W,
      overscan: Pl,
      active: U.itemOf[ne.r],
      editing: B ? U.itemOf[B.r] : void 0
    }
  ), $r = Cr?.size() ?? 0;
  tt(() => {
    yn(wn, vn);
  }, [yn, wn, vn]);
  const Nr = G(0), j = Te((e, r = !1, a) => {
    yr(e), r && pn({ text: e, key: ++Nr.current, action: a });
  }, []);
  Be(() => {
    const e = _e.current;
    if (!e) return;
    const r = () => {
      const { clientHeight: c, clientWidth: p } = e;
      gr((_) => _.height === c && _.width === p ? _ : { height: c, width: p });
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
  const wt = Te(
    (e) => {
      const r = ke.current, a = Ee.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], d = a[e.c1], c = r.itemOf[e.r0] * W, p = (r.itemOf[e.r1] + 1) * W;
      return { x: i.x, y: c, w: d.x + d.w - i.x, h: p - c, pinned: i.pinned };
    },
    [W]
  ), Bt = `${I.map((e) => `${e.key}:${e.w}`).join(",")}|${W}|${U.items.length}|${Le}`, kn = G(Bt);
  Be(() => {
    const e = oe.current;
    e.pinRight = Fe, e.scrollLeft = _e.current?.scrollLeft ?? 0;
    const r = kn.current !== Bt;
    kn.current = Bt, e.aim(wt(A), wt({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), tt(() => () => oe.current.stop(), []), Be(() => {
    const e = bn.current;
    if (!e) return;
    const r = xt ? wt(xt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [xt, wt]), Be(() => {
    if (!lt.current.length) return;
    const e = lt.current;
    lt.current = [];
    const r = ke.current, a = new Map(r.ids.map((i, d) => [i, d]));
    for (const { id: i, key: d } of e) {
      const c = a.get(i), p = Ee.current.find((_) => _.key === d);
      c === void 0 || !p || document.getElementById(`${T}-${c}-${p.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: P ? 400 : 900, easing: Lt, pseudoElement: "::before" });
    }
  }), Be(() => {
    const e = Ot.current;
    if (!e || (Ot.current = null, P)) return;
    const r = We.current?.querySelector(`.${h.body}`);
    if (!r) return;
    const a = ke.current, i = new Map(a.items.map((d, c) => [d.kind === "row" ? d.id : d.path, c]));
    for (const d of r.querySelectorAll("[data-id], [data-key]")) {
      const c = d.dataset.id ?? d.dataset.key, p = i.get(c);
      if (p === void 0) continue;
      const _ = e.get(c), g = p * W;
      _ === void 0 ? d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Lt }) : _ !== g && d.animate([{ transform: `translateY(${_}px)` }, { transform: `translateY(${g}px)` }], { duration: 700, easing: Tl });
    }
  }, [U, W, P]);
  const Sr = () => {
    if (!We.current?.querySelector(`.${h.body}`)) return;
    const r = /* @__PURE__ */ new Map(), a = ke.current.items, i = _e.current?.scrollTop ?? 0, d = Math.min(a.length - 1, Math.floor((i + we.height + 400) / W));
    for (let c = Math.max(0, Math.ceil((i - 400) / W)); c <= d; c++) {
      const p = a[c];
      r.set(p.kind === "row" ? p.id : p.path, c * W);
    }
    Ot.current = r;
  }, [Ce] = J(() => lo(null, { limit: Ol })), [, _n] = J(0), Ht = Te(
    (e, r, a, i) => {
      const d = Ie.current;
      Ie.current = e, z(e), Ce.record({ before: d, after: e, cells: r, label: a }), _n((c) => c + 1), i && lt.current.push(...r);
    },
    [Ce, z]
  ), it = Te(
    (e) => {
      const r = Ce.current, a = e ? Ce.redo() : Ce.undo(), i = a === void 0 ? null : e ? a : r;
      if (!i) {
        j(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const d = e ? i.after : i.before;
      Ie.current = d, z(d), _n((c) => c + 1), lt.current.push(...i.cells), j(e ? "Redone" : "Undone", !0);
    },
    [Ce, z, j]
  ), vt = (e, r, a) => {
    const i = ke.current, d = Ee.current, c = /* @__PURE__ */ new Map(), p = [];
    for (const g of e) {
      const N = d[g.c], C = i.ids[g.r];
      if (!N || !C || !N.editable) continue;
      const M = q.get(C);
      if (!M || (M[N.key] ?? null) === g.value) continue;
      let $ = c.get(C);
      $ || c.set(C, $ = {}), $[N.key] = g.value, p.push({ id: C, key: N.key });
    }
    if (!p.length)
      return j(r(0), !0), 0;
    const _ = Ie.current.map((g) => c.has(g.id) ? { ...g, ...c.get(g.id) } : g);
    return Ht(_, p, r(p.length), a), j(r(p.length), !0), p.length;
  }, zt = Te(
    (e, r) => {
      const a = _e.current, i = ke.current, d = Ee.current[r];
      if (!a || e < 0 || !d) return;
      const c = i.itemOf[e] * W, p = a.clientHeight - st - bt;
      c < a.scrollTop ? a.scrollTop = c : c + W > a.scrollTop + p && (a.scrollTop = c + W - p), d.pinned || (d.x - Fe < a.scrollLeft ? a.scrollLeft = d.x - Fe : d.x + d.w > a.scrollLeft + a.clientWidth && (a.scrollLeft = d.x + d.w - a.clientWidth));
    },
    [W, st, bt, Fe]
  ), le = Te(
    (e, r = !0) => {
      Rt(e), r && zt(e.focus.r, e.focus.c);
    },
    [zt]
  ), ye = () => We.current?.focus({ preventScroll: !0 }), Ye = (e, r, a, i, d = {}) => {
    const c = I[r], p = U.ids[e];
    if (!c || !p) return;
    if (!c.editable) {
      j(`${c.col.label} is read only`);
      return;
    }
    const g = q.get(p)[c.key], N = c.col.type === "date" || c.num ? g == null ? "" : String(g) : ce(g, c.col), C = i ?? N, M = c.options ?? (c.col.type === "select" ? Ve(c) : []), $ = Math.max(0, M.findIndex((D) => D.toLowerCase() === C.toLowerCase()));
    Rt(Ue(e, r)), zt(e, r), te({ r: e, c: r, text: C, mode: a, invalid: !1, shake: 0, list: !!d.list || a === "replace" && c.col.type === "select", highlight: $, calendar: !!d.calendar });
  }, Mr = () => {
    te(null), requestAnimationFrame(ye);
  }, Pe = (e, r) => {
    const a = ae.current.edit;
    if (!a) return !0;
    const i = I[a.c], d = U.ids[a.r], c = r ?? a.text, p = jt(c, i.col, i.col.type === "select" ? Ve(i) : void 0);
    if (!p.ok)
      return te({ ...a, invalid: !0, shake: a.shake + 1 }), j(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const _ = q.get(d);
    if (_ && (_[i.key] ?? null) !== p.value) {
      const g = Ie.current.map((N) => N.id === d ? { ...N, [i.key]: p.value } : N);
      Ht(g, [{ id: d, key: i.key }], `Edited ${i.col.label}`, !1), j(`${i.col.label} set to ${ce(p.value, i.col) || "empty"}`);
    }
    return te(null), e && (le(Ue(ie(a.r + e.r, 0, Ge - 1), ie(a.c + e.c, 0, Re - 1))), requestAnimationFrame(ye)), !0;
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
      for (let p = e.c0; p <= e.c1; p++) {
        const _ = I[p], g = d?.[_.key];
        c.push(r && g != null && (_.num || _.col.type === "date") ? String(g) : ce(g, _.col));
      }
      a.push(c);
    }
    return a;
  }, $n = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) a.push({ r: i, c: d, value: I[d].col.type === "text" || !I[d].col.type ? "" : null });
    return vt(a, r, !1);
  };
  tt(() => {
    const e = () => document.activeElement === We.current, r = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const d = ae.current.range;
      i.clipboardData.setData("text/plain", Wn(Cn(d, !0))), i.clipboardData.setData("text/html", Lo(Cn(d)));
      const c = (d.r1 - d.r0 + 1) * (d.c1 - d.c0 + 1);
      i.type === "cut" && !L ? $n(d, (p) => `Cleared ${Z(p, "cell")}`) : j(`Copied ${Z(c, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || ae.current.edit || !i.clipboardData || L) return;
      i.preventDefault();
      const d = i.clipboardData.getData("text/html"), c = d && Io(d) || Do(i.clipboardData.getData("text/plain"));
      !c.length || !c[0].length || Dr(c);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Dr = (e) => {
    const r = ae.current.range, a = e.length, i = Math.max(...e.map((M) => M.length)), d = r.r1 - r.r0 + 1, c = r.c1 - r.c0 + 1, p = d % a === 0 && c % i === 0, _ = p ? d : Math.min(a, Ge - r.r0), g = p ? c : Math.min(i, Re - r.c0), N = [];
    let C = 0;
    for (let M = 0; M < _; M++)
      for (let $ = 0; $ < g; $++) {
        const D = I[r.c0 + $];
        if (!D.editable) continue;
        const Q = e[M % a][$ % i] ?? "", ue = jt(Q, D.col, D.col.type === "select" ? Ve(D) : void 0);
        if (!ue.ok) {
          C++;
          continue;
        }
        N.push({ r: r.r0 + M, c: r.c0 + $, value: ue.value });
      }
    le({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + _ - 1, c: r.c0 + g - 1 }, active: { r: r.r0, c: r.c0 } }, !1), vt(N, (M) => `Pasted ${Z(M, "cell")}${C ? `, skipped ${C} that did not fit` : ""}`, !0);
  }, Tr = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const d = r.r1 > e.r1, c = d ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let p = e.c0; p <= e.c1; p++) {
        const _ = I[p], g = [];
        for (let C = e.r0; C <= e.r1; C++) g.push(q.get(U.ids[C])?.[_.key] ?? null);
        Yn(g, c, d, _.col.type).forEach((C, M) => a.push({ r: d ? e.r1 + 1 + M : r.r0 + M, c: p, value: C }));
      }
    } else {
      const d = r.c1 > e.c1, c = d ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let p = e.r0; p <= e.r1; p++) {
        const _ = q.get(U.ids[p]), g = [];
        for (let C = e.c0; C <= e.c1; C++) g.push(_?.[I[C].key] ?? null);
        Yn(g, c, d).forEach((C, M) => {
          const $ = d ? e.c1 + 1 + M : r.c0 + M, D = C === null ? { ok: !0, value: C } : jt(String(C), I[$].col, I[$].col.type === "select" ? Ve(I[$]) : void 0);
          D.ok && a.push({ r: p, c: $, value: D.value });
        });
      }
    }
    le({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...ae.current.sel.active } }, !1), vt(a, (d) => `Filled ${Z(d, "cell")}`, !0);
  }, Lr = () => {
    const e = A;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Nn({ ...e, r0: e.r0 - 1 });
    } else Nn(e);
  }, Nn = (e) => {
    const r = [], a = q.get(U.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let d = e.c0; d <= e.c1; d++) r.push({ r: i, c: d, value: a?.[I[d].key] ?? null });
    vt(r, (i) => `Filled down ${Z(i, "cell")}`, !0);
  }, kt = (e) => {
    const a = (k ? [...U.ids, ...he.filter((i) => !U.ids.includes(i))] : O.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(er));
    ze(a);
  }, Ir = (e) => {
    const r = U.ids[e];
    if (!r) return;
    const a = new Set(ee);
    a.has(r) ? a.delete(r) : a.add(r), kt(a), j(`${a.has(r) ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, je = U.filteredIds.length > 0 && U.filteredIds.every((e) => ee.has(e)), Kt = !je && U.filteredIds.some((e) => ee.has(e)), Er = () => {
    kt(je ? new Set([...ee].filter((e) => !U.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...ee, ...U.filteredIds])), j(je ? "Unchecked all rows" : `Checked ${Z(U.filteredIds.length, "row")}`);
  }, qe = k ? [...gn.values()].filter((e) => ee.has(e.id)) : O.filter((e) => ee.has(e.id)), Fr = () => {
    if (!qe.length) return;
    const e = qe.length, r = O.filter((a) => !ee.has(a.id));
    Ht(r, [], `Deleted ${Z(e, "row")}`, !1), ze([]), ye(), j(`Deleted ${Z(e, "row")}`, !0, { label: "Undo", run: () => it(!1) });
  }, ct = (e) => {
    Sr(), Y(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    j(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Rr = (e, r) => {
    const a = H.findIndex((c) => c.key === e), i = a >= 0 ? H[a].dir : null, d = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return ct(d ? [{ key: e, dir: d }] : []);
    if (a < 0) return ct([...H, { key: e, dir: "asc" }]);
    ct(d ? H.map((c) => c.key === e ? { key: e, dir: d } : c) : H.filter((c) => c.key !== e));
  }, Ar = (e, r) => {
    const a = { ...X };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, be(a);
  }, Pr = () => {
    be({}), Et(""), j("Filters cleared");
  }, Sn = (e, r) => {
    un((a) => ({ ...a, [e.key]: ie(Math.round(r), e.col.minWidth ?? 72, Ul) }));
  }, Mn = b ?? zl(o), Dn = (e, r, a) => {
    const i = I.map((d) => d.col);
    if (e === "csv")
      Qn(`${Mn}.csv`, Eo(i, r), "text/csv;charset=utf-8");
    else {
      let d = r;
      if (a && me.length) {
        const p = new Map(r.map((g) => [g.id, g])), _ = (g, N) => {
          const C = [];
          let M = g;
          for (; M < U.items.length; ) {
            const $ = U.items[M];
            if ($.level < N) break;
            if ($.kind === "group")
              for (C.push({ label: $.label, children: $.expanded ? _(M + 1, N + 1) : $.ids.map((D) => p.get(D)).filter(Boolean) }), M++; M < U.items.length && U.items[M].level > N; ) M++;
            else
              C.push(p.get($.id)), M++;
          }
          return C;
        };
        d = _(0, 0);
      }
      const c = Oo(i, d, { sheetName: o, freezeColumns: I.filter((p) => p.pinned).length, totals: w, widths: I.map((p) => p.w) });
      Qn(`${Mn}.xlsx`, c, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    j(`Exported ${Z(r.length, "row")}`, !0);
  }, Tn = (e) => Dn(e, U.filteredIds.map((r) => q.get(r)).filter(Boolean), !0), Ln = (e) => Dn(e, qe, !1), Ur = async () => {
    const e = [I.map((r) => r.col.label), ...qe.map((r) => I.map((a) => ce(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(Wn(e)), j(`Copied ${Z(qe.length, "row")}`, !0);
    } catch {
      j("Copy was blocked by the browser", !0);
    }
  }, In = Math.max(1, Math.floor((we.height - st - bt) / W) - 1), Or = (e) => {
    if (et(e) || e.target !== e.currentTarget || re) return;
    const r = e.metaKey || e.ctrlKey, a = e.key, { anchor: i, focus: d, active: c } = Ae, p = Ge - 1, _ = Re - 1, g = (C, M, $) => {
      e.preventDefault(), C = ie(C, 0, p), M = ie(M, 0, _), le($ ? { anchor: i, focus: { r: C, c: M }, active: c } : Ue(C, M));
    }, N = e.shiftKey ? d : c;
    if (a === "ArrowDown" && e.altKey) {
      const C = I[c.c];
      if (C.col.type === "select") return e.preventDefault(), Ye(c.r, c.c, "edit", void 0, { list: !0 });
      if (C.col.type === "date") return e.preventDefault(), Ye(c.r, c.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return g(r ? 0 : N.r - 1, N.c, e.shiftKey);
      case "ArrowDown":
        return g(r ? p : N.r + 1, N.c, e.shiftKey);
      case "ArrowLeft":
        return g(N.r, r ? 0 : N.c - 1, e.shiftKey);
      case "ArrowRight":
        return g(N.r, r ? _ : N.c + 1, e.shiftKey);
      case "Home":
        return g(r ? 0 : N.r, 0, e.shiftKey);
      case "End":
        return g(r ? p : N.r, _, e.shiftKey);
      case "PageUp":
        return g(N.r - In, N.c, e.shiftKey);
      case "PageDown":
        return g(N.r + In, N.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? g(c.r - 1, c.c, !1) : Ye(c.r, c.c, "edit");
      case "Escape":
        if (A.r0 !== A.r1 || A.c0 !== A.c1) return e.preventDefault(), le(Ue(c.r, c.c), !1);
        he.length && (e.preventDefault(), ze([]), j("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), L || $n(A, (C) => `Cleared ${Z(C, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), le({ anchor: { r: 0, c: A.c0 }, focus: { r: p, c: A.c1 }, active: { r: 0, c: A.c0 } }, !1);
    if (a === " " && e.shiftKey && s) {
      e.preventDefault();
      const C = U.ids.slice(A.r0, A.r1 + 1), M = C.every((D) => ee.has(D)), $ = new Set(ee);
      for (const D of C)
        M ? $.delete(D) : $.add(D);
      kt($), j(`${M ? "Unchecked" : "Checked"} ${Z(C.length, "row")}`);
      return;
    }
    if (r)
      return Ct(e, "a") ? (e.preventDefault(), le({ anchor: { r: 0, c: 0 }, focus: { r: p, c: _ }, active: { r: 0, c: 0 } }, !1)) : Ct(e, "d") && !L ? (e.preventDefault(), Lr()) : Ct(e, e.shiftKey ? "shift+z" : "z") && !L ? (e.preventDefault(), it(e.shiftKey)) : Ct(e, "y") && !L ? (e.preventDefault(), it(!0)) : void 0;
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !L && (e.preventDefault(), Ye(c.r, c.c, "replace", a));
  }, Br = (e) => {
    if (et(e)) return;
    const r = ae.current.edit;
    if (!r) return;
    const a = I[r.c], i = a.col.type === "select", d = i ? En(r) : [];
    if (i && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const p = d.length;
      p && te({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + p) % p });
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
      const p = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Pe({ r: p[0], c: p[1] });
    }
  }, En = (e) => {
    const r = I[e.c], a = Ve(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), d = a.filter((c) => c.toLowerCase().includes(i));
    return d.length ? d : a;
  }, de = G(null), Hr = (e, r) => {
    const a = _e.current, i = a.getBoundingClientRect(), d = e - i.left, c = d < Fe ? d : d + a.scrollLeft, p = r - i.top + a.scrollTop - st, _ = ke.current;
    let g = ie(Math.floor(p / W), 0, _.items.length - 1);
    for (; g < _.items.length - 1 && _.items[g].kind === "group"; ) g++;
    const N = _.items[g];
    let C = N?.kind === "row" ? N.r : _.ids.length - 1;
    C = ie(C, 0, _.ids.length - 1);
    const M = Ee.current;
    let $ = M.findIndex((D) => c >= D.x && c < D.x + D.w);
    return $ < 0 && ($ = c < ve ? 0 : M.length - 1), d >= Fe && M[$]?.pinned && ($ = M.findIndex((D) => !D.pinned)), { r: C, c: Math.max(0, $) };
  }, Vt = () => {
    const e = de.current, r = _e.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, d = e.y < a.top + st + i ? -1 : e.y > a.bottom - bt - i ? 1 : 0, c = e.x < a.left + Fe + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (d || c) && (r.scrollTop += d * 14, r.scrollLeft += c * 14, Fn(e.x, e.y)), e.raf = requestAnimationFrame(Vt);
  }, Fn = (e, r) => {
    const a = de.current;
    if (!a) return;
    const i = Hr(e, r), { sel: d, range: c } = ae.current;
    if (a.kind === "range")
      (i.r !== d.focus.r || i.c !== d.focus.c) && Rt({ anchor: d.anchor, focus: i, active: d.active });
    else {
      const p = i.r - c.r1, _ = c.r0 - i.r, g = i.c - c.c1, N = c.c0 - i.c, C = Math.max(p, _), M = Math.max(g, N);
      let $ = null;
      C > 0 && C >= M ? $ = p > 0 ? { ...c, r1: i.r } : { ...c, r0: i.r } : M > 0 && ($ = g > 0 ? { ...c, c1: i.c } : { ...c, c0: i.c }), mn($);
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
      if (L) return;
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
    e.preventDefault(), ye(), e.shiftKey ? le({ anchor: Ae.anchor, focus: c, active: Ae.active }, !1) : le(Ue(c.r, c.c), !1), e.currentTarget.setPointerCapture(e.pointerId), de.current = { kind: "range", pointerId: e.pointerId, start: c, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, de.current.raf = requestAnimationFrame(Vt);
  }, Kr = (e) => {
    const r = de.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, Fn(e.clientX, e.clientY)));
  }, Rn = (e) => {
    const r = de.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), de.current = null, r.kind === "fill") {
        const a = xt;
        mn(null), a && Tr(A, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && A.r0 === A.r1 && A.c0 === A.c1 ? Ye(r.start.r, r.start.c, "edit") : le(Ue(r.start.r, r.start.c), !1), ye());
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
  }, Xe = (e, r, a = !0) => fn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), dt = (e) => {
    const r = V?.anchor;
    fn(null), e !== "outside" && e !== "select" && r?.focus(), e === "select" && r && document.contains(r) && r.focus();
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
    }), (r.groupable ?? !He(r.type)) && !L) {
      const d = me.includes(e.key);
      a.push({ kind: "item", label: d ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => pr(d ? me.filter((c) => c !== e.key) : [...me, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => sn(rt.filter((d) => d !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => sn([...rt, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: I.length <= 1, onSelect: () => It([...fe, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, jr = (e) => x.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), Gt = k ? pe.rowCount === null ? "Loading rows" : Z(pe.rowCount, "row") : kr ? `${U.filteredIds.length.toLocaleString("en-US")} of ${Z(O.length, "row")}` : Z(O.length, "row"), An = re ? "" : A.r0 === A.r1 && A.c0 === A.c1 ? `${Zt(ne.c)}${ne.r + 1}` : `${Zt(A.c0)}${A.r0 + 1}:${Zt(A.c1)}${A.r1 + 1}`, Ze = se(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let g = A.r0; g <= A.r1; g++) {
      const N = q.get(U.ids[g]);
      if (N)
        for (let C = A.c0; C <= A.c1; C++) {
          const M = N[I[C].key];
          M == null || M === "" || (e++, typeof M == "number" && I[C].num && (r += M, a++, i.add(I[C].col.type ?? "number")));
        }
    }
    const c = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...I.slice(A.c0, A.c1 + 1).filter((g) => g.num).map((g) => g.col.decimals ?? 0)) }, p = c.decimals ?? 0, _ = Math.round(r / a * 10 ** (p + 1)) / 10 ** (p + 1);
    return {
      count: e,
      sum: a > 1 ? ce(r, c) : null,
      avg: a > 1 ? ce(_, { ...c, decimals: Number.isInteger(_ * 10 ** p) ? p : p + 1 }) : null
    };
  }, [A.r0, A.r1, A.c0, A.c1, q, U.ids, I, re]), qr = se(() => {
    if (!w) return [];
    if (k)
      return I.map((r) => {
        const a = Qt(r.col), i = pe.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = U.filteredIds.map((r) => q.get(r)).filter(Boolean);
    return I.map((r) => {
      const a = Qt(r.col);
      return a === "none" ? null : { kind: a, value: en(e, r.col, a) };
    });
  }, [w, U.filteredIds, q, I, k, pe.totals]), Pn = 2 + (Le ? 1 : 0), _t = s ? 2 : 1, Wt = me.length > 0 && !L, $e = B ? I[B.c] : null, Un = B ? `${T}-editor` : "", Xr = (() => {
    if (!B || !$e) return null;
    const e = q.get(U.ids[B.r]), r = e ? String(e[I[0]?.key] ?? e.id) : "", a = $e.col.type === "select", i = $e.col.type === "date", d = a ? En(B) : [], c = `${Un}-options`;
    return /* @__PURE__ */ R(Oe, { children: [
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
          onChange: (p) => te({ ...B, text: p.target.value, invalid: !1, highlight: 0, list: a ? B.list || B.mode === "replace" : !1 }),
          onKeyDown: Br,
          onBlur: (p) => {
            const _ = p.relatedTarget;
            _?.closest(`.${h.popover}`) || _ === We.current || ae.current.edit?.calendar || ae.current.edit && !Pe(null) && te(null);
          }
        },
        B.shake
      ),
      a && B.list && /* @__PURE__ */ u(
        jl,
        {
          id: c,
          label: `${$e.col.label} options`,
          options: d,
          active: B.highlight,
          onHighlight: (p) => te({ ...B, highlight: p }),
          onSelect: (p) => Pe({ r: 0, c: 0 }, p)
        }
      )
    ] });
  })(), Zr = (e) => {
    const r = e.ids.map((a) => q.get(a)).filter(Boolean);
    return I.map((a, i) => {
      const d = Qt(a.col), c = i > 0 && d !== "none" ? en(r, a.col, d) : null, p = c === null ? "" : nn(c, a.col, d);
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
          "aria-label": p ? `${e.label} ${a.col.label} ${Jt[d].toLowerCase()} ${p}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              className: h.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((_) => _.key === e.key)?.label} ${e.label}, ${Z(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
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
          ) : p && /* @__PURE__ */ u("span", { className: h.value, "aria-hidden": !0, children: p })
        },
        a.key
      );
    });
  }, Yt = he.length > 0, Jr = Ce.canUndo() && !L, Qr = Ce.canRedo() && !L, eo = Object.keys(X).length > 0, to = { "--row-h": `${W}px`, "--gutter-w": `${ve}px` };
  return /* @__PURE__ */ R(
    "div",
    {
      ref: Ut,
      className: h.root,
      "data-density": mt,
      "data-checking": Yt || void 0,
      "data-row-numbers": m ? void 0 : "false",
      "data-menu-open": V ? "" : void 0,
      style: to,
      children: [
        f && /* @__PURE__ */ u("div", { className: h.toolbar, children: /* @__PURE__ */ u(qn, { swapKey: Yt ? "bulk" : "tools", reduced: P, className: h.toolbarRow, children: Yt ? /* @__PURE__ */ R(Oe, { children: [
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
          /* @__PURE__ */ R("span", { className: h.bulkCount, children: [
            /* @__PURE__ */ u(ut, { text: he.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          /* @__PURE__ */ R("button", { type: "button", className: h.toolButton, "aria-label": "Copy", onClick: Ur, children: [
            /* @__PURE__ */ u(K, { name: "copy" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ u(tr, { id: "bulk-export", menu: V, formats: x, onOpen: Xe, onExport: Ln }),
          v?.map((e) => /* @__PURE__ */ R("button", { type: "button", className: h.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(qe), children: [
            e.icon,
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: e.label })
          ] }, e.label)),
          E && !L && /* @__PURE__ */ R("button", { type: "button", className: h.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Fr, children: [
            /* @__PURE__ */ u(K, { name: "trash" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ R(Oe, { children: [
          /* @__PURE__ */ R("label", { className: h.search, children: [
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
          !L && /* @__PURE__ */ R("span", { className: h.toolGroup, children: [
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Undo", disabled: !Jr, onClick: () => it(!1), children: /* @__PURE__ */ u(K, { name: "undo-2" }) }),
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Redo", disabled: !Qr, onClick: () => it(!0), children: /* @__PURE__ */ u(K, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ R("button", { type: "button", className: h.toolButton, "aria-pressed": Le, "aria-label": "Filters", onClick: () => dn(!Le), children: [
            /* @__PURE__ */ u(K, { name: "list-filter" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ R(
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
              "aria-label": `Row density, ${mt}`,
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
          !k && /* @__PURE__ */ u(tr, { id: "export", menu: V, formats: x, onOpen: Xe, onExport: Tn })
        ] }) }) }),
        /* @__PURE__ */ u("div", { ref: _e, className: h.scroller, style: { maxHeight: l }, children: /* @__PURE__ */ R(
          "div",
          {
            ref: We,
            className: h.grid,
            role: Wt ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": U.items.length + 1 + (Le ? 1 : 0) + (w ? 1 : 0),
            "aria-colcount": Re + (s ? 1 : 0),
            "aria-busy": F || void 0,
            "aria-activedescendant": !re && !B && !F ? `${T}-${ne.r}-${ne.c}` : void 0,
            style: { width: br },
            onKeyDown: Or,
            children: [
              /* @__PURE__ */ R("div", { role: "rowgroup", className: h.head, children: [
                /* @__PURE__ */ R("div", { role: "row", "aria-rowindex": 1, className: h.headRow, children: [
                  s && /* @__PURE__ */ u("div", { role: "columnheader", "aria-colindex": 1, className: h.gutterHead, children: !k && /* @__PURE__ */ u(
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
                  I.map((e) => /* @__PURE__ */ u(
                    ql,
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
                Le && /* @__PURE__ */ R("div", { role: "row", "aria-rowindex": 2, className: h.filterRow, children: [
                  s && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                  I.map((e) => /* @__PURE__ */ u(
                    Xl,
                    {
                      c: e,
                      ariaCol: e.index + _t,
                      value: X[e.key],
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
              /* @__PURE__ */ R(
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
                    F && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ R("div", { role: "row", "aria-busy": !0, className: h.row, style: { transform: `translateY(${e * W}px)` }, children: [
                      s && /* @__PURE__ */ u("div", { className: h.gutter }),
                      I.map((r) => /* @__PURE__ */ u("div", { className: h.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ u("span", { className: h.skeleton }) }, r.key))
                    ] }, e)),
                    !F && re && /* @__PURE__ */ R("div", { className: h.empty, style: { width: we.width || void 0 }, children: [
                      /* @__PURE__ */ u("span", { children: O.length === 0 ? S : "No rows match" }),
                      O.length > 0 && (eo || yt) && /* @__PURE__ */ u("button", { type: "button", className: h.emptyButton, onClick: Pr, children: "Clear filters" })
                    ] }),
                    _r.map((e) => {
                      const r = U.items[e], a = r.kind === "row" ? r.r : -1, i = a >= A.r0 && a <= A.r1 && !re, d = B && B.r === a ? B.c : -1;
                      return /* @__PURE__ */ u(
                        Yl,
                        {
                          item: r,
                          row: r.kind === "row" ? q.get(r.id) : void 0,
                          cols: I,
                          y: e * W,
                          gutter: s,
                          rowNumbers: m,
                          baseId: T,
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
                    !re && !F && /* @__PURE__ */ R(Oe, { children: [
                      /* @__PURE__ */ R("div", { ref: (e) => {
                        oe.current.el.selLayer = e;
                      }, className: h.rectLayer, children: [
                        /* @__PURE__ */ u("div", { ref: (e) => {
                          oe.current.el.sel = e;
                        }, className: h.selection, "data-editing": B ? "" : void 0, "aria-hidden": !0, children: !B && !L && /* @__PURE__ */ u("span", { className: h.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ u("div", { ref: bn, className: h.fillPreview, "aria-hidden": !0, style: { display: "none" } })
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
              w && /* @__PURE__ */ u("div", { role: "rowgroup", className: h.foot, children: /* @__PURE__ */ R("div", { role: "row", "aria-rowindex": U.items.length + Pn, className: h.totalsRow, children: [
                s && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                I.map((e, r) => {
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
                      children: i ? /* @__PURE__ */ u("span", { className: h.totalLabel, children: Gt }) : a && /* @__PURE__ */ R(Oe, { children: [
                        /* @__PURE__ */ u("span", { className: h.totalLabel, "aria-hidden": !0, children: Jt[a.kind] }),
                        /* @__PURE__ */ u("span", { className: h.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ u(ut, { text: Kl(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        /* @__PURE__ */ R("div", { className: h.statusBar, children: [
          y && !re && /* @__PURE__ */ R(Oe, { children: [
            /* @__PURE__ */ u("span", { className: h.address, "aria-label": `Selection ${An}`, children: An }),
            Ze && /* @__PURE__ */ R("span", { className: h.stats, children: [
              Ze.sum !== null && /* @__PURE__ */ R("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Sum" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.sum }) })
              ] }),
              Ze.avg !== null && /* @__PURE__ */ R("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Average" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.avg }) })
              ] }),
              /* @__PURE__ */ R("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Count" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Ze.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u("span", { className: h.status, children: Ke && /* @__PURE__ */ R(qn, { swapKey: String(Ke.key), reduced: P, className: h.statusText, children: [
            Ke.text,
            Ke.action && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: h.statusAction,
                onClick: () => {
                  Ke.action.run(), pn(null);
                },
                children: Ke.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ u("p", { className: h.srOnly, "aria-live": "polite", children: mr }),
        V?.id === "columns" && /* @__PURE__ */ u(
          $t,
          {
            anchor: V.anchor,
            onClose: dt,
            label: "Columns",
            offset: 6,
            byPointer: V.byPointer,
            entries: [...n.map((e) => {
              const r = !fe.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: rt.includes(e.key) ? "pin" : void 0,
                disabled: r && I.length <= 1,
                onSelect: () => It(r ? [...fe, e.key] : fe.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: fe.length === 0, onSelect: () => It([]) }]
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
              checked: mt === e,
              onSelect: () => fr(e)
            }))
          }
        ),
        (V?.id === "export" || V?.id === "bulk-export") && /* @__PURE__ */ u($t, { anchor: V.anchor, onClose: dt, label: "Export", offset: 6, byPointer: V.byPointer, entries: jr(V.id === "export" ? Tn : Ln) }),
        V?.id.startsWith("head:") && (() => {
          const e = I.find((r) => `head:${r.key}` === V.id);
          return e ? /* @__PURE__ */ u($t, { anchor: V.anchor, onClose: dt, label: `${e.col.label} column`, byPointer: V.byPointer, entries: Yr(e) }) : null;
        })(),
        B?.calendar && $e && /* @__PURE__ */ u(
          Zl,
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
function ql({
  c: t,
  ariaCol: n,
  selected: o,
  sort: l,
  menuOpen: s,
  onSort: m,
  onMenu: y,
  onResize: f,
  onResizeStart: w
}) {
  const x = l.findIndex((S) => S.key === t.key), v = x >= 0 ? l[x].dir : null, E = t.col.sortable !== !1, b = v === "asc" ? "ascending" : "descending", F = `${t.col.label}${v ? `, sorted ${b}${l.length > 1 ? `, priority ${x + 1}` : ""}` : ""}. ${E ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ R(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": v ? b : void 0,
      className: h.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": v ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ R(
          "button",
          {
            type: "button",
            className: h.sortButton,
            "aria-label": F,
            "aria-disabled": !E || void 0,
            onClick: (S) => E && m(S.shiftKey),
            onKeyDown: (S) => {
              et(S) || S.altKey && (S.key === "ArrowLeft" || S.key === "ArrowRight") && (S.preventDefault(), f(t.w + (S.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ u("span", { className: h.headLabel, children: t.col.label }),
              /* @__PURE__ */ R("span", { className: h.sortIcon, "aria-hidden": !0, "data-dir": v ?? void 0, children: [
                /* @__PURE__ */ u(K, { name: "arrow-up", size: 14 }),
                v && l.length > 1 && /* @__PURE__ */ u("span", { className: h.sortPriority, children: x + 1 })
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
            "aria-expanded": s,
            "aria-label": `${t.col.label} column options`,
            onClick: (S) => y(S.currentTarget, S.detail > 0),
            children: /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ u("div", { className: h.resizer, "aria-hidden": !0, onPointerDown: w })
      ]
    }
  );
}
function Xl({
  c: t,
  ariaCol: n,
  value: o,
  options: l,
  menu: s,
  onOpen: m,
  onClose: y,
  onChange: f,
  onDone: w
}) {
  const x = { width: t.w, left: t.pinned ? t.x : void 0 }, v = t.col.type ?? "text", E = { role: "gridcell", "aria-colindex": n, className: h.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: x };
  if (t.col.filterable === !1) return /* @__PURE__ */ u("div", { ...E });
  if (v === "select") {
    const k = Array.isArray(o) ? o : null, T = k ? k.length === 0 ? "None" : `${k.length} of ${l.length}` : "All", P = s?.id === `filter:${t.key}`, L = new Set(k ?? l), O = (z) => {
      const H = new Set(L);
      H.has(z) ? H.delete(z) : H.add(z), f(H.size === l.length ? void 0 : l.filter((Y) => H.has(Y)));
    };
    return /* @__PURE__ */ R("div", { ...E, children: [
      /* @__PURE__ */ R(
        "button",
        {
          type: "button",
          className: h.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": P,
          "data-filter-key": t.key,
          "data-active": k ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${T}`,
          onClick: (z) => m(`filter:${t.key}`, z.currentTarget, z.detail > 0),
          children: [
            /* @__PURE__ */ u("span", { className: h.filterSelectText, children: T }),
            /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      P && s && /* @__PURE__ */ R(ln, { anchor: s.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: h.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (z) => {
              no(z, [...z.currentTarget.querySelectorAll("[role=checkbox]")]);
            },
            children: l.map((z) => /* @__PURE__ */ R("button", { type: "button", role: "checkbox", "aria-checked": L.has(z), className: h.menuItem, onClick: () => O(z), children: [
              /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": L.has(z) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ u("span", { className: h.menuText, children: z })
            ] }, z))
          }
        ),
        /* @__PURE__ */ R("div", { className: h.menuFooter, children: [
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: !k, onClick: () => f(void 0), children: "Select all" }),
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: k?.length === 0, onClick: () => f([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const b = typeof o == "string" ? o : "", F = He(v), S = b.trim() !== "" && (F ? ir(b) === "invalid" : v === "date" ? cr(b) === "invalid" : !1);
  return /* @__PURE__ */ u("div", { ...E, children: /* @__PURE__ */ u(
    "input",
    {
      className: h.filterInput,
      "data-filter-key": t.key,
      "data-num": F || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: F ? "> 100, 10..50" : v === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": F ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : v === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": S || void 0,
      value: b,
      onChange: (k) => f(k.target.value),
      onKeyDown: (k) => {
        et(k) || (k.key === "Enter" || k.key === "ArrowDown" ? (k.preventDefault(), w()) : k.key === "Escape" && (k.preventDefault(), b ? f(void 0) : w()));
      }
    }
  ) });
}
function tr({
  id: t,
  menu: n,
  formats: o,
  onOpen: l,
  onExport: s
}) {
  const m = o.length > 1;
  return /* @__PURE__ */ R(
    "button",
    {
      type: "button",
      className: h.toolButton,
      "aria-haspopup": m ? "menu" : void 0,
      "aria-expanded": m ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => m ? l(t, y.currentTarget, y.detail > 0) : s(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ u(K, { name: "download" }),
        /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Export" })
      ]
    }
  );
}
function Zl({ anchor: t, id: n, label: o, value: l, onPick: s, onCancel: m }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(l.trim()) ? l.trim() : null;
  return /* @__PURE__ */ u(ln, { anchor: t, onClose: (f) => f !== "tab" && m(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: h.datePopover, children: /* @__PURE__ */ u(Fl, { value: y, label: o, onPick: s, onCancel: m }) });
}
export {
  ps as DataGrid
};
