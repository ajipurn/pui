import "./data-grid.css";
import { jsx as u, jsxs as F, Fragment as Se } from "react/jsx-runtime";
import { useState as q, useEffect as Pe, useRef as K, useLayoutEffect as we, memo as Xr, useId as Zr, useMemo as ie, useCallback as Re, useDeferredValue as Pn } from "react";
import { createPortal as Jr } from "react-dom";
const Qr = "−", Qn = 864e5, eo = { month: "short", day: "numeric", year: "numeric" }, to = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], Un = new Intl.Collator("en", { numeric: !0, sensitivity: "base" }), Bn = /* @__PURE__ */ new Map(), On = /* @__PURE__ */ new Map();
function Ue(t) {
  return t === "number" || t === "currency" || t === "percent";
}
function tt(t) {
  return t == null || t === "";
}
function de(t, n) {
  if (tt(t)) return "";
  if (typeof t == "number" && Ue(n.type)) {
    const o = no(Math.abs(t), n.decimals ?? 0);
    return `${t < 0 && /[1-9]/.test(o) ? Qr : ""}${n.type === "currency" ? "$" : ""}${o}${n.type === "percent" ? "%" : ""}`;
  }
  return n.type === "date" && ft(t) ? oo(t, n.dateFormat) : String(t);
}
function no(t, n) {
  let o = Bn.get(n);
  return o || (o = new Intl.NumberFormat("en-US", { minimumFractionDigits: n, maximumFractionDigits: n }), Bn.set(n, o)), o.format(t);
}
function Gt(t, n, o) {
  const s = t.trim(), l = n.type ?? "text";
  if (l === "text") return { ok: !0, value: s };
  if (s === "") return { ok: !0, value: null };
  if (Ue(l)) {
    const k = er(s);
    return k === null ? { ok: !1 } : { ok: !0, value: k };
  }
  if (l === "date") {
    const k = tr(s);
    return k === null ? { ok: !1 } : { ok: !0, value: k };
  }
  const m = o ?? n.options;
  if (!m?.length) return { ok: !0, value: s };
  const y = s.toLowerCase(), f = m.find((k) => k.toLowerCase() === y);
  return f === void 0 ? { ok: !1 } : { ok: !0, value: f };
}
function er(t) {
  let n = t.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const o = /^\((.*)\)$/.exec(n);
  if (o && (n = o[1]), !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)) return null;
  const s = Number(n);
  return Number.isFinite(s) ? o ? -s : s : null;
}
function tr(t) {
  const n = t.trim(), o = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(n);
  if (o) return Nt(+o[1], +o[2], +o[3]);
  const s = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(n);
  if (s) return Nt(+s[3], Hn(s[1]), +s[2]);
  const l = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(n);
  return l ? Nt(+l[3], Hn(l[2]), +l[1]) : null;
}
function Hn(t) {
  const n = t.toLowerCase();
  return n.length < 3 ? 0 : to.findIndex((o) => o.startsWith(n)) + 1;
}
function Nt(t, n, o) {
  return n >= 1 && n <= 12 && o >= 1 && o <= Dt(t, n) ? ht(t, n, o) : null;
}
function ht(t, n, o) {
  return `${String(t).padStart(4, "0")}-${String(n).padStart(2, "0")}-${String(o).padStart(2, "0")}`;
}
function Dt(t, n) {
  return n === 2 ? t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0) ? 29 : 28 : n === 4 || n === 6 || n === 9 || n === 11 ? 30 : 31;
}
function nn(t) {
  const [n, o, s] = t.split("-").map(Number);
  return [n, o, s];
}
function nr(t) {
  const [n, o, s] = nn(t), l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(n, o - 1, s), l;
}
function rr(t) {
  return nr(t).getTime() / Qn;
}
function ro(t) {
  const n = new Date(t * Qn);
  return ht(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
}
function oo(t, n) {
  if (!ft(t)) return t;
  const o = JSON.stringify(n ?? null);
  let s = On.get(o);
  return s || (s = new Intl.DateTimeFormat("en-US", { ...n ?? eo, timeZone: "UTC" }), On.set(o, s)), s.format(nr(t));
}
function ft(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [n, o, s] = nn(t);
  return Nt(n, o, s) !== null;
}
function or(t, n) {
  const o = t.trim();
  if (!o) return null;
  const s = o.split("..");
  if (s.length === 2) {
    const v = n(s[0]), C = n(s[1]);
    if (!v || !C) return "invalid";
    const g = v[0] < C[0] ? v[0] : C[0], L = v[1] > C[1] ? v[1] : C[1];
    return (R) => R >= g && R <= L;
  }
  const [, l = "=", m] = /^(>=|<=|!=|>|<|=)?(.*)$/s.exec(o), y = n(m);
  if (!y) return "invalid";
  const [f, k] = y;
  switch (l) {
    case ">":
      return (v) => v > k;
    case ">=":
      return (v) => v >= f;
    case "<":
      return (v) => v < f;
    case "<=":
      return (v) => v <= k;
    case "!=":
      return (v) => v < f || v > k;
    default:
      return (v) => v >= f && v <= k;
  }
}
function ar(t) {
  return or(t, (n) => {
    const o = er(n.trim());
    return o === null ? null : [o, o];
  });
}
function sr(t) {
  return or(t, ao);
}
function ao(t) {
  const n = t.trim();
  if (/^\d{4}$/.test(n)) return [`${n}-01-01`, `${n}-12-31`];
  const o = /^(\d{4})[-/](\d{1,2})$/.exec(n);
  if (o) {
    const [l, m] = [+o[1], +o[2]];
    return m < 1 || m > 12 ? null : [ht(l, m, 1), ht(l, m, Dt(l, m))];
  }
  const s = tr(n);
  return s ? [s, s] : null;
}
function et(t) {
  return t.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
}
function so(t) {
  const n = t.trim(), o = n[0] === "=" || n[0] === "!" ? n[0] : "", s = et(n.slice(o.length).trim());
  return s ? o === "=" ? (l) => et(l) === s : o === "!" ? (l) => !et(l).includes(s) : (l) => et(l).includes(s) : null;
}
function lo(t, n) {
  if (Array.isArray(n)) {
    if (!n.length) return null;
    const s = new Set(n);
    return (l) => s.has(tt(l) ? "" : String(l));
  }
  if (Ue(t.type)) {
    const s = ar(n);
    return typeof s == "function" ? (l) => typeof l == "number" && s(l) : null;
  }
  if (t.type === "date") {
    const s = sr(n);
    return typeof s == "function" ? (l) => ft(l) && s(l) : null;
  }
  const o = so(n);
  return o ? (s) => o(de(s, t)) : null;
}
function io(t, n, o, s = t) {
  const l = [];
  for (const y of t) {
    const f = n[y.key], k = f === void 0 ? null : lo(y, f);
    k && l.push((v) => k(v[y.key]));
  }
  const m = et(o).split(/\s+/).filter(Boolean);
  return m.length && l.push((y) => {
    const f = et(s.map((k) => de(y[k.key], k)).join(" "));
    return m.every((k) => f.includes(k));
  }), l.length ? (y) => l.every((f) => f(y)) : null;
}
function co(t) {
  if (t.type === "select" && t.options) {
    const n = new Map(t.options.map((o, s) => [o, s]));
    return (o, s) => (n.get(String(o)) ?? 1 / 0) - (n.get(String(s)) ?? 1 / 0) || Un.compare(String(o), String(s));
  }
  return t.type === "date" ? (n, o) => n < o ? -1 : n > o ? 1 : 0 : (n, o) => typeof n == "number" && typeof o == "number" ? n - o : Un.compare(String(n), String(o));
}
function zn(t, n, o) {
  const s = n.flatMap(({ key: l, dir: m }) => {
    const y = o.find((f) => f.key === l);
    return y ? [{ key: l, sign: m === "desc" ? -1 : 1, compare: co(y) }] : [];
  });
  return [...t].sort((l, m) => {
    for (const { key: y, sign: f, compare: k } of s) {
      const v = l[y], C = m[y], g = tt(v), L = tt(C);
      if (g || L) {
        if (g !== L) return g ? 1 : -1;
        continue;
      }
      const R = k(v, C);
      if (R) return R * f;
    }
    return 0;
  });
}
function lr(t) {
  return t.aggregate ? t.aggregate : t.type === "number" || t.type === "currency" ? "sum" : t.type === "percent" ? "average" : "none";
}
function Qt(t, n, o) {
  if (o === "none") return null;
  const s = t.map((y) => y[n.key]);
  if (o === "count") return s.filter((y) => !tt(y)).length;
  const l = s.filter((y) => typeof y == "number" && Number.isFinite(y));
  if (!l.length) return null;
  if (o === "min") return l.reduce((y, f) => Math.min(y, f));
  if (o === "max") return l.reduce((y, f) => Math.max(y, f));
  const m = l.reduce((y, f) => y + f, 0);
  return o === "average" ? m / l.length : m;
}
function ir(t, n) {
  return n.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function Kn(t) {
  return t.map((n) => n.map((o) => ir(o, /[\t\n\r"]/)).join("	")).join(`
`);
}
function uo(t) {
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
function ho(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fo(t) {
  return `<meta charset="utf-8"><table><tbody>${t.map((o) => `<tr>${o.map((l) => `<td>${ho(l).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function cr(t) {
  let n = "";
  return t.childNodes.forEach((o) => {
    o.nodeType === Node.TEXT_NODE ? n += (o.textContent ?? "").replace(/\s+/g, " ") : o.nodeName === "BR" ? n += `
` : o.nodeType === Node.ELEMENT_NODE && o.nodeName !== "STYLE" && o.nodeName !== "SCRIPT" && (n += cr(o));
  }), n;
}
function po(t) {
  if (typeof DOMParser > "u") return null;
  const n = new DOMParser().parseFromString(t, "text/html").querySelector("table");
  return n ? Array.from(
    n.rows,
    (o) => Array.from(
      o.cells,
      (s) => cr(s).split(`
`).map((l) => l.trim()).join(`
`)
    )
  ) : null;
}
function mo(t, n) {
  return `\uFEFF${[
    t.map((s) => s.label),
    ...n.map((s) => t.map((l) => String(s[l.key] ?? "")))
  ].map((s) => s.map((l) => ir(l, /[",\r\n]/)).join(",")).join(`\r
`)}`;
}
function yo(t) {
  if (t.length < 2 || !t.every((l) => typeof l == "number")) return null;
  const n = t[0], o = t[1] - n;
  return t.every((l, m) => Math.abs(l - (n + m * o)) <= 1e-9 * Math.max(1, Math.abs(l))) ? (l) => Number((n + l * o).toPrecision(15)) : null;
}
function go(t) {
  if (t.length < 2 || !t.every(ft)) return null;
  const n = t.map(nn), o = n.map(([v, C]) => v * 12 + C - 1), s = o[1] - o[0], l = n.every(([, , v]) => v === n[0][2]) ? n[0][2] : 0, m = n.every(([v, C, g]) => g === Dt(v, C)), y = l || (m ? 31 : 0);
  if (y && o.every((v, C) => v === o[0] + C * s))
    return (v) => {
      const C = o[0] + v * s, g = Math.floor(C / 12), L = C - g * 12 + 1;
      return ht(g, L, Math.min(y, Dt(g, L)));
    };
  const f = t.map(rr), k = f[1] - f[0];
  return f.every((v, C) => v === f[0] + C * k) ? (v) => ro(f[0] + v * k) : null;
}
function Vn(t, n, o, s) {
  const l = t.length;
  if (!l || n <= 0) return [];
  const m = (s === "date" ? go(t) : yo(t)) ?? ((f) => t[(f % l + l) % l]), y = o ? l : -n;
  return Array.from({ length: n }, (f, k) => m(y + k));
}
const rn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ut = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", Wn = "http://schemas.openxmlformats.org/package/2006/relationships", bo = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, vo = 25569, wo = { average: 1, count: 3, max: 4, min: 5, sum: 9 };
function ko(t, n, o = {}) {
  const s = $o(), l = xo(t, n, o, s), m = (o.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1", y = new TextEncoder(), f = [
    [
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${Wn}"><Relationship Id="rId1" Type="${ut}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${rn}" xmlns:r="${ut}"><sheets><sheet name="${on(m)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>`
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${Wn}"><Relationship Id="rId1" Type="${ut}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ut}/styles" Target="styles.xml"/></Relationships>`
    ],
    ["xl/styles.xml", s.xml()],
    ["xl/worksheets/sheet1.xml", l]
  ];
  return Mo(f.map(([k, v]) => ({ name: k, data: y.encode(bo + v) })));
}
function xo(t, n, o, s) {
  const l = t.map(lr), m = Math.max(0, l.findIndex((I) => I !== "count")), y = [];
  let f = 1, k = 0;
  const v = (I, E) => {
    k = Math.max(k, E), y.push(`<row r="${f}"${E ? ` outlineLevel="${E}"` : ""}>${I.join("")}</row>`), f++;
  }, C = (I) => t.map((E, P) => P === m ? St(Ce(P, f), I, s.id("General", !0)) : ""), g = (I, E, P, O) => t.map((H, G) => {
    const Q = l[G];
    if (Q === "none") return G === m ? St(Ce(G, f), I, s.id("General", !0)) : "";
    if (P < E) return "";
    const Be = Qt(O, H, Q), fe = Be !== null && Q !== "count" && H.type === "percent" ? Be / 100 : Be, Oe = s.id(Q === "count" ? "#,##0" : en(H), !0), pe = `${Ce(G, E)}:${Ce(G, P)}`;
    return `<c r="${Ce(G, f)}" s="${Oe}"><f>SUBTOTAL(${wo[Q]},${pe})</f>${fe === null ? "" : `<v>${fe}</v>`}</c>`;
  }), L = (I, E) => I.flatMap((P) => {
    if (!_o(P))
      return v(t.map((G, Q) => Co(Ce(Q, f), P[G.key], G, s)), E), [P];
    v(C(P.label), E);
    const O = f, H = L(P.children, E + 1);
    return v(g(`${P.label} total`, O, f - 1, H), E), H;
  });
  v(t.map((I, E) => St(Ce(E, 1), I.label, s.id("General", !0))), 0);
  const R = L(n, 0);
  (o.totals ?? !0) && f > 2 && l.some((I) => I !== "none") && v(g("Total", 2, f - 1, R), 0);
  const N = Math.max(0, o.freezeColumns ?? 0), w = `<pane${N ? ` xSplit="${N}"` : ""} ySplit="1" topLeftCell="${Ce(N, 2)}" activePane="${N ? "bottomRight" : "bottomLeft"}" state="frozen"/>`, z = t.map((I, E) => {
    const P = Math.round((o.widths?.[E] ?? I.width ?? 140) / 7 * 100) / 100;
    return `<col min="${E + 1}" max="${E + 1}" width="${P}" customWidth="1"/>`;
  });
  return `<worksheet xmlns="${rn}" xmlns:r="${ut}"><sheetViews><sheetView workbookViewId="0">${w}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"${k ? ` outlineLevelRow="${k}"` : ""}/>` + (z.length ? `<cols>${z.join("")}</cols>` : "") + `<sheetData>${y.join("")}</sheetData></worksheet>`;
}
function _o(t) {
  return Array.isArray(t.children);
}
function Co(t, n, o, s) {
  return tt(n) ? "" : typeof n == "number" && Number.isFinite(n) ? Ue(o.type) ? Yt(t, o.type === "percent" ? n / 100 : n, s.id(en(o), !1)) : Yt(t, n, s.id("General", !1)) : o.type === "date" && ft(n) ? Yt(t, rr(n) + vo, s.id(en(o), !1)) : St(t, String(n), 0);
}
function en(t) {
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
function Yt(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""}><v>${n}</v></c>`;
}
function St(t, n, o) {
  return `<c r="${t}"${o ? ` s="${o}"` : ""} t="inlineStr"><is><t xml:space="preserve">${on(n)}</t></is></c>`;
}
function Ce(t, n) {
  let o = "";
  for (let s = t + 1; s > 0; s = Math.floor((s - 1) / 26)) o = String.fromCharCode(65 + (s - 1) % 26) + o;
  return `${o}${n}`;
}
function on(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function $o() {
  const t = [{ format: "General", bold: !1 }], n = [], o = (s) => s === "General" ? 0 : 164 + n.indexOf(s);
  return {
    id(s, l) {
      const m = t.findIndex((y) => y.format === s && y.bold === l);
      return m >= 0 ? m : (s !== "General" && !n.includes(s) && n.push(s), t.push({ format: s, bold: l }) - 1);
    },
    xml() {
      const s = n.map((m) => `<numFmt numFmtId="${o(m)}" formatCode="${on(m)}"/>`), l = t.map(
        (m) => `<xf numFmtId="${o(m.format)}" fontId="${m.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`
      );
      return `<styleSheet xmlns="${rn}">` + (s.length ? `<numFmts count="${s.length}">${s.join("")}</numFmts>` : "") + `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${l.length}">${l.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    }
  };
}
const No = Array.from({ length: 256 }, (t, n) => {
  let o = n;
  for (let s = 0; s < 8; s++) o = o & 1 ? 3988292384 ^ o >>> 1 : o >>> 1;
  return o >>> 0;
});
function So(t) {
  let n = 4294967295;
  for (const o of t) n = No[(n ^ o) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function jt(t, n = new Uint8Array()) {
  const o = t.reduce((y, [f]) => y + f, 0), s = new Uint8Array(o + n.length), l = new DataView(s.buffer);
  let m = 0;
  for (const [y, f] of t)
    y === 2 ? l.setUint16(m, f, !0) : l.setUint32(m, f, !0), m += y;
  return s.set(n, o), s;
}
function Mo(t) {
  const n = new TextEncoder(), o = [], s = [];
  let l = 0;
  for (const C of t) {
    const g = n.encode(C.name), L = So(C.data), R = C.data.length, N = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, L], [4, R], [4, R], [2, g.length], [2, 0]], w = jt([[4, 67324752], ...N], g);
    s.push(jt([[4, 33639248], [2, 20], ...N, [2, 0], [2, 0], [2, 0], [4, 0], [4, l]], g)), o.push(w, C.data), l += w.length + R;
  }
  const m = s.reduce((C, g) => C + g.length, 0), y = jt([[4, 101010256], [2, 0], [2, 0], [2, t.length], [2, t.length], [4, m], [4, l], [2, 0]]), f = [...o, ...s, y], k = new Uint8Array(f.reduce((C, g) => C + g.length, 0));
  let v = 0;
  for (const C of f)
    k.set(C, v), v += C.length;
  return k;
}
const Do = {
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
      children: Do[t].map(([l, m], y) => /* @__PURE__ */ u(l, { ...m }, y))
    }
  );
}
const Lo = "_root_b56d4_1", To = "_popover_b56d4_36", Io = "_toolbar_b56d4_67", Eo = "_toolbarRow_b56d4_76", Fo = "_search_b56d4_85", Ro = "_rowCount_b56d4_130", Ao = "_toolSpacer_b56d4_139", Po = "_toolGroup_b56d4_144", Uo = "_toolIcon_b56d4_152", Bo = "_toolButton_b56d4_153", Oo = "_bulkCount_b56d4_202", Ho = "_toolLabel_b56d4_218", zo = "_scroller_b56d4_231", Ko = "_grid_b56d4_239", Vo = "_head_b56d4_245", Wo = "_headRow_b56d4_252", Go = "_filterRow_b56d4_253", Yo = "_gutterHead_b56d4_262", jo = "_headCell_b56d4_274", qo = "_sortButton_b56d4_288", Xo = "_headLabel_b56d4_319", Zo = "_sortIcon_b56d4_325", Jo = "_sortPriority_b56d4_347", Qo = "_headMenuButton_b56d4_363", ea = "_resizer_b56d4_394", ta = "_cell_b56d4_430", na = "_totalCell_b56d4_431", ra = "_filterCell_b56d4_432", oa = "_body_b56d4_468", aa = "_row_b56d4_130", sa = "_gutter_b56d4_262", la = "_rowNumber_b56d4_507", ia = "_checkbox_b56d4_519", ca = "_checkboxMark_b56d4_558", da = "_value_b56d4_629", ua = "_groupToggle_b56d4_663", ha = "_groupLabel_b56d4_685", fa = "_groupCount_b56d4_690", pa = "_rectLayer_b56d4_697", ma = "_selection_b56d4_708", ya = "_activeCell_b56d4_709", ga = "_fillPreview_b56d4_710", ba = "_fillHandle_b56d4_741", va = "_editor_b56d4_767", wa = "_options_b56d4_814", ka = "_option_b56d4_814", xa = "_foot_b56d4_848", _a = "_totalsRow_b56d4_854", Ca = "_totalLabel_b56d4_879", $a = "_totalValue_b56d4_886", Na = "_filterInput_b56d4_912", Sa = "_filterSelect_b56d4_913", Ma = "_filterSelectText_b56d4_967", Da = "_empty_b56d4_978", La = "_emptyButton_b56d4_989", Ta = "_skeleton_b56d4_1003", Ia = "_statusBar_b56d4_1018", Ea = "_address_b56d4_1031", Fa = "_stats_b56d4_1037", Ra = "_stat_b56d4_1018", Aa = "_statLabel_b56d4_1050", Pa = "_statValue_b56d4_1054", Ua = "_status_b56d4_1018", Ba = "_statusText_b56d4_1066", Oa = "_statusAction_b56d4_1074", Ha = "_srOnly_b56d4_1089", za = "_counter_b56d4_1100", Ka = "_digit_b56d4_1104", Va = "_digitSizer_b56d4_1110", Wa = "_glyph_b56d4_1114", Ga = "_menuItem_b56d4_1193", Ya = "_menuSeparator_b56d4_1224", ja = "_menuScroll_b56d4_1230", qa = "_menuCheck_b56d4_1235", Xa = "_menuText_b56d4_1260", Za = "_menuMeta_b56d4_1268", Ja = "_menuFooter_b56d4_1275", Qa = "_menuLink_b56d4_1283", es = "_datePopover_b56d4_1304", ts = "_calendar_b56d4_1308", ns = "_calendarHeader_b56d4_1312", rs = "_calendarTitle_b56d4_1321", os = "_calendarNav_b56d4_1330", as = "_calendarToday_b56d4_1337", ss = "_calendarNavButton_b56d4_1338", ls = "_calendarWeekdays_b56d4_1361", is = "_calendarWeek_b56d4_1361", cs = "_calendarGrid_b56d4_1381", ds = "_calendarDay_b56d4_1386", us = "_calendarDayNumber_b56d4_1405", h = {
  root: Lo,
  popover: To,
  toolbar: Io,
  toolbarRow: Eo,
  search: Fo,
  rowCount: Ro,
  toolSpacer: Ao,
  toolGroup: Po,
  toolIcon: Uo,
  toolButton: Bo,
  bulkCount: Oo,
  toolLabel: Ho,
  scroller: zo,
  grid: Ko,
  head: Vo,
  headRow: Wo,
  filterRow: Go,
  gutterHead: Yo,
  headCell: jo,
  sortButton: qo,
  headLabel: Xo,
  sortIcon: Zo,
  sortPriority: Jo,
  headMenuButton: Qo,
  resizer: ea,
  cell: ta,
  totalCell: na,
  filterCell: ra,
  body: oa,
  row: aa,
  gutter: sa,
  rowNumber: la,
  checkbox: ia,
  checkboxMark: ca,
  value: da,
  groupToggle: ua,
  groupLabel: ha,
  groupCount: fa,
  rectLayer: pa,
  selection: ma,
  activeCell: ya,
  fillPreview: ga,
  fillHandle: ba,
  editor: va,
  options: wa,
  option: ka,
  foot: xa,
  totalsRow: _a,
  totalLabel: Ca,
  totalValue: $a,
  filterInput: Na,
  filterSelect: Sa,
  filterSelectText: Ma,
  empty: Da,
  emptyButton: La,
  skeleton: Ta,
  statusBar: Ia,
  address: Ea,
  stats: Fa,
  stat: Ra,
  statLabel: Aa,
  statValue: Pa,
  status: Ua,
  statusText: Ba,
  statusAction: Oa,
  srOnly: Ha,
  counter: za,
  digit: Ka,
  digitSizer: Va,
  glyph: Wa,
  menuItem: Ga,
  menuSeparator: Ya,
  menuScroll: ja,
  menuCheck: qa,
  menuText: Xa,
  menuMeta: Za,
  menuFooter: Ja,
  menuLink: Qa,
  datePopover: es,
  calendar: ts,
  calendarHeader: ns,
  calendarTitle: rs,
  calendarNav: os,
  calendarToday: as,
  calendarNavButton: ss,
  calendarWeekdays: ls,
  calendarWeek: is,
  calendarGrid: cs,
  calendarDay: ds,
  calendarDayNumber: us
}, Lt = "cubic-bezier(0.22, 1, 0.36, 1)", hs = (() => {
  const t = 9.090909090909092, n = [];
  for (let o = 0; o <= 36; o++) {
    const s = o / 36 * 0.44 * 2, l = o === 36 ? 1 : 1 - (1 + t * s) * Math.exp(-t * s);
    n.push(`${l.toFixed(4)} ${(o / 36 * 100).toFixed(2)}%`);
  }
  return `linear(${n.join(", ")})`;
})();
function fs() {
  const [t, n] = q(!1);
  return Pe(() => {
    const o = matchMedia("(prefers-reduced-motion: reduce)"), s = () => n(o.matches);
    return s(), o.addEventListener("change", s), () => o.removeEventListener("change", s);
  }, []), t;
}
function $e(t, n, o) {
  const [s, l] = q(n), m = t !== void 0, y = m ? t : s, f = K({ current: y, controlled: m, onChange: o });
  f.current = { current: y, controlled: m, onChange: o };
  const k = K((v) => {
    f.current.controlled || l(v), f.current.onChange?.(v);
  }).current;
  return [y, k];
}
function dt({ text: t }) {
  const n = [...t];
  return /* @__PURE__ */ F("span", { className: h.counter, children: [
    /* @__PURE__ */ u("span", { className: h.srOnly, children: t }),
    /* @__PURE__ */ u("span", { "aria-hidden": !0, style: { display: "inline-flex" }, children: n.map(
      (o, s) => /\d/.test(o) ? /* @__PURE__ */ F("span", { className: h.digit, children: [
        /* @__PURE__ */ u("span", { className: h.digitSizer, children: "0" }),
        ps.map((l, m) => /* @__PURE__ */ u("span", { className: h.glyph, "data-on": m === Number(o) || void 0, style: { transform: m === Number(o) ? "none" : `translateY(${(m - Number(o)) * 100}%)` }, children: l }, l))
      ] }, n.length - s) : /* @__PURE__ */ u("span", { children: o }, n.length - s)
    ) })
  ] });
}
const ps = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function Gn({ swapKey: t, reduced: n, className: o, children: s }) {
  const [l, m] = q(t), [y, f] = q(null), k = K(s);
  l !== t && (f({ key: l, node: k.current }), m(t));
  const v = K(null), C = K(!0);
  return we(() => {
    k.current = s;
  }), we(() => {
    if (C.current) {
      C.current = !1;
      return;
    }
    v.current?.animate(
      n ? [{ opacity: 0 }, { opacity: 1 }] : [
        { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" }
      ],
      { duration: n ? 120 : 240, easing: Lt }
    );
  }, [l, n]), /* @__PURE__ */ F(Se, { children: [
    y && /* @__PURE__ */ u(
      "div",
      {
        className: o,
        "aria-hidden": !0,
        style: { pointerEvents: "none" },
        ref: (g) => {
          if (!g || g.dataset.leaving) return;
          g.dataset.leaving = "";
          const L = g.animate(
            n ? [{ opacity: 1 }, { opacity: 0 }] : [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "translateY(-8px)" }
            ],
            { duration: n ? 100 : 180, easing: Lt, fill: "forwards" }
          );
          L.onfinish = () => f((R) => R?.key === y.key ? null : R);
        },
        children: y.node
      },
      `leave-${y.key}`
    ),
    /* @__PURE__ */ u("div", { ref: v, className: o, children: s }, l)
  ] });
}
function an({
  anchor: t,
  onClose: n,
  align: o = "start",
  role: s,
  label: l,
  id: m,
  className: y,
  focusFirst: f = !0,
  offset: k = 4,
  children: v,
  onKeyDown: C
}) {
  const g = K(null), [L, R] = q(null), N = K(n);
  return N.current = n, we(() => {
    const w = () => {
      const z = g.current;
      if (!z) return;
      const I = t.getBoundingClientRect(), E = z.offsetWidth, P = z.offsetHeight;
      let O = o === "end" ? I.right - E : I.left;
      O = Math.max(8, Math.min(O, innerWidth - E - 8));
      let H = I.bottom + k, G = !0;
      H + P > innerHeight - 8 && I.top - k - P > 8 && (H = I.top - k - P, G = !1), R({ left: O, top: H, origin: `${o === "end" ? "right" : "left"} ${G ? "top" : "bottom"}` });
    };
    return w(), addEventListener("resize", w), addEventListener("scroll", w, !0), () => {
      removeEventListener("resize", w), removeEventListener("scroll", w, !0);
    };
  }, [t, o, k]), Pe(() => {
    f === "container" ? g.current?.focus({ preventScroll: !0 }) : f && (g.current?.querySelector("[data-autofocus], [role^=menuitem], [role=checkbox], button, input") ?? g.current)?.focus({ preventScroll: !0 });
    const w = (z) => {
      const I = z.target;
      g.current?.contains(I) || t.contains(I) || N.current("outside");
    };
    return document.addEventListener("pointerdown", w, !0), () => document.removeEventListener("pointerdown", w, !0);
  }, [t, f]), Jr(
    /* @__PURE__ */ u(
      "div",
      {
        ref: g,
        id: m,
        role: s,
        "aria-label": l,
        tabIndex: -1,
        className: `${h.popover} ${y ?? ""}`,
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
const ms = { item: "menuitem", checkbox: "menuitemcheckbox", radio: "menuitemradio" };
function _t({
  anchor: t,
  onClose: n,
  label: o,
  entries: s,
  align: l = "end",
  id: m,
  offset: y,
  byPointer: f = !1
}) {
  const k = (g) => {
    const L = [...g.currentTarget.querySelectorAll("[role^=menuitem]:not([aria-disabled=true])")], R = L.indexOf(document.activeElement), N = (w) => {
      g.preventDefault(), L[Math.max(0, Math.min(L.length - 1, w))]?.focus();
    };
    if (g.key === "ArrowDown") N(R + 1);
    else if (g.key === "ArrowUp") N(R < 0 ? L.length - 1 : R - 1);
    else if (g.key === "Home") N(0);
    else if (g.key === "End") N(L.length - 1);
    else if (g.key.length === 1 && /\S/.test(g.key)) {
      const w = g.key.toLowerCase(), z = R + 1;
      for (let I = 0; I < L.length; I++) {
        const E = L[(z + I) % L.length];
        if (E.textContent?.trim().toLowerCase().startsWith(w)) {
          E.focus();
          break;
        }
      }
    }
  }, v = s.some((g) => g.kind === "checkbox"), C = s.map((g, L) => {
    if (g.kind === "separator") return /* @__PURE__ */ u("div", { role: "separator", "aria-orientation": "horizontal", className: h.menuSeparator }, L);
    const R = () => {
      g.disabled || (g.onSelect(), g.keepOpen || n("select"));
    };
    return /* @__PURE__ */ F(
      "div",
      {
        role: ms[g.kind],
        "aria-checked": g.kind === "item" ? void 0 : !!g.checked,
        "aria-disabled": g.disabled || void 0,
        "data-state": g.kind === "item" ? void 0 : g.checked ? "checked" : "unchecked",
        tabIndex: -1,
        className: h.menuItem,
        onClick: R,
        onKeyDown: (N) => {
          (N.key === "Enter" || N.key === " ") && (N.preventDefault(), R());
        },
        onPointerMove: (N) => N.currentTarget.focus({ preventScroll: !0 }),
        children: [
          g.kind === "checkbox" ? /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": g.checked || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: "check", size: 12, strokeWidth: 2.25 }) }) : g.icon && /* @__PURE__ */ u(V, { name: g.icon }),
          /* @__PURE__ */ u("span", { className: h.menuText, children: g.label }),
          g.trailing && /* @__PURE__ */ u(V, { name: g.trailing, size: 14, style: { color: "var(--dg-muted)" } }),
          g.kind === "radio" && g.checked ? /* @__PURE__ */ u("span", { className: h.menuMeta, "data-state": "checked", children: /* @__PURE__ */ u(V, { name: "check", size: 16 }) }) : g.meta && /* @__PURE__ */ u("span", { className: h.menuMeta, children: g.meta })
        ]
      },
      L
    );
  });
  return /* @__PURE__ */ u(an, { anchor: t, onClose: n, align: l, role: "menu", label: o, id: m, onKeyDown: k, offset: y, focusFirst: f ? "container" : !0, children: v ? /* @__PURE__ */ F(Se, { children: [
    /* @__PURE__ */ u("div", { className: h.menuScroll, children: C.filter((g, L) => s[L].kind === "checkbox") }),
    C.filter((g, L) => s[L].kind !== "checkbox")
  ] }) : C });
}
const Yn = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }), jn = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), ys = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], be = 864e5, ve = (t) => new Date(t).toISOString().slice(0, 10), Mt = (t) => Date.parse(`${t}T00:00:00Z`), qn = () => {
  const t = /* @__PURE__ */ new Date();
  return ve(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()));
}, Ct = (t, n) => {
  const o = new Date(Mt(t)), s = o.getUTCDate(), l = Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n, 1), m = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth() + n + 1, 0)).getUTCDate();
  return ve(l + (Math.min(s, m) - 1) * be);
};
function gs({ value: t, label: n, onPick: o, onCancel: s }) {
  const [l, m] = q(t ?? qn()), y = K(null), f = K(`dg-cal-${Math.random().toString(36).slice(2)}`).current, k = new Date(Mt(l)), v = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), 1), C = v - new Date(v).getUTCDay() * be, g = qn(), L = k.getUTCMonth();
  Pe(() => {
    y.current?.querySelector(`[data-date="${l}"]`)?.focus({ preventScroll: !0 });
  }, [l]);
  const R = (N) => {
    const w = Mt(l), z = new Date(w).getUTCDay(), I = {
      ArrowLeft: () => ve(w - be),
      ArrowRight: () => ve(w + be),
      ArrowUp: () => ve(w - 7 * be),
      ArrowDown: () => ve(w + 7 * be),
      Home: () => ve(w - z * be),
      End: () => ve(w + (6 - z) * be),
      PageUp: () => Ct(l, N.shiftKey ? -12 : -1),
      PageDown: () => Ct(l, N.shiftKey ? 12 : 1)
    };
    I[N.key] ? (N.preventDefault(), m(I[N.key]())) : N.key === "Enter" || N.key === " " ? (N.preventDefault(), o(l)) : N.key === "Escape" && (N.preventDefault(), N.stopPropagation(), s());
  };
  return /* @__PURE__ */ F("section", { className: h.calendar, "aria-labelledby": f, children: [
    /* @__PURE__ */ F("div", { className: h.calendarHeader, children: [
      /* @__PURE__ */ u("h2", { id: f, className: h.calendarTitle, "aria-live": "polite", children: Yn.format(v) }),
      /* @__PURE__ */ F("div", { className: h.calendarNav, children: [
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarToday, "aria-label": `Today, ${jn.format(Mt(g))}`, onClick: () => m(g), children: "Today" }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Previous month", onClick: () => m(Ct(l, -1)), children: /* @__PURE__ */ u(V, { name: "chevron-left" }) }),
        /* @__PURE__ */ u("button", { type: "button", className: h.calendarNavButton, "aria-label": "Next month", onClick: () => m(Ct(l, 1)), children: /* @__PURE__ */ u(V, { name: "chevron-right" }) })
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: h.calendarWeekdays, "aria-hidden": !0, children: ys.map((N) => /* @__PURE__ */ u("span", { children: N }, N)) }),
    /* @__PURE__ */ u("div", { ref: y, role: "grid", className: h.calendarGrid, "aria-label": `${n}, ${Yn.format(v)}`, onKeyDown: R, children: [0, 1, 2, 3, 4, 5].map((N) => /* @__PURE__ */ u("div", { role: "row", className: h.calendarWeek, children: [0, 1, 2, 3, 4, 5, 6].map((w) => {
      const z = C + (N * 7 + w) * be, I = ve(z);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          role: "gridcell",
          "data-date": I,
          "aria-label": jn.format(z),
          "aria-selected": I === t,
          tabIndex: I === l ? 0 : -1,
          "data-outside": new Date(z).getUTCMonth() !== L || void 0,
          "data-today": I === g || void 0,
          className: h.calendarDay,
          onClick: () => o(I),
          children: /* @__PURE__ */ u("span", { className: h.calendarDayNumber, children: new Date(z).getUTCDate() })
        },
        w
      );
    }) }, N)) })
  ] });
}
const qt = { compact: 32, standard: 40, comfortable: 48 }, bs = 40, $t = 6, vs = 560, ws = [], ks = (t) => ({
  r0: Math.min(t.anchor.r, t.focus.r),
  r1: Math.max(t.anchor.r, t.focus.r),
  c0: Math.min(t.anchor.c, t.focus.c),
  c1: Math.max(t.anchor.c, t.focus.c)
}), Ae = (t, n) => ({ anchor: { r: t, c: n }, focus: { r: t, c: n }, active: { r: t, c: n } }), ce = (t, n, o) => Math.max(n, Math.min(o, t)), Z = (t, n, o = `${n}s`) => `${t.toLocaleString("en-US")} ${t === 1 ? n : o}`, Xt = (t) => {
  let n = "";
  for (let o = t + 1; o > 0; o = Math.floor((o - 1) / 26)) n = String.fromCharCode(65 + (o - 1) % 26) + n;
  return n;
}, xs = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export", _s = () => typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform), Zt = { sum: "Sum", average: "Avg", min: "Min", max: "Max", count: "Count", none: "" };
function Jt(t) {
  return t.aggregate ?? lr(t);
}
function tn(t, n, o) {
  if (t === null) return "–";
  if (o === "count") return t.toLocaleString("en-US");
  const s = o === "average" ? (n.decimals ?? 0) + 1 : n.decimals;
  return de(o === "average" ? Math.round(t * 10 ** (s ?? 0)) / 10 ** (s ?? 0) : t, { ...n, decimals: s });
}
function Cs(t, n, o) {
  if (t === null || o === "count" || Math.abs(t) < 1e6 || n.type === "percent") return tn(t, n, o);
  const s = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(t));
  return `${t < 0 ? "−" : ""}${n.type === "currency" ? "$" : ""}${s}`;
}
function Xn(t, n, o) {
  const s = URL.createObjectURL(new Blob([n], { type: o })), l = document.createElement("a");
  l.href = s, l.download = t, document.body.append(l), l.click(), l.remove(), setTimeout(() => URL.revokeObjectURL(s), 1e3);
}
class Ne {
  constructor(n) {
    this.x = n, this.t = n;
  }
  x;
  v = 0;
  t;
  step(n) {
    this.v += (-615 * (this.x - this.t) - 49.6 * this.v) * n, this.x += this.v * n;
  }
  snap() {
    this.x = this.t, this.v = 0;
  }
  get resting() {
    return Math.abs(this.x - this.t) < 0.05 && Math.abs(this.v) < 0.05;
  }
}
class $s {
  sel = [new Ne(0), new Ne(0), new Ne(0), new Ne(0)];
  act = [new Ne(0), new Ne(0), new Ne(0), new Ne(0)];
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
      y[0].t = f.x, y[1].t = f.y, y[2].t = f.w, y[3].t = f.h;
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
    const [m, y, f, k] = s.map((g) => Math.round(g.x * 1e3) / 1e3);
    l ? n.setAttribute("data-pinned", "true") : n.removeAttribute("data-pinned"), o.style.width = `${f}px`, o.style.height = `${k}px`, o.style.transform = `translateX(${m}px) translateY(${y}px)`;
    const v = this.pinRight + this.scrollLeft - m, C = l || v <= 0 ? -8 : v;
    o.style.clipPath = C === -8 ? "inset(-8px)" : `inset(-8px -8px -8px ${C}px)`;
  }
}
const Ns = 40, Zn = "\0loading:";
function Ss(t, n, o, s, l, m) {
  const y = JSON.stringify([n, o, s]), [f, k] = q({ key: y, rowCount: null, blocks: /* @__PURE__ */ new Map() }), v = K(/* @__PURE__ */ new Map()), C = f.key === y ? f : { key: y, rowCount: null, blocks: /* @__PURE__ */ new Map() };
  return Pe(() => {
    const g = v.current;
    return () => {
      for (const L of g.values()) L.abort();
      g.clear();
    };
  }, [y, t]), Pe(() => {
    if (!t) return;
    const g = t.blockSize ?? 100, L = C.rowCount === null ? 0 : Math.max(0, Math.ceil(C.rowCount / g) - 1), R = ce(Math.floor(l / g), 0, L), N = ce(Math.floor(Math.max(l, m - 1) / g), 0, L);
    for (let w = R; w <= N; w++) {
      if (C.blocks.has(w) || v.current.has(w)) continue;
      const z = new AbortController();
      v.current.set(w, z), t.getRows({ start: w * g, end: (w + 1) * g, sort: n, filters: o, search: s, signal: z.signal }).then((I) => {
        z.signal.aborted || (v.current.delete(w), k((E) => {
          const P = E.key === y ? E : { blocks: /* @__PURE__ */ new Map() }, O = new Map(P.blocks);
          for (O.set(w, I.rows); O.size > Ns; ) {
            const H = [...O.keys()].sort((G, Q) => Math.abs(Q - w) - Math.abs(G - w))[0];
            O.delete(H);
          }
          return { key: y, rowCount: I.rowCount, blocks: O, totals: I.totals ?? P.totals };
        }));
      }).catch(() => v.current.delete(w));
    }
  }, [t, y, C.rowCount, C.blocks, l, m]), C;
}
const Ms = Xr(function(n) {
  const o = { transform: `translateY(${n.y}px)` };
  if (n.item.kind === "group") {
    const f = n.item;
    return /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": n.ariaRow, "aria-level": f.level + 1, "aria-expanded": f.expanded, className: h.row, "data-group-row": "", "data-key": f.path, style: o, children: [
      n.gutter && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutter }),
      n.groupCells
    ] });
  }
  const { r: s } = n.item, l = n.row, m = n.gutter ? 2 : 1, y = l ? String(l[n.cols[0]?.key] ?? l.id) : "";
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
          const k = n.editC === f.index;
          return /* @__PURE__ */ u(
            "div",
            {
              id: `${n.baseId}-${s}-${f.index}`,
              role: "gridcell",
              "aria-colindex": f.index + m,
              "aria-selected": n.rangeC0 >= 0 && f.index >= n.rangeC0 && f.index <= n.rangeC1,
              "aria-readonly": f.editable ? void 0 : !0,
              className: h.cell,
              "data-pinned": f.pinned || void 0,
              "data-pin-edge": f.pinEdge || void 0,
              "data-num": f.num || void 0,
              "data-editing": k || void 0,
              "data-r": s,
              "data-c": f.index,
              style: { width: f.w, left: f.pinned ? f.x : void 0 },
              children: k ? n.editor : l ? /* @__PURE__ */ u("span", { className: h.value, children: de(l[f.key], f.col) }) : /* @__PURE__ */ u("span", { className: h.skeleton })
            },
            f.key
          );
        })
      ]
    }
  );
});
function Rs(t) {
  const {
    columns: n,
    label: o,
    maxHeight: s = 400,
    rowSelection: l = !0,
    rowNumbers: m = !0,
    selectionStats: y = !0,
    toolbar: f = !0,
    totals: k = !0,
    exportFormats: v = ["csv"],
    bulkActions: C,
    canDeleteRows: g = !0,
    exportFileName: L,
    loading: R = !1,
    emptyMessage: N = "No rows yet",
    dataSource: w
  } = t, z = Zr().replace(/:/g, ""), I = fs(), E = !!w, [P, O] = $e(t.rows, () => t.defaultRows ?? ws, t.onRowsChange), [H, G] = $e(t.sort, () => t.defaultSort ?? [], t.onSortChange), [Q, Be] = $e(t.filters, () => t.defaultFilters ?? {}, t.onFiltersChange), [fe, Oe] = $e(t.selectedRowIds, () => t.defaultSelectedRowIds ?? [], t.onSelectedRowIdsChange), [pe, Tt] = $e(
    t.hiddenColumns,
    () => t.defaultHiddenColumns ?? n.filter((e) => e.hidden).map((e) => e.key),
    t.onHiddenColumnsChange
  ), [nt, sn] = $e(
    t.pinnedColumns,
    () => t.defaultPinnedColumns ?? (n.some((e) => e.pinned) ? n.filter((e) => e.pinned).map((e) => e.key) : n.slice(0, 1).map((e) => e.key)),
    t.onPinnedColumnsChange
  ), [He, dr] = $e(t.density, () => t.defaultDensity ?? "standard", t.onDensityChange), [ln, ur] = $e(t.groupBy, () => t.defaultGroupBy ?? [], t.onGroupByChange), [pt, It] = q(""), [Me, cn] = q(() => Object.keys(t.defaultFilters ?? t.filters ?? {}).length > 0), [dn, hr] = q({}), [rt, un] = q(() => /* @__PURE__ */ new Set()), [mt, Et] = q(() => Ae(0, 0)), [B, oe] = q(null), [W, hn] = q(null), [ze, fn] = q(null), [fr, pr] = q(""), [yt, pn] = q(null), [ee, mr] = q({ top: 0, height: 400, left: 0, width: 0 }), Y = qt[He], ke = l ? m ? 48 : 40 : 0, te = ie(() => new Set(fe), [fe]), yr = ie(() => new Map(P.map((e) => [e.id, e])), [P]), De = K(P);
  De.current = P;
  const T = ie(() => {
    const e = new Set(pe), r = new Set(nt), a = n.filter(($) => !e.has($.key)), i = [...a.filter(($) => r.has($.key)), ...a.filter(($) => !r.has($.key))], c = i.map(($) => dn[$.key] ?? $.width ?? 140), d = i.filter(($) => r.has($.key)).length, p = c.slice(0, d).reduce(($, D) => $ + D, 0), x = ee.width ? ee.width * 0.55 - ke : 1 / 0, b = p > x && x > 0 ? x / p : 1, S = c.map(($, D) => D < d ? Math.max(i[D].minWidth ?? 72, Math.floor($ * b)) : $), _ = S.reduce(($, D) => $ + D, 0) + ke;
    ee.width > _ && S.length && (S[S.length - 1] += ee.width - _);
    let M = ke;
    return i.map(($, D) => {
      const J = $.type ?? "text", he = {
        col: $,
        key: $.key,
        index: D,
        x: M,
        w: S[D],
        pinned: D < d,
        pinEdge: D === d - 1,
        num: Ue(J),
        editable: $.editable !== !1 && !E,
        options: J === "select" ? $.options : void 0
      };
      return M += S[D], he;
    });
  }, [n, pe, nt, dn, ke, ee.width, E]), Le = K(T);
  Le.current = T;
  const Te = T.filter((e) => e.pinned).reduce((e, r) => Math.max(e, r.x + r.w), ke), gr = T.length ? T[T.length - 1].x + T[T.length - 1].w : ke, Ke = Re(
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
  ), Ft = Pn(Q), Rt = Pn(pt), br = ie(() => P.map((e) => e.id).join(""), [P]), mn = Math.max(0, Math.floor(ee.top / qt[He]) - $t), me = Ss(w, H, Ft, Rt, mn, mn + Math.ceil(ee.height / qt[He]) + 2 * $t), yn = ie(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of me.blocks.values()) for (const a of r) e.set(a.id, a);
    return e;
  }, [me.blocks]), X = w ? yn : yr, vr = T.map((e) => e.key).join(""), gn = ie(() => {
    if (w) return [];
    const e = De.current, r = Le.current.map((d) => d.col), a = io(n, Ft, Rt, r), i = a ? e.filter(a) : e;
    return (H.length ? zn(i, H, n) : i).map((d) => d.id);
  }, [n, Ft, Rt, H, vr, br, w]), ye = ie(() => ln.filter((e) => n.some((r) => r.key === e)), [ln, n]), U = ie(() => {
    if (w) {
      const d = w.blockSize ?? 100, p = me.rowCount ?? d, x = Array.from({ length: p }, (b, S) => me.blocks.get(Math.floor(S / d))?.[S % d]?.id ?? `${Zn}${S}`);
      return { items: x.map((b, S) => ({ kind: "row", id: b, r: S, level: 0 })), ids: x, itemOf: x.map((b, S) => S), filteredIds: x };
    }
    const e = gn.filter((d) => X.has(d));
    if (!ye.length || E)
      return { items: e.map((d, p) => ({ kind: "row", id: d, r: p, level: 0 })), ids: e, itemOf: e.map((d, p) => p), filteredIds: e };
    const r = [], a = [], i = [], c = (d, p, x) => {
      const b = ye[p], S = n.find((D) => D.key === b), _ = /* @__PURE__ */ new Map();
      for (const D of d) {
        const J = X.get(D)[b] ?? null, he = J === null || J === "" ? "" : String(J);
        let Qe = _.get(he);
        Qe || _.set(he, Qe = { value: J, ids: [] }), Qe.ids.push(D);
      }
      const M = H.find((D) => D.key === b)?.dir ?? "asc", $ = zn(
        [..._.values()].map((D, J) => ({ id: String(J), [b]: D.value })),
        [{ key: b, dir: M }],
        n
      ).map((D) => [..._.values()][Number(D.id)]);
      for (const D of $) {
        const J = `${x}${b}=${D.value ?? ""}`, he = !rt.has(J);
        if (r.push({ kind: "group", path: J, key: b, value: D.value, label: D.value === null || D.value === "" ? "(Empty)" : de(D.value, S), level: p, ids: D.ids, expanded: he }), !!he)
          if (p + 1 < ye.length) c(D.ids, p + 1, J);
          else
            for (const Qe of D.ids)
              i.push(r.length), r.push({ kind: "row", id: Qe, r: a.length, level: p + 1 }), a.push(Qe);
      }
    };
    return c(e, 0, ""), { items: r, ids: a, itemOf: i, filteredIds: e };
  }, [gn, X, ye, rt, n, H, E, w, me]), xe = K(U);
  xe.current = U;
  const Ve = U.ids.length, Ie = T.length, wr = !w && U.filteredIds.length !== P.length, Ee = ie(() => {
    const e = (r) => ({ r: ce(r.r, 0, Math.max(0, Ve - 1)), c: ce(r.c, 0, Math.max(0, Ie - 1)) });
    return { anchor: e(mt.anchor), focus: e(mt.focus), active: e(mt.active) };
  }, [mt, Ve, Ie]), A = ks(Ee), ne = Ee.active, re = Ve === 0 || Ie === 0, At = K(null), We = K(null), Ge = K(null), ot = K(null), ae = K(null);
  ae.current || (ae.current = new $s()), ae.current.reduced = I;
  const bn = K(null), se = K({ sel: Ee, edit: B, view: U, cols: T, rows: P, checked: te, range: A });
  se.current = { sel: Ee, edit: B, view: U, cols: T, rows: P, checked: te, range: A };
  const at = K([]), Pt = K(null), st = bs + (Me ? 40 : 0), gt = k ? 40 : 0, kr = U.items.length * Y, xr = K(0), j = Re((e, r = !1, a) => {
    pr(e), r && fn({ text: e, key: ++xr.current, action: a });
  }, []);
  we(() => {
    const e = We.current;
    if (!e) return;
    let r = 0;
    const a = () => {
      r = 0, mr(
        (d) => d.top === e.scrollTop && d.height === e.clientHeight && d.left === e.scrollLeft && d.width === e.clientWidth ? d : { top: e.scrollTop, height: e.clientHeight, left: e.scrollLeft, width: e.clientWidth }
      );
    }, i = () => {
      ae.current.scrollLeft = e.scrollLeft, ae.current.render(), At.current?.toggleAttribute("data-scrolled-x", e.scrollLeft > 0), r || (r = requestAnimationFrame(a));
    };
    a();
    const c = new ResizeObserver(() => a());
    return c.observe(e), e.addEventListener("scroll", i, { passive: !0 }), () => {
      c.disconnect(), e.removeEventListener("scroll", i), cancelAnimationFrame(r);
    };
  }, []);
  const bt = Re(
    (e) => {
      const r = xe.current, a = Le.current;
      if (!r.ids.length || !a.length) return null;
      const i = a[e.c0], c = a[e.c1], d = r.itemOf[e.r0] * Y, p = (r.itemOf[e.r1] + 1) * Y;
      return { x: i.x, y: d, w: c.x + c.w - i.x, h: p - d, pinned: i.pinned };
    },
    [Y]
  ), Ut = `${T.map((e) => `${e.key}:${e.w}`).join(",")}|${Y}|${U.items.length}|${Me}`, vn = K(Ut);
  we(() => {
    const e = ae.current;
    e.pinRight = Te, e.scrollLeft = We.current?.scrollLeft ?? 0;
    const r = vn.current !== Ut;
    vn.current = Ut, e.aim(bt(A), bt({ r0: ne.r, r1: ne.r, c0: ne.c, c1: ne.c }), r);
  }), Pe(() => () => ae.current.stop(), []), we(() => {
    const e = bn.current;
    if (!e) return;
    const r = yt ? bt(yt) : null;
    e.style.display = r ? "block" : "none", r && (e.style.width = `${r.w}px`, e.style.height = `${r.h}px`, e.style.transform = `translateX(${r.x}px) translateY(${r.y}px)`);
  }, [yt, bt]), we(() => {
    if (!at.current.length) return;
    const e = at.current;
    at.current = [];
    const r = xe.current, a = new Map(r.ids.map((i, c) => [i, c]));
    for (const { id: i, key: c } of e) {
      const d = a.get(i), p = Le.current.find((x) => x.key === c);
      d === void 0 || !p || document.getElementById(`${z}-${d}-${p.index}`)?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: I ? 400 : 900, easing: Lt, pseudoElement: "::before" });
    }
  }), we(() => {
    const e = Pt.current;
    if (!e || (Pt.current = null, I)) return;
    const r = Ge.current?.querySelector(`.${h.body}`);
    if (!r) return;
    const a = xe.current, i = new Map(a.items.map((c, d) => [c.kind === "row" ? c.id : c.path, d]));
    for (const c of r.querySelectorAll("[data-id], [data-key]")) {
      const d = c.dataset.id ?? c.dataset.key, p = i.get(d);
      if (p === void 0) continue;
      const x = e.get(d), b = p * Y;
      x === void 0 ? c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: Lt }) : x !== b && c.animate([{ transform: `translateY(${x}px)` }, { transform: `translateY(${b}px)` }], { duration: 700, easing: hs });
    }
  }, [U, Y, I]);
  const _r = () => {
    if (!Ge.current?.querySelector(`.${h.body}`)) return;
    const r = /* @__PURE__ */ new Map();
    xe.current.items.forEach((a, i) => {
      const c = i * Y;
      c >= ee.top - 400 && c <= ee.top + ee.height + 400 && r.set(a.kind === "row" ? a.id : a.path, c);
    }), Pt.current = r;
  }, Ye = K({ past: [], future: [] }), [, wn] = q(0), Bt = Re(
    (e, r, a, i) => {
      const c = De.current;
      De.current = e, O(e), Ye.current = { past: [...Ye.current.past, { before: c, after: e, cells: r, label: a }].slice(-100), future: [] }, wn((d) => d + 1), i && at.current.push(...r);
    },
    [O]
  ), lt = Re(
    (e) => {
      const r = Ye.current, a = (e ? r.future : r.past).at(-1);
      if (!a) {
        j(e ? "Nothing to redo" : "Nothing to undo", !0);
        return;
      }
      const i = e ? a.after : a.before;
      De.current = i, O(i), Ye.current = e ? { past: [...r.past, a], future: r.future.slice(0, -1) } : { past: r.past.slice(0, -1), future: [...r.future, a] }, wn((c) => c + 1), at.current.push(...a.cells), j(e ? "Redone" : "Undone", !0);
    },
    [O, j]
  ), vt = (e, r, a) => {
    const i = xe.current, c = Le.current, d = /* @__PURE__ */ new Map(), p = [];
    for (const b of e) {
      const S = c[b.c], _ = i.ids[b.r];
      if (!S || !_ || !S.editable) continue;
      const M = X.get(_);
      if (!M || (M[S.key] ?? null) === b.value) continue;
      let $ = d.get(_);
      $ || d.set(_, $ = {}), $[S.key] = b.value, p.push({ id: _, key: S.key });
    }
    if (!p.length)
      return j(r(0), !0), 0;
    const x = De.current.map((b) => d.has(b.id) ? { ...b, ...d.get(b.id) } : b);
    return Bt(x, p, r(p.length), a), j(r(p.length), !0), p.length;
  }, Ot = Re(
    (e, r) => {
      const a = We.current, i = xe.current, c = Le.current[r];
      if (!a || e < 0 || !c) return;
      const d = i.itemOf[e] * Y, p = a.clientHeight - st - gt;
      d < a.scrollTop ? a.scrollTop = d : d + Y > a.scrollTop + p && (a.scrollTop = d + Y - p), c.pinned || (c.x - Te < a.scrollLeft ? a.scrollLeft = c.x - Te : c.x + c.w > a.scrollLeft + a.clientWidth && (a.scrollLeft = c.x + c.w - a.clientWidth));
    },
    [Y, st, gt, Te]
  ), le = Re(
    (e, r = !0) => {
      Et(e), r && Ot(e.focus.r, e.focus.c);
    },
    [Ot]
  ), ge = () => Ge.current?.focus({ preventScroll: !0 }), je = (e, r, a, i, c = {}) => {
    const d = T[r], p = U.ids[e];
    if (!d || !p) return;
    if (!d.editable) {
      j(`${d.col.label} is read only`);
      return;
    }
    const b = X.get(p)[d.key], S = d.col.type === "date" || d.num ? b == null ? "" : String(b) : de(b, d.col), _ = i ?? S, M = d.options ?? (d.col.type === "select" ? Ke(d) : []), $ = Math.max(0, M.findIndex((D) => D.toLowerCase() === _.toLowerCase()));
    Et(Ae(e, r)), Ot(e, r), oe({ r: e, c: r, text: _, mode: a, invalid: !1, shake: 0, list: !!c.list || a === "replace" && d.col.type === "select", highlight: $, calendar: !!c.calendar });
  }, kn = () => {
    oe(null), requestAnimationFrame(ge);
  }, Fe = (e, r) => {
    const a = se.current.edit;
    if (!a) return !0;
    const i = T[a.c], c = U.ids[a.r], d = r ?? a.text, p = Gt(d, i.col, i.col.type === "select" ? Ke(i) : void 0);
    if (!p.ok)
      return oe({ ...a, invalid: !0, shake: a.shake + 1 }), j(`${i.col.label} needs ${i.col.type === "date" ? "a real day such as 2026-01-31" : i.num ? "a number" : "one of the options"}`), !1;
    const x = X.get(c);
    if (x && (x[i.key] ?? null) !== p.value) {
      const b = De.current.map((S) => S.id === c ? { ...S, [i.key]: p.value } : S);
      Bt(b, [{ id: c, key: i.key }], `Edited ${i.col.label}`, !1), j(`${i.col.label} set to ${de(p.value, i.col) || "empty"}`);
    }
    return oe(null), e && le(Ae(ce(a.r + e.r, 0, Ve - 1), ce(a.c + e.c, 0, Ie - 1))), requestAnimationFrame(ge), !0;
  };
  we(() => {
    if (B && !B.calendar && document.activeElement !== ot.current) {
      const e = ot.current;
      if (!e) return;
      e.focus({ preventScroll: !0 });
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }, [B]);
  const xn = (e, r = !1) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) {
      const c = X.get(U.ids[i]), d = [];
      for (let p = e.c0; p <= e.c1; p++) {
        const x = T[p], b = c?.[x.key];
        d.push(r && b != null && (x.num || x.col.type === "date") ? String(b) : de(b, x.col));
      }
      a.push(d);
    }
    return a;
  }, _n = (e, r) => {
    const a = [];
    for (let i = e.r0; i <= e.r1; i++) for (let c = e.c0; c <= e.c1; c++) a.push({ r: i, c, value: T[c].col.type === "text" || !T[c].col.type ? "" : null });
    return vt(a, r, !1);
  };
  Pe(() => {
    const e = () => document.activeElement === Ge.current, r = (i) => {
      if (!e() || se.current.edit || !i.clipboardData) return;
      i.preventDefault();
      const c = se.current.range;
      i.clipboardData.setData("text/plain", Kn(xn(c, !0))), i.clipboardData.setData("text/html", fo(xn(c)));
      const d = (c.r1 - c.r0 + 1) * (c.c1 - c.c0 + 1);
      i.type === "cut" && !E ? _n(c, (p) => `Cleared ${Z(p, "cell")}`) : j(`Copied ${Z(d, "cell")}`, !0);
    }, a = (i) => {
      if (!e() || se.current.edit || !i.clipboardData || E) return;
      i.preventDefault();
      const c = i.clipboardData.getData("text/html"), d = c && po(c) || uo(i.clipboardData.getData("text/plain"));
      !d.length || !d[0].length || Cr(d);
    };
    return document.addEventListener("copy", r), document.addEventListener("cut", r), document.addEventListener("paste", a), () => {
      document.removeEventListener("copy", r), document.removeEventListener("cut", r), document.removeEventListener("paste", a);
    };
  });
  const Cr = (e) => {
    const r = se.current.range, a = e.length, i = Math.max(...e.map((M) => M.length)), c = r.r1 - r.r0 + 1, d = r.c1 - r.c0 + 1, p = c % a === 0 && d % i === 0, x = p ? c : Math.min(a, Ve - r.r0), b = p ? d : Math.min(i, Ie - r.c0), S = [];
    let _ = 0;
    for (let M = 0; M < x; M++)
      for (let $ = 0; $ < b; $++) {
        const D = T[r.c0 + $];
        if (!D.editable) continue;
        const J = e[M % a][$ % i] ?? "", he = Gt(J, D.col, D.col.type === "select" ? Ke(D) : void 0);
        if (!he.ok) {
          _++;
          continue;
        }
        S.push({ r: r.r0 + M, c: r.c0 + $, value: he.value });
      }
    le({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r0 + x - 1, c: r.c0 + b - 1 }, active: { r: r.r0, c: r.c0 } }, !1), vt(S, (M) => `Pasted ${Z(M, "cell")}${_ ? `, skipped ${_} that did not fit` : ""}`, !0);
  }, $r = (e, r) => {
    const a = [];
    if (r.c0 === e.c0 && r.c1 === e.c1) {
      const c = r.r1 > e.r1, d = c ? r.r1 - e.r1 : e.r0 - r.r0;
      for (let p = e.c0; p <= e.c1; p++) {
        const x = T[p], b = [];
        for (let _ = e.r0; _ <= e.r1; _++) b.push(X.get(U.ids[_])?.[x.key] ?? null);
        Vn(b, d, c, x.col.type).forEach((_, M) => a.push({ r: c ? e.r1 + 1 + M : r.r0 + M, c: p, value: _ }));
      }
    } else {
      const c = r.c1 > e.c1, d = c ? r.c1 - e.c1 : e.c0 - r.c0;
      for (let p = e.r0; p <= e.r1; p++) {
        const x = X.get(U.ids[p]), b = [];
        for (let _ = e.c0; _ <= e.c1; _++) b.push(x?.[T[_].key] ?? null);
        Vn(b, d, c).forEach((_, M) => {
          const $ = c ? e.c1 + 1 + M : r.c0 + M, D = _ === null ? { ok: !0, value: _ } : Gt(String(_), T[$].col, T[$].col.type === "select" ? Ke(T[$]) : void 0);
          D.ok && a.push({ r: p, c: $, value: D.value });
        });
      }
    }
    le({ anchor: { r: r.r0, c: r.c0 }, focus: { r: r.r1, c: r.c1 }, active: { ...se.current.sel.active } }, !1), vt(a, (c) => `Filled ${Z(c, "cell")}`, !0);
  }, Nr = () => {
    const e = A;
    if (e.r0 === e.r1) {
      if (e.r0 === 0) return;
      Cn({ ...e, r0: e.r0 - 1 });
    } else Cn(e);
  }, Cn = (e) => {
    const r = [], a = X.get(U.ids[e.r0]);
    for (let i = e.r0 + 1; i <= e.r1; i++) for (let c = e.c0; c <= e.c1; c++) r.push({ r: i, c, value: a?.[T[c].key] ?? null });
    vt(r, (i) => `Filled down ${Z(i, "cell")}`, !0);
  }, wt = (e) => {
    const a = (w ? [...U.ids, ...fe.filter((i) => !U.ids.includes(i))] : P.map((i) => i.id)).filter((i) => e.has(i) && !i.startsWith(Zn));
    Oe(a);
  }, Sr = (e) => {
    const r = U.ids[e];
    if (!r) return;
    const a = new Set(te);
    a.has(r) ? a.delete(r) : a.add(r), wt(a), j(`${a.has(r) ? "Checked" : "Unchecked"} row ${e + 1}`);
  }, qe = U.filteredIds.length > 0 && U.filteredIds.every((e) => te.has(e)), Ht = !qe && U.filteredIds.some((e) => te.has(e)), Mr = () => {
    wt(qe ? new Set([...te].filter((e) => !U.filteredIds.includes(e))) : /* @__PURE__ */ new Set([...te, ...U.filteredIds])), j(qe ? "Unchecked all rows" : `Checked ${Z(U.filteredIds.length, "row")}`);
  }, Xe = w ? [...yn.values()].filter((e) => te.has(e.id)) : P.filter((e) => te.has(e.id)), Dr = () => {
    if (!Xe.length) return;
    const e = Xe.length, r = P.filter((a) => !te.has(a.id));
    Bt(r, [], `Deleted ${Z(e, "row")}`, !1), Oe([]), ge(), j(`Deleted ${Z(e, "row")}`, !0, { label: "Undo", run: () => lt(!1) });
  }, it = (e) => {
    _r(), G(e);
    const r = e[0], a = r && n.find((i) => i.key === r.key);
    j(a ? `Sorted by ${a.label}, ${r.dir === "asc" ? "ascending" : "descending"}${e.length > 1 ? `, then ${e.length - 1} more` : ""}` : "Sort cleared");
  }, Lr = (e, r) => {
    const a = H.findIndex((d) => d.key === e), i = a >= 0 ? H[a].dir : null, c = i === null ? "asc" : i === "asc" ? "desc" : null;
    if (!r) return it(c ? [{ key: e, dir: c }] : []);
    if (a < 0) return it([...H, { key: e, dir: "asc" }]);
    it(c ? H.map((d) => d.key === e ? { key: e, dir: c } : d) : H.filter((d) => d.key !== e));
  }, Tr = (e, r) => {
    const a = { ...Q };
    r === void 0 || r === "" ? delete a[e] : a[e] = r, Be(a);
  }, Ir = () => {
    Be({}), It(""), j("Filters cleared");
  }, $n = (e, r) => {
    hr((a) => ({ ...a, [e.key]: ce(Math.round(r), e.col.minWidth ?? 72, vs) }));
  }, Nn = L ?? xs(o), Sn = (e, r, a) => {
    const i = T.map((c) => c.col);
    if (e === "csv")
      Xn(`${Nn}.csv`, mo(i, r), "text/csv;charset=utf-8");
    else {
      let c = r;
      if (a && ye.length) {
        const p = new Map(r.map((b) => [b.id, b])), x = (b, S) => {
          const _ = [];
          let M = b;
          for (; M < U.items.length; ) {
            const $ = U.items[M];
            if ($.level < S) break;
            if ($.kind === "group")
              for (_.push({ label: $.label, children: $.expanded ? x(M + 1, S + 1) : $.ids.map((D) => p.get(D)).filter(Boolean) }), M++; M < U.items.length && U.items[M].level > S; ) M++;
            else
              _.push(p.get($.id)), M++;
          }
          return _;
        };
        c = x(0, 0);
      }
      const d = ko(i, c, { sheetName: o, freezeColumns: T.filter((p) => p.pinned).length, totals: k, widths: T.map((p) => p.w) });
      Xn(`${Nn}.xlsx`, d, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    j(`Exported ${Z(r.length, "row")}`, !0);
  }, Mn = (e) => Sn(e, U.filteredIds.map((r) => X.get(r)).filter(Boolean), !0), Dn = (e) => Sn(e, Xe, !1), Er = async () => {
    const e = [T.map((r) => r.col.label), ...Xe.map((r) => T.map((a) => de(r[a.key], a.col)))];
    try {
      await navigator.clipboard.writeText(Kn(e)), j(`Copied ${Z(Xe.length, "row")}`, !0);
    } catch {
      j("Copy was blocked by the browser", !0);
    }
  }, Ln = Math.max(1, Math.floor((ee.height - st - gt) / Y) - 1), Fr = (e) => {
    if (e.target !== e.currentTarget || re) return;
    const r = _s() ? e.metaKey : e.ctrlKey, a = e.key, { anchor: i, focus: c, active: d } = Ee, p = Ve - 1, x = Ie - 1, b = (_, M, $) => {
      e.preventDefault(), _ = ce(_, 0, p), M = ce(M, 0, x), le($ ? { anchor: i, focus: { r: _, c: M }, active: d } : Ae(_, M));
    }, S = e.shiftKey ? c : d;
    if (a === "ArrowDown" && e.altKey) {
      const _ = T[d.c];
      if (_.col.type === "select") return e.preventDefault(), je(d.r, d.c, "edit", void 0, { list: !0 });
      if (_.col.type === "date") return e.preventDefault(), je(d.r, d.c, "edit", void 0, { calendar: !0 });
    }
    switch (a) {
      case "ArrowUp":
        return b(r ? 0 : S.r - 1, S.c, e.shiftKey);
      case "ArrowDown":
        return b(r ? p : S.r + 1, S.c, e.shiftKey);
      case "ArrowLeft":
        return b(S.r, r ? 0 : S.c - 1, e.shiftKey);
      case "ArrowRight":
        return b(S.r, r ? x : S.c + 1, e.shiftKey);
      case "Home":
        return b(r ? 0 : S.r, 0, e.shiftKey);
      case "End":
        return b(r ? p : S.r, x, e.shiftKey);
      case "PageUp":
        return b(S.r - Ln, S.c, e.shiftKey);
      case "PageDown":
        return b(S.r + Ln, S.c, e.shiftKey);
      case "Enter":
      case "F2":
        return e.preventDefault(), a === "Enter" && e.shiftKey ? b(d.r - 1, d.c, !1) : je(d.r, d.c, "edit");
      case "Escape":
        if (A.r0 !== A.r1 || A.c0 !== A.c1) return e.preventDefault(), le(Ae(d.r, d.c), !1);
        fe.length && (e.preventDefault(), Oe([]), j("Cleared row checks"));
        return;
      case "Delete":
      case "Backspace":
        e.preventDefault(), E || _n(A, (_) => `Cleared ${Z(_, "cell")}`);
        return;
    }
    if (a === " " && e.ctrlKey && !e.shiftKey)
      return e.preventDefault(), le({ anchor: { r: 0, c: A.c0 }, focus: { r: p, c: A.c1 }, active: { r: 0, c: A.c0 } }, !1);
    if (a === " " && e.shiftKey && l) {
      e.preventDefault();
      const _ = U.ids.slice(A.r0, A.r1 + 1), M = _.every((D) => te.has(D)), $ = new Set(te);
      for (const D of _)
        M ? $.delete(D) : $.add(D);
      wt($), j(`${M ? "Unchecked" : "Checked"} ${Z(_.length, "row")}`);
      return;
    }
    if (r) {
      const _ = a.toLowerCase();
      return _ === "a" ? (e.preventDefault(), le({ anchor: { r: 0, c: 0 }, focus: { r: p, c: x }, active: { r: 0, c: 0 } }, !1)) : _ === "d" && !E ? (e.preventDefault(), Nr()) : _ === "z" && !E ? (e.preventDefault(), lt(e.shiftKey)) : _ === "y" && !E ? (e.preventDefault(), lt(!0)) : void 0;
    }
    a.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey && !E && (e.preventDefault(), je(d.r, d.c, "replace", a));
  }, Rr = (e) => {
    const r = se.current.edit;
    if (!r) return;
    const a = T[r.c], i = a.col.type === "select", c = i ? Tn(r) : [];
    if (i && r.list && (e.key === "ArrowDown" || e.key === "ArrowUp") && !e.altKey) {
      e.preventDefault();
      const p = c.length;
      p && oe({ ...r, highlight: (r.highlight + (e.key === "ArrowDown" ? 1 : -1) + p) % p });
      return;
    }
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault(), i && oe({ ...r, list: !0 }), a.col.type === "date" && oe({ ...r, calendar: !0 });
      return;
    }
    const d = () => i && r.list && c[r.highlight] !== void 0 ? c[r.highlight] : void 0;
    switch (e.key) {
      case "Enter":
        e.preventDefault(), Fe({ r: e.shiftKey ? -1 : 1, c: 0 }, d());
        return;
      case "Tab":
        e.preventDefault(), Fe({ r: 0, c: e.shiftKey ? -1 : 1 }, d());
        return;
      case "Escape":
        e.preventDefault(), e.stopPropagation(), r.list && i ? oe({ ...r, list: !1 }) : kn();
        return;
    }
    if (r.mode === "replace" && e.key.startsWith("Arrow") && !(i && r.list)) {
      e.preventDefault();
      const p = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      Fe({ r: p[0], c: p[1] });
    }
  }, Tn = (e) => {
    const r = T[e.c], a = Ke(r);
    if (e.mode !== "replace") return a;
    const i = e.text.trim().toLowerCase(), c = a.filter((d) => d.toLowerCase().includes(i));
    return c.length ? c : a;
  }, ue = K(null), Ar = (e, r) => {
    const a = We.current, i = a.getBoundingClientRect(), c = e - i.left, d = c < Te ? c : c + a.scrollLeft, p = r - i.top + a.scrollTop - st, x = xe.current;
    let b = ce(Math.floor(p / Y), 0, x.items.length - 1);
    for (; b < x.items.length - 1 && x.items[b].kind === "group"; ) b++;
    const S = x.items[b];
    let _ = S?.kind === "row" ? S.r : x.ids.length - 1;
    _ = ce(_, 0, x.ids.length - 1);
    const M = Le.current;
    let $ = M.findIndex((D) => d >= D.x && d < D.x + D.w);
    return $ < 0 && ($ = d < ke ? 0 : M.length - 1), c >= Te && M[$]?.pinned && ($ = M.findIndex((D) => !D.pinned)), { r: _, c: Math.max(0, $) };
  }, zt = () => {
    const e = ue.current, r = We.current;
    if (!e || !r) return;
    const a = r.getBoundingClientRect(), i = 28, c = e.y < a.top + st + i ? -1 : e.y > a.bottom - gt - i ? 1 : 0, d = e.x < a.left + Te + i && r.scrollLeft > 0 ? -1 : e.x > a.right - i ? 1 : 0;
    (c || d) && (r.scrollTop += c * 14, r.scrollLeft += d * 14, In(e.x, e.y)), e.raf = requestAnimationFrame(zt);
  }, In = (e, r) => {
    const a = ue.current;
    if (!a) return;
    const i = Ar(e, r), { sel: c, range: d } = se.current;
    if (a.kind === "range")
      (i.r !== c.focus.r || i.c !== c.focus.c) && Et({ anchor: c.anchor, focus: i, active: c.active });
    else {
      const p = i.r - d.r1, x = d.r0 - i.r, b = i.c - d.c1, S = d.c0 - i.c, _ = Math.max(p, x), M = Math.max(b, S);
      let $ = null;
      _ > 0 && _ >= M ? $ = p > 0 ? { ...d, r1: i.r } : { ...d, r0: i.r } : M > 0 && ($ = b > 0 ? { ...d, c1: i.c } : { ...d, c0: i.c }), pn($);
    }
  }, Pr = (e) => {
    if (e.button !== 0 || re) return;
    const r = e.target, a = r.closest("[data-check]");
    if (a) {
      e.preventDefault(), Sr(Number(a.dataset.check));
      return;
    }
    if (r.closest(`.${h.groupToggle}`) || r.closest("input")) return;
    const i = e.pointerType === "touch";
    if (r.closest("[data-fill-handle]")) {
      if (E) return;
      e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "fill", pointerId: e.pointerId, start: ne, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(zt);
      return;
    }
    const c = r.closest("[data-r]");
    if (!c || B && !Fe(null))
      return;
    const d = { r: Number(c.dataset.r), c: Number(c.dataset.c) };
    if (i) {
      ue.current = { kind: "range", pointerId: e.pointerId, start: d, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY };
      return;
    }
    e.preventDefault(), ge(), e.shiftKey ? le({ anchor: Ee.anchor, focus: d, active: Ee.active }, !1) : le(Ae(d.r, d.c), !1), e.currentTarget.setPointerCapture(e.pointerId), ue.current = { kind: "range", pointerId: e.pointerId, start: d, moved: !1, touch: i, raf: 0, x: e.clientX, y: e.clientY }, ue.current.raf = requestAnimationFrame(zt);
  }, Ur = (e) => {
    const r = ue.current;
    !r || r.pointerId !== e.pointerId || (Math.abs(e.clientX - r.x) + Math.abs(e.clientY - r.y) > 4 && (r.moved = !0), !(r.touch && r.kind === "range") && (r.x = e.clientX, r.y = e.clientY, In(e.clientX, e.clientY)));
  }, En = (e) => {
    const r = ue.current;
    if (!(!r || r.pointerId !== e.pointerId)) {
      if (cancelAnimationFrame(r.raf), ue.current = null, r.kind === "fill") {
        const a = yt;
        pn(null), a && $r(A, a);
        return;
      }
      r.touch && !r.moved && (r.start.r === ne.r && r.start.c === ne.c && A.r0 === A.r1 && A.c0 === A.c1 ? je(r.start.r, r.start.c, "edit") : le(Ae(r.start.r, r.start.c), !1), ge());
    }
  }, Br = (e) => {
    const r = e.target.closest("[data-r]");
    !r || B || je(Number(r.dataset.r), Number(r.dataset.c), "edit");
  }, Or = (e, r) => {
    e.preventDefault(), e.stopPropagation();
    const a = e.currentTarget;
    a.setPointerCapture(e.pointerId), a.setAttribute("data-active", "");
    const i = e.clientX, c = r.w, d = (x) => $n(r, c + x.clientX - i), p = () => {
      a.removeAttribute("data-active"), a.removeEventListener("pointermove", d), a.removeEventListener("pointerup", p), a.removeEventListener("pointercancel", p);
    };
    a.addEventListener("pointermove", d), a.addEventListener("pointerup", p), a.addEventListener("pointercancel", p);
  }, Ze = (e, r, a = !0) => hn((i) => i?.id === e ? null : { id: e, anchor: r, byPointer: a }), ct = (e) => {
    const r = W?.anchor;
    hn(null), e !== "outside" && e !== "select" && r?.focus(), e === "select" && r && document.contains(r) && r.focus();
  }, Hr = (e) => {
    const r = e.col, a = [];
    if (r.sortable !== !1 && a.push(
      { kind: "item", label: "Sort ascending", icon: "arrow-up-narrow-wide", onSelect: () => it([{ key: e.key, dir: "asc" }]) },
      { kind: "item", label: "Sort descending", icon: "arrow-down-wide-narrow", onSelect: () => it([{ key: e.key, dir: "desc" }]) },
      { kind: "separator" }
    ), r.filterable !== !1 && a.push({
      kind: "item",
      label: "Filter",
      icon: "list-filter",
      onSelect: () => {
        cn(!0), requestAnimationFrame(() => At.current?.querySelector(`[data-filter-key="${CSS.escape(e.key)}"]`)?.focus());
      }
    }), (r.groupable ?? !Ue(r.type)) && !E) {
      const c = ye.includes(e.key);
      a.push({ kind: "item", label: c ? `Stop grouping by ${r.label}` : `Group by ${r.label}`, icon: "group", onSelect: () => ur(c ? ye.filter((d) => d !== e.key) : [...ye, e.key]) });
    }
    return a.push(
      e.pinned ? { kind: "item", label: "Unpin column", icon: "pin-off", onSelect: () => sn(nt.filter((c) => c !== e.key)) } : { kind: "item", label: "Pin column", icon: "pin", onSelect: () => sn([...nt, e.key]) },
      { kind: "item", label: "Hide column", icon: "eye-off", disabled: T.length <= 1, onSelect: () => Tt([...pe, e.key]) }
    ), a[a.length - 1]?.kind === "separator" && a.pop(), a;
  }, zr = (e) => v.map(
    (r) => r === "csv" ? { kind: "item", label: "CSV", icon: "file-text", meta: ".csv", onSelect: () => e("csv") } : { kind: "item", label: "Excel workbook", icon: "file-spreadsheet", meta: ".xlsx", onSelect: () => e("xlsx") }
  ), Kt = w ? me.rowCount === null ? "Loading rows" : Z(me.rowCount, "row") : wr ? `${U.filteredIds.length.toLocaleString("en-US")} of ${Z(P.length, "row")}` : Z(P.length, "row"), Fn = re ? "" : A.r0 === A.r1 && A.c0 === A.c1 ? `${Xt(ne.c)}${ne.r + 1}` : `${Xt(A.c0)}${A.r0 + 1}:${Xt(A.c1)}${A.r1 + 1}`, Je = ie(() => {
    if (re) return null;
    let e = 0, r = 0, a = 0;
    const i = /* @__PURE__ */ new Set();
    for (let b = A.r0; b <= A.r1; b++) {
      const S = X.get(U.ids[b]);
      if (S)
        for (let _ = A.c0; _ <= A.c1; _++) {
          const M = S[T[_].key];
          M == null || M === "" || (e++, typeof M == "number" && T[_].num && (r += M, a++, i.add(T[_].col.type ?? "number")));
        }
    }
    const d = { key: "", label: "", type: i.size === 1 ? [...i][0] : "number", decimals: Math.max(0, ...T.slice(A.c0, A.c1 + 1).filter((b) => b.num).map((b) => b.col.decimals ?? 0)) }, p = d.decimals ?? 0, x = Math.round(r / a * 10 ** (p + 1)) / 10 ** (p + 1);
    return {
      count: e,
      sum: a > 1 ? de(r, d) : null,
      avg: a > 1 ? de(x, { ...d, decimals: Number.isInteger(x * 10 ** p) ? p : p + 1 }) : null
    };
  }, [A.r0, A.r1, A.c0, A.c1, X, U.ids, T, re]), Kr = ie(() => {
    if (!k) return [];
    if (w)
      return T.map((r) => {
        const a = Jt(r.col), i = me.totals?.[r.key];
        return a === "none" || i === void 0 ? null : { kind: a, value: i };
      });
    const e = U.filteredIds.map((r) => X.get(r)).filter(Boolean);
    return T.map((r) => {
      const a = Jt(r.col);
      return a === "none" ? null : { kind: a, value: Qt(e, r.col, a) };
    });
  }, [k, U.filteredIds, X, T, w, me.totals]), kt = [];
  if (!R) {
    const e = Math.max(0, ee.top - 0), r = Math.max(0, Math.floor(e / Y) - $t), a = Math.min(U.items.length, Math.ceil((e + ee.height) / Y) + $t);
    for (let i = r; i < a; i++) kt.push(i);
    for (const i of [ne.r, B?.r ?? -1]) {
      const c = U.itemOf[i];
      c !== void 0 && (c < r || c >= a) && !kt.includes(c) && kt.push(c);
    }
  }
  const Rn = 2 + (Me ? 1 : 0), xt = l ? 2 : 1, Vt = ye.length > 0 && !E, _e = B ? T[B.c] : null, An = B ? `${z}-editor` : "", Vr = (() => {
    if (!B || !_e) return null;
    const e = X.get(U.ids[B.r]), r = e ? String(e[T[0]?.key] ?? e.id) : "", a = _e.col.type === "select", i = _e.col.type === "date", c = a ? Tn(B) : [], d = `${An}-options`;
    return /* @__PURE__ */ F(Se, { children: [
      /* @__PURE__ */ u(
        "input",
        {
          ref: ot,
          className: h.editor,
          "aria-label": `${_e.col.label} for ${r}`,
          "aria-invalid": B.invalid || void 0,
          spellCheck: !1,
          autoComplete: "off",
          inputMode: _e.num ? "decimal" : void 0,
          placeholder: i ? "YYYY-MM-DD" : void 0,
          role: a || i ? "combobox" : void 0,
          "aria-haspopup": i ? "dialog" : void 0,
          "aria-expanded": a ? B.list : i ? B.calendar : void 0,
          "aria-controls": a || i ? d : void 0,
          "aria-activedescendant": a && B.list && c.length ? `${d}-${B.highlight}` : void 0,
          value: B.text,
          onChange: (p) => oe({ ...B, text: p.target.value, invalid: !1, highlight: 0, list: a ? B.list || B.mode === "replace" : !1 }),
          onKeyDown: Rr,
          onBlur: (p) => {
            const x = p.relatedTarget;
            x?.closest(`.${h.popover}`) || x === Ge.current || se.current.edit?.calendar || se.current.edit && !Fe(null) && kn();
          }
        },
        B.shake
      ),
      a && B.list && /* @__PURE__ */ u("div", { id: d, role: "listbox", "aria-label": `${_e.col.label} options`, className: h.options, children: c.map((p, x) => /* @__PURE__ */ u(
        "div",
        {
          id: `${d}-${x}`,
          role: "option",
          "aria-selected": x === B.highlight,
          className: h.option,
          "data-active": x === B.highlight || void 0,
          onPointerDown: (b) => {
            b.preventDefault(), b.stopPropagation(), Fe({ r: 0, c: 0 }, p);
          },
          onPointerMove: () => x !== B.highlight && oe({ ...B, highlight: x }),
          children: p
        },
        p
      )) })
    ] });
  })(), Wr = (e) => {
    const r = e.ids.map((a) => X.get(a)).filter(Boolean);
    return T.map((a, i) => {
      const c = Jt(a.col), d = i > 0 && c !== "none" ? Qt(r, a.col, c) : null, p = d === null ? "" : tn(d, a.col, c);
      return /* @__PURE__ */ u(
        "div",
        {
          role: "gridcell",
          "aria-colindex": a.index + xt,
          className: h.cell,
          "data-group-cell": "",
          "data-pinned": a.pinned || void 0,
          "data-pin-edge": a.pinEdge || void 0,
          "data-num": a.num || void 0,
          "aria-label": p ? `${e.label} ${a.col.label} ${Zt[c].toLowerCase()} ${p}` : void 0,
          style: { width: a.w, left: a.pinned ? a.x : void 0 },
          children: i === 0 ? /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              className: h.groupToggle,
              "aria-expanded": e.expanded,
              "aria-label": `${n.find((x) => x.key === e.key)?.label} ${e.label}, ${Z(e.ids.length, "row")}. ${e.expanded ? "Collapse" : "Expand"}`,
              style: { paddingLeft: 4 + e.level * 16 },
              onClick: () => un((x) => {
                const b = new Set(x);
                return b.has(e.path) ? b.delete(e.path) : b.add(e.path), b;
              }),
              children: [
                /* @__PURE__ */ u(V, { name: "chevron-right", size: 14 }),
                /* @__PURE__ */ u("span", { className: h.groupLabel, children: e.label }),
                /* @__PURE__ */ u("span", { className: h.groupCount, children: e.ids.length.toLocaleString("en-US") })
              ]
            }
          ) : p && /* @__PURE__ */ u("span", { className: h.value, "aria-hidden": !0, children: p })
        },
        a.key
      );
    });
  }, Wt = fe.length > 0, Gr = Ye.current.past.length > 0 && !E, Yr = Ye.current.future.length > 0 && !E, jr = Object.keys(Q).length > 0, qr = { "--row-h": `${Y}px`, "--gutter-w": `${ke}px` };
  return /* @__PURE__ */ F(
    "div",
    {
      ref: At,
      className: h.root,
      "data-density": He,
      "data-checking": Wt || void 0,
      "data-row-numbers": m ? void 0 : "false",
      "data-menu-open": W ? "" : void 0,
      style: qr,
      children: [
        f && /* @__PURE__ */ u("div", { className: h.toolbar, children: /* @__PURE__ */ u(Gn, { swapKey: Wt ? "bulk" : "tools", reduced: I, className: h.toolbarRow, children: Wt ? /* @__PURE__ */ F(Se, { children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolIcon,
              "aria-label": "Clear row selection",
              onClick: () => {
                Oe([]), ge();
              },
              children: /* @__PURE__ */ u(V, { name: "x" })
            }
          ),
          /* @__PURE__ */ F("span", { className: h.bulkCount, children: [
            /* @__PURE__ */ u(dt, { text: fe.length.toLocaleString("en-US") }),
            " selected"
          ] }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "aria-label": "Copy", onClick: Er, children: [
            /* @__PURE__ */ u(V, { name: "copy" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Copy" })
          ] }),
          /* @__PURE__ */ u(Jn, { id: "bulk-export", menu: W, formats: v, onOpen: Ze, onExport: Dn }),
          C?.map((e) => /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "data-tone": e.tone, "aria-label": e.label, onClick: () => e.onAction(Xe), children: [
            e.icon,
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: e.label })
          ] }, e.label)),
          g && !E && /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "data-tone": "danger", "aria-label": "Delete", onClick: Dr, children: [
            /* @__PURE__ */ u(V, { name: "trash" }),
            /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Delete" })
          ] })
        ] }) : /* @__PURE__ */ F(Se, { children: [
          /* @__PURE__ */ F("label", { className: h.search, children: [
            /* @__PURE__ */ u(V, { name: "search" }),
            /* @__PURE__ */ u(
              "input",
              {
                placeholder: "Search",
                "aria-label": `Search ${o}`,
                spellCheck: !1,
                value: pt,
                onChange: (e) => It(e.target.value),
                onKeyDown: (e) => {
                  e.key === "Enter" || e.key === "ArrowDown" ? (e.preventDefault(), ge()) : e.key === "Escape" && (e.preventDefault(), pt ? It("") : ge());
                }
              }
            )
          ] }),
          /* @__PURE__ */ u("span", { className: h.rowCount, "aria-live": "polite", children: Kt }),
          /* @__PURE__ */ u("span", { className: h.toolSpacer }),
          !E && /* @__PURE__ */ F("span", { className: h.toolGroup, children: [
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Undo", disabled: !Gr, onClick: () => lt(!1), children: /* @__PURE__ */ u(V, { name: "undo-2" }) }),
            /* @__PURE__ */ u("button", { type: "button", className: h.toolIcon, "aria-label": "Redo", disabled: !Yr, onClick: () => lt(!0), children: /* @__PURE__ */ u(V, { name: "redo-2" }) })
          ] }),
          /* @__PURE__ */ F("button", { type: "button", className: h.toolButton, "aria-pressed": Me, "aria-label": "Filters", onClick: () => cn(!Me), children: [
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
              onClick: (e) => Ze("columns", e.currentTarget, e.detail > 0),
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
              "aria-label": `Row density, ${He}`,
              onClick: (e) => Ze("density", e.currentTarget, e.detail > 0),
              children: /* @__PURE__ */ u(V, { name: "rows-3" })
            }
          ),
          Vt && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: h.toolButton,
              "aria-label": rt.size ? "Expand all groups" : "Collapse all groups",
              onClick: () => un(rt.size ? /* @__PURE__ */ new Set() : new Set(U.items.filter((e) => e.kind === "group").map((e) => e.path))),
              children: /* @__PURE__ */ u(V, { name: rt.size ? "chevrons-up-down" : "chevrons-down-up" })
            }
          ),
          !w && /* @__PURE__ */ u(Jn, { id: "export", menu: W, formats: v, onOpen: Ze, onExport: Mn })
        ] }) }) }),
        /* @__PURE__ */ u("div", { ref: We, className: h.scroller, style: { maxHeight: s }, children: /* @__PURE__ */ F(
          "div",
          {
            ref: Ge,
            className: h.grid,
            role: Vt ? "treegrid" : "grid",
            tabIndex: 0,
            "aria-label": o,
            "aria-multiselectable": !0,
            "aria-rowcount": U.items.length + 1 + (Me ? 1 : 0) + (k ? 1 : 0),
            "aria-colcount": Ie + (l ? 1 : 0),
            "aria-busy": R || void 0,
            "aria-activedescendant": !re && !B && !R ? `${z}-${ne.r}-${ne.c}` : void 0,
            style: { width: gr },
            onKeyDown: Fr,
            children: [
              /* @__PURE__ */ F("div", { role: "rowgroup", className: h.head, children: [
                /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 1, className: h.headRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "columnheader", "aria-colindex": 1, className: h.gutterHead, children: !w && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      role: "checkbox",
                      "aria-checked": qe ? !0 : Ht ? "mixed" : !1,
                      "aria-label": qe ? "Clear row selection" : "Select all rows",
                      className: h.checkbox,
                      "data-state": qe ? "on" : Ht ? "mixed" : "off",
                      onClick: Mr,
                      children: /* @__PURE__ */ u("span", { className: h.checkboxMark, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: Ht ? "minus" : "check", size: 12, strokeWidth: 2.25 }) })
                    }
                  ) }),
                  T.map((e) => /* @__PURE__ */ u(
                    Ds,
                    {
                      c: e,
                      ariaCol: e.index + xt,
                      selected: !re && e.index >= A.c0 && e.index <= A.c1,
                      sort: H,
                      menuOpen: W?.id === `head:${e.key}`,
                      onSort: (r) => Lr(e.key, r),
                      onMenu: (r, a) => Ze(`head:${e.key}`, r, a),
                      onResize: (r) => $n(e, r),
                      onResizeStart: (r) => Or(r, e)
                    },
                    e.key
                  ))
                ] }),
                Me && /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": 2, className: h.filterRow, children: [
                  l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                  T.map((e) => /* @__PURE__ */ u(
                    Ls,
                    {
                      c: e,
                      ariaCol: e.index + xt,
                      value: Q[e.key],
                      options: e.col.type === "select" ? Ke(e) : [],
                      menu: W,
                      onOpen: Ze,
                      onClose: ct,
                      onChange: (r) => Tr(e.key, r),
                      onDone: ge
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
                  style: { height: R ? 6 * Y : re ? 160 : kr },
                  onPointerDown: Pr,
                  onPointerMove: Ur,
                  onPointerUp: En,
                  onPointerCancel: En,
                  onDoubleClick: Br,
                  children: [
                    R && [0, 1, 2, 3, 4, 5].map((e) => /* @__PURE__ */ F("div", { role: "row", "aria-busy": !0, className: h.row, style: { transform: `translateY(${e * Y}px)` }, children: [
                      l && /* @__PURE__ */ u("div", { className: h.gutter }),
                      T.map((r) => /* @__PURE__ */ u("div", { className: h.cell, "data-pinned": r.pinned || void 0, "data-pin-edge": r.pinEdge || void 0, style: { width: r.w, left: r.pinned ? r.x : void 0 }, children: /* @__PURE__ */ u("span", { className: h.skeleton }) }, r.key))
                    ] }, e)),
                    !R && re && /* @__PURE__ */ F("div", { className: h.empty, style: { width: ee.width || void 0 }, children: [
                      /* @__PURE__ */ u("span", { children: P.length === 0 ? N : "No rows match" }),
                      P.length > 0 && (jr || pt) && /* @__PURE__ */ u("button", { type: "button", className: h.emptyButton, onClick: Ir, children: "Clear filters" })
                    ] }),
                    kt.map((e) => {
                      const r = U.items[e], a = r.kind === "row" ? r.r : -1, i = a >= A.r0 && a <= A.r1 && !re, c = B && B.r === a ? B.c : -1;
                      return /* @__PURE__ */ u(
                        Ms,
                        {
                          item: r,
                          row: r.kind === "row" ? X.get(r.id) : void 0,
                          cols: T,
                          y: e * Y,
                          gutter: l,
                          rowNumbers: m,
                          baseId: z,
                          ariaRow: e + Rn,
                          rangeC0: i ? A.c0 : -1,
                          rangeC1: i ? A.c1 : -1,
                          checked: r.kind === "row" && te.has(r.id),
                          editor: c >= 0 ? Vr : null,
                          editC: c,
                          groupCells: r.kind === "group" ? Wr(r) : null,
                          grouped: Vt
                        },
                        r.kind === "row" ? r.id : r.path
                      );
                    }),
                    !re && !R && /* @__PURE__ */ F(Se, { children: [
                      /* @__PURE__ */ F("div", { ref: (e) => {
                        ae.current.el.selLayer = e;
                      }, className: h.rectLayer, children: [
                        /* @__PURE__ */ u("div", { ref: (e) => {
                          ae.current.el.sel = e;
                        }, className: h.selection, "data-editing": B ? "" : void 0, "aria-hidden": !0, children: !B && !E && /* @__PURE__ */ u("span", { className: h.fillHandle, "data-fill-handle": "" }) }),
                        /* @__PURE__ */ u("div", { ref: bn, className: h.fillPreview, "aria-hidden": !0, style: { display: "none" } })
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
              k && /* @__PURE__ */ u("div", { role: "rowgroup", className: h.foot, children: /* @__PURE__ */ F("div", { role: "row", "aria-rowindex": U.items.length + Rn, className: h.totalsRow, children: [
                l && /* @__PURE__ */ u("div", { role: "gridcell", "aria-colindex": 1, className: h.gutterHead }),
                T.map((e, r) => {
                  const a = Kr[r], i = r === 0, c = a ? tn(a.value, e.col, a.kind) : "";
                  return /* @__PURE__ */ u(
                    "div",
                    {
                      role: "gridcell",
                      "aria-colindex": e.index + xt,
                      className: h.totalCell,
                      "data-pinned": e.pinned || void 0,
                      "data-pin-edge": e.pinEdge || void 0,
                      "data-num": e.num || void 0,
                      "aria-label": i ? Kt : a ? `${e.col.label} ${Zt[a.kind].toLowerCase()} ${c}` : void 0,
                      style: { width: e.w, left: e.pinned ? e.x : void 0 },
                      children: i ? /* @__PURE__ */ u("span", { className: h.totalLabel, children: Kt }) : a && /* @__PURE__ */ F(Se, { children: [
                        /* @__PURE__ */ u("span", { className: h.totalLabel, "aria-hidden": !0, children: Zt[a.kind] }),
                        /* @__PURE__ */ u("span", { className: h.totalValue, "aria-hidden": !0, children: /* @__PURE__ */ u(dt, { text: Cs(a.value, e.col, a.kind) }) })
                      ] })
                    },
                    e.key
                  );
                })
              ] }) })
            ]
          }
        ) }),
        /* @__PURE__ */ F("div", { className: h.statusBar, children: [
          y && !re && /* @__PURE__ */ F(Se, { children: [
            /* @__PURE__ */ u("span", { className: h.address, "aria-label": `Selection ${Fn}`, children: Fn }),
            Je && /* @__PURE__ */ F("span", { className: h.stats, children: [
              Je.sum !== null && /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Sum" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(dt, { text: Je.sum }) })
              ] }),
              Je.avg !== null && /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Average" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(dt, { text: Je.avg }) })
              ] }),
              /* @__PURE__ */ F("span", { className: h.stat, children: [
                /* @__PURE__ */ u("span", { className: h.statLabel, children: "Count" }),
                /* @__PURE__ */ u("span", { className: h.statValue, children: /* @__PURE__ */ u(dt, { text: Je.count.toLocaleString("en-US") }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u("span", { className: h.status, children: ze && /* @__PURE__ */ F(Gn, { swapKey: String(ze.key), reduced: I, className: h.statusText, children: [
            ze.text,
            ze.action && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: h.statusAction,
                onClick: () => {
                  ze.action.run(), fn(null);
                },
                children: ze.action.label
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ u("p", { className: h.srOnly, "aria-live": "polite", children: fr }),
        W?.id === "columns" && /* @__PURE__ */ u(
          _t,
          {
            anchor: W.anchor,
            onClose: ct,
            label: "Columns",
            offset: 6,
            byPointer: W.byPointer,
            entries: [...n.map((e) => {
              const r = !pe.includes(e.key);
              return {
                kind: "checkbox",
                label: e.label,
                checked: r,
                keepOpen: !0,
                trailing: nt.includes(e.key) ? "pin" : void 0,
                disabled: r && T.length <= 1,
                onSelect: () => Tt(r ? [...pe, e.key] : pe.filter((a) => a !== e.key))
              };
            }), { kind: "separator" }, { kind: "item", label: "Show all columns", disabled: pe.length === 0, onSelect: () => Tt([]) }]
          }
        ),
        W?.id === "density" && /* @__PURE__ */ u(
          _t,
          {
            anchor: W.anchor,
            onClose: ct,
            label: "Row density",
            offset: 6,
            byPointer: W.byPointer,
            entries: ["compact", "standard", "comfortable"].map((e) => ({
              kind: "radio",
              label: e[0].toUpperCase() + e.slice(1),
              icon: e === "compact" ? "rows-4" : e === "standard" ? "rows-3" : "rows-2",
              checked: He === e,
              onSelect: () => dr(e)
            }))
          }
        ),
        (W?.id === "export" || W?.id === "bulk-export") && /* @__PURE__ */ u(_t, { anchor: W.anchor, onClose: ct, label: "Export", offset: 6, byPointer: W.byPointer, entries: zr(W.id === "export" ? Mn : Dn) }),
        W?.id.startsWith("head:") && (() => {
          const e = T.find((r) => `head:${r.key}` === W.id);
          return e ? /* @__PURE__ */ u(_t, { anchor: W.anchor, onClose: ct, label: `${e.col.label} column`, byPointer: W.byPointer, entries: Hr(e) }) : null;
        })(),
        B?.calendar && _e && /* @__PURE__ */ u(
          Ts,
          {
            anchor: ot.current,
            id: `${An}-options`,
            label: `${_e.col.label} calendar`,
            value: B.text,
            onPick: (e) => Fe({ r: 0, c: 0 }, e),
            onCancel: () => {
              oe({ ...B, calendar: !1 }), requestAnimationFrame(() => ot.current?.focus());
            }
          }
        )
      ]
    }
  );
}
function Ds({
  c: t,
  ariaCol: n,
  selected: o,
  sort: s,
  menuOpen: l,
  onSort: m,
  onMenu: y,
  onResize: f,
  onResizeStart: k
}) {
  const v = s.findIndex((N) => N.key === t.key), C = v >= 0 ? s[v].dir : null, g = t.col.sortable !== !1, L = C === "asc" ? "ascending" : "descending", R = `${t.col.label}${C ? `, sorted ${L}${s.length > 1 ? `, priority ${v + 1}` : ""}` : ""}. ${g ? "Sort, shift to add a sort key. " : ""}Alt and arrow keys resize`;
  return /* @__PURE__ */ F(
    "div",
    {
      role: "columnheader",
      "aria-colindex": n,
      "aria-sort": C ? L : void 0,
      className: h.headCell,
      "data-pinned": t.pinned || void 0,
      "data-pin-edge": t.pinEdge || void 0,
      "data-num": t.num || void 0,
      "data-selected": o || void 0,
      "data-sorted": C ?? void 0,
      style: { width: t.w, left: t.pinned ? t.x : void 0 },
      children: [
        /* @__PURE__ */ F(
          "button",
          {
            type: "button",
            className: h.sortButton,
            "aria-label": R,
            "aria-disabled": !g || void 0,
            onClick: (N) => g && m(N.shiftKey),
            onKeyDown: (N) => {
              N.altKey && (N.key === "ArrowLeft" || N.key === "ArrowRight") && (N.preventDefault(), f(t.w + (N.key === "ArrowRight" ? 16 : -16)));
            },
            children: [
              /* @__PURE__ */ u("span", { className: h.headLabel, children: t.col.label }),
              /* @__PURE__ */ F("span", { className: h.sortIcon, "aria-hidden": !0, "data-dir": C ?? void 0, children: [
                /* @__PURE__ */ u(V, { name: "arrow-up", size: 14 }),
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
            onClick: (N) => y(N.currentTarget, N.detail > 0),
            children: /* @__PURE__ */ u(V, { name: "chevron-down", size: 14 })
          }
        ),
        /* @__PURE__ */ u("div", { className: h.resizer, "aria-hidden": !0, onPointerDown: k })
      ]
    }
  );
}
function Ls({
  c: t,
  ariaCol: n,
  value: o,
  options: s,
  menu: l,
  onOpen: m,
  onClose: y,
  onChange: f,
  onDone: k
}) {
  const v = { width: t.w, left: t.pinned ? t.x : void 0 }, C = t.col.type ?? "text", g = { role: "gridcell", "aria-colindex": n, className: h.filterCell, "data-pinned": t.pinned || void 0, "data-pin-edge": t.pinEdge || void 0, style: v };
  if (t.col.filterable === !1) return /* @__PURE__ */ u("div", { ...g });
  if (C === "select") {
    const w = Array.isArray(o) ? o : null, z = w ? w.length === 0 ? "None" : `${w.length} of ${s.length}` : "All", I = l?.id === `filter:${t.key}`, E = new Set(w ?? s), P = (O) => {
      const H = new Set(E);
      H.has(O) ? H.delete(O) : H.add(O), f(H.size === s.length ? void 0 : s.filter((G) => H.has(G)));
    };
    return /* @__PURE__ */ F("div", { ...g, children: [
      /* @__PURE__ */ F(
        "button",
        {
          type: "button",
          className: h.filterSelect,
          "aria-haspopup": "dialog",
          "aria-expanded": I,
          "data-filter-key": t.key,
          "data-active": w ? "" : void 0,
          "aria-label": `Filter ${t.col.label}, ${z}`,
          onClick: (O) => m(`filter:${t.key}`, O.currentTarget, O.detail > 0),
          children: [
            /* @__PURE__ */ u("span", { className: h.filterSelectText, children: z }),
            /* @__PURE__ */ u(V, { name: "chevron-down", size: 14 })
          ]
        }
      ),
      I && l && /* @__PURE__ */ F(an, { anchor: l.anchor, onClose: y, role: "dialog", label: `Filter ${t.col.label}`, align: "start", children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: h.menuScroll,
            role: "group",
            "aria-label": `${t.col.label} values`,
            onKeyDown: (O) => {
              const H = [...O.currentTarget.querySelectorAll("[role=checkbox]")], G = H.indexOf(document.activeElement);
              (O.key === "ArrowDown" || O.key === "ArrowUp") && (O.preventDefault(), H[(G + (O.key === "ArrowDown" ? 1 : -1) + H.length) % H.length]?.focus());
            },
            children: s.map((O) => /* @__PURE__ */ F("button", { type: "button", role: "checkbox", "aria-checked": E.has(O), className: h.menuItem, onClick: () => P(O), children: [
              /* @__PURE__ */ u("span", { className: h.menuCheck, "data-on": E.has(O) || void 0, "aria-hidden": !0, children: /* @__PURE__ */ u(V, { name: "check", size: 12, strokeWidth: 2.25 }) }),
              /* @__PURE__ */ u("span", { className: h.menuText, children: O })
            ] }, O))
          }
        ),
        /* @__PURE__ */ F("div", { className: h.menuFooter, children: [
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: !w, onClick: () => f(void 0), children: "Select all" }),
          /* @__PURE__ */ u("button", { type: "button", className: h.menuLink, disabled: w?.length === 0, onClick: () => f([]), children: "Clear" })
        ] })
      ] })
    ] });
  }
  const L = typeof o == "string" ? o : "", R = Ue(C), N = L.trim() !== "" && (R ? ar(L) === "invalid" : C === "date" ? sr(L) === "invalid" : !1);
  return /* @__PURE__ */ u("div", { ...g, children: /* @__PURE__ */ u(
    "input",
    {
      className: h.filterInput,
      "data-filter-key": t.key,
      "data-num": R || void 0,
      spellCheck: !1,
      autoComplete: "off",
      placeholder: R ? "> 100, 10..50" : C === "date" ? "2026-03, > 2026-01-31" : "Contains",
      "aria-label": R ? `Filter ${t.col.label}. Use > < = or a range like 10..50` : C === "date" ? `Filter ${t.col.label}. Use a day, month or year with > < = or a range` : `Filter ${t.col.label}`,
      "aria-invalid": N || void 0,
      value: L,
      onChange: (w) => f(w.target.value),
      onKeyDown: (w) => {
        w.key === "Enter" || w.key === "ArrowDown" ? (w.preventDefault(), k()) : w.key === "Escape" && (w.preventDefault(), L ? f(void 0) : k());
      }
    }
  ) });
}
function Jn({
  id: t,
  menu: n,
  formats: o,
  onOpen: s,
  onExport: l
}) {
  const m = o.length > 1;
  return /* @__PURE__ */ F(
    "button",
    {
      type: "button",
      className: h.toolButton,
      "aria-haspopup": m ? "menu" : void 0,
      "aria-expanded": m ? n?.id === t : void 0,
      "aria-label": "Export",
      onClick: (y) => m ? s(t, y.currentTarget, y.detail > 0) : l(o[0] ?? "csv"),
      children: [
        /* @__PURE__ */ u(V, { name: "download" }),
        /* @__PURE__ */ u("span", { className: h.toolLabel, children: "Export" })
      ]
    }
  );
}
function Ts({ anchor: t, id: n, label: o, value: s, onPick: l, onCancel: m }) {
  if (!t) return null;
  const y = /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  return /* @__PURE__ */ u(an, { anchor: t, onClose: (f) => f !== "tab" && m(), role: "dialog", label: o, id: n, focusFirst: !1, offset: 6, className: h.datePopover, children: /* @__PURE__ */ u(gs, { value: y, label: o, onPick: l, onCancel: m }) });
}
export {
  Rs as DataGrid
};
