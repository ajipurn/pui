import "./data-grid.css";
import "./pui-foundation.css";
import { jsx as u, jsxs as E, Fragment as Ae } from "react/jsx-runtime";
import { useRef as W, useState as J, useLayoutEffect as Re, useEffect as tt, memo as Zr, useId as Jr, useMemo as ce, useCallback as Ee, useDeferredValue as Pn } from "react";
import { S as _e } from "./chunks/spring-D7E6BJgv.js";
import { u as Ce } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Qr } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { createPortal as eo } from "react-dom";
import { S as to } from "./chunks/swap-BqmEHyVP.js";
/* empty css                               */
const no = "−", er = 864e5, ro = { month: "short", day: "numeric", year: "numeric" }, oo = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Un = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), Bn = /* @__PURE__ */ new Map(), On = /* @__PURE__ */ new Map();
function Pe(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function nt(t) {
  return t == null || t === "";
}
function de(t, r) {
  if (nt(t)) return "";
  if (typeof t == "number" && Pe(r.type)) {
    const o = ao(Math.abs(t), r.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? no : ""}${r.type === "currency" ? "$" : ""}${o}${r.type === "percent" ? "%" : ""}`;
  }
  return r.type === "date" && pt(t) ? lo(t, r.dateFormat) : String(t);
}
function ao(t, r) {
  let o = Bn.get(r);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: r, maximumFractionDigits: r }), Bn.set(r, o)), o.format(t);
}
function Yt(t, r, o) {
  const s = t.trim(), l = r.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (Pe(l)) {
    const _ = tr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  if (l === "date") {
    const _ = nr(s);
    return _ === null ? { ok: !1 } : { ok: !0, value: _ };
  }
  const m = o ?? r.options;
  if (!m?.length) return { ok: !0, value: s };
  const g = s.toLowerCase(), p = m.find((_) => _.toLowerCase() === g);
  return p === void 0 ? { ok: !1 } : { ok: !0, value: p };
}
function tr(t) {
  let r = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(r);
  if (o && (r = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(r)) return null;
  const s = Number(r);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function nr(t) {
  const r = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(r);
  if (o) return St(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(r);
  if (s) return St(+s[3], Hn(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(r);
  return l ? St(+l[3], Hn(l[2]), +l[1]) : null;
}
function Hn(t) {
  const r = t.toLowerCase();
  return r.length < 3 ? 0 : oo.findIndex((o) => o.startsWith(r)) + 1;
}
function St(t, r, o) {
  return r >= 1 && r <= 12 && o >= 1 && o <= zt(t, r) ? ft(t, r, o) : null;
}
function ft(t, r, o) {
  return `${String(t).padStart(4, "0")}-${String(r).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function zt(t, r) {
  return r === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : r === 4 || r === 6 || r === 9 || r === 11 ? 30 : 31;
}
function rn(t) {
  const [r, o, s] = t.split("-").map(Number);
  return [r, o, s];
}
function rr(t) {
  const [r, o, s] = rn(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(r, o - 1, s), l;
}
function or(t) {
  return rr(t).getTime() / er;
}
function so(t) {
  const r = new Date(t * er);
  return ft(r.getUTCFullYear(), r.getUTCMonth() + 1, r.getUTCDate());
}
function lo(t, r) {
  if (!pt(t)) return t;
  const o = JSON.stringify(r ?? null);
  let s = On.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...r ?? ro, timeZone: "UTC" }), On.set(o, s)), s.format(rr(t));
}
function pt(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [r, o, s] = rn(t);
  return St(r, o, s) !== null;
}
function ar(t, r) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const v = r(s[0]), C = r(s[1]);
    if (!v || !C) return "invalid";
    const y = v[0] < C[0] ? v[0] : C[0], L = v[1] > C[1] ? v[1] : C[1];
    return (P) => P >= y && P <= L;
  }
  const [, l = "=", m] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), g = r(m);
  if (!g) return "invalid";
  const [p, _] = g;
  switch (l) {
    case ">":
      return (v) => v > _;
    case ">=":
      return (v) => v >= p;
    case "<":
      return (v) => v < p;
    case "<=":
      return (v) => v <= _;
    case "!=":
      return (v) => v < p || v > _;
    default:
      return (v) => v >= p && v <= _;
  }
}
function sr(t) {
  return ar(t, (r) => {
    const o = tr(r.trim());
    return o === null ? null : [o, o];
  });
}
function lr(t) {
  return ar(t, co);
}
function co(t) {
  const r = t.trim();
  if (/^\d{4}$/.test(r)) return [`${r}-01-01`, `${r}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(r);
  if (o) {
    const [l, m] = [+o[1], +o[2]];
    return m < 1 || m > 12 ? null : [ft(l, m, 1), ft(l, m, zt(l, m))];
  }
  const s = nr(r);
  return s ? [s, s] : null;
}
function et(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function io(t) {
  const r = t.trim(), o = r[0] === "=" || r[0] === "!" ? r[0] : "", s = et(r.slice(o.length).trim());
  return s ? o === "=" ? (l) => et(l) === s : o === "!" ? (l) => !et(l).includes(s) : (l) => et(l).includes(s) : null;
}
function uo(t, r) {
  if (Array.isArray(r)) {
    if (!r.length) return null;
    const s = new Set(r);
    return (l) => s.has(nt(l) ? "" : String(l));
  }
  if (Pe(t.type)) {
    const s = sr(r);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = lr(r);
    return typeof s == "function" ? (l) => pt(l) && s(l) : null;
  }
  const o = io(r);
  return o ? (s) => o(de(s, t)) : null;
}
function ho(t, r, o, s = t) {
  const l = [];
  for (const g of t) {
    const p = r[g.key], _ = p === void 0 ? null : uo(g, p);
    _ && l.push((v) => _(v[g.key]));
  }
  const m = et(o).split(/\s+/).filter(Boolean);
  return m.length && l.push((g) => {
    const p = et(s.map((_) => de(g[_.key], _)).join(" "));
    return m.every((_) => p.includes(_));
  }), l.length ? (g) => l.every((p) => p(g)) : null;
}
function fo(t) {
  if (t.type === "select" && t.options) {
    const r = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (r.get(String(o)) ?? 1 / 0) - (r.get(String(s)) ?? 1 / 0) || Un.compare(String(o), String(s));
  }
  return t.type === "date" ? (r, o) => r < o ? -1 : r > o ? 1 : 0 : (r, o) => typeof r == "number" && typeof o == "number" ? r - o : Un.compare(String(r), String(o));
}
function Kn(t, r, o) {
  const s = r.flatMap(({ key: l, dir: m }) => {
    const g = o.find((p) => p.key === l);
    return g ? [{ key: l, sign: m === "desc" ? -1 : 1, compare: fo(g) }] : [];
  });
  return [...t].sort((l, m) => {
    for (const { key: g, sign: p, compare: _ } of s) {
      const v = l[g], C = m[g], y = nt(v), L = nt(C);
      if (y || L) {
        if (y !== L) return y ? 1 : -1;
        continue;
      }
      const P = _(v, C);
      if (P) return P * p;
    }
    return 0;
  });
}
function cr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function en(t, r, o) {
  if (o === "none") return null;
  const s = t.map((g) => g[r.key]);
  if (o === "count") return s.filter((g) => !nt(g)).length;
  const l = s.filter((g) => typeof g == "number" && Number.isFinite(g));
  if (!l.length) return null;
  if (o === "min") return l.reduce((g, p) => Math.min(g, p));
  if (o === "max") return l.reduce((g, p) => Math.max(g, p));
  const m = l.reduce((g, p) => g + p, 0);
  return o === "average" ? m / l.length : m;
}
function ir(t, r) {
  return r.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function Vn(t) {
  return t.map((r) => r.map((o) => ir(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function po(t) {
  const r = t.replace(/\r\n?/g, `
`).replace(/\n$/, ""), o = [];
  let s = [], l = 0;
  for (; ; ) {
    let m = "";
    if (r[l] === '"')
      for (l++; l < r.length; ) {
        if (r[l] === '"') {
          if (r[l + 1] !== '"') {
            l++;
            break;
          }
          l++;
        }
        m += r[l++];
      }
    for (; l < r.length && r[l] !== "	" && r[l] !== `
`; ) m += r[l++];
    if (s.push(m), r[l] === "	") {
      l++;
      continue;
    }
    if (o.push(s), l >= r.length) return o;
    s = [], l++;
  }
}
function mo(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function go(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${mo(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function dr(t) {
  let r = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? r += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? r += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (r += dr(o));
  }), r;
}
function yo(t) {
  if (typeof DOMParser > "u") return null;
  const r = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return r ? Array.from(
    r.rows,
    (o) => Array.from(
      o.cells,
      (s) => dr(s).split(`
`).map((l) => l.trim()).join(`
`)
    )
  ) : null;
}
function bo(t, r) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...r.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => ir(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function wo(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const r = t[0], o = t[1] - r;
  return t.every((l, m) => Math.abs(l - (r + m * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((r + l * o).toPrecision(15)) : null;
}
function vo(t) {
  if (t.length < 2 || !t.every(pt)) return null;
  const r = t.map(rn), o = r.map(([v, C]) => v * 12 + C - 1), s = o[1] - o[0], l = r.every(([, , v]) => v === r[0][2]) ? r[0][2] : 0, m = r.every(([v, C, y]) => y === zt(v, C)), g = l || (m ? 31 : 0);
  if (g && o.every((v, C) => v === o[0] + C * s))
    return (v) => {
      const C = o[0] + v * s, y = Math.floor(C / 12), L = C - y * 12 + 1;
      return ft(y, L, Math.min(g, zt(y, L)));
    };
  const p = t.map(or), _ = p[1] - p[0];
  return p.every((v, C) => v === p[0] + C * _) ? (v) => so(p[0] + v * _) : null;
}
function Wn(t, r, o, s) {
  const l = t.length;
  if (!l || r <= 0) return [];
  const m = (s === "date" ? vo(t) : wo(t)) ?? ((p) => t[(p % l + l) % l]), g = o ? l : -r;
  return Array.from({ length: r }, (p, _) => m(g + _));
}
const on = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ht = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", Gn = "http://schemas.openxmlformats.org/package/2006/relationships", ko = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, xo = 25569, _o = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function Co(t, r, o = {}) {
  const s = Mo(), l = $o(t, r, o, s), m = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", g = new TextEncoder(), p = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${Gn}"><Relationship Id="rId1" Type="${ht}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${on}" xmlns:r="${ht}"><sheets><sheet name="${an(m)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${Gn}"><Relationship Id="rId1" Type="${ht}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ht}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return Lo(p.map(([_, v]) => ({ name: _, data: g.encode(ko + v) })));
}
function $o(t, r, o, s) {
  const l = t.map(cr), m = Math.max(0, l.findIndex((T) => T !== "count")), g = [];
  let p = 1, _ = 0;
  const v = (T, I) => {
    _ = Math.max(_, I), g.push(`<row r="${p}"${I ? ` outlineLevel="${I}"` : ""}>${T.join("")}</row>`), p++;
  }, C = (T) => t.map((I, A) => A === m ? Mt($e(A, p), T, s.id("General", !0)) : ""), y = (T, I, A, B) => t.map((O, G) => {
    const Q = l[G];
    if (Q === "none") return G === m ? Mt($e(G, p), T, s.id("General", !0)) : "";
    if (A < I) return "";
    const Ue = en(B, O, Q), fe = Ue !== null && Q !== "count" && O.type === "percent" ? Ue / 100 : Ue, Be = s.id(Q === "count" ? "#,##0" : tn(O), !0), pe = `${$e(G, I)}:${$e(G, A)}`;
    return `<c r="${$e(G, p)}" s="${Be}"><f>SUBTOTAL(${_o[Q]},${pe})</f>${fe === null ? "" : `<v>${fe}</v>`}</c>`;
  }), L = (T, I) => T.flatMap((A) => {
    if (!No(A))
      return v(t.map((G, Q) => So($e(Q, p), A[G.key], G, s)), I), [A];
    v(C(A.label), I);
    const B = p, O = L(A.children, I + 1);
    return v(y(`${A.label} total`, B, p - 1, O), I), O;
  });
  v(t.map((T, I) => Mt($e(I, 1), T.label, s.id("General", !0))), 0);
  const P = L(r, 0);
  (o.totals ?? !0) && p > 2 && l.some((T) => T !== "none") && v(y("Total", 2, p - 1, P), 0);
  const N = Math.max(0, o.freezeColumns ?? 0), w = `<pane${N ? ` xSplit="${N}"` : ""} ySplit="1" topLeftCell="${$e(N, 2)}" activePane="${N ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, H = t.map((T, I) => {
    const A = Math.round((o.widths?.[I] ?? T.width ?? 140) / 7 * 100) / 100;
    return `<col min="${I + 1}" max="${I + 1}" width="${A}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${on}" xmlns:r="${ht}"><sheetViews><sheetView workbookViewId="0">${w}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${_ ? ` outlineLevelRow="${_}"` : ""}/>` + (H.length ? `<cols>${H.join("")}</cols>` : "") + `<sheetData>${g.join("")}</sheetData></worksheet>`;
}
function No(t) {
  return Array.isArray(t.children);
}
function So(t, r, o, s) {
  return nt(r) ? "" : typeof r == "number" && Number.isFinite(r) ? Pe(o.type) ? jt(t, o.type === "percent" ? r / 100 : r, s.id(tn(o), !1)) : jt(t, r, s.id("General", !1)) : o.type === "date" && pt(r) ? jt(t, or(r) + xo, s.id(tn(o), !1)) : Mt(t, String(r), 0);
}
function tn(t) {
  const r = t.decimals ?? 0, o = r > 0 ? `.${"0".repeat(r)}` : "";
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
function jt(t, r, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""}><v>${r}</v></c>`;
}
function Mt(t, r, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${an(r)}</t></is></c>`;
}
function $e(t, r) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${r}`;
}
function an(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Mo() {
  const t = [{ format: "General", bold: !1 }], r = [], o = (s) => s === "General" ? 0 : 164 + r.indexOf(s);
  return {
    id(s, l) {
      const m = t.findIndex((g) => g.format === s && g.bold === l);
      return m >= 0 ? m : (s !== "General" && !r.includes(s) && r.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = r.map((m) => `<numFmt numFmtId="${o(m)}" formatCode="${an(m)}"/>`), l = t.map(
        (m) => `<xf numFmtId="${o(m.format)}" fontId="${m.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${on}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const Do = Array.from({ length: 256 }, (t, r) => {
  let o = r;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function zo(t) {
  let r = 4294967295;
  for (const o of t) r = Do[(r ^ o) & 255] ^ r >>> 8;
  return (r ^ 4294967295) >>> 0;
}
function qt(t, r = new Uint8Array()) {
  const o = t.reduce((g, [p]) => g + p, 0), s = new Uint8Array(o + r.length), l = new DataView(s.buffer);
  let m = 0;
  for (const [g, p] of t)
    g === 2 ? l.setUint16(m, p, !0) : l.setUint32(m, p, !0), m += g;
  return s.set(r, o), s;
}
function Lo(t) {
  const r = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const C of t) {
    const y = r.encode(C.name), L = zo(C.data), P = C.data.length, N = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, L], [4, P], [4, P], [2, y.length], [2, 0]], w = qt([[4, 67324752], ...N], y);
    s.push(qt([[4, 33639248], [2, 20], ...N, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], y)), o.push(w, C.data), l += w.length + P;
  }
  const m = s.reduce((C, y) => C + y.length, 0), g = qt([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, m], [4, l], [2, 0]]), p = [...o, ...s, g], _ = new Uint8Array(p.reduce((C, y) => C + y.length, 0));
  let v = 0;
  for (const C of p)
    _.set(C, v), v += C.length;
  return _;
}
const To = {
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
function K({ name: t, size: r = 16, strokeWidth: o = 1.75, ...s }) {
  return /* @__PURE__ */ u(
    "svg",
    {
      width: r,
      height: r,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: o,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": !0,
      ...s,
      children: To[t].map(([l, m], g) => /* @__PURE__ */ u(l, { ...m }, g))
    }
  );
}
const Io = "_root_zc767_1", Eo = "_popover_zc767_36", Fo = "_toolbar_zc767_67", Ao = "_toolbarRow_zc767_76", Ro = "_search_zc767_85", Po = "_rowCount_zc767_130", Uo = "_toolSpacer_zc767_139", Bo = "_toolGroup_zc767_144", Oo = "_toolIcon_zc767_152", Ho = "_toolButton_zc767_153", Ko = "_bulkCount_zc767_202", Vo = "_toolLabel_zc767_218", Wo = "_scroller_zc767_231", Go = "_grid_zc767_239", Yo = "_head_zc767_245", jo = "_headRow_zc767_252", qo = "_filterRow_zc767_253", Xo = "_gutterHead_zc767_262", Zo = "_headCell_zc767_274", Jo = "_sortButton_zc767_288", Qo = "_headLabel_zc767_319", ea = "_sortIcon_zc767_325", ta = "_sortPriority_zc767_347", na = "_headMenuButton_zc767_363", ra = "_resizer_zc767_394", oa = "_cell_zc767_430", aa = "_totalCell_zc767_431", sa = "_filterCell_zc767_432", la = "_body_zc767_468", ca = "_row_zc767_130", ia = "_gutter_zc767_262", da = "_rowNumber_zc767_507", ua = "_checkbox_zc767_519", ha = "_checkboxMark_zc767_558", fa = "_value_zc767_629", pa = "_groupToggle_zc767_663", ma = "_groupLabel_zc767_685", ga = "_groupCount_zc767_690", ya = "_rectLayer_zc767_697", ba = "_selection_zc767_708", wa = "_activeCell_zc767_709", va = "_fillPreview_zc767_710", ka = "_fillHandle_zc767_741", xa = "_editor_zc767_767", _a = "_options_zc767_814", Ca = "_option_zc767_814", $a = "_foot_zc767_848", Na = "_totalsRow_zc767_854", Sa = "_totalLabel_zc767_879", Ma = "_totalValue_zc767_886", Da = "_filterInput_zc767_912", za = "_filterSelect_zc767_913", La = "_filterSelectText_zc767_967", Ta = "_empty_zc767_978", Ia = "_emptyButton_zc767_989", Ea = "_skeleton_zc767_1003", Fa = "_statusBar_zc767_1018", Aa = "_address_zc767_1031", Ra = "_stats_zc767_1037", Pa = "_stat_zc767_1018", Ua = "_statLabel_zc767_1050", Ba = "_statValue_zc767_1054", Oa = "_status_zc767_1018", Ha = "_statusText_zc767_1066", Ka = "_statusAction_zc767_1074", Va = "_srOnly_zc767_1089", Wa = "_counter_zc767_1100", Ga = "_digit_zc767_1104", Ya = "_digitSizer_zc767_1110", ja = "_glyph_zc767_1114", qa = "_menuItem_zc767_1193", Xa = "_menuSeparator_zc767_1224", Za = "_menuScroll_zc767_1230", Ja = "_menuCheck_zc767_1235", Qa = "_menuText_zc767_1260", es = "_menuMeta_zc767_1268", ts = "_menuFooter_zc767_1275", ns = "_menuLink_zc767_1283", rs = "_datePopover_zc767_1304", os = "_calendar_zc767_1309", as = "_calendarHeader_zc767_1313", ss = "_calendarTitle_zc767_1322", ls = "_calendarNav_zc767_1331", cs = "_calendarToday_zc767_1338", is = "_calendarNavButton_zc767_1339", ds = "_calendarWeekdays_zc767_1362", us = "_calendarWeek_zc767_1362", hs = "_calendarGrid_zc767_1382", fs = "_calendarDay_zc767_1387", ps = "_calendarDayNumber_zc767_1406", h = {
  root: Io,
  popover: Eo,
  toolbar: Fo,
  toolbarRow: Ao,
  search: Ro,
  rowCount: Po,
  toolSpacer: Uo,
  toolGroup: Bo,
  toolIcon: Oo,
  toolButton: Ho,
  bulkCount: Ko,
  toolLabel: Vo,
  scroller: Wo,
  grid: Go,
  head: Yo,
  headRow: jo,
  filterRow: qo,
  gutterHead: Xo,
  headCell: Zo,
  sortButton: Jo,
  headLabel: Qo,
  sortIcon: ea,
  sortPriority: ta,
  headMenuButton: na,
  resizer: ra,
  cell: oa,
  totalCell: aa,
  filterCell: sa,
  body: la,
  row: ca,
  gutter: ia,
  rowNumber: da,
  checkbox: ua,
  checkboxMark: ha,
  value: fa,
  groupToggle: pa,
  groupLabel: ma,
  groupCount: ga,
  rectLayer: ya,
  selection: ba,
  activeCell: wa,
  fillPreview: va,
  fillHandle: ka,
  editor: xa,
  options: _a,
  option: Ca,
  foot: $a,
  totalsRow: Na,
  totalLabel: Sa,
  totalValue: Ma,
  filterInput: Da,
  filterSelect: za,
  filterSelectText: La,
  empty: Ta,
  emptyButton: Ia,
  skeleton: Ea,
  statusBar: Fa,
  address: Aa,
  stats: Ra,
  stat: Pa,
  statLabel: Ua,
  statValue: Ba,
  status: Oa,
  statusText: Ha,
  statusAction: Ka,
  srOnly: Va,
  counter: Wa,
  digit: Ga,
  digitSizer: Ya,
  glyph: ja,
  menuItem: qa,
  menuSeparator: Xa,
  menuScroll: Za,
  menuCheck: Ja,
  menuText: Qa,
  menuMeta: es,
  menuFooter: ts,
  menuLink: ns,
  datePopover: rs,
  calendar: os,
  calendarHeader: as,
  calendarTitle: ss,
  calendarNav: ls,
  calendarToday: cs,
  calendarNavButton: is,
  calendarWeekdays: ds,
  calendarWeek: us,
  calendarGrid: hs,
  calendarDay: fs,
  calendarDayNumber: ps
}, Lt = "cubic-bezier(0.22, 1, 0.36, 1)", ms = (() => {
  const t = 9.090909090909092, r = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    r.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${r.join(", ")})`;
})();
function ut({ text: t }) {
  const r = [...t];
  return /* @__PURE__ */ E("span", { className: h.counter, children: [
    /* @__PURE__ */ u("span", { className: h.srOnly, children: t }),
    /* @__PURE__ */ u("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: r.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ E("span", { className: h.digit, children: [
        /* @__PURE__ */ u("span", { className: h.digitSizer, children: "0" }),
        gs.map((l, m) => /* @__PURE__ */ u("span", { className: h.glyph, "data-on": m === Number(o) || void 0, style: { transform: m === Number(o) ? "none" : `translateY(${(m - Number(o)) * 100}%)` }, children: l }, l))
      ] }, r.length - s) : /* @__PURE__ */ u("span", { children: o }, r.length - s)
    ) })
  ] });
}
const gs = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function Yn({ swapKey: t, reduced: r, className: o, children: s }) {
  return /* @__PURE__ */ u(
    to,
    {
      swapKey: t,
      reduced: !1,
      bare: !0,
      as: "div",
      itemClassName: o,
      onEnter: (l) => l.animate(
        r ? [{ opacity: 0 }, { opacity: 1 }] : [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: r ? 120 : 240, easing: Lt }
      ),
      onExit: (l) => l.animate(
        r ? [{ opacity: 1 }, { opacity: 0 }] : [
          { opacity: 1, filter: "blur(0px)", transform: "none" },
          { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
        ],
        { duration: r ? 100 : 180, easing: Lt, fill: "forwards" }
      ),
      children: s
    }
  );
}
function sn({
  anchor: t,
  onClose: r,
  align: o = "start",
  role: s,
  label: l,
  id: m,
  className: g,
  focusFirst: p = !0,
  offset: _ = 4,
  children: v,
  onKeyDown: C
}) {
  const y = W(null), [L, P] = J(null), N = W(r);
  return N.current = r, Re(() => {
    const w = () => {
      const H = y.current;
      if (!H) return;
      const T = t.getBoundingClientRect(), I = H.offsetWidth, A = H.offsetHeight;
      let B = o === "end" ? T.right - I : T.left;
      B = Math.max(8, Math.min(B, innerWidth - I - 8));
      let O = T.bottom + _, G = !0;
      O + A > innerHeight - 8 && T.top - _ - A > 8 && (O = T.top - _ - A, G = !1), P({ left: B, top: O, origin: `${o === "end" ? "right" : "left"} ${G ? "top" : "bottom"}` });
    };
    return w(), addEventListener("resize", w), addEventListener("scroll", w, !0), () => {
      removeEventListener("resize", w), removeEventListener("scroll", w, !0);
    };
  }, [t, o, _]), tt(() => {
    p === "container" ? y.current?.focus({ preventScroll: !0 }) : p && (y.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? y.current)?.focus({ preventScroll: !0 });
    const w = (H) => {
      const T = H.target;
      y.current?.contains(T) || t.contains(T) || N.current("outside");
    };
    return document.addEventListener("pointerdown", w, !0), () => document.removeEventListener("pointerdown", w, !0);
  }, [t, p]), eo(
    /* @__PURE__ */ u(
      "div",
      {
        ref: y,
        id: m,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${h.popover} ${g ?? ""}`,
        "data-state": "open",
        style: { left: L?.left ?? 0, top: L?.top ?? 0, transformOrigin: L?.origin, opacity: L ? void 0 : 0 },
        onKeyDown: (w) => {
          C?.(w), !w.defaultPrevented && (w.key === "Escape" ? (w.preventDefault(), w.stopPropagation(), N.current("escape")) : w.key === "Tab" && (w.preventDefault(), N.current("tab")));
        },
        children: v
      }
    ),
    document.body
  );
}
const ys = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function Ct({
  anchor: t,
  onClose: r,
  label: o,
  entries: s,
  align: l = "end",
  id: m,
  offset: g,
  byPointer: p = !1
}) {
  const _ = (y) => {
    const L = [...y.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], P = L.indexOf(document.activeElement), N = (w) => {
      y.preventDefault(), L[Math.max(0, Math.min(L.length - 1, w))]?.focus();
    };
    if (y.key === "ArrowDown") N(P + 1);
    else if (y.key === "ArrowUp") N(P < 0 ? L.length - 1 : P - 1);
    else if (y.key === "Home") N(0);
    else if (y.key === "End") N(L.length - 1);
    else if (y.key.length === 1 && /\S/.test(y.key)) {
      const w = y.key.toLowerCase(), H = P + 1;
      for (let T = 0; T < L.length; T++) {
        const I = L[(H + T) % L.length];
        if (I.textContent?.trim().toLowerCase().startsWith(w)) {
          I.focus();
          break;
        }
      }
    }
  }, v = s.some((y) => y.kind === "checkbox"), C = s.map((y, L) => {
    if (y.kind === "separator") return /* @__PURE__ */ u("div", { role: "separator", "aria-orientation": "horizontal", className: h.menuSeparator }, L);
    const P = () => {
      y.disabled || (y.onSelect(), y.keepOpen || r("select"));
    };
    return /* @__PURE__ */ E(
      "div",
      {
        role: ys[y.kind],
        "aria-checked": y.kind === "item" ? void 0 : !!y.checked,
        "aria-disabled": y.disabled || void 0,
        "data-state": y.kind === "item" ? void 0 : y.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: h.menuItem,
        onClick: P,
        onKeyDown: (N) => {
          (N.key === "Enter" || N.key === " ") && (N.preventDefault(), P());
        },
        onPointerMove: (N) => N.currentTarget.focus({ preventScroll: !0 }),
        children: [
          y.kind === "checkbox" ? /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": y.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }) : y.icon && /* @__PURE__ */ u(K, { name: y.icon }),
          /* @__PURE__ */ u("span", { className: h.menuText, children: y.label }),
          y.trailing && /* @__PURE__ */ u(K, { name: y.trailing, size: 14, style: { color: "var(--dg-muted)" } }),
          y.kind === "radio" && y.checked ? /* @__PURE__ */ u("span", { className: h.menuMeta, "data-state": "checked", children: /* @__PURE__ */ u(K, { name: "check", size: 16 }) }) : y.meta && /* @__PURE__ */ u("span", { className: h.menuMeta, children: y.meta })
        ]
      },
      L
    );
  });
  return /* @__PURE__ */ u(sn, { anchor: t, onClose: r, align: l, role: "menu", label: o, id: m, onKeyDown: _, offset: g, focusFirst: p ? "container" : !0, children: v ? /* @__PURE__ */ E(Ae, { children: [
    /* @__PURE__ */ u("div", { className: h.menuScroll, children: C.filter((y, L) => s[L].kind === "checkbox") }),
    C.filter((y, L) => s[L].kind !== "checkbox")
  ] }) : C });
}
const jn = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), qn = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), bs = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], be = 864e5, we = (t) => new Date(t).toISOString().slice(0, 10), Dt = (t) => Date.parse(`${t}T00:00:00Z`), Xn = () => {
  const t = /* @__PURE__ */ new Date();
  return we(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, $t = (t, r) => {
  const o = new Date(Dt(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + r, 1), m = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + r + 1, 0)).getUTCDate();
  return we(l + (Math.min(s, m) - 1) * be);
};
function ws({ value: t, label: r, onPick: o, onCancel: s }) {
  const [l, m] = J(t ?? Xn()), g = W(null), p = W(`dg-cal-${Math.random().toString(36).slice(2)}`).current, _ = new Date(Dt(l)), v = Date.UTC(_.getUTCFullYear(), _.getUTCMonth(), 1), C = v - new Date(v).getUTCDay() * be, y = Xn(), L = _.getUTCMonth();
  tt(() => {
    g.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const P = (N) => {
    const w = Dt(l), H = new Date(w).getUTCDay(), T = {
      ArrowLeft: () => we(w - be),
      ArrowRight: () => we(w + be),
      ArrowUp: () => we(w - 7 * be),
      ArrowDown: () => we(w + 7 * be),
      Home: () => we(w - H * be),
      End: () => we(w + (6 - H) * be),
      PageUp: () => $t(l, N.shiftKey ? -12 : -1),
      PageDown: () => $t(l, N.shiftKey ? 12 : 1)
    };
    T[N.key] ? (N.preventDefault(), m(T[N.key]())) : N.key === "Enter" || N.key === " " ? (N.preventDefault(), o(l)) : N.key === "Escape" && (N.preventDefault(), N.stopPropagation(), s());
  };
  return /* @__PURE__ */ E("section", { className: h.calendar, "aria-labelledby": p, children: [
    /* @__PURE__ */ E("div", { className: h.calendarHeader, children: [
      /* @__PURE__ */ u("h2", { id: p, className: h.calendarTitle, "aria-live": "polite", children: jn.format(v) }),
      /* @__PURE__ */ E("div", { className: h.calendarNav, children: [
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarToday, "aria-label": `Today, ${qn.format(Dt(y))}`, onClick: () => m(y), children: "Today" }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Previous month", onClick: () => m($t(l, -1)), children: /* @__PURE__ */ u(K, { name: "chevron-left" }) }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Next month", onClick: () => m($t(l, 1)), children: /* @__PURE__ */ u(K, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: h.calendarWeekdays, "aria-hidden": !0, children: bs.map((N) => /* @__PURE__ */ u("span", { children: N }, N)) }),
    /* @__PURE__ */ u("div", { ref: g, role: "grid", className: h.calendarGrid, "aria-label": `${r}, ${jn.format(v)}`, onKeyDown: P, children: [0, 1, 2, 3, 4, 5].map((N) => /* @__PURE__ */ u("div", { role: "row", className: h.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((w) => {
      const H = C + (N * 7 + w) * be, T = we(H);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": T,
          "aria-label": qn.format(H),
          "aria-selected": T === t,
          tabIndex: T === l ? 0 : -1,
          "data-outside": new Date(H).getUTCMonth() !== L || void 0,
          "data-today": T === y || void 0,
          className: h.calendarDay,
          onClick: () => o(T),
          children: /* @__PURE__ */ u("span", { className: h.calendarDayNumber, children: new Date(H).getUTCDate() })
        },
        w
      );
    }) }, N)) })
  ] });
}
const Xt = { compact: 32, standard: 40, comfortable: 48 }, vs = 40, Nt = 6, ks = 560, xs = [], _s = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), Fe = (t, r) => ({ anchor: { r: t, c: r }, focus: { r: t, c: r }, active: { r: t, c: r } }), ie = (t, r, o) => Math.max(r, Math.min(o, t)), X = (t, r, o = `${r}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? r : o}`, Zt = (t) => {
  let r = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) r = String.fromCharCode(65 + (o - 1) % 26) + r;
  return r;
}, Cs = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", $s = () => typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform), Jt = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function Qt(t) {
  return t.aggregate ?? cr(t);
}
function nn(t, r, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (r.decimals ?? 0) + 1 : r.decimals;
  return de(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...r, decimals: s });
}
function Ns(t, r, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || r.type === "percent") return nn(t, r, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${r.type === "currency" ? "$" : ""}${s}`;
}
function Zn(t, r, o) {
  const s = URL.createObjectURL(new Blob([r], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
const Ne = { stiffness: 615, damping: 49.6, eps: 0.05, restSpeed: 0.05 };
class Ss {
  sel = [new _e(0, Ne), new _e(0, Ne), new _e(0, Ne), new _e(0, Ne)];
  act = [new _e(0, Ne), new _e(0, Ne), new _e(0, Ne), new _e(0, Ne)];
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
  aim(r, o, s) {
    const l = (g, p) => {
      g[0].target = p.x, g[1].target = p.y, g[2].target = p.w, g[3].target = p.h;
    };
    r && l(this.sel, r), o && l(this.act, o);
    const m = r && r.pinned !== this.selPinned || o && o.pinned !== this.actPinned;
    if (this.selPinned = r?.pinned ?? !1, this.actPinned = o?.pinned ?? !1, s || this.reduced || !this.started || m) {
      for (const g of [...this.sel, ...this.act]) g.snap();
      this.started = !0, this.render();
      return;
    }
    this.raf || (this.last = -1, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (r) => {
    this.raf = 0;
    let o = this.last < 0 ? 1 / 60 : Math.min((r - this.last) / 1e3, 0.05);
    this.last = r;
    const s = [...this.sel, ...this.act];
    for (; o > 0; ) {
      const m = Math.min(o, 0.004166666666666667);
      for (const g of s) g.step(m);
      o -= m;
    }
    const l = s.some((m) => !m.resting);
    if (!l) for (const m of s) m.snap();
    this.render(), l && (this.raf = requestAnimationFrame(this.frame));
  };
  render() {
    this.write(this.el.selLayer, this.el.sel, this.sel, this.selPinned), this.write(this.el.actLayer, this.el.act, this.act, this.actPinned);
  }
  write(r, o, s, l) {
    if (!o || !r) return;
    const [m, g, p, _] = s.map((y) => Math.round(y.x * 1e3) / 1e3);
    l ? r.setAttribute("data-pinned", "true") : r.removeAttribute("data-pinned"), o.style.width = `${p}px`, o.style.height = `${_}px`, o.style.transform = `translateX(${m}px) translateY(${g}px)`;
    const v = this.pinRight + this.scrollLeft - m, C = l || v <= 0 ? -8 : v;
    o.style.clipPath = C === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${C}px)`;
  }
}
const Ms = 40, Jn = "\0loading:";
function Ds(t, r, o, s, l, m) {
  const g = JSON.stringify([r, o, s]), [p, _] = J({ key: g, rowCount: null, blocks: /* @__PURE__ */ new Map() }), v = W(/* @__PURE__ */ new Map()), C = p.key === g ? p : { key: g, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  return tt(() => {
    const y = v.current;
    return () => {
      for (const L of y.values()) L.abort();
      y.clear();
    };
  }, [g, t]), tt(() => {
    if (!t) return;
    const y = t.blockSize ?? 100, L = C.rowCount === null ? 0 : Math.max(0, Math.ceil(C.rowCount / y) - 1), P = ie(Math.floor(l / y), 0, L), N = ie(Math.floor(Math.max(l, m - 1) / y), 0, L);
    for (let w = P; w <= N; w++) {
      if (C.blocks.has(w) || v.current.has(w)) continue;
      const H = new AbortController();
      v.current.set(w, H), t.getRows({ start: w * y, end: (w + 1) * y, sort: r, filters: o, search: s, signal: H.signal }).then((T) => {
        H.signal.aborted || (v.current.delete(w), _((I) => {
          const A = I.key === g ? I : { blocks: /* @__PURE__ */ new Map() }, B = new Map(A.blocks);
          for (B.set(w, T.rows); B.size > Ms; ) {
            const O = [...B.keys()].sort((G, Q) => Math.abs(Q - w) - Math.abs(G - w))[0];
            B.delete(O);
          }
          return { key: g, rowCount: T.rowCount, blocks: B, totals: T.totals ?? A.totals };
        }));
      }).catch(() => v.current.delete(w));
    }
  }, [t, g, C.rowCount, C.blocks, l, m]), C;
}
const zs = Zr(function(r) {
  const o = { transform: `translateY(${r.y}px)` };
  if (r.item.kind === "group") {
    const p = r.item;
    return /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": r.ariaRow, "aria-level": p.level + 1, "aria-expanded": p.expanded, className: h.row, "data-group-row": "", "data-key": p.path, style: o, children: [
      r.gutter && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter }),
      r.groupCells
    ] });
  }
  const { r: s } = r.item, l = r.row, m = r.gutter ? 2 : 1, g = l ? String(l[r.cols[0]?.key] ?? l.id) : "";
  return /* @__PURE__ */ E(
    "div",
    {
      role: "row",
      "aria-rowindex": r.ariaRow,
      "aria-selected": r.gutter ? r.checked : void 0,
      "aria-level": r.grouped ? r.item.level + 1 : void 0,
      "aria-busy": l ? void 0 : !0,
      className: h.row,
      "data-id": r.item.id,
      "data-editing": r.editC >= 0 || void 0,
      style: o,
      children: [
        r.gutter && /* @__PURE__ */ E("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter, "data-in-range": r.rangeC0 >= 0 || void 0, children: [
          r.rowNumbers && /* @__PURE__ */ u("span", { className: h.rowNumber, "aria-hidden": !0, children: s + 1 }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              role: "checkbox",
              "aria-checked": r.checked,
              "aria-label": `Select ${g}`,
              tabIndex: -1,
              className: h.checkbox,
              "data-state": r.checked ? "on" : "off",
              "data-check": s,
              children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) })
            }
          )
        ] }),
        r.cols.map((p) => {
          const _ = r.editC === p.index;
          return /* @__PURE__ */ u(
            "div",
            {
              id: `${r.baseId}-${s}-${p.index}`,
              role: "gridcell",
              "aria-colindex": p.index + m,
              "aria-selected": r.rangeC0 >= 0 && p.index >= r.rangeC0 && p.index <= r.rangeC1,
              "aria-readonly": p.editable ? void 0 : !0,
              className: h.cell,
              "data-pinned": p.pinned || void 0,
              "data-pin-edge": p.pinEdge || void 0,
              "data-num": p.num || void 0,
              "data-editing": _ || void 0,
              "data-r": s,
              "data-c": p.index,
              style: { width: p.w, left: p.pinned ? p.x : void 0 },
              children: _ ? r.editor : l ? /* @__PURE__ */ u("span", { className: h.value, children: de(l[p.key], p.col) }) : /* @__PURE__ */ u("span", { className: h.skeleton })
            },
            p.key
          );
        })
      ]
    }
  );
});
function Hs(t) {
  const {
    columns: r,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: m = !0,
    selectionStats: g = !0,
    toolbar: p = !0,
    totals: _ = !0,
    exportFormats: v = ["csv"],
    bulkActions: C,
    canDeleteRows: y = !0,
    exportFileName: L,
    loading: P = !1,
    emptyMessage: N = "No rows yet",
    dataSource: w
  } = t, H = Jr().replace(/:/g, ""), T = Qr(), I = !!w, [A, B] = Ce(t.rows, () => t.defaultRows ?? xs, t.onRowsChange), [O, G] = Ce(t.sort, () => t.defaultSort ?? [], t.onSortChange), [Q, Ue] = Ce(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [fe, Be] = Ce(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [pe, Tt] = Ce(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? r.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [rt, ln] = Ce(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (r.some((e) => e.pinned) ? r.filter((e) => e.pinned).map((e) => e.key) : r.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [Oe, ur] = Ce(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [cn, hr] = Ce(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [mt, It] = J(""), [Se, dn] = J(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [un, fr] = J({}), [ot, hn] = J(() => /* @__PURE__ */ new Set()), [gt, Et] = J(() => Fe(0, 0)), [U, oe] = J(null), [V, fn] = J(null), [He, pn] = J(null), [pr, mr] = J(""), [yt, mn] = J(null), [ee, gr] = J({ top: 0, height: 400, left: 0, width: 0 }), Y = Xt[Oe], ve = l ? m ? 48 : 40 : 0, te = ce(() => new Set(fe), [fe]), yr = ce(() => new Map(A.map((e) => [e.id, e])), [A]), Me = W(A);
  Me.current = A;
  const z = ce(() => {
    const e = new Set(pe), n = new Set(rt), a = r.filter(($) => !e.has($.key)), c = [...a.filter(($) => n.has($.key)), ...a.filter(($) => !n.has($.key))], i = c.map(($) => un[$.key] ?? $.width ?? 140), d = c.filter(($) => n.has($.key)).length, f = i.slice(0, d).reduce(($, D) => $ + D, 0), k = ee.width ? ee.width * 0.55 - ve : 1 / 0, b = f > k && k > 0 ? k / f : 1, S = i.map(($, D) => D < d ? Math.max(c[D].minWidth ?? 72, Math.floor($ * b)) : $), x = S.reduce(($, D) => $ + D, 0) + ve;
    ee.width > x && S.length && (S[S.length - 1] += ee.width - x);
    let M = ve;
    return c.map(($, D) => {
      const Z = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: D,
        x: M,
        w: S[D],
        pinned: D < d,
        pinEdge: D === d - 1,
        num: Pe(Z),
        editable: $.editable !== !1 && !I,
        options: Z === "select" ? $.options : void 0
      };
      return M += S[D], he;
    });
  }, [r, pe, rt, un, ve, ee.width, I]), De = W(z);
  De.current = z;
  const ze = z.filter((e) => e.pinned).reduce((e, n) => Math.max(e, n.x + n.w), ve), br = z.length ? z[z.length - 1].x + z[z.length - 1].w : ve, Ke = Ee(
    (e) => {
      if (e.col.options) return e.col.options;
      const n = /* @__PURE__ */ new Set();
      for (const a of A) {
        const c = a[e.key];
        if (c != null && c !== "" && n.add(String(c)), n.size >= 200) break;
      }
      return [...n];
    },
    [A]
  ), Ft = Pn(Q), At = Pn(mt), wr = ce(() => A.map((e) => e.id).join(""), [A]), gn = Math.max(0, Math.floor(ee.top / Xt[Oe]) - Nt), me = Ds(w, O, Ft, At, gn, gn + Math.ceil(ee.height / Xt[Oe]) + 2 * Nt), yn = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const n of me.blocks.values()) for (const a of n) e.set(a.id, a);
    return e;
  }, [me.blocks]), q = w ? yn : yr, vr = z.map((e) => e.key).join(""), bn = ce(() => {
    if (w) return [];
    const e = Me.current, n = De.current.map((d) => d.col), a = ho(r, Ft, At, n), c = a ? e.filter(a) : e;
    return (O.length ? Kn(c, O, r) : c).map((d) => d.id);
  }, [r, Ft, At, O, vr, wr, w]), ge = ce(() => cn.filter((e) => r.some((n) => n.key === e)), [cn, r]), R = ce(() => {
    if (w) {
      const d = w.blockSize ?? 100, f = me.rowCount ?? d, k = Array.from({ length: f }, (b, S) => me.blocks.get(Math.floor(S / d))?.[S % d]?.id ?? `${Jn}${S}`);
      return { items: k.map((b, S) => ({ kind: "row", id: b, r: S, level: 0 })), ids: k, itemOf: k.map((b, S) => S), filteredIds: k };
    }
    const e = bn.filter((d) => q.has(d));
    if (!ge.length || I)
      return { items: e.map((d, f) => ({ kind: "row", id: d, r: f, level: 0 })), ids: e, itemOf: e.map((d, f) => f), filteredIds: e };
    const n = [], a = [], c = [], i = (d, f, k) => {
      const b = ge[f], S = r.find((D) => D.key === b), x = /* @__PURE__ */ new Map();
      for (const D of d) {
        const Z = q.get(D)[b] ?? null, he = Z === null || Z === "" ? "" : String(Z);
        let Qe = x.get(he);
        Qe || x.set(he, Qe = { value: Z, ids: [] }), Qe.ids.push(D);
      }
      const M = O.find((D) => D.key === b)?.dir ?? "asc", $ = Kn(
        [...x.values()].map((D, Z) => ({ id: String(Z), [b]: D.value })),
        [{ key: b, dir: M }],
        r
      ).map((D) => [...x.values()][Number(D.id)]);
      for (const D of $) {
        const Z = `${k}${b}=${D.value ?? ""}`, he = !ot.has(Z);
        if (n.push({ kind: "group", path: Z, key: b, value: D.value, label: D.value === null || D.value === "" ? "(Empty)" : de(D.value, S), level: f, ids: D.ids, expanded: he }), !!he)
          if (f + 1 < ge.length) i(D.ids, f + 1, Z);
          else
            for (const Qe of D.ids)
              c.push(n.length), n.push({ kind: "row", id: Qe, r: a.length, level: f + 1 }), a.push(Qe);
      }
    };
    return i(e, 0, ""), { items: n, ids: a, itemOf: c, filteredIds: e };
  }, [bn, q, ge, ot, r, O, I, w, me]), ke = W(R);
  ke.current = R;
  const Ve = R.ids.length, Le = z.length, kr = !w && R.filteredIds.length !== A.length, Te = ce(() => {
    const e = (n) => ({ r: ie(n.r, 0, Math.max(0, Ve - 1)), c: ie(n.c, 0, Math.max(0, Le - 1)) });
    return { anchor: e(gt.anchor), focus: e(gt.focus), active: e(gt.active) };
  }, [gt, Ve, Le]), F = _s(Te), ne = Te.active, re = Ve === 0 || Le === 0, Rt = W(null), We = W(null), Ge = W(null), at = W(null), ae = W(null);
  ae.current || (ae.current = new Ss()), ae.current.reduced = T;
  const wn = W(null), se = W({ sel: Te, edit: U, view: R, cols: z, rows: A, checked: te, range: F });
  se.current = { sel: Te, edit: U, view: R, cols: z, rows: A, checked: te, range: F };
  const st = W([]), Pt = W(null), lt = vs + (Se ? 40 : 0), bt = _ ? 40 : 0, xr = R.items.length * Y, _r = W(0), j = Ee((e, n = !1, a) => {
    mr(e), n && pn({ text: e, key: ++_r.current, action: a });
  }, []);
  Re(() => {
    const e = We.current;
    if (!e) return;
    let n = 0;
    const a = () => {
      n = 0, gr(
        (d) => d.top === e.scrollTop && d.height === e.clientHeight && d.left === e.scrollLeft && d.width === e.clientWidth ? d : { top: e.scrollTop, height: e.clientHeight, left: e.scrollLeft, width: e.clientWidth }
      );
    }, c = () => {
      ae.current.scrollLeft = e.scrollLeft, ae.current.render(), Rt.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0), n || (n = requestAnimationFrame(a));
    };
    a();
    const i = new ResizeObserver(() => a());
    return i.observe(e), e.addEventListener("scroll", c, { passive: !0 }), () => {
      i.disconnect(), e.removeEventListener("scroll", c), cancelAnimationFrame(n);
    };
  }, []);
  const wt = Ee(
    (e) => {
      const n = ke.current, a = De.current;
      if (!n.ids.length || !a.length) return null;
      const c = a[e.c0], i = a[e.c1], d = n.itemOf[e.r0] * Y, f = (n.itemOf[e.r1] + 1) * Y;
      return { x: c.x, y: d, w: i.x + i.w - c.x, h: f - d, pinned: c.pinned };
    },
    [Y]
  ), Ut = `${z.map((e) => `${e.key}:${e.w}`).join(",")}|${Y}|${R.items.length}|${Se}`, vn = W(Ut);
  Re(() => {
    const e = ae.current;
    e.pinRight = ze, e.scrollLeft = We.current?.scrollLeft ?? 0;
    const n = vn.current !== Ut;
    vn.current = Ut, e.aim(wt(F), wt({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), n);
  }), tt(() => () => ae.current.stop(), []), Re(() => {
    const e = wn.current;
    if (!e) return;
    const n = yt ? wt(yt) : null;
    e.style.display = n ? "block" : "none", n && (e.style.width = `${n.w}px`, e.style.height = `${n.h}px`, e.style.transform = `translateX(${n.x}px) translateY(${n.y}px)`);
  }, [yt, wt]), Re(() => {
    if (!st.current.length) return;
    const e = st.current;
    st.current = [];
    const n = ke.current, a = new Map(n.ids.map((c, i) => [c, i]));
    for (const { id: c, key: i } of e) {
      const d = a.get(c), f = De.current.find((k) => k.key === i);
      d === void 0 || !f || document.getElementById(`${H}-${d}-${f.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: T ? 400 : 900, easing: Lt, pseudoElement: "::before" });
    }
  }), Re(() => {
    const e = Pt.current;
    if (!e || (Pt.current = null, T)) return;
    const n = Ge.current?.querySelector(`.${h.body}`);
    if (!n) return;
    const a = ke.current, c = new Map(a.items.map((i, d) => [i.kind === "row" ? i.id : i.path, d]));
    for (const i of n.querySelectorAll("[data-id], [data-key]")) {
      const d = i.dataset.id ?? i.dataset.key, f = c.get(d);
      if (f === void 0) continue;
      const k = e.get(d), b = f * Y;
      k === void 0 ? i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Lt }) : k !== b && i.animate([{ transform: `translateY(${k}px)` }, { transform: `translateY(${b}px)` }], { duration: 700, easing: ms });
    }
  }, [R, Y, T]);
  const Cr = () => {
    if (!Ge.current?.querySelector(`.${h.body}`)) return;
    const n = /* @__PURE__ */ new Map();
    ke.current.items.forEach((a, c) => {
      const i = c * Y;
      i >= ee.top - 400 && i <= ee.top + ee.height + 400 && n.set(a.kind === "row" ? a.id : a.path, i);
    }), Pt.current = n;
  }, Ye = W({ past: [], future: [] }), [, kn] = J(0), Bt = Ee(
    (e, n, a, c) => {
      const i = Me.current;
      Me.current = e, B(e), Ye.current = { past: [...Ye.current.past, { before: i, after: e, cells: n, label: a }].slice(-100), future: [] }, kn((d) => d + 1), c && st.current.push(...n);
    },
    [B]
  ), ct = Ee(
    (e) => {
      const n = Ye.current, a = (e ? n.future : n.past).at(-1);
      if (!a) {
        j(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const c = e ? a.after : a.before;
      Me.current = c, B(c), Ye.current = e ? { past: [...n.past, a], future: n.future.slice(0, -1) } : { past: n.past.slice(0, -1), future: [...n.future, a] }, kn((i) => i + 1), st.current.push(...a.cells), j(e ? "Redone" : "Undone", !0);
    },
    [B, j]
  ), vt = (e, n, a) => {
    const c = ke.current, i = De.current, d = /* @__PURE__ */ new Map(), f = [];
    for (const b of e) {
      const S = i[b.c], x = c.ids[b.r];
      if (!S || !x || !S.editable) continue;
      const M = q.get(x);
      if (!M || (M[S.key] ?? null) === b.value) continue;
      let $ = d.get(x);
      $ || d.set(x, $ = {}), $[S.key] = b.value, f.push({ id: x, key: S.key });
    }
    if (!f.length)
      return j(n(0), !0), 0;
    const k = Me.current.map((b) => d.has(b.id) ? { ...b, ...d.get(b.id) } : b);
    return Bt(k, f, n(f.length), a), j(n(f.length), !0), f.length;
  }, Ot = Ee(
    (e, n) => {
      const a = We.current, c = ke.current, i = De.current[n];
      if (!a || e < 0 || !i) return;
      const d = c.itemOf[e] * Y, f = a.clientHeight - lt - bt;
      d < a.scrollTop ? a.scrollTop = d : d + Y > a.scrollTop + f && (a.scrollTop = d + Y - f), i.pinned || (i.x - ze < a.scrollLeft ? a.scrollLeft = i.x - ze : i.x + i.w > a.scrollLeft + a.clientWidth && (a.scrollLeft = i.x + i.w - a.clientWidth));
    },
    [Y, lt, bt, ze]
  ), le = Ee(
    (e, n = !0) => {
      Et(e), n && Ot(e.focus.r, e.focus.c);
    },
    [Ot]
  ), ye = () => Ge.current?.focus({ preventScroll: !0 }), je = (e, n, a, c, i = {}) => {
    const d = z[n], f = R.ids[e];
    if (!d || !f) return;
    if (!d.editable) {
      j(`${d.col.label} is read only`);
      return;
    }
    const b = q.get(f)[d.key], S = d.col.type === "date" || d.num ? b == null ? "" : String(b) : de(b, d.col), x = c ?? S, M = d.options ?? (d.col.type === "select" ? Ke(d) : []), $ = Math.max(0, M.findIndex((D) => D.toLowerCase() === x.toLowerCase()));
    Et(Fe(e, n)), Ot(e, n), oe({ r: e, c: n, text: x, mode: a, invalid: !1, shake: 0, list: !!i.list || a === "replace" && d.col.type === "select", highlight: $, calendar: !!i.calendar });
  }, xn = () => {
    oe(null), requestAnimationFrame(ye);
  }, Ie = (e, n) => {
    const a = se.current.edit;
    if (!a) return !0;
    const c = z[a.c], i = R.ids[a.r], d = n ?? a.text, f = Yt(d, c.col, c.col.type === "select" ? Ke(c) : void 0);
    if (!f.ok)
      return oe({ ...a, invalid: !0, shake: a.shake + 1 }), j(`${c.col.label} needs ${c.col.type === "date" ? "a real day such as 2026-01-31" : c.num ? "a number" : "one of the options"}`), !1;
    const k = q.get(i);
    if (k && (k[c.key] ?? null) !== f.value) {
      const b = Me.current.map((S) => S.id === i ? { ...S, [c.key]: f.value } : S);
      Bt(b, [{ id: i, key: c.key }], `Edited ${c.col.label}`, !1), j(`${c.col.label} set to ${de(f.value, c.col) || "empty"}`);
    }
    return oe(null), e && le(Fe(ie(a.r + e.r, 0, Ve - 1), ie(a.c + e.c, 0, Le - 1))), requestAnimationFrame(ye), !0;
  };
  Re(() => {
    if (U && !U.calendar && document.activeElement !== at.current) {
      const e = at.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const n = e.value.length;
      e.setSelectionRange(n, n);
    }
  }, [U]);
  const _n = (e, n = !1) => {
    const a = [];
    for (let c = e.r0; c <= e.r1; c++) {
      const i = q.get(R.ids[c]), d = [];
      for (let f = e.c0; f <= e.c1; f++) {
        const k = z[f], b = i?.[k.key];
        d.push(n && b != null && (k.num || k.col.type === "date") ? String(b) : de(b, k.col));
      }
      a.push(d);
    }
    return a;
  }, Cn = (e, n) => {
    const a = [];
    for (let c = e.r0; c <= e.r1; c++) for (let i = e.c0; i <= e.c1; i++) a.push({ r: c, c: i, value: z[i].col.type === "text" || !z[i].col.type ? "" : null });
    return vt(a, n, !1);
  };
  tt(() => {
    const e = () => document.activeElement === Ge.current, n = (c) => {
      if (!e() || se.current.edit || !c.clipboardData) return;
      c.preventDefault();
      const i = se.current.range;
      c.clipboardData.setData("text/plain", Vn(_n(i, !0))), c.clipboardData.setData("text/html", go(_n(i)));
      const d = (i.r1 - i.r0 + 1) * (i.c1 - i.c0 + 1);
      c.type === "cut" && !I ? Cn(i, (f) => `Cleared ${X(f, "cell")}`) : j(`Copied ${X(d, "cell")}`, !0);
    }, a = (c) => {
      if (!e() || se.current.edit || !c.clipboardData || I) return;
      c.preventDefault();
      const i = c.clipboardData.getData("text/html"), d = i && yo(i) || po(c.clipboardData.getData("text/plain"));
      !d.length || !d[0].length || $r(d);
    };
    return document.addEventListener("copy", n), document.addEventListener("cut", n), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", n), document.removeEventListener("cut", n), document.removeEventListener("paste", a);
    };
  });
  const $r = (e) => {
    const n = se.current.range, a = e.length, c = Math.max(...e.map((M) => M.length)), i = n.r1 - n.r0 + 1, d = n.c1 - n.c0 + 1, f = i % a === 0 && d % c === 0, k = f ? i : Math.min(a, Ve - n.r0), b = f ? d : Math.min(c, Le - n.c0), S = [];
    let x = 0;
    for (let M = 0; M < k; M++)
      for (let $ = 0; $ < b; $++) {
        const D = z[n.c0 + $];
        if (!D.editable) continue;
        const Z = e[M % a][$ % c] ?? "", he = Yt(Z, D.col, D.col.type === "select" ? Ke(D) : void 0);
        if (!he.ok) {
          x++;
          continue;
        }
        S.push({ r: n.r0 + M, c: n.c0 + $, value: he.value });
      }
    le({ anchor: { r: n.r0, c: n.c0 }, focus: { r: n.r0 + k - 1, c: n.c0 + b - 1 }, active: { r: n.r0, c: n.c0 } }, !1), vt(S, (M) => `Pasted ${X(M, "cell")}${x ? `, skipped ${x} that did not fit` : ""}`, !0);
  }, Nr = (e, n) => {
    const a = [];
    if (n.c0 === e.c0 && n.c1 === e.c1) {
      const i = n.r1 > e.r1, d = i ? n.r1 - e.r1 : e.r0 - n.r0;
      for (let f = e.c0; f <= e.c1; f++) {
        const k = z[f], b = [];
        for (let x = e.r0; x <= e.r1; x++) b.push(q.get(R.ids[x])?.[k.key] ?? null);
        Wn(b, d, i, k.col.type).forEach((x, M) => a.push({ r: i ? e.r1 + 1 + M : n.r0 + M, c: f, value: x }));
      }
    } else {
      const i = n.c1 > e.c1, d = i ? n.c1 - e.c1 : e.c0 - n.c0;
      for (let f = e.r0; f <= e.r1; f++) {
        const k = q.get(R.ids[f]), b = [];
        for (let x = e.c0; x <= e.c1; x++) b.push(k?.[z[x].key] ?? null);
        Wn(b, d, i).forEach((x, M) => {
          const $ = i ? e.c1 + 1 + M : n.c0 + M, D = x === null ? { ok: !0, value: x } : Yt(String(x), z[$].col, z[$].col.type === "select" ? Ke(z[$]) : void 0);
          D.ok && a.push({ r: f, c: $, value: D.value });
        });
      }
    }
    le({ anchor: { r: n.r0, c: n.c0 }, focus: { r: n.r1, c: n.c1 }, active: { ...se.current.sel.active } }, !1), vt(a, (i) => `Filled ${X(i, "cell")}`, !0);
  }, Sr = () => {
    const e = F;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      $n({ ...e, r0: e.r0 - 1 });
    } else $n(e);
  }, $n = (e) => {
    const n = [], a = q.get(R.ids[e.r0]);
    for (let c = e.r0 + 1; c <= e.r1; c++) for (let i = e.c0; i <= e.c1; i++) n.push({ r: c, c: i, value: a?.[z[i].key] ?? null });
    vt(n, (c) => `Filled down ${X(c, "cell")}`, !0);
  }, kt = (e) => {
    const a = (w ? [...R.ids, ...fe.filter((c) => !R.ids.includes(c))] : A.map((c) => c.id)).filter((c) => e.has(c) && !c.startsWith(Jn));
    Be(a);
  }, Mr = (e) => {
    const n = R.ids[e];
    if (!n) return;
    const a = new Set(te);
    a.has(n) ? a.delete(n) : a.add(n), kt(a), j(`${a.has(n) ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, qe = R.filteredIds.length > 0 && R.filteredIds.every((e) => te.has(e)), Ht = !qe && R.filteredIds.some((e) => te.has(e)), Dr = () => {
    kt(qe ? new Set([...te].filter((e) => !R.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...te, ...R.filteredIds])), j(qe ? "Unchecked all rows" : `Checked ${X(R.filteredIds.length, "row")}`);
  }, Xe = w ? [...yn.values()].filter((e) => te.has(e.id)) : A.filter((e) => te.has(e.id)), zr = () => {
    if (!Xe.length) return;
    const e = Xe.length, n = A.filter((a) => !te.has(a.id));
    Bt(n, [], `Deleted ${X(e, "row")}`, !1), Be([]), ye(), j(`Deleted ${X(e, "row")}`, !0, { label: "Undo", run: () => ct(!1) });
  }, it = (e) => {
    Cr(), G(e);
    const n = e[0], a = n && r.find((c) => c.key === n.key);
    j(a ? `Sorted by ${a.label}, ${n.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Lr = (e, n) => {
    const a = O.findIndex((d) => d.key === e), c = a >= 0 ? O[a].dir : null, i = c === null ? "asc" : c === "asc" ? "desc" : null;
    if (!n) return it(i ? [{ key: e, dir: i }] : []);
    if (a < 0) return it([...O, { key: e, dir: "asc" }]);
    it(i ? O.map((d) => d.key === e ? { key: e, dir: i } : d) : O.filter((d) => d.key !== e));
  }, Tr = (e, n) => {
    const a = { ...Q };
    n === void 0 || n === "" ? delete a[e] : a[e] = n, Ue(a);
  }, Ir = () => {
    Ue({}), It(""), j("Filters cleared");
  }, Nn = (e, n) => {
    fr((a) => ({ ...a, [e.key]: ie(Math.round(n), e.col.minWidth ?? 72, ks) }));
  }, Sn = L ?? Cs(o), Mn = (e, n, a) => {
    const c = z.map((i) => i.col);
    if (e === "csv")
      Zn(`${Sn}.csv`, bo(c, n), "text/csv;charset=utf-8");
    else {
      let i = n;
      if (a && ge.length) {
        const f = new Map(n.map((b) => [b.id, b])), k = (b, S) => {
          const x = [];
          let M = b;
          for (; M < R.items.length; ) {
            const $ = R.items[M];
            if ($.level < S) break;
            if ($.kind === "group")
              for (x.push({ label: $.label, children: $.expanded ? k(M + 1, S + 1) : $.ids.map((D) => f.get(D)).filter(Boolean) }), M++; M < R.items.length && R.items[M].level > S; ) M++;
            else
              x.push(f.get($.id)), M++;
          }
          return x;
        };
        i = k(0, 0);
      }
      const d = Co(c, i, { sheetName: o, freezeColumns: z.filter((f) => f.pinned).length, totals: _, widths: z.map((f) => f.w) });
      Zn(`${Sn}.xlsx`, d, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    j(`Exported ${X(n.length, "row")}`, !0);
  }, Dn = (e) => Mn(e, R.filteredIds.map((n) => q.get(n)).filter(Boolean), !0), zn = (e) => Mn(e, Xe, !1), Er = async () => {
    const e = [z.map((n) => n.col.label), ...Xe.map((n) => z.map((a) => de(n[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(Vn(e)), j(`Copied ${X(Xe.length, "row")}`, !0);
    } catch {
      j("Copy was blocked by the browser", !0);
    }
  }, Ln = Math.max(1, Math.floor((ee.height - lt - bt) / Y) - 1), Fr = (e) => {
    if (e.target !== e.currentTarget || re) return;
    const n = $s() ? e.metaKey : e.ctrlKey, a = e.key, { anchor: c, focus: i, active: d } = Te, f = Ve - 1, k = Le - 1, b = (x, M, $) => {
      e.preventDefault(), x = ie(x, 0, f), M = ie(M, 0, k), le($ ? { anchor: c, focus: { r: x, c: M }, active: d } : Fe(x, M));
    }, S = e.shiftKey ? i : d;
    if (a === "ArrowDown" && e.altKey) {
      const x = z[d.c];
      if (x.col.type === "select") return e.preventDefault(), je(d.r, d.c, "edit", void 0, { list: !0 });
      if (x.col.type === "date") return e.preventDefault(), je(d.r, d.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return b(n ? 0 : S.r - 1, S.c, e.shiftKey);
      case "ArrowDown":
        return b(n ? f : S.r + 1, S.c, e.shiftKey);
      case "ArrowLeft":
        return b(S.r, n ? 0 : S.c - 1, e.shiftKey);
      case "ArrowRight":
        return b(S.r, n ? k : S.c + 1, e.shiftKey);
      case "Home":
        return b(n ? 0 : S.r, 0, e.shiftKey);
      case "End":
        return b(n ? f : S.r, k, e.shiftKey);
      case "PageUp":
        return b(S.r - Ln, S.c, e.shiftKey);
      case "PageDown":
        return b(S.r + Ln, S.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? b(d.r - 1, d.c, !1) : je(d.r, d.c, "edit");
      case "Escape":
        if (F.r0 !== F.r1 || F.c0 !== F.c1) return e.preventDefault(), le(Fe(d.r, d.c), !1);
        fe.length && (e.preventDefault(), Be([]), j("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), I || Cn(F, (x) => `Cleared ${X(x, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), le({ anchor: { r: 0, c: F.c0 }, focus: { r: f, c: F.c1 }, active: { r: 0, c: F.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const x = R.ids.slice(F.r0, F.r1 + 1), M = x.every((D) => te.has(D)), $ = new Set(te);
      for (const D of x)
        M ? $.delete(D) : $.add(D);
      kt($), j(`${M ? "Unchecked" : "Checked"} ${X(x.length, "row")}`);
      return;
    }
    if (n) {
      const x = a.toLowerCase();
      return x === "a" ? (e.preventDefault(), le({ anchor: { r: 0, c: 0 }, focus: { r: f, c: k }, active: { r: 0, c: 0 } }, !1)) : x === "d" && !I ? (e.preventDefault(), Sr()) : x === "z" && !I ? (e.preventDefault(), ct(e.shiftKey)) : x === "y" && !I ? (e.preventDefault(), ct(!0)) : void 0;
    }
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !I && (e.preventDefault(), je(d.r, d.c, "replace", a));
  }, Ar = (e) => {
    const n = se.current.edit;
    if (!n) return;
    const a = z[n.c], c = a.col.type === "select", i = c ? Tn(n) : [];
    if (c && n.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const f = i.length;
      f && oe({ ...n, highlight: (n.highlight + (e.key === "ArrowDown" ? 1 : -1) + f) % f });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), c && oe({ ...n, list: !0 }), a.col.type === "date" && oe({ ...n, calendar: !0 });
      return;
    }
    const d = () => c && n.list && i[n.highlight] !== void 0 ? i[n.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Ie({ r: e.shiftKey ? -1 : 1, c: 0 }, d());
        return;
      case "Tab":
        e.preventDefault(), Ie({ r: 0, c: e.shiftKey ? -1 : 1 }, d());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), n.list && c ? oe({ ...n, list: !1 }) : xn();
        return;
    }
    if (n.mode === "replace" && e.key.startsWith("Arrow") && !(c && n.list)) {
      e.preventDefault();
      const f = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Ie({ r: f[0], c: f[1] });
    }
  }, Tn = (e) => {
    const n = z[e.c], a = Ke(n);
    if (e.mode !== "replace") return a;
    const c = e.text.trim().toLowerCase(), i = a.filter((d) => d.toLowerCase().includes(c));
    return i.length ? i : a;
  }, ue = W(null), Rr = (e, n) => {
    const a = We.current, c = a.getBoundingClientRect(), i = e - c.left, d = i < ze ? i : i + a.scrollLeft, f = n - c.top + a.scrollTop - lt, k = ke.current;
    let b = ie(Math.floor(f / Y), 0, k.items.length - 1);
    for (; b < k.items.length - 1 && k.items[b].kind === "group"; ) b++;
    const S = k.items[b];
    let x = S?.kind === "row" ? S.r : k.ids.length - 1;
    x = ie(x, 0, k.ids.length - 1);
    const M = De.current;
    let $ = M.findIndex((D) => d >= D.x && d < D.x + D.w);
    return $ < 0 && ($ = d < ve ? 0 : M.length - 1), i >= ze && M[$]?.pinned && ($ = M.findIndex((D) => !D.pinned)), { r: x, c: Math.max(0, $) };
  }, Kt = () => {
    const e = ue.current, n = We.current;
    if (!e || !n) return;
    const a = n.getBoundingClientRect(), c = 28, i = e.y < a.top + lt + c ? -1 : e.y > a.bottom - bt - c ? 1 : 0, d = e.x < a.left + ze + c && n.scrollLeft > 0 ? -1 : e.x > a.right - c ? 1 : 0;
    (i || d) && (n.scrollTop += i * 14, n.scrollLeft += d * 14, In(e.x, e.y)), e.raf = requestAnimationFrame(Kt);
  }, In = (e, n) => {
    const a = ue.current;
    if (!a) return;
    const c = Rr(e, n), { sel: i, range: d } = se.current;
    if (a.kind === "range")
      (c.r !== i.focus.r || c.c !== i.focus.c) && Et({ anchor: i.anchor, focus: c, active: i.active });
    else {
      const f = c.r - d.r1, k = d.r0 - c.r, b = c.c - d.c1, S = d.c0 - c.c, x = Math.max(f, k), M = Math.max(b, S);
      let $ = null;
      x > 0 && x >= M ? $ = f > 0 ? { ...d, r1: c.r } : { ...d, r0: c.r } : M > 0 && ($ = b > 0 ? { ...d, c1: c.c } : { ...d, c0: c.c }), mn($);
    }
  }, Pr = (e) => {
    if (e.button !== 0 || re) return;
    const n = e.target, a = n.closest("[data-check]");
    if (a) {
      e.preventDefault(), Mr(Number(a.dataset.check));
      return;
    }
    if (n.closest(`.${h.groupToggle}`) || n.closest("input")) return;
    const c = e.pointerType === "touch";
    if (n.closest("[data-fill-handle]")) {
      if (I) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "fill", pointerId: e.pointerId, start: ne, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(Kt);
      return;
    }
    const i = n.closest("[data-r]");
    if (!i || U && !Ie(null))
      return;
    const d = { r: Number(i.dataset.r), c: Number(i.dataset.c) };
    if (c) {
      ue.current = { kind: "range", pointerId: e.pointerId, start: d, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), ye(), e.shiftKey ? le({ anchor: Te.anchor, focus: d, active: Te.active }, !1) : le(Fe(d.r, d.c), !1), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "range", pointerId: e.pointerId, start: d, moved: !1, touch: c, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(Kt);
  }, Ur = (e) => {
    const n = ue.current;
    !n || n.pointerId !== e.pointerId || (Math.abs(e.clientX - n.x) + Math.abs(e.clientY - n.y) > 4 && (n.moved = !0), !(n.touch && n.kind === "range") && (n.x = e.clientX, n.y = e.clientY, In(e.clientX, e.clientY)));
  }, En = (e) => {
    const n = ue.current;
    if (!(!n || n.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(n.raf), ue.current = null, n.kind === "fill") {
        const a = yt;
        mn(null), a && Nr(F, a);
        return;
      }
      n.touch && !n.moved && (n.start.r === ne.r && n.start.c === ne.c && F.r0 === F.r1 && F.c0 === F.c1 ? je(n.start.r, n.start.c, "edit") : le(Fe(n.start.r, n.start.c), !1), ye());
    }
  }, Br = (e) => {
    const n = e.target.closest("[data-r]");
    !n || U || je(Number(n.dataset.r), Number(n.dataset.c), "edit");
  }, Or = (e, n) => {
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget;
    a.setPointerCapture(e.pointerId), a.setAttribute("data-active", "");
    const c = e.clientX, i = n.w, d = (k) => Nn(n, i + k.clientX - c), f = () => {
      a.removeAttribute("data-active"), a.removeEventListener("pointermove", d), a.removeEventListener("pointerup", f), a.removeEventListener("pointercancel", f);
    };
    a.addEventListener("pointermove", d), a.addEventListener("pointerup", f), a.addEventListener("pointercancel", f);
  }, Ze = (e, n, a = !0) => fn((c) => c?.id === e ? null : { id: e, anchor: n, byPointer: a }), dt = (e) => {
    const n = V?.anchor;
    fn(null), e !== "outside" && e !== "select" && n?.focus(), e === "select" && n && document.contains(n) && n.focus();
  }, Hr = (e) => {
    const n = e.col, a = [];
    if (n.sortable !== !1 && a.push(
      { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => it([{ key: e.key, dir: "asc" }]) },
      { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => it([{ key: e.key, dir: "desc" }]) },
      { kind: "separator" }
    ), n.filterable !== !1 && a.push({
      kind: "item",
      label: "Filter",
      icon: "list-filter",
      onSelect: () => {
        dn(!0), requestAnimationFrame(() => Rt.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (n.groupable ?? !Pe(n.type)) && !I) {
      const i = ge.includes(e.key);
      a.push({ kind: "item", label: i ? `Stop grouping by ${n.label}` : `Group by ${n.label}`, icon: "group", onSelect: () => hr(i ? ge.filter((d) => d !== e.key) : [...ge, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => ln(rt.filter((i) => i !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => ln([...rt, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: z.length <= 1, onSelect: () => Tt([...pe, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, Kr = (e) => v.map(
    (n) => n === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), Vt = w ? me.rowCount === null ? "Loading rows" : X(me.rowCount, "row") : kr ? `${R.filteredIds.length.toLocaleString("en-US")} of ${X(A.length, "row")}` : X(A.length, "row"), Fn = re ? "" : F.r0 === F.r1 && F.c0 === F.c1 ? `${Zt(ne.c)}${ne.r + 1}` : `${Zt(F.c0)}${F.r0 + 1}:${Zt(F.c1)}${F.r1 + 1}`, Je = ce(() => {
    if (re) return null;
    let e = 0, n = 0, a = 0;
    const c = /* @__PURE__ */ new Set();
    for (let b = F.r0; b <= F.r1; b++) {
      const S = q.get(R.ids[b]);
      if (S)
        for (let x = F.c0; x <= F.c1; x++) {
          const M = S[z[x].key];
          M == null || M === "" || (e++, typeof M == "number" && z[x].num && (n += M, a++, c.add(z[x].col.type ?? "number")));
        }
    }
    const d = { key: "", label: "", type: c.size === 1 ? [...c][0] : "number", decimals: Math.max(0, ...z.slice(F.c0, F.c1 + 1).filter((b) => b.num).map((b) => b.col.decimals ?? 0)) }, f = d.decimals ?? 0, k = Math.round(n / a * 10 ** (f + 1)) / 10 ** (f + 1);
    return {
      count: e,
      sum: a > 1 ? de(n, d) : null,
      avg: a > 1 ? de(k, { ...d, decimals: Number.isInteger(k * 10 ** f) ? f : f + 1 }) : null
    };
  }, [F.r0, F.r1, F.c0, F.c1, q, R.ids, z, re]), Vr = ce(() => {
    if (!_) return [];
    if (w)
      return z.map((n) => {
        const a = Qt(n.col), c = me.totals?.[n.key];
        return a === "none" || c === void 0 ? null : { kind: a, value: c };
      });
    const e = R.filteredIds.map((n) => q.get(n)).filter(Boolean);
    return z.map((n) => {
      const a = Qt(n.col);
      return a === "none" ? null : { kind: a, value: en(e, n.col, a) };
    });
  }, [_, R.filteredIds, q, z, w, me.totals]), xt = [];
  if (!P) {
    const e = Math.max(0, ee.top - 0), n = Math.max(0, Math.floor(e / Y) - Nt), a = Math.min(R.items.length, Math.ceil((e + ee.height) / Y) + Nt);
    for (let c = n; c < a; c++) xt.push(c);
    for (const c of [ne.r, U?.r ?? -1]) {
      const i = R.itemOf[c];
      i !== void 0 && (i < n || i >= a) && !xt.includes(i) && xt.push(i);
    }
  }
  const An = 2 + (Se ? 1 : 0), _t = l ? 2 : 1, Wt = ge.length > 0 && !I, xe = U ? z[U.c] : null, Rn = U ? `${H}-editor` : "", Wr = (() => {
    if (!U || !xe) return null;
    const e = q.get(R.ids[U.r]), n = e ? String(e[z[0]?.key] ?? e.id) : "", a = xe.col.type === "select", c = xe.col.type === "date", i = a ? Tn(U) : [], d = `${Rn}-options`;
    return /* @__PURE__ */ E(Ae, { children: [
      /* @__PURE__ */ u(
        "input",
        {
          ref: at,
          className: h.editor,
          "aria-label": `${xe.col.label} for ${n}`,
          "aria-invalid": U.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          inputMode: xe.num ? "decimal" : void 0,
          placeholder: c ? "YYYY-MM-DD" : void 0,
          role: a || c ? "combobox" : void 0,
          "aria-haspopup": c ? "dialog" : void 0,
          "aria-expanded": a ? U.list : c ? U.calendar : void 0,
          "aria-controls": a || c ? d : void 0,
          "aria-activedescendant": a && U.list && i.length ? `${d}-${U.highlight}` : void 0,
          value: U.text,
          onChange: (f) => oe({ ...U, text: f.target.value, invalid: !1, highlight: 0, list: a ? U.list || U.mode === "replace" : !1 }),
          onKeyDown: Ar,
          onBlur: (f) => {
            const k = f.relatedTarget;
            k?.closest(`.${h.popover}`) || k === Ge.current || se.current.edit?.calendar || se.current.edit && !Ie(null) && xn();
          }
        },
        U.shake
      ),
      a && U.list && /* @__PURE__ */ u("div", { id: d, role: "listbox", "aria-label": `${xe.col.label} options`, className: h.options, children: i.map((f, k) => /* @__PURE__ */ u(
        "div",
        {
          id: `${d}-${k}`,
          role: "option",
          "aria-selected": k === U.highlight,
          className: h.option,
          "data-active": k === U.highlight || void 0,
          onPointerDown: (b) => {
            b.preventDefault(), b.stopPropagation(), Ie({ r: 0, c: 0 }, f);
          },
          onPointerMove: () => k !== U.highlight && oe({ ...U, highlight: k }),
          children: f
        },
        f
      )) })
    ] });
  })(), Gr = (e) => {
    const n = e.ids.map((a) => q.get(a)).filter(Boolean);
    return z.map((a, c) => {
      const i = Qt(a.col), d = c > 0 && i !== "none" ? en(n, a.col, i) : null, f = d === null ? "" : nn(d, a.col, i);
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
          "aria-label": f ? `${e.label} ${a.col.label} ${Jt[i].toLowerCase()} ${f}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: c === 0 ? /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              className: h.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${r.find((k) => k.key === e.key)?.label} ${e.label}, ${X(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => hn((k) => {
                const b = new Set(k);
                return b.has(e.path) ? b.delete(e.path) : b.add(e.path), b;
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
  }, Gt = fe.length > 0, Yr = Ye.current.past.length > 0 && !I, jr = Ye.current.future.length > 0 && !I, qr = Object.keys(Q).length > 0, Xr = { "--row-h": `${Y}px`, "--gutter-w": `${ve}px` };
  return /* @__PURE__ */ E(
    "div",
    {
      ref: Rt,
      className: h.root,
      "data-density": Oe,
      "data-checking": Gt || void 0,
      "data-row-numbers": m ? void 0 : "false",
      "data-menu-open": V ? "" : void 0,
      style: Xr,
      children: [
        p && /* @__PURE__ */ u("div", { className: h.toolbar, children: /* @__PURE__ */ u(Yn, { swapKey: Gt ? "bulk" : "tools", reduced: T, className: h.toolbarRow, children: Gt ? /* @__PURE__ */ E(Ae, { children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                Be([]), ye();
              },
              children: /* @__PURE__ */ u(K, { name: "x" })
            }
          ),
          /* @__PURE__ */ E("span", { className: h.bulkCount, children: [
            /* @__PURE__ */ u(ut, { text: fe.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          /* @__PURE__ */ E("button", { type: "button", className: h.toolButton, "aria-label": "Copy", onClick: Er, children: [
            /* @__PURE__ */ u(K, { name: "copy" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ u(Qn, { id: "bulk-export", menu: V, formats: v, onOpen: Ze, onExport: zn }),
          C?.map((e) => /* @__PURE__ */ E("button", { type: "button", className: h.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(Xe), children: [
            e.icon,
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: e.label })
          ] }, e.label)),
          y && !I && /* @__PURE__ */ E("button", { type: "button", className: h.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: zr, children: [
            /* @__PURE__ */ u(K, { name: "trash" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ E(Ae, { children: [
          /* @__PURE__ */ E("label", { className: h.search, children: [
            /* @__PURE__ */ u(K, { name: "search" }),
            /* @__PURE__ */ u(
              "input",
              {
                placeholder: "Search",
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: mt,
                onChange: (e) => It(e.target.value),
                onKeyDown: (e) => {
                  e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), ye()) : e.key === "Escape" && (e.preventDefault(), mt ? It("") : ye());
                }
              }
            )
          ] }),
          /* @__PURE__ */ u("span", { className: h.rowCount, "aria-live": "polite", children: Vt }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          !I && /* @__PURE__ */ E("span", { className: h.toolGroup, children: [
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Undo", disabled: !Yr, onClick: () => ct(!1), children: /* @__PURE__ */ u(K, { name: "undo-2" }) }),
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Redo", disabled: !jr, onClick: () => ct(!0), children: /* @__PURE__ */ u(K, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ E("button", { type: "button", className: h.toolButton, "aria-pressed": Se, "aria-label": "Filters", onClick: () => dn(!Se), children: [
            /* @__PURE__ */ u(K, { name: "list-filter" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Filter" })
          ] }),
          /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-haspopup": "menu",
              "aria-expanded": V?.id === "columns",
              "aria-label": "Columns",
              onClick: (e) => Ze("columns", e.currentTarget, e.detail > 0),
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
              "aria-label": `Row density, ${Oe}`,
              onClick: (e) => Ze("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ u(K, { name: "rows-3" })
            }
          ),
          Wt && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-label": ot.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => hn(ot.size ? /* @__PURE__ */ new Set() : new Set(R.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ u(K, { name: ot.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !w && /* @__PURE__ */ u(Qn, { id: "export", menu: V, formats: v, onOpen: Ze, onExport: Dn })
        ] }) }) }),
        /* @__PURE__ */ u("div", { ref: We, className: h.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ E(
          "div",
          {
            ref: Ge,
            className: h.grid,
            role: Wt ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": R.items.length + 1 + (Se ? 1 : 0) + (_ ? 1 : 0),
            "aria-colcount": Le + (l ? 1 : 0),
            "aria-busy": P || void 0,
            "aria-activedescendant": !re && !U && !P ? `${H}-${ne.r}-${ne.c}` : void 0,
            style: { width: br },
            onKeyDown: Fr,
            children: [
              /* @__PURE__ */ E("div", { role: "rowgroup", className: h.head, children: [
                /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": 1, className: h.headRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "columnheader", "aria-colindex": 1, className: h.gutterHead, children: !w && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": qe ? !0 : Ht ? "mixed" : !1,
                      "aria-label": qe ? "Clear row selection" : "Select all rows",
                      className: h.checkbox,
                      "data-state": qe ? "on" : Ht ? "mixed" : "off",
                      onClick: Dr,
                      children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: Ht ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  z.map((e) => /* @__PURE__ */ u(
                    Ls,
                    {
                      c: e,
                      ariaCol: e.index + _t,
                      selected: !re && e.index >= F.c0 && e.index <= F.c1,
                      sort: O,
                      menuOpen: V?.id === `head:${e.key}`,
                      onSort: (n) => Lr(e.key, n),
                      onMenu: (n, a) => Ze(`head:${e.key}`, n, a),
                      onResize: (n) => Nn(e, n),
                      onResizeStart: (n) => Or(n, e)
                    },
                    e.key
                  ))
                ] }),
                Se && /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": 2, className: h.filterRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                  z.map((e) => /* @__PURE__ */ u(
                    Ts,
                    {
                      c: e,
                      ariaCol: e.index + _t,
                      value: Q[e.key],
                      options: e.col.type === "select" ? Ke(e) : [],
                      menu: V,
                      onOpen: Ze,
                      onClose: dt,
                      onChange: (n) => Tr(e.key, n),
                      onDone: ye
                    },
                    e.key
                  ))
                ] })
              ] }),
              /* @__PURE__ */ E(
                "div",
                {
                  role: "rowgroup",
                  className: h.body,
                  style: { height: P ? 6 * Y : re ? 160 : xr },
                  onPointerDown: Pr,
                  onPointerMove: Ur,
                  onPointerUp: En,
                  onPointerCancel: En,
                  onDoubleClick: Br,
                  children: [
                    P && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ E("div", { role: "row", "aria-busy": !0, className: h.row, style: { transform: `translateY(${e * Y}px)` }, children: [
                      l && /* @__PURE__ */ u("div", { className: h.gutter }),
                      z.map((n) => /* @__PURE__ */ u("div", { className: h.cell, "data-pinned": n.pinned || void 0, "data-pin-edge": n.pinEdge || void 0, style: { width: n.w, left: n.pinned ? n.x : void 0 }, children: /* @__PURE__ */ u("span", { className: h.skeleton }) }, n.key))
                    ] }, e)),
                    !P && re && /* @__PURE__ */ E("div", { className: h.empty, style: { width: ee.width || void 0 }, children: [
                      /* @__PURE__ */ u("span", { children: A.length === 0 ? N : "No rows match" }),
                      A.length > 0 && (qr || mt) && /* @__PURE__ */ u("button", { type: "button", className: h.emptyButton, onClick: Ir, children: "Clear filters" })
                    ] }),
                    xt.map((e) => {
                      const n = R.items[e], a = n.kind === "row" ? n.r : -1, c = a >= F.r0 && a <= F.r1 && !re, i = U && U.r === a ? U.c : -1;
                      return /* @__PURE__ */ u(
                        zs,
                        {
                          item: n,
                          row: n.kind === "row" ? q.get(n.id) : void 0,
                          cols: z,
                          y: e * Y,
                          gutter: l,
                          rowNumbers: m,
                          baseId: H,
                          ariaRow: e + An,
                          rangeC0: c ? F.c0 : -1,
                          rangeC1: c ? F.c1 : -1,
                          checked: n.kind === "row" && te.has(n.id),
                          editor: i >= 0 ? Wr : null,
                          editC: i,
                          groupCells: n.kind === "group" ? Gr(n) : null,
                          grouped: Wt
                        },
                        n.kind === "row" ? n.id : n.path
                      );
                    }),
                    !re && !P && /* @__PURE__ */ E(Ae, { children: [
                      /* @__PURE__ */ E("div", { ref: (e) => {
                        ae.current.el.selLayer = e;
                      }, className: h.rectLayer, children: [
                        /* @__PURE__ */ u("div", { ref: (e) => {
                          ae.current.el.sel = e;
                        }, className: h.selection, "data-editing": U ? "" : void 0, "aria-hidden": !0, children: !U && !I && /* @__PURE__ */ u("span", { className: h.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ u("div", { ref: wn, className: h.fillPreview, "aria-hidden": !0, style: { display: "none" } })
                      ] }),
                      /* @__PURE__ */ u("div", { ref: (e) => {
                        ae.current.el.actLayer = e;
                      }, className: h.rectLayer, children: /* @__PURE__ */ u("div", { ref: (e) => {
                        ae.current.el.act = e;
                      }, className: h.activeCell, "aria-hidden": !0 }) })
                    ] })
                  ]
                }
              ),
              _ && /* @__PURE__ */ u("div", { role: "rowgroup", className: h.foot, children: /* @__PURE__ */ E("div", { role: "row", "aria-rowindex": R.items.length + An, className: h.totalsRow, children: [
                l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                z.map((e, n) => {
                  const a = Vr[n], c = n === 0, i = a ? nn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ u(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + _t,
                      className: h.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": c ? Vt : a ? `${e.col.label} ${Jt[a.kind].toLowerCase()} ${i}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: c ? /* @__PURE__ */ u("span", { className: h.totalLabel, children: Vt }) : a && /* @__PURE__ */ E(Ae, { children: [
                        /* @__PURE__ */ u("span", { className: h.totalLabel, "aria-hidden": !0, children: Jt[a.kind] }),
                        /* @__PURE__ */ u("span", { className: h.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ u(ut, { text: Ns(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        /* @__PURE__ */ E("div", { className: h.statusBar, children: [
          g && !re && /* @__PURE__ */ E(Ae, { children: [
            /* @__PURE__ */ u("span", { className: h.address, "aria-label": `Selection ${Fn}`, children: Fn }),
            Je && /* @__PURE__ */ E("span", { className: h.stats, children: [
              Je.sum !== null && /* @__PURE__ */ E("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Sum" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Je.sum }) })
              ] }),
              Je.avg !== null && /* @__PURE__ */ E("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Average" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Je.avg }) })
              ] }),
              /* @__PURE__ */ E("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Count" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(ut, { text: Je.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u("span", { className: h.status, children: He && /* @__PURE__ */ E(Yn, { swapKey: String(He.key), reduced: T, className: h.statusText, children: [
            He.text,
            He.action && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: h.statusAction,
                onClick: () => {
                  He.action.run(), pn(null);
                },
                children: He.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ u("p", { className: h.srOnly, "aria-live": "polite", children: pr }),
        V?.id === "columns" && /* @__PURE__ */ u(
          Ct,
          {
            anchor: V.anchor,
            onClose: dt,
            label: "Columns",
            offset: 6,
            byPointer: V.byPointer,
            entries: [...r.map((e) => {
              const n = !pe.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: n,
                keepOpen: !0,
                trailing: rt.includes(e.key) ? "pin" : void 0,
                disabled: n && z.length <= 1,
                onSelect: () => Tt(n ? [...pe, e.key] : pe.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: pe.length === 0, onSelect: () => Tt([]) }]
          }
        ),
        V?.id === "density" && /* @__PURE__ */ u(
          Ct,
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
              checked: Oe === e,
              onSelect: () => ur(e)
            }))
          }
        ),
        (V?.id === "export" || V?.id === "bulk-export") && /* @__PURE__ */ u(Ct, { anchor: V.anchor, onClose: dt, label: "Export", offset: 6, byPointer: V.byPointer, entries: Kr(V.id === "export" ? Dn : zn) }),
        V?.id.startsWith("head:") && (() => {
          const e = z.find((n) => `head:${n.key}` === V.id);
          return e ? /* @__PURE__ */ u(Ct, { anchor: V.anchor, onClose: dt, label: `${e.col.label} column`, byPointer: V.byPointer, entries: Hr(e) }) : null;
        })(),
        U?.calendar && xe && /* @__PURE__ */ u(
          Is,
          {
            anchor: at.current,
            id: `${Rn}-options`,
            label: `${xe.col.label} calendar`,
            value: U.text,
            onPick: (e) => Ie({ r: 0, c: 0 }, e),
            onCancel: () => {
              oe({ ...U, calendar: !1 }), requestAnimationFrame(() => at.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function Ls({
  c: t,
  ariaCol: r,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: m,
  onMenu: g,
  onResize: p,
  onResizeStart: _
}) {
  const v = s.findIndex((N) => N.key === t.key), C = v >= 0 ? s[v].dir : null, y = t.col.sortable !== !1, L = C === "asc" ? "ascending" : "descending", P = `${t.col.label}${C ? `, sorted ${L}${s.length > 1 ? `, priority ${v + 1}` : ""}` : ""}. ${y ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ E(
    "div",
    {
      role: "columnheader",
      "aria-colindex": r,
      "aria-sort": C ? L : void 0,
      className: h.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": C ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ E(
          "button",
          {
            type: "button",
            className: h.sortButton,
            "aria-label": P,
            "aria-disabled": !y || void 0,
            onClick: (N) => y && m(N.shiftKey),
            onKeyDown: (N) => {
              N.altKey && (N.key === "ArrowLeft" || N.key === "ArrowRight") && (N.preventDefault(), p(t.w + (N.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ u("span", { className: h.headLabel, children: t.col.label }),
              /* @__PURE__ */ E("span", { className: h.sortIcon, "aria-hidden": !0, "data-dir": C ?? void 0, children: [
                /* @__PURE__ */ u(K, { name: "arrow-up", size: 14 }),
                C && s.length > 1 && /* @__PURE__ */ u("span", { className: h.sortPriority, children: v + 1 })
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
            onClick: (N) => g(N.currentTarget, N.detail > 0),
            children: /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ u("div", { className: h.resizer, "aria-hidden": !0, onPointerDown: _ })
      ]
    }
  );
}
function Ts({
  c: t,
  ariaCol: r,
  value: o,
  options: s,
  menu: l,
  onOpen: m,
  onClose: g,
  onChange: p,
  onDone: _
}) {
  const v = { width: t.w, left: t.pinned ? t.x : void 0 }, C = t.col.type ?? "text", y = { role: "gridcell", "aria-colindex": r, className: h.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: v };
  if (t.col.filterable === !1) return /* @__PURE__ */ u("div", { ...y });
  if (C === "select") {
    const w = Array.isArray(o) ? o : null, H = w ? w.length === 0 ? "None" : `${w.length} of ${s.length}` : "All", T = l?.id === `filter:${t.key}`, I = new Set(w ?? s), A = (B) => {
      const O = new Set(I);
      O.has(B) ? O.delete(B) : O.add(B), p(O.size === s.length ? void 0 : s.filter((G) => O.has(G)));
    };
    return /* @__PURE__ */ E("div", { ...y, children: [
      /* @__PURE__ */ E(
        "button",
        {
          type: "button",
          className: h.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": T,
          "data-filter-key": t.key,
          "data-active": w ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${H}`,
          onClick: (B) => m(`filter:${t.key}`, B.currentTarget, B.detail > 0),
          children: [
            /* @__PURE__ */ u("span", { className: h.filterSelectText, children: H }),
            /* @__PURE__ */ u(K, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      T && l && /* @__PURE__ */ E(sn, { anchor: l.anchor, onClose: g, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: h.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (B) => {
              const O = [...B.currentTarget.querySelectorAll("[role=checkbox]")], G = O.indexOf(document.activeElement);
              (B.key === "ArrowDown" || B.key === "ArrowUp") && (B.preventDefault(), O[(G + (B.key === "ArrowDown" ? 1 : -1) + O.length) % O.length]?.focus());
            },
            children: s.map((B) => /* @__PURE__ */ E("button", { type: "button", role: "checkbox", "aria-checked": I.has(B), className: h.menuItem, onClick: () => A(B), children: [
              /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": I.has(B) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(K, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ u("span", { className: h.menuText, children: B })
            ] }, B))
          }
        ),
        /* @__PURE__ */ E("div", { className: h.menuFooter, children: [
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: !w, onClick: () => p(void 0), children: "Select all" }),
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: w?.length === 0, onClick: () => p([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const L = typeof o == "string" ? o : "", P = Pe(C), N = L.trim() !== "" && (P ? sr(L) === "invalid" : C === "date" ? lr(L) === "invalid" : !1);
  return /* @__PURE__ */ u("div", { ...y, children: /* @__PURE__ */ u(
    "input",
    {
      className: h.filterInput,
      "data-filter-key": t.key,
      "data-num": P || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: P ? "> 100, 10..50" : C === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": P ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : C === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": N || void 0,
      value: L,
      onChange: (w) => p(w.target.value),
      onKeyDown: (w) => {
        w.key === "Enter" || w.key === "ArrowDown" ? (w.preventDefault(), _()) : w.key === "Escape" && (w.preventDefault(), L ? p(void 0) : _());
      }
    }
  ) });
}
function Qn({
  id: t,
  menu: r,
  formats: o,
  onOpen: s,
  onExport: l
}) {
  const m = o.length > 1;
  return /* @__PURE__ */ E(
    "button",
    {
      type: "button",
      className: h.toolButton,
      "aria-haspopup": m ? "menu" : void 0,
      "aria-expanded": m ? r?.id === t : void 0,
      "aria-label": "Export",
      onClick: (g) => m ? s(t, g.currentTarget, g.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ u(K, { name: "download" }),
        /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Export" })
      ]
    }
  );
}
function Is({ anchor: t, id: r, label: o, value: s, onPick: l, onCancel: m }) {
  if (!t) return null;
  const g = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ u(sn, { anchor: t, onClose: (p) => p !== "tab" && m(), role: "dialog", label: o, id: r, focusFirst: !1, offset: 6, className: h.datePopover, children: /* @__PURE__ */ u(ws, { value: g, label: o, onPick: l, onCancel: m }) });
}
export {
  Hs as DataGrid
};
