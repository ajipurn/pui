/** One frame of the orb: every shape parameter after its spring, plus the resolved colours. */
export interface OrbFrame {
  /** Fluid clock in shader units; it runs faster while the orb is excited. */
  time: number;
  /** Accumulated swirl angle of the fluid, in turns. */
  swirl: number;
  /** Sphere radius multiplier (1 fills 60% of the canvas). */
  scale: number;
  /** Rim wobble as a fraction of the radius. */
  wobble: number;
  /** Live audio level, 0 to 1. */
  voice: number;
  /** Ripple ring strength while listening. */
  ring: number;
  /** Ripple phase, 0 to 1, wrapping. */
  ringPhase: number;
  /** Thinking band of light around the rim, 0 to 1. */
  shimmer: number;
  /** Angle of that band in radians, counter-clockwise from +x. */
  shimmerAngle: number;
  /** Strength of the soft light (or shadow) around the sphere. */
  halo: number;
  /** Muted desaturation, 0 to 1. */
  mute: number;
  /** Extra inner light from the voice. */
  bright: number;
  /** 1 on a dark theme. */
  dark: number;
  /** Body colour, inner light and highlight, as sRGB 0 to 1. */
  c1: Rgb;
  c2: Rgb;
  c3: Rgb;
}

export type Rgb = readonly [number, number, number];

export interface OrbRenderer {
  draw(frame: OrbFrame): void;
  dispose(): void;
}

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

/*
 * The sphere is a disc whose rim wobbles with a few slow angular waves. Inside, a domain-warped value noise is
 * sampled on the sphere so the fluid bends toward the rim, then lit from the upper left with a soft rim light.
 * Outside, a quadratic falloff draws the halo (a shadow in light themes, a glow in dark ones), two ripple rings
 * expand while listening, and a band of light orbits the rim while thinking. Output is premultiplied.
 */
const FRAGMENT = `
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

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const UNIFORMS = ["uRes", "uTime", "uSwirl", "uScale", "uWobble", "uVoice", "uRing", "uRingPhase", "uShimmer", "uShimmerAngle", "uHalo", "uMute", "uBright", "uDark", "uC1", "uC2", "uC3"] as const;

/**
 * WebGL renderer for the orb, or null when WebGL is unavailable. Disposing frees the program and buffer but keeps
 * the context: a remount (StrictMode, a size change) gets the same context back from the same canvas.
 */
export function createGlRenderer(canvas: HTMLCanvasElement): OrbRenderer | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "a");
  const u = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  return {
    draw(f) {
      if (gl.isContextLost()) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, f.time);
      gl.uniform1f(u.uSwirl, f.swirl);
      gl.uniform1f(u.uScale, f.scale);
      gl.uniform1f(u.uWobble, f.wobble);
      gl.uniform1f(u.uVoice, f.voice);
      gl.uniform1f(u.uRing, f.ring);
      gl.uniform1f(u.uRingPhase, f.ringPhase);
      gl.uniform1f(u.uShimmer, f.shimmer);
      gl.uniform1f(u.uShimmerAngle, f.shimmerAngle);
      gl.uniform1f(u.uHalo, f.halo);
      gl.uniform1f(u.uMute, f.mute);
      gl.uniform1f(u.uBright, f.bright);
      gl.uniform1f(u.uDark, f.dark);
      gl.uniform3f(u.uC1, ...f.c1);
      gl.uniform3f(u.uC2, ...f.c2);
      gl.uniform3f(u.uC3, ...f.c3);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

const css = (c: Rgb, a = 1) => `rgb(${c.map((v) => Math.round(v * 255)).join(" ")} / ${a})`;

/** Canvas 2D fallback without WebGL: the same halo, rings and lit sphere as radial gradients, without the fluid. */
export function createCanvasRenderer(canvas: HTMLCanvasElement): OrbRenderer | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  return {
    draw(f) {
      const w = canvas.width;
      const c = w / 2;
      const R = 0.3 * f.scale * w;
      const glow: Rgb = f.c1.map((v, i) => v + (f.c3[i] - v) * 0.35 * f.dark) as unknown as Rgb;
      ctx.clearRect(0, 0, w, w);
      const halo = ctx.createRadialGradient(c, c, R, c, c, R + 0.175 * w);
      halo.addColorStop(0, css(glow, f.halo));
      halo.addColorStop(0.5, css(glow, f.halo * 0.25));
      halo.addColorStop(1, css(glow, 0));
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, w);
      for (let k = 0; k < 2; k++) {
        const ph = (f.ringPhase + k * 0.5) % 1;
        const rr = R + 0.12 * w * (1 - (1 - ph) * (1 - ph));
        ctx.strokeStyle = css(glow, f.ring * (1 - ph) * 0.16);
        ctx.lineWidth = (0.012 + 0.012 * ph) * w;
        ctx.beginPath();
        ctx.arc(c, c, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      const body = ctx.createRadialGradient(c - R * 0.45, c - R * 0.5, R * 0.05, c, c, R);
      body.addColorStop(0, css(f.c3));
      body.addColorStop(0.45, css(f.c2));
      body.addColorStop(1, css(f.c1));
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();
    },
    dispose() {},
  };
}
