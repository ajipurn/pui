import "./sand-text.css";
import { jsxs as at, jsx as Z } from "react/jsx-runtime";
import { useRef as j, useLayoutEffect as ct, useEffect as ot, useState as lt } from "react";
const it = 900, tt = 215, ft = 0.9, ut = 5, et = 0.3, mt = 12, dt = 0.28;
function ht(c, s, M) {
  const a = new Int32Array(c * s).fill(-1), i = [];
  let S = new Uint8Array(c * s), b = [];
  const h = new Uint8Array(c * s), k = new Uint8Array(c * s);
  let w = 0, $ = -1 / 0, L = !1;
  const u = (n, e) => e * c + n, O = (n, e) => n >= 0 && n < c && e >= 0 && e < s, v = (n, e, o) => ({
    state: n,
    x: e,
    y: o,
    vx: 0,
    vy: 0,
    tx: e,
    ty: o,
    tone: Math.floor(Math.random() * M),
    shade: Math.floor(Math.random() * ut) - 2,
    rest: 0
  }), p = (n, e) => a[u(e.x, e.y)] = n;
  function D() {
    let n = 0;
    a.fill(-1);
    for (let e = 0; e < i.length; e++) {
      const o = i[e];
      Number.isNaN(o.x) || (i[n] = o, (o.state === "home" || o.state === "loose") && (a[u(o.x, o.y)] = n), n++);
    }
    i.length = n;
  }
  function q() {
    const n = [];
    for (let e = 0; e < S.length; e++)
      S[e] && a[e] < 0 && !h[e] && n.push([e, Math.floor(e / c) + Math.random() * 1.5]);
    n.sort((e, o) => o[1] - e[1]), b = n.map(([e]) => e), w = Math.max(60, b.length / ft);
  }
  function H(n, e) {
    for (let o = 0; o < n && b.length; o++) {
      const f = b.shift();
      if (a[f] >= 0 || h[f] || !S[f]) continue;
      h[f] = 1;
      const y = v("pouring", f % c, -Math.random() * tt * e);
      y.tx = f % c, y.ty = Math.floor(f / c), y.vy = tt, i.push(y);
    }
  }
  function E(n, e) {
    let o = Math.min(c - 1, Math.max(0, Math.round(e.x))), f = Math.min(s - 1, Math.floor(e.y));
    for (; f >= 0 && a[u(o, f)] >= 0; ) f--;
    if (f < 0) {
      e.x = NaN;
      return;
    }
    e.x = o, e.y = f, e.vx = e.vy = 0, e.state = "loose", e.rest = 0, p(n, e);
  }
  let I = 0;
  return {
    width: c,
    height: s,
    grains: i,
    setTarget(n, e) {
      S = n, h.fill(0);
      for (const o of i)
        o.state === "pouring" ? o.x = NaN : e === "swap" && o.state === "home" && (o.state = "loose", o.rest = 0);
      if (D(), e === "instant") {
        for (const o of i) o.x = NaN;
        D();
        for (let o = 0; o < n.length; o++)
          n[o] && i.push(v("home", o % c, Math.floor(o / c)));
        D(), b = [];
        return;
      }
      q();
    },
    dig(n, e, o, f, y, r) {
      $ = r, L = !0;
      const t = y * y;
      for (let m = Math.max(0, Math.floor(e - y)); m <= Math.min(s - 1, Math.ceil(e + y)); m++)
        for (let x = Math.max(0, Math.floor(n - y)); x <= Math.min(c - 1, Math.ceil(n + y)); x++) {
          const l = x - n, R = m - e, g = l * l + R * R;
          if (g > t) continue;
          const N = a[u(x, m)];
          if (N < 0) continue;
          const F = i[N];
          a[u(x, m)] = -1;
          const C = Math.sqrt(g) || 1, _ = 25 + Math.random() * 55;
          F.state = "flying", F.vx = o * 0.55 + l / C * _ + (Math.random() - 0.5) * 20, F.vy = f * 0.55 + R / C * _ - 25 - Math.random() * 25;
        }
      b = [], h.fill(0);
      for (const m of i)
        m.state === "pouring" && (h[u(m.tx, m.ty)] = 1);
    },
    release(n) {
      L = !1, $ = Math.min($, n - et);
    },
    step(n, e) {
      let o = !1;
      const f = e - $ >= et || !L;
      if (f && !b.length) {
        let r = !1;
        for (let t = 0; t < S.length && !r; t++)
          S[t] && a[t] < 0 && !h[t] && (r = !0);
        r && q();
      }
      if (b.length && f) {
        I += w * n;
        const r = Math.floor(I);
        I -= r, H(r, n), o = !0;
      }
      for (let r = 0; r < i.length; r++) {
        const t = i[r];
        if (t.state === "pouring") {
          if (o = !0, t.y += t.vy * n, t.y >= t.ty) {
            const m = u(t.tx, t.ty);
            h[m] = 0, t.x = t.tx, t.vy = 0, a[m] < 0 ? (t.y = t.ty, t.state = "home", a[m] = r) : (t.y = t.ty, E(r, t));
          }
        } else if (t.state === "flying") {
          o = !0, t.vy += it * n;
          const m = Math.max(
            1,
            Math.ceil((Math.abs(t.vx) + Math.abs(t.vy)) * n)
          );
          for (let x = 0; x < m; x++) {
            const l = t.x + t.vx * n / m, R = t.y + t.vy * n / m, g = Math.round(l), N = Math.floor(R);
            if (l < -1 || l > c) {
              t.x = NaN;
              break;
            }
            if (N >= s || O(g, N) && a[u(g, N)] >= 0 && t.vy > 0) {
              E(r, t);
              break;
            }
            t.x = l, t.y = R;
          }
        }
      }
      for (let r = 0; r < 2; r++) {
        k.fill(0);
        for (let t = s - 1; t >= 0; t--) {
          const m = Math.random() < 0.5;
          for (let x = 0; x < c; x++) {
            const l = m ? c - 1 - x : x, R = a[u(l, t)];
            if (R < 0 || k[u(l, t)]) continue;
            const g = i[R];
            if (g.state !== "loose" || g.y !== t) continue;
            let N = l, F = t;
            if (t + 1 < s && a[u(l, t + 1)] < 0) F = t + 1;
            else if (t + 1 < s) {
              const C = Math.random() < 0.5 ? -1 : 1;
              for (const _ of [C, -C])
                if (O(l + _, t + 1) && a[u(l + _, t + 1)] < 0 && a[u(l + _, t)] < 0) {
                  N = l + _, F = t + 1;
                  break;
                }
            }
            if (N === l && F === t) {
              S[u(l, t)] && (g.state = "home");
              continue;
            }
            a[u(l, t)] = -1, g.x = N, g.y = F, g.rest = 0, p(R, g), k[u(N, F)] = 1, o = !0;
          }
        }
      }
      let y = !1;
      for (const r of i)
        if (r.state === "loose") {
          if (r.rest += n, !f || r.rest < dt) {
            o = !0;
            continue;
          }
          o = !0, Math.random() < mt * n && (a[u(r.x, r.y)] = -1, r.x = NaN, y = !0);
        }
      return (y || i.some((r) => Number.isNaN(r.x))) && D(), o || b.length > 0;
    },
    paint(n, e) {
      n.fill(0);
      for (const o of i) {
        const f = Math.round(o.x), y = Math.floor(o.y);
        if (!O(f, y)) continue;
        const [r, t, m] = e[o.tone] ?? e[0], x = o.shade * 18, l = (R) => Math.min(255, Math.max(0, R + x));
        n[u(f, y)] = 255 << 24 | l(m) << 16 | l(t) << 8 | l(r);
      }
    }
  };
}
const yt = "_root_rbf6n_1", xt = "_canvas_rbf6n_26", vt = "_srOnly_rbf6n_31", Y = {
  root: yt,
  canvas: xt,
  srOnly: vt
}, nt = "(prefers-reduced-motion: reduce)";
function pt() {
  const [c, s] = lt(() => typeof matchMedia == "function" && matchMedia(nt).matches);
  return ot(() => {
    const M = matchMedia(nt), a = () => s(M.matches);
    return a(), M.addEventListener("change", a), () => M.removeEventListener("change", a);
  }, []), c;
}
function Mt(c) {
  const s = document.createElement("canvas");
  s.width = s.height = 1;
  const M = s.getContext("2d");
  M.fillStyle = c, M.fillRect(0, 0, 1, 1);
  const [a, i, S] = M.getImageData(0, 0, 1, 1).data;
  return [a, i, S];
}
function gt(c, s, M, a, i, S) {
  const b = document.createElement("canvas");
  b.width = s, b.height = M;
  const h = b.getContext("2d", { willReadFrequently: !0 });
  let k = parseFloat(i.fontSize);
  const w = () => {
    h.font = `${i.fontStyle} ${i.fontWeight} ${k / a}px ${i.fontFamily}`, h.letterSpacing = `${S * k / parseFloat(i.fontSize) / a}px`;
  };
  w();
  const $ = 0.94 * s / h.measureText(c).width;
  $ < 1 && (k *= $, w()), h.textAlign = "center", h.textBaseline = "alphabetic";
  const L = h.measureText(c), u = M / 2 - 0.09 * k / a;
  h.fillText(c, s / 2, u + (L.actualBoundingBoxAscent - L.actualBoundingBoxDescent) / 2);
  const O = h.getImageData(0, 0, s, M).data, v = new Uint8Array(s * M);
  for (let p = 0; p < v.length; p++) v[p] = O[p * 4 + 3] > 120 ? 1 : 0;
  return v;
}
function Rt({ text: c, grain: s = 2, radius: M = 14, palette: a, as: i = "h2", className: S, style: b }) {
  const h = pt(), k = j(null), w = j(null), $ = j(null), L = j({ text: c, reduced: h, radius: M });
  L.current = { text: c, reduced: h, radius: M };
  const u = j(null), O = a?.join("|") ?? "";
  return ct(() => {
    const v = k.current, p = $.current, D = p.getContext("2d"), q = document.createElement("canvas"), H = q.getContext("2d");
    let E = null, I = null, G = [], n = 0, e = 0, o = "", f = "", y = !0;
    const r = () => {
      const d = getComputedStyle(v).color;
      G = (a?.length ? a : [d]).map(Mt), t();
    }, t = () => {
      !E || !I || (E.paint(new Uint32Array(I.data.buffer), G), H.putImageData(I, 0, 0), D.imageSmoothingEnabled = !1, D.clearRect(0, 0, p.width, p.height), D.drawImage(q, 0, 0, p.width, p.height));
    }, m = (d) => {
      if (n = 0, !E) return;
      const T = e ? Math.min(0.05, (d - e) / 1e3) : 1 / 60;
      e = d;
      const A = E.step(T, d / 1e3);
      t(), A ? n = requestAnimationFrame(m) : e = 0;
    }, x = () => {
      !n && y && (n = requestAnimationFrame(m));
    };
    let l = null;
    const R = () => {
      const d = getComputedStyle(w.current);
      return gt(L.current.text, E.width, E.height, s, d, parseFloat(d.letterSpacing) || 0);
    }, g = (d) => {
      E && (l = R(), E.setTarget(l, L.current.reduced ? "instant" : d), o = L.current.text, t(), x());
    }, N = () => {
      if (!E || !l) return F();
      R().some((T, A) => T !== l[A]) && g("instant");
    }, F = () => {
      const d = v.getBoundingClientRect(), T = Math.max(1, Math.floor(d.width / s)), A = Math.max(1, Math.floor(d.height / s)), B = `${T}x${A}`;
      if (B === f) return;
      const W = !f;
      f = B;
      const P = window.devicePixelRatio || 1;
      p.width = Math.round(T * s * P), p.height = Math.round(A * s * P), p.style.width = `${T * s}px`, p.style.height = `${A * s}px`, q.width = T, q.height = A, I = H.createImageData(T, A), E = ht(T, A, Math.max(1, a?.length ?? 1)), r(), g(W ? "pour" : "instant");
    };
    u.current = {
      setText: (d) => {
        d !== o && g("swap");
      }
    };
    const C = getComputedStyle(w.current), _ = `${C.fontWeight} ${C.fontSize} ${C.fontFamily}`;
    document.fonts.check(_) && F(), document.fonts.load(_).then(() => y && N()), document.fonts.addEventListener("loadingdone", N);
    let U = null;
    const K = (d) => {
      if (L.current.reduced || !E) return;
      const T = p.getBoundingClientRect(), A = (d.clientX - T.left) / s, B = (d.clientY - T.top) / s, W = d.timeStamp / 1e3, P = U ? Math.max(8e-3, W - U.t) : 1, st = U ? (A - U.x) / P : 0, rt = U ? (B - U.y) / P : 0;
      U = { x: A, y: B, t: W }, E.dig(A, B, st, rt, L.current.radius / s, performance.now() / 1e3), x();
    }, z = () => {
      U = null, E?.release(performance.now() / 1e3), x();
    }, V = (d) => d.pointerType !== "mouse" && z();
    v.addEventListener("pointermove", K), v.addEventListener("pointerleave", z), v.addEventListener("pointercancel", z), v.addEventListener("pointerup", V);
    const X = new ResizeObserver(() => (f || document.fonts.check(_)) && F());
    X.observe(v);
    const J = new MutationObserver(r);
    J.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "data-theme", "style"] });
    const Q = matchMedia("(prefers-color-scheme: dark)");
    return Q.addEventListener("change", r), () => {
      y = !1, cancelAnimationFrame(n), document.fonts.removeEventListener("loadingdone", N), v.removeEventListener("pointermove", K), v.removeEventListener("pointerleave", z), v.removeEventListener("pointercancel", z), v.removeEventListener("pointerup", V), X.disconnect(), J.disconnect(), Q.removeEventListener("change", r), u.current = null;
    };
  }, [s, O]), ot(() => {
    u.current?.setText(c);
  }, [c, h]), /* @__PURE__ */ at(
    "div",
    {
      ref: k,
      className: S ? `${Y.root} ${S}` : Y.root,
      style: b,
      children: [
        /* @__PURE__ */ Z(i, { ref: w, className: Y.srOnly, children: c }),
        /* @__PURE__ */ Z("canvas", { ref: $, className: Y.canvas, "aria-hidden": "true" })
      ]
    }
  );
}
export {
  Rt as SandText
};
