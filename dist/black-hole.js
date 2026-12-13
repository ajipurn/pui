import "./black-hole.css";
import "./pui-foundation.css";
import { jsxs as z, jsx as k } from "react/jsx-runtime";
import { useRef as B, useEffect as K, useImperativeHandle as J } from "react";
/* empty css                               */
const $ = (e) => e === "transparent" || /rgba\(.*,\s*0\)$/.test(e) || /\/\s*0\)$/.test(e);
function Q(e, o, t) {
  const n = (i) => {
    const g = parseFloat(i);
    return i.endsWith("%") ? g / 100 * Math.min(o, t) : g || 0;
  }, a = (i) => Math.min(i, o / 2, t / 2);
  return [a(n(e.borderTopLeftRadius)), a(n(e.borderTopRightRadius)), a(n(e.borderBottomRightRadius)), a(n(e.borderBottomLeftRadius))];
}
function U(e, o, t, n, a, i) {
  e.beginPath(), e.roundRect(o, t, n, a, i);
}
function j(e) {
  return new Promise((o) => {
    const t = new Image();
    t.onload = () => o(t), t.onerror = () => o(null), t.src = e;
  });
}
function Z(e, o, t) {
  const n = e.cloneNode(!0);
  return n.setAttribute("width", String(o)), n.setAttribute("height", String(t)), n.setAttribute("xmlns", "http://www.w3.org/2000/svg"), n.style.color = getComputedStyle(e).color, j(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(n))}`);
}
function tt(e, o, t) {
  if (e.measureText(o).width <= t) return o;
  let n = 0, a = o.length;
  for (; n < a; ) {
    const i = n + a + 1 >> 1;
    e.measureText(`${o.slice(0, i)}…`).width <= t ? n = i : a = i - 1;
  }
  return `${o.slice(0, n).trimEnd()}…`;
}
function et(e, o, t, n, a) {
  const i = o.textContent ?? "";
  if (!i.trim()) return;
  e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing, e.fillStyle = n.color, e.textBaseline = "alphabetic";
  const g = e.measureText("Hg"), A = (c) => c.top - t.top + (c.height - (g.fontBoundingBoxAscent + g.fontBoundingBoxDescent)) / 2 + g.fontBoundingBoxAscent, p = document.createRange();
  p.selectNodeContents(o);
  const E = [...p.getClientRects()].filter((c) => c.width > 0);
  if (E.length <= 1) {
    const c = E[0] ?? p.getBoundingClientRect(), u = a && n.textOverflow === "ellipsis" ? tt(e, i.trim(), a.right - c.left) : i.trim(), r = i.length - i.trimStart().length;
    let h = c.left - t.left;
    r && (p.setStart(o, r), h = p.getBoundingClientRect().left - t.left), e.fillText(u, h, A(c));
    return;
  }
  const w = /\S+/g;
  for (let c = w.exec(i); c; c = w.exec(i)) {
    p.setStart(o, c.index), p.setEnd(o, c.index + c[0].length);
    const u = p.getClientRects()[0];
    u && e.fillText(c[0], u.left - t.left, A(u));
  }
}
async function ot(e, o, t) {
  const n = e.getBoundingClientRect(), a = () => {
    const r = document.createElement("canvas");
    r.width = Math.max(1, Math.round(n.width * t)), r.height = Math.max(1, Math.round(n.height * t));
    const h = r.getContext("2d");
    return h.scale(t, t), [r, h];
  }, [i, g] = a(), [A, p] = a(), E = new Set(o), w = [], c = [], u = (r, h, S, s) => {
    const m = getComputedStyle(r);
    if (m.display === "none") return;
    const v = h || E.has(r);
    if (!v && m.visibility === "hidden") return;
    const l = v ? p : g, R = S * parseFloat(m.opacity || "1"), d = r.getBoundingClientRect(), y = d.left - n.left, T = d.top - n.top, _ = Q(m, d.width, d.height), F = (f, x) => () => {
      l.save(), l.globalAlpha = R, f && (l.beginPath(), l.rect(f.left - n.left, f.top - n.top, f.width, f.height), l.clip()), x(), l.restore();
    }, P = (f) => F(s, f);
    $(m.backgroundColor) || c.push(
      P(() => {
        l.fillStyle = m.backgroundColor, U(l, y, T, d.width, d.height, _), l.fill();
      })
    );
    const b = parseFloat(m.borderTopWidth);
    if (b > 0 && m.borderTopStyle !== "none" && !$(m.borderTopColor) && c.push(
      P(() => {
        l.strokeStyle = m.borderTopColor, l.lineWidth = b, U(l, y + b / 2, T + b / 2, d.width - b, d.height - b, _.map((f) => Math.max(0, f - b / 2))), l.stroke();
      })
    ), r instanceof HTMLImageElement || r instanceof SVGSVGElement) {
      const x = { promise: r instanceof HTMLImageElement ? j(r.currentSrc || r.src) : Z(r, d.width, d.height), img: null };
      w.push(x), c.push(
        P(() => {
          const C = x.img;
          if (C)
            if (U(l, y, T, d.width, d.height, _), l.clip(), r instanceof HTMLImageElement && m.objectFit === "cover") {
              const X = Math.max(d.width / C.naturalWidth, d.height / C.naturalHeight), H = C.naturalWidth * X, G = C.naturalHeight * X;
              l.drawImage(C, y + (d.width - H) / 2, T + (d.height - G) / 2, H, G);
            } else l.drawImage(C, y, T, d.width, d.height);
        })
      );
      return;
    }
    const L = m.overflow !== "visible" ? s ? nt(s, d) : d : s;
    for (const f of r.childNodes)
      f.nodeType === Node.TEXT_NODE ? c.push(F(L, () => et(l, f, n, m, m.overflow !== "visible" ? d : null))) : f instanceof Element && u(f, v, R, L);
  };
  for (const r of e.children) u(r, !1, 1, null);
  await Promise.all(w.map(async (r) => r.img = await r.promise));
  for (const r of c) r();
  return { content: i, targets: A };
}
function nt(e, o) {
  const t = Math.max(e.left, o.left), n = Math.max(e.top, o.top);
  return new DOMRect(t, n, Math.max(0, Math.min(e.right, o.right) - t), Math.max(0, Math.min(e.bottom, o.bottom) - n));
}
const rt = 1.3, it = 1 / 0.92, at = 6.5, ct = 0.35, st = 3.4, lt = 90, ut = 1.6, D = (e) => Math.min(1, Math.max(0, e));
function ft(e) {
  return 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2;
}
function ht(e) {
  const o = e <= 0 ? 0 : e < 0.16 ? ft(e / 0.16) : 1, t = 1 + ct * D((e - 0.2) / 0.6), n = 1 - D((e - 0.82) / 0.1) ** 4, a = at * o * t * n, i = D((e - 0.88) / 0.12);
  return {
    core: a,
    lens: st * a,
    wave: i > 0 ? lt * (1 - (1 - i) ** 3) : 0,
    waveAlpha: i > 0 ? (1 - i) ** 2 : 0
  };
}
const q = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`, dt = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uO;
uniform float uLens;
uniform sampler2D uTex;
out vec4 color;
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 d = p - uO;
  float r2 = max(dot(d, d), 1e-4);
  vec2 src = uO + d * (1.0 - uLens * uLens / r2);
  vec2 uv = src / uRes;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) { color = vec4(0.0); return; }
  color = texture(uTex, uv);
}
`, mt = `#version 300 es
in vec2 aPos;
uniform vec2 uRes;
uniform vec2 uO;
uniform float uT;
uniform float uMaxR;
uniform float uSpin;
out vec2 vUv;
void main() {
  vec2 d = aPos - uO;
  float r0 = length(d);
  float a0 = atan(d.y, d.x);
  float n = clamp(r0 / uMaxR, 0.0, 1.0);
  // Nearer the hole starts earlier and falls faster, so rows stretch into arms.
  float s = clamp((uT - (0.15 + 0.3 * n)) / (0.3 + 0.13 * n), 0.0, 1.0);
  float r = r0 * (1.0 - pow(s, 1.8));
  // Logarithmic spiral: the angle turns in proportion to how many e-folds the radius has shrunk.
  float a = a0 + uSpin * 0.55 * log(r0 / max(r, 0.5));
  vec2 p = uO + r * vec2(cos(a), sin(a));
  vUv = aPos / uRes;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}
`, gt = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
out vec4 color;
void main() { color = texture(uTex, vUv); }
`, pt = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uO;
uniform float uCore;
uniform float uWave;
uniform float uWaveAlpha;
uniform float uDark;
uniform float uPx;
uniform vec3 uAccent;
out vec4 color;
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float r = length(p - uO);
  float on = step(0.01, uCore);
  // Soft shadow pooling around the core.
  float shadow = on * 0.2 * exp(-max(r - uCore, 0.0) / max(1.9 * uCore, 1.0)) * smoothstep(uCore - uPx, uCore + uPx, r);
  vec4 c = vec4(0.0, 0.0, 0.0, shadow);
  // Thin accent ring just outside the core.
  float ring = on * mix(0.5, 0.62, uDark) * exp(-pow((r - uCore - 1.5 * uPx) / (0.65 * uPx), 2.0));
  c = vec4(uAccent * ring, ring) + c * (1.0 - ring);
  // The core itself.
  float core = on * (1.0 - smoothstep(uCore - uPx, uCore + 0.4 * uPx, r));
  c = vec4(0.0, 0.0, 0.0, core) + c * (1.0 - core);
  // Shockwave.
  float wave = step(0.001, uWaveAlpha) * uWaveAlpha * mix(0.58, 0.93, uDark) * exp(-pow((r - uWave) / (2.1 * uPx), 2.0));
  c = vec4(uAccent * wave, wave) + c * (1.0 - wave);
  color = c;
}
`;
function O(e, o, t) {
  const n = (p, E) => {
    const w = e.createShader(p);
    if (e.shaderSource(w, E), e.compileShader(w), !e.getShaderParameter(w, e.COMPILE_STATUS)) throw new Error(e.getShaderInfoLog(w) ?? "shader");
    return w;
  }, a = e.createProgram(), i = n(e.VERTEX_SHADER, o), g = n(e.FRAGMENT_SHADER, t);
  if (e.attachShader(a, i), e.attachShader(a, g), e.bindAttribLocation(a, 0, "aPos"), e.linkProgram(a), e.deleteShader(i), e.deleteShader(g), !e.getProgramParameter(a, e.LINK_STATUS)) throw new Error(e.getProgramInfoLog(a) ?? "link");
  return { p: a, loc: (p) => e.getUniformLocation(a, p) };
}
class W {
  gl;
  lens;
  mesh;
  hole;
  quad;
  static create(o) {
    const t = o.getContext("webgl2", { premultipliedAlpha: !0, antialias: !0 });
    if (!t) return null;
    try {
      return new W(t);
    } catch {
      return null;
    }
  }
  constructor(o) {
    this.gl = o, this.lens = O(o, q, dt), this.mesh = O(o, mt, gt), this.hole = O(o, q, pt), this.quad = o.createBuffer(), o.bindBuffer(o.ARRAY_BUFFER, this.quad), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), o.STATIC_DRAW);
  }
  texture(o) {
    const t = this.gl, n = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, n), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, o), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), n;
  }
  /** Uploads a scene and returns a run that draws it at any progress. */
  prepare(o) {
    const t = this.gl, { width: n, height: a } = t.canvas, i = this.texture(o.content), g = this.texture(o.targets), A = 5 * o.px, p = [];
    let E = 1;
    for (const s of o.rects) {
      const m = Math.max(1, Math.ceil(s.w / A)), v = Math.max(1, Math.ceil(s.h / A));
      for (let l = 0; l < v; l++)
        for (let R = 0; R < m; R++) {
          const d = s.x + s.w * R / m, y = s.x + s.w * (R + 1) / m, T = s.y + s.h * l / v, _ = s.y + s.h * (l + 1) / v;
          p.push(d, T, y, T, d, _, d, _, y, T, y, _);
        }
      for (const [l, R] of [[s.x, s.y], [s.x + s.w, s.y], [s.x, s.y + s.h], [s.x + s.w, s.y + s.h]])
        E = Math.max(E, Math.hypot(l - o.origin.x, R - o.origin.y));
    }
    const w = t.createBuffer();
    t.bindBuffer(t.ARRAY_BUFFER, w), t.bufferData(t.ARRAY_BUFFER, new Float32Array(p), t.STATIC_DRAW);
    const c = p.length / 2, { lens: u, mesh: r, hole: h, quad: S } = this;
    return {
      draw: (s) => {
        const m = ht(s), v = o.px;
        t.viewport(0, 0, n, a), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA), t.enableVertexAttribArray(0), t.useProgram(u.p), t.bindBuffer(t.ARRAY_BUFFER, S), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, i), t.uniform1i(u.loc("uTex"), 0), t.uniform2f(u.loc("uRes"), n, a), t.uniform2f(u.loc("uO"), o.origin.x, o.origin.y), t.uniform1f(u.loc("uLens"), m.lens * v), t.drawArrays(t.TRIANGLES, 0, 3), t.useProgram(r.p), t.bindBuffer(t.ARRAY_BUFFER, w), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.bindTexture(t.TEXTURE_2D, g), t.uniform1i(r.loc("uTex"), 0), t.uniform2f(r.loc("uRes"), n, a), t.uniform2f(r.loc("uO"), o.origin.x, o.origin.y), t.uniform1f(r.loc("uT"), s), t.uniform1f(r.loc("uMaxR"), E), t.uniform1f(r.loc("uSpin"), ut), t.drawArrays(t.TRIANGLES, 0, c), t.useProgram(h.p), t.bindBuffer(t.ARRAY_BUFFER, S), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.uniform2f(h.loc("uRes"), n, a), t.uniform2f(h.loc("uO"), o.origin.x, o.origin.y), t.uniform1f(h.loc("uCore"), m.core * v), t.uniform1f(h.loc("uWave"), m.wave * v), t.uniform1f(h.loc("uWaveAlpha"), m.waveAlpha), t.uniform1f(h.loc("uDark"), o.dark ? 1 : 0), t.uniform1f(h.loc("uPx"), v), t.uniform3f(h.loc("uAccent"), ...o.accent), t.drawArrays(t.TRIANGLES, 0, 3);
      },
      dispose: () => {
        t.deleteTexture(i), t.deleteTexture(g), t.deleteBuffer(w);
      }
    };
  }
  clear() {
    const o = this.gl;
    o.clearColor(0, 0, 0, 0), o.clear(o.COLOR_BUFFER_BIT);
  }
}
const xt = "_root_1d0uq_1", wt = "_content_1d0uq_2", vt = "_canvas_1d0uq_10", N = {
  root: xt,
  content: wt,
  canvas: vt
}, V = () => new Promise((e) => requestAnimationFrame(e)), I = (e, o) => e.forEach((t) => t.style.visibility = o ? "hidden" : "");
let M = null;
function Y(e) {
  if (M ??= document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }), !M) return [0, 0, 0];
  M.clearRect(0, 0, 1, 1), M.fillStyle = e, M.fillRect(0, 0, 1, 1);
  const [o, t, n] = M.getImageData(0, 0, 1, 1).data;
  return [o / 255, t / 255, n / 255];
}
async function Rt(e) {
  const o = () => e.map((i) => {
    const g = i.getBoundingClientRect();
    return `${g.x.toFixed(1)},${g.y.toFixed(1)},${g.width.toFixed(1)},${g.height.toFixed(1)}`;
  }).join("|"), t = performance.now();
  let n = o(), a = 0;
  for (; a < 6 && performance.now() - t < 1500; ) {
    await V();
    const i = o();
    a = i === n ? a + 1 : 0, n = i;
  }
}
function At({ children: e, ref: o, className: t, style: n }) {
  const a = B(null), i = B(null), g = B(void 0), A = B(Promise.resolve()), p = () => (g.current === void 0 && i.current && (g.current = W.create(i.current)), g.current ?? null);
  K(() => {
    const c = window.requestIdleCallback ?? ((h) => window.setTimeout(h, 200)), u = window.cancelIdleCallback ?? window.clearTimeout, r = c(() => p());
    return () => u(r);
  }, []);
  const E = async (c, u, r) => {
    c === "release" && I(u, !1), r || await Promise.all(u.map((h) => h.animate([{ opacity: c === "swallow" ? 1 : 0 }, { opacity: c === "swallow" ? 0 : 1 }], { duration: 200, easing: "ease-out" }).finished.catch(() => {
    }))), c === "swallow" && I(u, !0);
  }, w = async (c, u, r = {}) => {
    const h = u.filter((f) => f.isConnected), S = a.current, s = i.current;
    if (!h.length || !S || !s) return;
    const m = matchMedia("(prefers-reduced-motion: reduce)").matches, v = m ? null : p();
    if (!v) return E(c, h, m);
    c === "release" && await Rt(h);
    const l = Math.min(window.devicePixelRatio || 1, 2), R = S.getBoundingClientRect();
    s.width = Math.max(1, Math.round(R.width * l)), s.height = Math.max(1, Math.round(R.height * l));
    const d = await ot(S, h, l), y = h.map((f) => {
      const x = f.getBoundingClientRect();
      return { x: (x.left - R.left) * l, y: (x.top - R.top) * l, w: x.width * l, h: x.height * l };
    }), T = y.reduce((f, x) => ({ l: Math.min(f.l, x.x), t: Math.min(f.t, x.y), r: Math.max(f.r, x.x + x.w), b: Math.max(f.b, x.y + x.h) }), { l: 1 / 0, t: 1 / 0, r: -1 / 0, b: -1 / 0 }), _ = r.origin ? { x: (r.origin.x - R.left) * l, y: (r.origin.y - R.top) * l } : { x: (T.l + T.r) / 2, y: (T.t + T.b) / 2 }, F = getComputedStyle(s), P = v.prepare({ ...d, rects: y, origin: _, px: l, dark: Y(F.outlineColor)[0] > 0.5, accent: Y(F.color) }), b = (r.duration ?? rt) / (c === "release" ? it : 1), L = (f) => c === "swallow" ? f : 1 - f;
    P.draw(L(0)), s.style.visibility = "visible", S.style.visibility = "hidden";
    try {
      const f = performance.now();
      for (let x = 0; x < 1; ) {
        const C = await V();
        x = Math.min(1, Math.max(0, C - f) / (b * 1e3)), P.draw(L(x));
      }
    } finally {
      I(h, c === "swallow"), S.style.visibility = "", s.style.visibility = "hidden", P.dispose(), v.clear();
    }
  };
  return J(
    o,
    () => {
      const c = (u) => A.current = A.current.then(u, u);
      return {
        swallow: (u, r) => c(() => w("swallow", u, r)),
        release: (u, r) => (I(u, !0), c(() => w("release", u, r)))
      };
    },
    []
  ), /* @__PURE__ */ z("div", { className: [N.root, t].filter(Boolean).join(" "), style: n, children: [
    /* @__PURE__ */ k("div", { ref: a, className: N.content, children: e }),
    /* @__PURE__ */ k("canvas", { ref: i, className: N.canvas, "aria-hidden": "true" })
  ] });
}
export {
  At as BlackHole
};
