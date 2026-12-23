import "../animated-counter.css";
import { jsxs as C, jsx as k } from "react/jsx-runtime";
import { useState as B, useRef as w, useLayoutEffect as R } from "react";
import { S as D, T as I } from "./spring-COn8k6aB.js";
import { u as U } from "./use-reduced-motion-D6botKIT.js";
const W = "_counter_83604_1", q = "_value_83604_7", G = "_symbol_83604_13", H = "_column_83604_24", J = "_sizer_83604_32", K = "_glyph_83604_36", P = "_next_83604_42", Q = "_srOnly_83604_46", m = {
  counter: W,
  value: q,
  symbol: G,
  column: H,
  sizer: J,
  glyph: K,
  next: P,
  srOnly: Q
}, V = /^([^\d]*)(\d[\d,]*)(?:\.(\d+))?(.*)$/;
function F(i) {
  const x = V.exec(i);
  if (!x) return [{ key: "text", digit: !1, char: i }];
  const [, f, p, u = "", y] = x, r = [];
  f && r.push({ key: "prefix", digit: !1, char: f });
  let d = p.replace(/,/g, "").length;
  for (const a of p)
    a === "," ? r.push({ key: `g${d}`, digit: !1, char: a }) : r.push({ key: `i${--d}`, digit: !0, char: a });
  return u && r.push({ key: "dot", digit: !1, char: "." }), [...u].forEach((a, s) => r.push({ key: `f${s}`, digit: !0, char: a })), y && r.push({ key: "suffix", digit: !1, char: y }), r;
}
const E = (i) => parseFloat(i.replace("−", "-").replace(/[^\d.-]/g, "")) || 0;
function X(i, x) {
  const f = F(i), p = F(x), u = (t, n) => {
    const o = t.find((v) => v.key === n);
    return o ? +o.char : null;
  }, y = (t) => p.find((n) => n.key === t) ?? f.find((n) => n.key === t), r = (t, n) => t.filter((o) => o.key[0] === n).length, d = Math.max(r(f, "i"), r(p, "i")), a = Math.max(r(f, "f"), r(p, "f")), s = [], l = (t) => {
    const n = y(t);
    n && s.push({ ...n, from: null, to: null });
  }, _ = (t) => {
    const n = u(f, t), o = u(p, t);
    s.push({ key: t, digit: !0, char: String(o ?? n), from: n, to: o });
  };
  l("text"), l("prefix");
  for (let t = d - 1; t >= 0; t--)
    l(`g${t + 1}`), _(`i${t}`);
  a && l("dot");
  for (let t = 0; t < a; t++) _(`f${t}`);
  return l("suffix"), s;
}
const L = (i) => String((i % 10 + 10) % 10), Z = { omega: 17.5 };
function rt({ value: i, initial: x, reduced: f, spring: p = Z, blur: u = 2, spaces: y = "keep" }) {
  const r = U(), d = f ?? r, a = (e) => y === "keep" ? e.replace(/ /g, " ") : e, s = a(i), [l, _] = B(() => d ? s : a(x ?? i)), t = X(l, s), n = w(/* @__PURE__ */ new Map()), o = w(() => {
  }), v = w(() => {
  }), $ = w(null);
  if (!$.current) {
    const e = new D(1, { ...p, eps: 5e-4 }), g = new I((c) => (e.step(c), o.current(), e.resting ? (v.current(), !1) : !0));
    $.current = { p: e, ticker: g };
  }
  return o.current = () => {
    const e = $.current.p.x, g = E(s) >= E(l);
    for (const c of t) {
      const M = n.current.get(c.key);
      if (!M || !c.digit) continue;
      const [j, S, O] = M.children;
      if (c.from === null || c.to === null) {
        const b = c.from === null ? e : 1 - e;
        S.textContent = String(c.to ?? c.from), O.textContent = "", M.style.width = b < 1 ? `${j.offsetWidth * b}px` : "", M.style.opacity = b < 1 ? String(b * b) : "";
        continue;
      }
      let N = c.to;
      g && N < c.from && (N += 10), !g && N > c.from && (N -= 10);
      const z = c.from + (N - c.from) * e, T = Math.floor(z + 1e-9), h = Math.min(1, Math.max(0, z - T));
      if (S.textContent = L(T), O.textContent = h > 0 ? L(T + 1) : "", h === 0) {
        S.style.cssText = O.style.cssText = "";
        continue;
      }
      const A = u ? `; filter: blur(${(u * h).toFixed(2)}px)` : "", Y = u ? `; filter: blur(${(u * (1 - h)).toFixed(2)}px)` : "";
      S.style.cssText = `transform: translateY(${-h}em); opacity: ${1 - h}${A}`, O.style.cssText = `transform: translateY(${1 - h}em); opacity: ${h}${Y}`;
    }
  }, v.current = () => {
    l !== s && _(s);
  }, R(() => {
    const e = $.current;
    if (l === s) {
      e.ticker.stop(), e.p.snap(1), o.current();
      return;
    }
    if (d) {
      _(s);
      return;
    }
    e.p.snap(0), e.p.target = 1, o.current(), e.ticker.kick();
  }, [l, s, d]), R(() => () => $.current?.ticker.stop(), []), /* @__PURE__ */ C("span", { className: m.counter, "data-spaces": y, children: [
    /* @__PURE__ */ k("span", { className: m.srOnly, children: s }),
    /* @__PURE__ */ k("span", { className: m.value, "aria-hidden": "true", children: t.map(
      (e) => e.digit ? /* @__PURE__ */ C(
        "span",
        {
          className: m.column,
          ref: (g) => {
            g ? n.current.set(e.key, g) : n.current.delete(e.key);
          },
          children: [
            /* @__PURE__ */ k("span", { className: m.sizer, children: "0" }),
            /* @__PURE__ */ k("span", { className: m.glyph }),
            /* @__PURE__ */ k("span", { className: `${m.glyph} ${m.next}` })
          ]
        },
        e.key
      ) : /* @__PURE__ */ k("span", { className: m.symbol, children: e.char }, e.key)
    ) })
  ] });
}
export {
  rt as A
};
