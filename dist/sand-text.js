import "./sand-text.css";
import "./pui-foundation.css";
import { jsxs as st, jsx as Z } from "react/jsx-runtime";
import { useRef as j, useLayoutEffect as rt, useEffect as at } from "react";
import { u as ct } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const lt = 900, tt = 215, it = 0.9, ft = 5, et = 0.3, ut = 12, mt = 0.28;
function dt(a, s, S) {
  const c = new Int32Array(a * s).fill(-1), i = [];
  let R = new Uint8Array(a * s), E = [];
  const h = new Uint8Array(a * s), L = new Uint8Array(a * s);
  let w = 0, $ = -1 / 0, F = !1;
  const u = (n, e) => e * a + n, U = (n, e) => n >= 0 && n < a && e >= 0 && e < s, p = (n, e, o) => ({
    state: n,
    x: e,
    y: o,
    vx: 0,
    vy: 0,
    tx: e,
    ty: o,
    tone: Math.floor(Math.random() * S),
    shade: Math.floor(Math.random() * ft) - 2,
    rest: 0
  }), v = (n, e) => c[u(e.x, e.y)] = n;
  function C() {
    let n = 0;
    c.fill(-1);
    for (let e = 0; e < i.length; e++) {
      const o = i[e];
      Number.isNaN(o.x) || (i[n] = o, (o.state === "home" || o.state === "loose") && (c[u(o.x, o.y)] = n), n++);
    }
    i.length = n;
  }
  function B() {
    const n = [];
    for (let e = 0; e < R.length; e++)
      R[e] && c[e] < 0 && !h[e] && n.push([e, Math.floor(e / a) + Math.random() * 1.5]);
    n.sort((e, o) => o[1] - e[1]), E = n.map(([e]) => e), w = Math.max(60, E.length / it);
  }
  function H(n, e) {
    for (let o = 0; o < n && E.length; o++) {
      const f = E.shift();
      if (c[f] >= 0 || h[f] || !R[f]) continue;
      h[f] = 1;
      const y = p("pouring", f % a, -Math.random() * tt * e);
      y.tx = f % a, y.ty = Math.floor(f / a), y.vy = tt, i.push(y);
    }
  }
  function g(n, e) {
    let o = Math.min(a - 1, Math.max(0, Math.round(e.x))), f = Math.min(s - 1, Math.floor(e.y));
    for (; f >= 0 && c[u(o, f)] >= 0; ) f--;
    if (f < 0) {
      e.x = NaN;
      return;
    }
    e.x = o, e.y = f, e.vx = e.vy = 0, e.state = "loose", e.rest = 0, v(n, e);
  }
  let D = 0;
  return {
    width: a,
    height: s,
    grains: i,
    setTarget(n, e) {
      R = n, h.fill(0);
      for (const o of i)
        o.state === "pouring" ? o.x = NaN : e === "swap" && o.state === "home" && (o.state = "loose", o.rest = 0);
      if (C(), e === "instant") {
        for (const o of i) o.x = NaN;
        C();
        for (let o = 0; o < n.length; o++)
          n[o] && i.push(p("home", o % a, Math.floor(o / a)));
        C(), E = [];
        return;
      }
      B();
    },
    dig(n, e, o, f, y, r) {
      $ = r, F = !0;
      const t = y * y;
      for (let m = Math.max(0, Math.floor(e - y)); m <= Math.min(s - 1, Math.ceil(e + y)); m++)
        for (let x = Math.max(0, Math.floor(n - y)); x <= Math.min(a - 1, Math.ceil(n + y)); x++) {
          const l = x - n, b = m - e, M = l * l + b * b;
          if (M > t) continue;
          const N = c[u(x, m)];
          if (N < 0) continue;
          const T = i[N];
          c[u(x, m)] = -1;
          const I = Math.sqrt(M) || 1, _ = 25 + Math.random() * 55;
          T.state = "flying", T.vx = o * 0.55 + l / I * _ + (Math.random() - 0.5) * 20, T.vy = f * 0.55 + b / I * _ - 25 - Math.random() * 25;
        }
      E = [], h.fill(0);
      for (const m of i)
        m.state === "pouring" && (h[u(m.tx, m.ty)] = 1);
    },
    release(n) {
      F = !1, $ = Math.min($, n - et);
    },
    step(n, e) {
      let o = !1;
      const f = e - $ >= et || !F;
      if (f && !E.length) {
        let r = !1;
        for (let t = 0; t < R.length && !r; t++)
          R[t] && c[t] < 0 && !h[t] && (r = !0);
        r && B();
      }
      if (E.length && f) {
        D += w * n;
        const r = Math.floor(D);
        D -= r, H(r, n), o = !0;
      }
      for (let r = 0; r < i.length; r++) {
        const t = i[r];
        if (t.state === "pouring") {
          if (o = !0, t.y += t.vy * n, t.y >= t.ty) {
            const m = u(t.tx, t.ty);
            h[m] = 0, t.x = t.tx, t.vy = 0, c[m] < 0 ? (t.y = t.ty, t.state = "home", c[m] = r) : (t.y = t.ty, g(r, t));
          }
        } else if (t.state === "flying") {
          o = !0, t.vy += lt * n;
          const m = Math.max(
            1,
            Math.ceil((Math.abs(t.vx) + Math.abs(t.vy)) * n)
          );
          for (let x = 0; x < m; x++) {
            const l = t.x + t.vx * n / m, b = t.y + t.vy * n / m, M = Math.round(l), N = Math.floor(b);
            if (l < -1 || l > a) {
              t.x = NaN;
              break;
            }
            if (N >= s || U(M, N) && c[u(M, N)] >= 0 && t.vy > 0) {
              g(r, t);
              break;
            }
            t.x = l, t.y = b;
          }
        }
      }
      for (let r = 0; r < 2; r++) {
        L.fill(0);
        for (let t = s - 1; t >= 0; t--) {
          const m = Math.random() < 0.5;
          for (let x = 0; x < a; x++) {
            const l = m ? a - 1 - x : x, b = c[u(l, t)];
            if (b < 0 || L[u(l, t)]) continue;
            const M = i[b];
            if (M.state !== "loose" || M.y !== t) continue;
            let N = l, T = t;
            if (t + 1 < s && c[u(l, t + 1)] < 0) T = t + 1;
            else if (t + 1 < s) {
              const I = Math.random() < 0.5 ? -1 : 1;
              for (const _ of [I, -I])
                if (U(l + _, t + 1) && c[u(l + _, t + 1)] < 0 && c[u(l + _, t)] < 0) {
                  N = l + _, T = t + 1;
                  break;
                }
            }
            if (N === l && T === t) {
              R[u(l, t)] && (M.state = "home");
              continue;
            }
            c[u(l, t)] = -1, M.x = N, M.y = T, M.rest = 0, v(b, M), L[u(N, T)] = 1, o = !0;
          }
        }
      }
      let y = !1;
      for (const r of i)
        if (r.state === "loose") {
          if (r.rest += n, !f || r.rest < mt) {
            o = !0;
            continue;
          }
          o = !0, Math.random() < ut * n && (c[u(r.x, r.y)] = -1, r.x = NaN, y = !0);
        }
      return (y || i.some((r) => Number.isNaN(r.x))) && C(), o || E.length > 0;
    },
    paint(n, e) {
      n.fill(0);
      for (const o of i) {
        const f = Math.round(o.x), y = Math.floor(o.y);
        if (!U(f, y)) continue;
        const [r, t, m] = e[o.tone] ?? e[0], x = o.shade * 18, l = (b) => Math.min(255, Math.max(0, b + x));
        n[u(f, y)] = 255 << 24 | l(m) << 16 | l(t) << 8 | l(r);
      }
    }
  };
}
const ht = "_root_sy1r9_1", yt = "_canvas_sy1r9_26", xt = "_srOnly_sy1r9_31", Y = {
  root: ht,
  canvas: yt,
  srOnly: xt
};
function pt(a) {
  const s = document.createElement("canvas");
  s.width = s.height = 1;
  const S = s.getContext("2d");
  S.fillStyle = a, S.fillRect(0, 0, 1, 1);
  const [c, i, R] = S.getImageData(0, 0, 1, 1).data;
  return [c, i, R];
}
function vt(a, s, S, c, i, R) {
  const E = document.createElement("canvas");
  E.width = s, E.height = S;
  const h = E.getContext("2d", { willReadFrequently: !0 });
  let L = parseFloat(i.fontSize);
  const w = () => {
    h.font = `${i.fontStyle} ${i.fontWeight} ${L / c}px ${i.fontFamily}`, h.letterSpacing = `${R * L / parseFloat(i.fontSize) / c}px`;
  };
  w();
  const $ = 0.94 * s / h.measureText(a).width;
  $ < 1 && (L *= $, w()), h.textAlign = "center", h.textBaseline = "alphabetic";
  const F = h.measureText(a), u = S / 2 - 0.09 * L / c;
  h.fillText(a, s / 2, u + (F.actualBoundingBoxAscent - F.actualBoundingBoxDescent) / 2);
  const U = h.getImageData(0, 0, s, S).data, p = new Uint8Array(s * S);
  for (let v = 0; v < p.length; v++) p[v] = U[v * 4 + 3] > 120 ? 1 : 0;
  return p;
}
function Nt({ text: a, grain: s = 2, radius: S = 14, palette: c, as: i = "h2", className: R, style: E }) {
  const h = ct(), L = j(null), w = j(null), $ = j(null), F = j({ text: a, reduced: h, radius: S });
  F.current = { text: a, reduced: h, radius: S };
  const u = j(null), U = c?.join("|") ?? "";
  return rt(() => {
    const p = L.current, v = $.current, C = v.getContext("2d"), B = document.createElement("canvas"), H = B.getContext("2d");
    let g = null, D = null, G = [], n = 0, e = 0, o = "", f = "", y = !0;
    const r = () => {
      const d = getComputedStyle(p).color;
      G = (c?.length ? c : [d]).map(pt), t();
    }, t = () => {
      !g || !D || (g.paint(new Uint32Array(D.data.buffer), G), H.putImageData(D, 0, 0), C.imageSmoothingEnabled = !1, C.clearRect(0, 0, v.width, v.height), C.drawImage(B, 0, 0, v.width, v.height));
    }, m = (d) => {
      if (n = 0, !g) return;
      const k = e ? Math.min(0.05, (d - e) / 1e3) : 1 / 60;
      e = d;
      const A = g.step(k, d / 1e3);
      t(), A ? n = requestAnimationFrame(m) : e = 0;
    }, x = () => {
      !n && y && (n = requestAnimationFrame(m));
    };
    let l = null;
    const b = () => {
      const d = getComputedStyle(w.current);
      return vt(F.current.text, g.width, g.height, s, d, parseFloat(d.letterSpacing) || 0);
    }, M = (d) => {
      g && (l = b(), g.setTarget(l, F.current.reduced ? "instant" : d), o = F.current.text, t(), x());
    }, N = () => {
      if (!g || !l) return T();
      b().some((k, A) => k !== l[A]) && M("instant");
    }, T = () => {
      const d = p.getBoundingClientRect(), k = Math.max(1, Math.floor(d.width / s)), A = Math.max(1, Math.floor(d.height / s)), q = `${k}x${A}`;
      if (q === f) return;
      const W = !f;
      f = q;
      const P = window.devicePixelRatio || 1;
      v.width = Math.round(k * s * P), v.height = Math.round(A * s * P), v.style.width = `${k * s}px`, v.style.height = `${A * s}px`, B.width = k, B.height = A, D = H.createImageData(k, A), g = dt(k, A, Math.max(1, c?.length ?? 1)), r(), M(W ? "pour" : "instant");
    };
    u.current = {
      setText: (d) => {
        d !== o && M("swap");
      }
    };
    const I = getComputedStyle(w.current), _ = `${I.fontWeight} ${I.fontSize} ${I.fontFamily}`;
    document.fonts.check(_) && T(), document.fonts.load(_).then(() => y && N()), document.fonts.addEventListener("loadingdone", N);
    let O = null;
    const K = (d) => {
      if (F.current.reduced || !g) return;
      const k = v.getBoundingClientRect(), A = (d.clientX - k.left) / s, q = (d.clientY - k.top) / s, W = d.timeStamp / 1e3, P = O ? Math.max(8e-3, W - O.t) : 1, nt = O ? (A - O.x) / P : 0, ot = O ? (q - O.y) / P : 0;
      O = { x: A, y: q, t: W }, g.dig(A, q, nt, ot, F.current.radius / s, performance.now() / 1e3), x();
    }, z = () => {
      O = null, g?.release(performance.now() / 1e3), x();
    }, V = (d) => d.pointerType !== "mouse" && z();
    p.addEventListener("pointermove", K), p.addEventListener("pointerleave", z), p.addEventListener("pointercancel", z), p.addEventListener("pointerup", V);
    const X = new ResizeObserver(() => (f || document.fonts.check(_)) && T());
    X.observe(p);
    const J = new MutationObserver(r);
    J.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "data-theme", "style"] });
    const Q = matchMedia("(prefers-color-scheme: dark)");
    return Q.addEventListener("change", r), () => {
      y = !1, cancelAnimationFrame(n), document.fonts.removeEventListener("loadingdone", N), p.removeEventListener("pointermove", K), p.removeEventListener("pointerleave", z), p.removeEventListener("pointercancel", z), p.removeEventListener("pointerup", V), X.disconnect(), J.disconnect(), Q.removeEventListener("change", r), u.current = null;
    };
  }, [s, U]), at(() => {
    u.current?.setText(a);
  }, [a, h]), /* @__PURE__ */ st(
    "div",
    {
      ref: L,
      className: R ? `${Y.root} ${R}` : Y.root,
      style: E,
      children: [
        /* @__PURE__ */ Z(i, { ref: w, className: Y.srOnly, children: a }),
        /* @__PURE__ */ Z("canvas", { ref: $, className: Y.canvas, "aria-hidden": "true" })
      ]
    }
  );
}
export {
  Nt as SandText
};
