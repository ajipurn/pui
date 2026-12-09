import { SPIN, holeAt } from "./timeline";

/*
 * Three passes per frame, all in canvas pixels with y down:
 * 1. lens: the content without the targets, sampled through the point-lens equation β = θ − θE²/θ, so text near
 *    the hole bends around it and mirrors inside the Einstein ring;
 * 2. mesh: a grid of small quads over the targets, each vertex falling along a logarithmic spiral, inner vertices
 *    first so rows stretch into arms;
 * 3. hole: the black core, its thin accent ring and soft shadow, and the shockwave ring.
 */

const FULLSCREEN = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const LENS = `#version 300 es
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
`;

const MESH_VERTEX = `#version 300 es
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
`;

const MESH_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
out vec4 color;
void main() { color = texture(uTex, vUv); }
`;

const HOLE = `#version 300 es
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

type Gl = WebGL2RenderingContext;

function program(gl: Gl, vs: string, fs: string) {
  const make = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const p = gl.createProgram()!;
  const v = make(gl.VERTEX_SHADER, vs);
  const f = make(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
  const loc = (n: string) => gl.getUniformLocation(p, n);
  return { p, loc };
}

export interface Scene {
  /** Content without the targets, and the targets alone, painted at the canvas resolution. */
  content: TexImageSource;
  targets: TexImageSource;
  /** Target rectangles in canvas pixels. */
  rects: { x: number; y: number; w: number; h: number }[];
  /** Hole origin in canvas pixels. */
  origin: { x: number; y: number };
  /** Device pixels per CSS pixel. */
  px: number;
  dark: boolean;
  accent: [number, number, number];
}

export interface Run {
  draw(t: number): void;
  dispose(): void;
}

/** One WebGL2 context per instance; programs compile once, textures and buffers live for one run. */
export class Renderer {
  private gl: Gl;
  private lens;
  private mesh;
  private hole;
  private quad: WebGLBuffer;

  static create(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: true });
    if (!gl) return null;
    try {
      return new Renderer(gl);
    } catch {
      return null;
    }
  }

  private constructor(gl: Gl) {
    this.gl = gl;
    this.lens = program(gl, FULLSCREEN, LENS);
    this.mesh = program(gl, MESH_VERTEX, MESH_FRAGMENT);
    this.hole = program(gl, FULLSCREEN, HOLE);
    this.quad = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  }

  private texture(source: TexImageSource) {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  /** Uploads a scene and returns a run that draws it at any progress. */
  prepare(scene: Scene): Run {
    const gl = this.gl;
    const { width, height } = gl.canvas as HTMLCanvasElement;
    const content = this.texture(scene.content);
    const targets = this.texture(scene.targets);

    // A grid of quads, about 5 CSS px each, over every target.
    const cell = 5 * scene.px;
    const verts: number[] = [];
    let maxR = 1;
    for (const r of scene.rects) {
      const cols = Math.max(1, Math.ceil(r.w / cell));
      const rows = Math.max(1, Math.ceil(r.h / cell));
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const x0 = r.x + (r.w * i) / cols;
          const x1 = r.x + (r.w * (i + 1)) / cols;
          const y0 = r.y + (r.h * j) / rows;
          const y1 = r.y + (r.h * (j + 1)) / rows;
          verts.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
        }
      for (const [x, y] of [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]])
        maxR = Math.max(maxR, Math.hypot(x - scene.origin.x, y - scene.origin.y));
    }
    const mesh = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const count = verts.length / 2;

    const { lens, mesh: meshProgram, hole, quad } = this;
    return {
      draw: (t) => {
        const h = holeAt(t);
        const px = scene.px;
        gl.viewport(0, 0, width, height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.enableVertexAttribArray(0);

        gl.useProgram(lens.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, content);
        gl.uniform1i(lens.loc("uTex"), 0);
        gl.uniform2f(lens.loc("uRes"), width, height);
        gl.uniform2f(lens.loc("uO"), scene.origin.x, scene.origin.y);
        gl.uniform1f(lens.loc("uLens"), h.lens * px);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.useProgram(meshProgram.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindTexture(gl.TEXTURE_2D, targets);
        gl.uniform1i(meshProgram.loc("uTex"), 0);
        gl.uniform2f(meshProgram.loc("uRes"), width, height);
        gl.uniform2f(meshProgram.loc("uO"), scene.origin.x, scene.origin.y);
        gl.uniform1f(meshProgram.loc("uT"), t);
        gl.uniform1f(meshProgram.loc("uMaxR"), maxR);
        gl.uniform1f(meshProgram.loc("uSpin"), SPIN);
        gl.drawArrays(gl.TRIANGLES, 0, count);

        gl.useProgram(hole.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(hole.loc("uRes"), width, height);
        gl.uniform2f(hole.loc("uO"), scene.origin.x, scene.origin.y);
        gl.uniform1f(hole.loc("uCore"), h.core * px);
        gl.uniform1f(hole.loc("uWave"), h.wave * px);
        gl.uniform1f(hole.loc("uWaveAlpha"), h.waveAlpha);
        gl.uniform1f(hole.loc("uDark"), scene.dark ? 1 : 0);
        gl.uniform1f(hole.loc("uPx"), px);
        gl.uniform3f(hole.loc("uAccent"), ...scene.accent);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose: () => {
        gl.deleteTexture(content);
        gl.deleteTexture(targets);
        gl.deleteBuffer(mesh);
      },
    };
  }

  clear() {
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }
}
