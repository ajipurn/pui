import "./voice-orb.css";
import "./pui-foundation.css";
import { jsxs as E, jsx as f } from "react/jsx-runtime";
import { useRef as m, useState as U, useLayoutEffect as M, useEffect as N, useCallback as he, Fragment as de } from "react";
import { S as pe } from "./chunks/spring-D7E6BJgv.js";
import { p as A } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
let _ = null;
function B(t) {
  if (_ ??= document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }), !_) return [0, 0, 0, 1];
  _.clearRect(0, 0, 1, 1), _.fillStyle = "#000", _.fillStyle = t, _.fillRect(0, 0, 1, 1);
  const [e, n, r, o] = _.getImageData(0, 0, 1, 1).data;
  return [e / 255, n / 255, r / 255, o / 255];
}
function ge([t, e, n]) {
  const r = Math.max(t, e, n), o = Math.min(t, e, n), s = (r + o) / 2, c = r - o;
  if (c === 0) return [0, 0, s];
  const i = c / (1 - Math.abs(2 * s - 1));
  return [(r === t ? ((e - n) / c + 6) % 6 : r === e ? (n - t) / c + 2 : (t - e) / c + 4) / 6, i, s];
}
function ve(t, e, n) {
  const r = (1 - Math.abs(2 * n - 1)) * e, o = (c) => (c + t * 12) % 12, s = (c) => n - r / 2 * Math.max(-1, Math.min(o(c) - 3, Math.min(9 - o(c), 1)));
  return [s(0), s(8), s(4)];
}
function be(t, e) {
  const [n, r, o] = ge(t);
  return ve((n + 26 / 360) % 1, r, o + (1 - o) * e);
}
function z(t) {
  const e = getComputedStyle(t), n = B(e.outlineColor)[0] > 0.5 ? 1 : 0, [r, o, s] = B(e.color), c = [r, o, s], i = B(e.caretColor), a = i[3] > 0 ? [i[0], i[1], i[2]] : be(c, n ? 0.08 : 0.14), l = n ? 0.78 : 0.72, u = [c[0] + (1 - c[0]) * l, c[1] + (1 - c[1]) * l, c[2] + (1 - c[2]) * l];
  return { c1: c, c2: a, c3: u, dark: n };
}
const j = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": !0
};
function ae() {
  return /* @__PURE__ */ E("svg", { ...j, children: [
    /* @__PURE__ */ f("path", { d: "M12 19v3" }),
    /* @__PURE__ */ f("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }),
    /* @__PURE__ */ f("rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" })
  ] });
}
function we() {
  return /* @__PURE__ */ E("svg", { ...j, children: [
    /* @__PURE__ */ f("path", { d: "M12 19v3" }),
    /* @__PURE__ */ f("path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }),
    /* @__PURE__ */ f("path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2" }),
    /* @__PURE__ */ f("path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2" }),
    /* @__PURE__ */ f("path", { d: "m2 2 20 20" }),
    /* @__PURE__ */ f("path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" })
  ] });
}
function xe() {
  return /* @__PURE__ */ E("svg", { ...j, children: [
    /* @__PURE__ */ f("path", { d: "M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" }),
    /* @__PURE__ */ f("path", { d: "M22 2 2 22" }),
    /* @__PURE__ */ f("path", { d: "M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" })
  ] });
}
const X = (t, e) => 1 - Math.exp(-t * e) * (1 + t * e);
function G(t) {
  let e = 0.05;
  for (; X(t, e) < 0.999 && e < 3; ) e += 0.01;
  const n = 40, r = [];
  for (let o = 0; o <= n; o++) r.push(`${X(t, e * o / n).toFixed(4)} ${(100 * o / n).toFixed(1)}%`);
  return r[n] = "1 100%", { easing: `linear(${r.join(", ")})`, duration: Math.round(e * 1e3) };
}
function ye(t, e) {
  const r = 1 - Math.exp(-e / t), o = [];
  for (let s = 0; s <= 30; s++) o.push(`${((1 - Math.exp(-(e * s) / 30 / t)) / r).toFixed(4)} ${(100 * s / 30).toFixed(1)}%`);
  return `linear(${o.join(", ")})`;
}
const K = G(16), Se = 15, J = G(17.5), Q = { easing: ye(40, 300), duration: 300 }, ie = { easing: "cubic-bezier(0.3, 0.7, 0.5, 1)" }, D = {
  idle: { scale: 1, breath: 0.028, wobble: 0.014, speed: 0.32, swirlSpeed: 0.1, ringOn: 0, halo: 0.11, shimmer: 0, mute: 0, gain: 0 },
  listening: { scale: 1.03, breath: 0.01, wobble: 0.022, speed: 0.69, swirlSpeed: 0.22, ringOn: 1, halo: 0.15, shimmer: 0, mute: 0, gain: 1 },
  thinking: { scale: 0.92, breath: 4e-3, wobble: 0.03, speed: 0.55, swirlSpeed: 1.24, ringOn: 0, halo: 0.2, shimmer: 1, mute: 0, gain: 0 },
  speaking: { scale: 1.02, breath: 8e-3, wobble: 0.026, speed: 0.95, swirlSpeed: 0.3, ringOn: 0, halo: 0.18, shimmer: 0, mute: 0, gain: 1 },
  muted: { scale: 0.98, breath: 0.01, wobble: 0.01, speed: 0.32, swirlSpeed: 0.1, ringOn: 0, halo: 0.06, shimmer: 0, mute: 1, gain: 0 }
}, Z = Object.keys(D.idle), Me = 44, Re = 14, ke = { idle: 0, listening: 0.117, thinking: 0, speaking: 0.1976 };
function V(t, e) {
  return t === "listening" && e ? "muted" : t;
}
class se {
  x;
  v;
  time = 0;
  swirl = 0;
  ringPhase = 0;
  shimmerAngle = 0;
  level = 0;
  constructor(e) {
    this.x = { ...D[e] }, this.v = Object.fromEntries(Z.map((n) => [n, 0]));
  }
  step(e, n, r) {
    const o = D[n], s = Math.max(1, Math.ceil(e / (1 / 240))), c = e / s;
    for (let i = 0; i < s; i++)
      for (const a of Z) {
        const l = Me * (o[a] - this.x[a]) - Re * this.v[a];
        this.v[a] += l * c, this.x[a] += this.v[a] * c;
      }
    this.level = r, this.time += (this.x.speed + 0.156 * this.loud) * e, this.swirl += this.x.swirlSpeed * e, this.ringPhase = (this.ringPhase + (0.42 + 0.156 * this.loud) * e) % 1, this.shimmerAngle -= 2.3 * e;
  }
  get voice() {
    return Math.max(0, this.x.gain) * this.level;
  }
  /** The level in units of a typical speaking voice (0.13), which every voice response is scaled by. */
  get loud() {
    return this.voice / 0.13;
  }
  frame(e) {
    const n = this.x, r = this.loud;
    return {
      time: this.time,
      swirl: this.swirl,
      scale: n.scale + n.breath * Math.sin(this.time * 4.2) + 0.045 * r,
      wobble: n.wobble,
      voice: this.voice,
      ring: Math.max(0, n.ringOn) * (0.35 + 0.3 * r),
      ringPhase: this.ringPhase,
      shimmer: ee(n.shimmer),
      shimmerAngle: this.shimmerAngle,
      halo: n.halo * (1 + 0.4 * r),
      mute: ee(n.mute),
      bright: 0.11 * r,
      ...e
    };
  }
}
function Ae(t, e, n) {
  const r = V(t, e), o = new se(r);
  o.time = 1.2, o.swirl = 0.6, o.ringPhase = 0.35, o.shimmerAngle = 2.2, o.level = r === "muted" ? 0 : ke[t];
  const s = o.frame(n);
  return { ...s, scale: s.scale - D[r].breath * Math.sin(1.2 * 4.2) };
}
function $(t) {
  const e = Math.max(0, 0.6 * Math.sin(t * 9.1) + 0.4 * Math.sin(t * 5.3 + 1.1)), n = 0.55 + 0.45 * Math.sin(t * 1.3);
  return 0.06 + 0.17 * e * n;
}
const ee = (t) => Math.min(1, Math.max(0, t)), _e = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, Ce = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uSwirl, uScale, uWobble, uVoice, uRing, uRingPhase, uShimmer, uShimmerAngle, uHalo, uMute, uBright, uDark;
uniform vec3 uC1, uC2, uC3;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return s;
}

// Gradient noise with a quintic fade: smooth, no value-noise grid lines. Roughly -0.7 to 0.7.
float gnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float h00 = hash(i) * 6.2831853;
  float h10 = hash(i + vec2(1.0, 0.0)) * 6.2831853;
  float h01 = hash(i + vec2(0.0, 1.0)) * 6.2831853;
  float h11 = hash(i + vec2(1.0, 1.0)) * 6.2831853;
  float a = dot(vec2(cos(h00), sin(h00)), f);
  float b = dot(vec2(cos(h10), sin(h10)), f - vec2(1.0, 0.0));
  float c = dot(vec2(cos(h01), sin(h01)), f - vec2(0.0, 1.0));
  float d = dot(vec2(cos(h11), sin(h11)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float soft(vec2 p) {
  return 0.8 * gnoise(p) + 0.2 * gnoise(p * 2.03 + 3.1);
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

void main() {
  float px = 1.0 / uRes.x;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.x;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float R = 0.3 * uScale;

  float t = uTime;
  float w = 0.46 * sin(3.0 * ang + t * 1.9 + 0.6) + 0.32 * sin(5.0 * ang - t * 1.4 + 2.1) + 0.22 * sin(2.0 * ang + t * 1.1 + 4.0);
  w += uVoice * 0.6 * sin(7.0 * ang - t * 3.0);
  float Re = R * (1.0 + uWobble * w);
  float body = smoothstep(Re + px * 1.1, Re - px * 1.1, r);

  // Fluid on the sphere: soft ribbons along two isolines of a domain-warped noise, swirled and bent toward the rim.
  vec2 q = p / Re;
  float z = sqrt(max(1.0 - dot(q, q), 0.0));
  vec3 n = vec3(q, z);
  // The swirl turns the core faster than the rim, so the fluid winds into spiral arms as it accumulates.
  float twist = uSwirl * (0.5 + 1.4 * (1.0 - smoothstep(0.0, 1.0, length(q))));
  vec2 u = rot(twist) * (q / (0.6 + 0.4 * z)) * 0.85;
  vec2 warp = vec2(soft(u + vec2(1.7, 9.2) + t * 0.15), soft(u + vec2(8.3, 2.8) - t * 0.12));
  float f = soft(u + 1.1 * warp + vec2(t * 0.05, 0.0));
  float fl = exp(-pow((f - 0.1) / 0.18, 2.0)) + 0.5 * exp(-pow((f + 0.3) / 0.12, 2.0));

  vec3 L = normalize(vec3(-0.55, 0.62, 0.56));
  float diff = dot(n, L);
  float spec = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 6.0);
  float rim = pow(1.0 - z, 3.0);

  vec3 col = mix(uC1, uC2, fl);
  col = mix(col, uC3, fl * mix(0.24, 0.2, uDark));
  float g = dot(q, vec2(-0.62, 0.78));
  vec2 hp = q - vec2(-0.36, 0.44);
  float hl = exp(-dot(hp, hp) / mix(0.3, 0.22, uDark));
  col = mix(col, mix(uC3, vec3(1.0), 0.6 * uDark), hl * mix(0.3, 0.95, uDark));
  col *= 1.0 - smoothstep(0.1, -1.0, g) * mix(0.22, 0.24, uDark);
  col = mix(col, uC2, rim * 0.6);
  col = mix(col, uC3, uBright * (0.35 + 0.65 * spec));

  // Thinking: a band of light around the rim and a dimmer one opposite.
  float da = ang - uShimmerAngle;
  float band = pow(0.5 + 0.5 * cos(da), 4.0) + 0.4 * pow(0.5 + 0.5 * cos(da + 3.14159), 7.0);
  col = mix(col, mix(uC3, vec3(1.0), 0.4), uShimmer * band * smoothstep(0.0, 0.9, length(q)) * 0.9);

  // Muted: calmer and desaturated.
  float grey = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(grey), uMute * 0.8);

  // Outside: halo and ripples, in the body colour (lifted toward the highlight in dark themes).
  vec3 glowCol = mix(uC1, uC3, 0.35 * uDark);
  float d = max(r - Re, 0.0);
  float halo = uHalo * pow(max(1.0 - d / max(0.477 - Re, 0.05), 0.0), 2.0);
  float rings = 0.0;
  for (int k = 0; k < 2; k++) {
    float ph = fract(uRingPhase + float(k) * 0.5);
    float rr = Re + 0.12 * (1.0 - (1.0 - ph) * (1.0 - ph));
    float width = 0.0052 + 0.006 * ph;
    rings += (1.0 - ph) * exp(-pow((r - rr) / width, 2.0));
  }
  float glowA = clamp(halo + uRing * rings * 0.24, 0.0, 1.0) * (1.0 - body);

  float alpha = body + glowA;
  vec3 rgb = col * body + glowCol * glowA;
  gl_FragColor = vec4(rgb, alpha);
}
`;
function te(t, e, n) {
  const r = t.createShader(e);
  return r ? (t.shaderSource(r, n), t.compileShader(r), t.getShaderParameter(r, t.COMPILE_STATUS) ? r : (console.error(t.getShaderInfoLog(r)), t.deleteShader(r), null)) : null;
}
const Ee = ["uRes", "uTime", "uSwirl", "uScale", "uWobble", "uVoice", "uRing", "uRingPhase", "uShimmer", "uShimmerAngle", "uHalo", "uMute", "uBright", "uDark", "uC1", "uC2", "uC3"];
function Fe(t) {
  const e = t.getContext("webgl", { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1, powerPreference: "low-power" });
  if (!e) return null;
  const n = te(e, e.VERTEX_SHADER, _e), r = te(e, e.FRAGMENT_SHADER, Ce), o = e.createProgram();
  if (!n || !r || !o || (e.attachShader(o, n), e.attachShader(o, r), e.linkProgram(o), !e.getProgramParameter(o, e.LINK_STATUS))) return null;
  const s = e.createBuffer();
  e.bindBuffer(e.ARRAY_BUFFER, s), e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), e.STATIC_DRAW);
  const c = e.getAttribLocation(o, "a"), i = Object.fromEntries(Ee.map((a) => [a, e.getUniformLocation(o, a)]));
  return {
    draw(a) {
      e.isContextLost() || (e.viewport(0, 0, t.width, t.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.useProgram(o), e.bindBuffer(e.ARRAY_BUFFER, s), e.enableVertexAttribArray(c), e.vertexAttribPointer(c, 2, e.FLOAT, !1, 0, 0), e.uniform2f(i.uRes, t.width, t.height), e.uniform1f(i.uTime, a.time), e.uniform1f(i.uSwirl, a.swirl), e.uniform1f(i.uScale, a.scale), e.uniform1f(i.uWobble, a.wobble), e.uniform1f(i.uVoice, a.voice), e.uniform1f(i.uRing, a.ring), e.uniform1f(i.uRingPhase, a.ringPhase), e.uniform1f(i.uShimmer, a.shimmer), e.uniform1f(i.uShimmerAngle, a.shimmerAngle), e.uniform1f(i.uHalo, a.halo), e.uniform1f(i.uMute, a.mute), e.uniform1f(i.uBright, a.bright), e.uniform1f(i.uDark, a.dark), e.uniform3f(i.uC1, ...a.c1), e.uniform3f(i.uC2, ...a.c2), e.uniform3f(i.uC3, ...a.c3), e.drawArrays(e.TRIANGLE_STRIP, 0, 4));
    },
    dispose() {
      e.deleteBuffer(s), e.deleteProgram(o), e.deleteShader(n), e.deleteShader(r);
    }
  };
}
const C = (t, e = 1) => `rgb(${t.map((n) => Math.round(n * 255)).join(" ")} / ${e})`;
function Pe(t) {
  const e = t.getContext("2d");
  return e ? {
    draw(n) {
      const r = t.width, o = r / 2, s = 0.3 * n.scale * r, c = n.c1.map((l, u) => l + (n.c3[u] - l) * 0.35 * n.dark);
      e.clearRect(0, 0, r, r);
      const i = e.createRadialGradient(o, o, s, o, o, s + 0.175 * r);
      i.addColorStop(0, C(c, n.halo)), i.addColorStop(0.5, C(c, n.halo * 0.25)), i.addColorStop(1, C(c, 0)), e.fillStyle = i, e.fillRect(0, 0, r, r);
      for (let l = 0; l < 2; l++) {
        const u = (n.ringPhase + l * 0.5) % 1, d = s + 0.12 * r * (1 - (1 - u) * (1 - u));
        e.strokeStyle = C(c, n.ring * (1 - u) * 0.16), e.lineWidth = (0.012 + 0.012 * u) * r, e.beginPath(), e.arc(o, o, d, 0, Math.PI * 2), e.stroke();
      }
      const a = e.createRadialGradient(o - s * 0.45, o - s * 0.5, s * 0.05, o, o, s);
      a.addColorStop(0, C(n.c3)), a.addColorStop(0.45, C(n.c2)), a.addColorStop(1, C(n.c1)), e.fillStyle = a, e.beginPath(), e.arc(o, o, s, 0, Math.PI * 2), e.fill();
    },
    dispose() {
    }
  } : null;
}
function ce(t, e) {
  const n = m({ key: t, value: e }), r = m(!1), [o, s] = U([]);
  M(() => {
    const i = n.current;
    i.key !== t && s((a) => [...a.filter((l) => l.key !== i.key && l.key !== t), i]), n.current = { key: t, value: e };
  }), N(() => {
    r.current = !0;
  }, []);
  const c = he((i) => s((a) => a.filter((l) => l.key !== i)), []);
  return { exits: o.filter((i) => i.key !== t), drop: c, appear: r.current };
}
const Te = "_orb_19mlp_2", Le = "_transcript_19mlp_3", Oe = "_controls_19mlp_4", Ie = "_line_19mlp_55", Ne = "_word_19mlp_77", De = "_srOnly_19mlp_81", qe = "_idle_19mlp_105", Be = "_live_19mlp_106", Ve = "_start_19mlp_129", $e = "_end_19mlp_147", Ue = "_round_19mlp_148", je = "_glyph_19mlp_181", Ge = "_clock_19mlp_186", w = {
  orb: Te,
  transcript: Le,
  controls: Oe,
  line: Ie,
  word: Ne,
  srOnly: De,
  idle: qe,
  live: Be,
  start: Ve,
  end: $e,
  round: Ue,
  glyph: je,
  clock: Ge
};
function He(t) {
  let e = t;
  const n = /* @__PURE__ */ new Set();
  return {
    get: () => e,
    set(r) {
      if (!Object.is(r, e)) {
        e = r;
        for (const o of n) o(r);
      }
    },
    on(r, o) {
      return n.add(o), () => n.delete(o);
    }
  };
}
function We(t) {
  return U(() => He(t))[0];
}
const Ye = 0.7, ze = 0.3;
function ot(t) {
  const e = We(0), [n, r] = U("off");
  return N(() => {
    if (!t) {
      e.set(0), r("off");
      return;
    }
    let o = !1, s = 0, c = null, i = null, a = performance.now(), l = 0;
    r("pending");
    const u = (h) => {
      const v = (x) => {
        const g = Math.min(0.1, (x - a) / 1e3);
        a = x;
        const y = h();
        l = y > l ? l + (y - l) * 0.6 : l * Math.exp(-g / ze), e.set(l), s = requestAnimationFrame(v);
      };
      s = requestAnimationFrame(v);
    }, d = () => {
      const h = performance.now();
      r("simulated"), u(() => $((performance.now() - h) / 1e3));
    };
    return navigator.mediaDevices?.getUserMedia ? navigator.mediaDevices.getUserMedia({ audio: !0 }).then(
      (h) => {
        if (o) {
          h.getTracks().forEach((g) => g.stop());
          return;
        }
        c = h, i = new AudioContext();
        const v = i.createAnalyser();
        v.fftSize = 1024, i.createMediaStreamSource(h).connect(v);
        const x = new Float32Array(v.fftSize);
        r("microphone"), u(() => {
          v.getFloatTimeDomainData(x);
          let g = 0;
          for (const y of x) g += y * y;
          return Math.min(1, Math.sqrt(g / x.length) * Ye);
        });
      },
      () => {
        o || d();
      }
    ) : d(), () => {
      o = !0, cancelAnimationFrame(s), c?.getTracks().forEach((h) => h.stop()), i?.close(), e.set(0);
    };
  }, [t, e]), { level: e, source: n };
}
const H = (...t) => t.filter(Boolean).join(" "), Xe = { idle: "Voice assistant is idle", listening: "Listening", thinking: "Thinking", speaking: "Speaking" };
function at({ state: t, inputLevel: e, outputLevel: n, muted: r = !1, size: o = 208, label: s, className: c }) {
  const i = m(null), a = m({ state: t, muted: r, inputLevel: e, outputLevel: n });
  a.current = { state: t, muted: r, inputLevel: e, outputLevel: n };
  const l = m(() => {
  });
  return N(() => {
    const u = i.current;
    if (!u) return;
    const d = Math.min(window.devicePixelRatio || 1, 2);
    u.width = Math.round(o * d), u.height = Math.round(o * d);
    const h = Fe(u) ?? Pe(u);
    if (!h) return;
    let v = z(u);
    const x = new se(V(a.current.state, a.current.muted)), g = matchMedia("(prefers-reduced-motion: reduce)"), y = matchMedia("(prefers-color-scheme: dark)"), O = performance.now();
    let b = !0, p = 0, k = 0;
    const R = () => h.draw(Ae(a.current.state, a.current.muted, v)), F = (L) => {
      const le = k ? Math.min(0.05, (L - k) / 1e3) : 0.016666666666666666;
      k = L;
      const { state: q, muted: W, inputLevel: ue, outputLevel: fe } = a.current, Y = (L - O) / 1e3, me = q === "listening" && !W ? ue?.get() ?? $(Y * 0.9 + 3) : q === "speaking" ? fe?.get() ?? $(Y) : 0;
      x.step(le, V(q, W), me), h.draw(x.frame(v)), p = requestAnimationFrame(F);
    }, S = () => {
      cancelAnimationFrame(p), p = 0, k = 0, g.matches ? R() : b && document.visibilityState === "visible" && (p = requestAnimationFrame(F));
    }, P = () => {
      v = z(u), g.matches && R();
    };
    l.current = () => {
      g.matches && R();
    };
    const T = new IntersectionObserver(([L]) => {
      b = L.isIntersecting, S();
    });
    T.observe(u);
    const I = new MutationObserver(P);
    return I.observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style", "data-theme"] }), document.addEventListener("visibilitychange", S), g.addEventListener("change", S), y.addEventListener("change", P), S(), () => {
      cancelAnimationFrame(p), T.disconnect(), I.disconnect(), document.removeEventListener("visibilitychange", S), g.removeEventListener("change", S), y.removeEventListener("change", P), l.current = () => {
      }, h.dispose();
    };
  }, [o]), N(() => l.current(), [t, r]), /* @__PURE__ */ f(
    "canvas",
    {
      ref: i,
      className: H(w.orb, c),
      style: { width: o, height: o },
      "data-state": t,
      role: "img",
      "aria-label": s ?? (t === "listening" && r ? "Muted" : Xe[t])
    }
  );
}
function Ke({ word: t, appear: e }) {
  const n = m(null);
  return M(() => {
    const r = n.current;
    !e || !r || (A() ? r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" }) : r.animate([{ opacity: 0, filter: "blur(4px)", transform: "translateY(3px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], {
      duration: Q.duration,
      easing: Q.easing
    }));
  }, []), /* @__PURE__ */ f("span", { ref: n, className: w.word, children: t });
}
function ne({ speaker: t, text: e, appear: n, exiting: r, onExited: o }) {
  const s = m(null), c = m(null), i = m(o);
  i.current = o, M(() => {
    const l = s.current;
    !n || !l || (A() ? l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" }) : l.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: K.duration, easing: K.easing }));
  }, []), M(() => {
    const l = s.current;
    if (!r || !l) return;
    const u = A() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "translateY(-10px)" }, d = l.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, u], { duration: 130, easing: ie.easing, fill: "forwards" });
    return d.onfinish = () => i.current?.(), () => d.cancel();
  }, [r]), M(() => {
    const l = s.current;
    if (!l || r) return;
    const u = l.offsetTop, d = c.current;
    c.current = u, !(d === null || d === u || A()) && l.animate([{ transform: `translateY(${d - u}px)` }, { transform: "translateY(0)" }], { duration: J.duration, easing: J.easing, composite: "add" });
  });
  const a = e.split(/\s+/).filter(Boolean);
  return /* @__PURE__ */ f("p", { ref: s, className: w.line, "data-speaker": t, "data-exiting": r || void 0, "aria-hidden": "true", children: a.map((l, u) => /* @__PURE__ */ E(de, { children: [
    u > 0 && " ",
    /* @__PURE__ */ f(Ke, { word: l, appear: n })
  ] }, u)) });
}
function it({ text: t, turn: e = 0, speaker: n = "assistant", complete: r = !1, className: o }) {
  const s = String(e), { exits: c, drop: i, appear: a } = ce(s, { text: t, speaker: n }), l = [
    ...c.map((u) => /* @__PURE__ */ f(ne, { speaker: u.value.speaker, text: u.value.text, appear: !1, exiting: !0, onExited: () => i(u.key) }, u.key)),
    /* @__PURE__ */ f(ne, { speaker: n, text: t, appear: a, exiting: !1 }, s)
  ];
  return /* @__PURE__ */ E("div", { className: H(w.transcript, o), children: [
    l,
    /* @__PURE__ */ f("p", { className: w.srOnly, "aria-live": "polite", children: r ? t : "" })
  ] });
}
const re = G(15);
function oe({ className: t, appear: e, exiting: n, onExited: r, panelRef: o, children: s }) {
  const c = m(null), i = m(r);
  return i.current = r, M(() => {
    const a = c.current;
    if (!(!e || !a)) {
      if (A()) {
        a.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
        return;
      }
      a.animate([{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: 155, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" }), a.animate([{ transform: "scale(0.92)" }, { transform: "none" }], { duration: re.duration, easing: re.easing });
    }
  }, []), M(() => {
    const a = c.current;
    if (!n || !a) return;
    const l = A() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "scale(0.92)" }, u = a.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, l], { duration: 105, easing: ie.easing, fill: "forwards" });
    return u.onfinish = () => i.current?.(), () => u.cancel();
  }, [n]), /* @__PURE__ */ f(
    "div",
    {
      ref: (a) => {
        c.current = a, o && (o.current = a);
      },
      className: t,
      "data-exiting": n || void 0,
      inert: n || void 0,
      children: s
    }
  );
}
function Je({ muted: t }) {
  const e = m(null), n = m(!0);
  return M(() => {
    if (n.current) {
      n.current = !1;
      return;
    }
    A() || e.current?.animate([{ opacity: 0, transform: "scale(0.7)", filter: "blur(2px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }, [t]), /* @__PURE__ */ f("span", { ref: e, className: w.glyph, children: t ? /* @__PURE__ */ f(we, {}) : /* @__PURE__ */ f(ae, {}) });
}
const Qe = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
function st({ active: t, muted: e = !1, elapsed: n = 0, onStart: r, onMuteChange: o, onEnd: s, startLabel: c = "Start voice chat", className: i }) {
  const a = m(null), l = m(null), u = m(null), d = m(null), h = m(!1), v = m(null), { exits: x, drop: g, appear: y } = ce(t, null);
  M(() => {
    const b = a.current, p = l.current;
    if (!b || !p) return;
    const k = parseFloat(getComputedStyle(p).width), R = v.current;
    if (!R || A()) {
      v.current = new pe(k, { omega: Se, eps: 0.01, restSpeed: 0.01 }), b.style.width = `${k}px`;
      return;
    }
    let F = 0, S = 0;
    R.target = k;
    const P = (T) => {
      const I = S ? Math.min(0.05, (T - S) / 1e3) : 0.016666666666666666;
      S = T, R.step(I), b.style.width = `${R.x}px`, R.resting || (F = requestAnimationFrame(P));
    };
    return F = requestAnimationFrame(P), () => cancelAnimationFrame(F);
  }, [t, n, c]), M(() => {
    h.current && (t ? u : d).current?.focus();
  }, [t]);
  const O = (b, p) => b ? /* @__PURE__ */ E(oe, { className: w.live, appear: y || p, exiting: p, onExited: () => g(!0), panelRef: p ? void 0 : l, children: [
    /* @__PURE__ */ f("button", { ref: p ? void 0 : u, type: "button", className: w.round, "aria-pressed": e, "aria-label": e ? "Unmute microphone" : "Mute microphone", onClick: () => o?.(!e), children: /* @__PURE__ */ f(Je, { muted: e }) }),
    /* @__PURE__ */ f("span", { className: w.clock, role: "timer", "aria-label": `${Math.floor(n / 60)} minutes ${n % 60} seconds`, children: Qe(n) }),
    /* @__PURE__ */ f("button", { type: "button", className: w.end, "aria-label": "End voice chat", onClick: s, children: /* @__PURE__ */ f(xe, {}) })
  ] }, "live") : /* @__PURE__ */ f(oe, { className: w.idle, appear: y || p, exiting: p, onExited: () => g(!1), panelRef: p ? void 0 : l, children: /* @__PURE__ */ E("button", { ref: p ? void 0 : d, type: "button", className: w.start, onClick: r, children: [
    /* @__PURE__ */ f(ae, {}),
    c
  ] }) }, "idle");
  return /* @__PURE__ */ f(
    "div",
    {
      ref: a,
      className: H(w.controls, i),
      "data-active": t ? "" : void 0,
      onFocus: () => {
        h.current = !0;
      },
      onBlur: (b) => {
        b.currentTarget.contains(b.relatedTarget) || (h.current = !1);
      },
      children: [...x.map((b) => O(b.key, !0)), O(t, !1)]
    }
  );
}
export {
  st as VoiceControls,
  at as VoiceOrb,
  it as VoiceTranscript,
  He as motionValue,
  ot as useMicLevel,
  We as useMotionValue
};
