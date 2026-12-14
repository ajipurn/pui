import "./observability-trace.css";
import "./pui-foundation.css";
import { jsxs as E, jsx as v, Fragment as wt } from "react/jsx-runtime";
/* empty css                               */
import { useMemo as nt, useRef as J, useState as dt, useLayoutEffect as ot, useEffect as lt } from "react";
import { u as _t } from "./chunks/use-reduced-motion-D6botKIT.js";
const vt = 640, bt = 7.1, xt = 20, yt = 10, Mt = 7.1, Nt = 3.5, ht = 16, tt = 40, L = (s) => s.toFixed(2), Z = (s, n) => s.length * bt + xt + (n ? yt : 0);
function $t(s) {
  const n = 10 ** Math.floor(Math.log10(s));
  return [1, 2, 2.5, 5, 10].map((r) => r * n).find((r) => r >= s - 1e-9) ?? 10 * n;
}
function kt(s, n, r, e) {
  const i = r - s, l = s + i * 0.6, p = s + i * 0.4, c = new Float64Array((tt + 1) * 3);
  let g = s, b = n, M = 0;
  for (let I = 0; I <= tt; I++) {
    const h = I / tt, x = 1 - h, d = x * x * x * s + 3 * x * x * h * l + 3 * x * h * h * p + h * h * h * r, j = x * x * x * n + 3 * x * x * h * n + 3 * x * h * h * e + h * h * h * e;
    M += Math.hypot(d - g, j - b), c.set([d, j, M], I * 3), g = d, b = j;
  }
  return { d: `M${L(s)} ${L(n)} C${L(l)} ${L(n)} ${L(p)} ${L(e)} ${L(r)} ${L(e)}`, x0: s, y0: n, lut: c };
}
function Ot(s, n) {
  const { lut: r } = s, e = r[r.length - 1], i = n * e;
  let l = 0, p = tt;
  for (; p - l > 1; ) {
    const M = l + p >> 1;
    r[M * 3 + 2] < i ? l = M : p = M;
  }
  const c = r[l * 3 + 2], g = r[p * 3 + 2], b = g > c ? (i - c) / (g - c) : 0;
  return [r[l * 3] + (r[p * 3] - r[l * 3]) * b, r[l * 3 + 1] + (r[p * 3 + 1] - r[l * 3 + 1]) * b];
}
function It(s, n, r) {
  const e = n >= vt, i = Math.round(n - 2), l = !r && s.nodes.length > 0, p = s.rows.length, c = Math.max(s.total, 1), g = (t) => `${Math.round(t)} ms`, b = e ? 30 : 42, M = 34 + p * b, I = e && l ? Math.max(240, Math.round(i * 0.34)) : 0, h = i - I, x = e ? M + 16 : M + 8 + (l ? 240 : 0);
  let d, j;
  if (e) {
    d = 28 + Math.max(140, Math.round(h * 0.3));
    const t = h - 20;
    let a = 1 / 0;
    for (const u of s.rows) {
      const $ = u.slow ? 6 + Z(`${s.labels.slow} ${g(u.duration)}`, !1) : u.error ? 6 + Z(u.error, !0) : 8 + g(u.duration).length * Mt;
      u.end > 0 && (a = Math.min(a, (t - d - $) / u.end));
    }
    j = Math.round(d + Math.max(Number.isFinite(a) ? a : (t - d) / c, 0) * c);
  } else
    d = 16, j = i - 16;
  const N = (j - d) / c, m = $t(c / 4), k = [];
  for (let t = 0; t < c - 1e-9; t += m)
    k.push({ x: d + t * N, label: t === 0 ? "0" : e ? `${t} ms` : `${t}`, anchor: t === 0 ? "start" : "middle" });
  const P = s.rows.map((t, a) => {
    const u = 34 + a * b, $ = e ? 20 + t.depth * 14 : 14 + t.depth * 12, S = d + t.start * N, K = t.duration * N, X = S + K, Q = e ? u + 15 : u + 12;
    let st = null;
    if (t.slow) {
      const T = e ? `${s.labels.slow} ${g(t.duration)}` : g(t.duration), H = Z(T, !1), z = X + 6 + H <= h - 20;
      st = e ? { kind: "slow", text: T, w: H, cx: z ? X + 6 + H / 2 : X - 4 - H / 2, cy: Q, inside: !z } : { kind: "slow", text: T, w: H, cx: i - 14 - H / 2, cy: Q, inside: !1 };
    } else if (t.error) {
      const T = Z(t.error, !0);
      st = { kind: "error", text: t.error, w: T, cx: e ? X + 6 + T / 2 : i - 14 - T / 2, cy: Q, inside: !1 };
    }
    let ct = null;
    if (e && t.parent >= 0) {
      const T = 34 + t.parent * b, H = 20 + s.rows[t.parent].depth * 14 + 3, z = u + 15;
      ct = `M${L(H)} ${L(T + 21)} V${L(z - 4)} Q${L(H)} ${L(z)} ${L(H + 4)} ${L(z)} H${L($ - 3)}`;
    }
    return {
      top: u,
      left: $,
      width: (e ? h : i) - $,
      height: b,
      labelMax: e ? d - 8 - $ : i - $ - 90,
      band: e ? { x: 12, y: u + 1, w: h - 24, h: b - 2 } : { x: 6, y: u + 1, w: i - 12, h: b - 2 },
      barX: S,
      barY: e ? u + 10 : u + 25,
      barW: K,
      durX: e ? X + 8 : i - 14,
      durY: Q,
      durAnchor: e ? "start" : "end",
      chip: st,
      elbow: ct
    };
  }), C = e ? h : 0, R = e ? I : i, O = e ? 38 : 42, D = e ? 13 : 12, A = e ? 56 : 52, q = e ? 0 : M + 8, W = e ? x : 240, Y = q + W / 2 - 8, o = s.slots > 1 ? Math.min(A, (W - 60) / (s.slots - 1)) : 0, _ = s.nodes.map((t) => {
    const a = R - 2 * O, u = Math.round(C + O + (s.maxDepth ? t.depth * a / s.maxDepth : a / 2)), $ = Math.round(Y + (t.slot - (s.slots - 1) / 2) * o), S = t.tag.length * Nt, K = u - S - ht < C ? "start" : u + S + ht > i ? "end" : null, X = 2 * D + 12;
    return { cx: u, cy: $, r: D, labelY: $ + D + 12, hit: { left: u - D - 6, top: $ - D - 6, size: X, align: K } };
  }), y = s.edges.map((t) => {
    const a = _[t.from], u = _[t.to];
    return kt(a.cx + a.r + 4, a.cy, u.cx - u.r - 4, u.cy);
  });
  return {
    kind: e ? "wide" : "narrow",
    W: i,
    H: x,
    map: l,
    divider: l ? e ? [h + 0.5, 0, h + 0.5, x] : [0, M + 8.5, i, M + 8.5] : null,
    x0: d,
    scale: N,
    ticks: k,
    gridY: [28, e ? x - 12 : M],
    headY: [29, e ? x - 12 : M],
    rows: P,
    nodes: _,
    edges: y
  };
}
const f = {
  /** The playhead leaves the start line. */
  sweep: 500,
  /** The playhead takes this long to cross the trace, easing in and out over 14% at each end. */
  build: 4600,
  ease: 0.14,
  headIn: [350, 200],
  headOut: 350,
  rowLead: 140,
  rowIn: 300,
  barOn: 160,
  barOff: 400,
  minBar: 3,
  durIn: 300,
  badIn: 250,
  errIn: 120,
  errPop: 360,
  badgeIn: 300,
  badgePop: 300,
  travel: 500,
  edgeIn: 60,
  edgeHold: 150,
  edgeOut: 600,
  packetOut: 70,
  nodeIn: 300,
  discIn: 200,
  discHold: 300,
  discOut: 450,
  /** The slow span is highlighted this long after the sweep ends. */
  slowAfter: 250,
  slowIn: 500,
  slowPop: 420,
  dim: 0.32,
  /** The settled trace holds, then everything leaves. */
  exitAfter: 3250,
  exit: 700,
  rowExit: 450,
  rowStagger: 35,
  loop: 9450,
  countIn: 300,
  idleNode: 0.42,
  /** Reduced motion shows the settled trace at this story time. */
  still: 7e3
}, U = f.sweep + f.build, ft = U + f.slowAfter, ut = U + f.exitAfter, et = (s) => s <= 0 ? 0 : s >= 1 ? 1 : s, B = (s) => et(s), G = (s) => (1 - Math.cos(Math.PI * et(s))) / 2, rt = (s) => 1 - (1 - et(s)) ** 3, at = (s) => {
  const n = 1 - et(s);
  return 1 - 2.2 * n * n * n + 1.2 * n * n;
};
function jt(s, n) {
  const r = f.build * f.ease, e = n / (f.build - r), i = Math.min(f.build, Math.max(0, s - f.sweep));
  return i < r ? e * i * i / (2 * r) : i < f.build - r ? e * (i - r / 2) : n - e * (f.build - i) ** 2 / (2 * r);
}
function pt(s, n) {
  const r = f.build * f.ease, e = n / (f.build - r), i = e * r / 2;
  return s <= 0 ? f.sweep : s >= n ? U : s < i ? f.sweep + Math.sqrt(2 * r * s / e) : s < n - i ? f.sweep + s / e + r / 2 : U - Math.sqrt(2 * r * (n - s) / e);
}
function Et(s) {
  const n = s.rows.map((i) => ({ start: pt(i.start, s.total), end: pt(i.end, s.total) })), r = s.edges.map((i) => ({ start: n[i.row].start, arrive: n[i.row].start + f.travel })), e = s.nodes.map((i) => {
    const l = i.inbound >= 0 ? r[i.inbound].arrive : f.sweep, p = Math.max(...i.rows.map((g) => n[g].end)), c = i.rows.filter((g) => s.rows[g].error).map((g) => n[g].end);
    return { arrive: l, release: Math.max(l + f.discHold, p), failed: c.length ? Math.min(...c) : 1 / 0 };
  });
  return { rows: n, edges: r, nodes: e };
}
function At(s, n, r, e) {
  const i = jt(e, s.total), l = n.x0 + i * n.scale, p = G((e - ut) / f.exit), c = G((e - ft) / f.slowIn) * (1 - p), g = c * (1 - p), b = s.rows.map((h, x) => {
    const d = r.rows[x], j = n.rows[x], N = rt((e - (d.start - f.rowLead)) / f.rowIn), m = G((e - ut - x * f.rowStagger) / f.rowExit), k = h.slow || h.error ? 1 : 1 - f.dim * c, P = G((e - d.start) / f.barOn) * (1 - B((e - d.end) / f.barOff)), C = h.error ? B((e - d.end) / f.badIn) : 0, R = Math.min(Math.max(l - j.barX, 0), j.barW);
    return {
      o: N * k * (1 - m),
      tx: -6 * (1 - N) - 6 * m,
      pointer: N * (1 - m) >= 0.3,
      live: e >= d.start + f.barOn / 2 && e < d.end,
      w: Math.max(f.minBar * rt((e - d.start) / f.barOn), R),
      on: h.slow ? Math.max(P, c) : P * (1 - C),
      bad: C,
      dur: rt((e - d.end) / f.durIn),
      chipO: h.slow ? c : h.error ? B((e - d.end) / f.errIn) : 0,
      chipS: h.slow ? 0.86 + 0.14 * at((e - ft) / f.slowPop) : 0.86 + 0.14 * at((e - d.end) / f.errPop)
    };
  }), M = s.edges.map((h, x) => {
    const d = r.edges[x], j = G((e - d.start) / f.travel), N = B((e - d.start) / f.edgeIn), m = N * (1 - B((e - d.arrive - f.edgeHold) / f.edgeOut));
    return {
      q: j,
      o: s.slowEdges.has(x) ? Math.max(m, g) : m,
      seen: e >= d.arrive && p < 0.5,
      packetO: N * (1 - B((e - (d.arrive - f.packetOut)) / f.packetOut))
    };
  }), I = s.nodes.map((h, x) => {
    const d = r.nodes[x], j = B((e - d.arrive) / f.nodeIn), N = B((e - d.arrive) / f.discIn) * (1 - B((e - d.release) / f.discOut));
    return {
      o: f.idleNode + (1 - f.idleNode) * Math.min(j, 1 - p),
      on: s.slowNodes.has(x) ? Math.max(N, g) : N,
      badO: B((e - d.failed) / f.badgeIn) * (1 - p),
      badS: 0.6 + 0.4 * at((e - d.failed) / f.badgePop)
    };
  });
  return {
    count: Math.round(i),
    countO: Math.min(B(e / f.countIn), 1 - p),
    live: i > 0 && i < s.total,
    headX: l,
    headO: Math.min(B((e - f.headIn[0]) / f.headIn[1]), 1 - B((e - U) / f.headOut)),
    rows: b,
    edges: M,
    nodes: I
  };
}
const St = () => ({
  live: null,
  count: null,
  head: null,
  rows: [],
  groups: [],
  bars: [],
  ons: [],
  bads: [],
  durs: [],
  chips: [],
  edges: [],
  draws: [],
  packets: [],
  nodes: [],
  discs: [],
  badges: []
}), mt = 40, Lt = 2 * Math.sqrt(mt), Rt = 100, V = (s) => s.toFixed(2), F = (s) => s.toFixed(3), gt = (s) => String(Math.round(s * 1e3) / 1e3), Bt = (s) => String(Math.round(s * 100) / 100);
class Ft {
  constructor(n) {
    this.parts = n;
  }
  parts;
  t = 0;
  rate = 1;
  rateV = 0;
  target = 1;
  last = 0;
  raf = 0;
  scene = null;
  written = /* @__PURE__ */ new WeakMap();
  visible = !1;
  reduced = !1;
  setScene(n) {
    this.scene = n, this.paint(), this.kick();
  }
  /** The pace the story eases to; `snap` jumps there, as on first mount. Mounted still, the story rests on the settled trace. */
  setTarget(n, r = !1) {
    this.target = n, r && (this.rate = n, this.rateV = 0, n === 0 && (this.t = f.still, this.paint())), this.kick();
  }
  setReduced(n) {
    this.reduced = n, this.paint(), this.kick();
  }
  setVisible(n) {
    this.visible = n, this.kick();
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  kick() {
    this.raf || !this.shouldRun() || (this.last = performance.now(), this.raf = requestAnimationFrame(this.frame));
  }
  shouldRun() {
    const n = this.target !== 0 || this.rate !== 0;
    return this.visible && !this.reduced && this.scene !== null && !document.hidden && n;
  }
  frame = (n) => {
    this.raf = 0;
    const r = Math.min(Math.max(n - this.last, 0), Rt);
    this.last = n;
    const e = r / 1e3;
    this.rateV += (-mt * (this.rate - this.target) - Lt * this.rateV) * e, this.rate += this.rateV * e, Math.abs(this.rate - this.target) < 1e-4 && Math.abs(this.rateV) < 1e-3 && (this.rate = this.target, this.rateV = 0), this.t = ((this.t + this.rate * r) % f.loop + f.loop) % f.loop, this.paint(), this.shouldRun() && (this.raf = requestAnimationFrame(this.frame));
  };
  set(n, r, e) {
    if (!n) return;
    let i = this.written.get(n);
    i || this.written.set(n, i = /* @__PURE__ */ new Map()), i.get(r) !== e && (i.set(r, e), r === "#text" ? n.textContent = e : (r.startsWith("--") || r === "opacity" || r === "transform" || r === "pointer-events") && n instanceof HTMLElement ? n.style.setProperty(r, e) : n.setAttribute(r, e));
  }
  paint() {
    const n = this.scene;
    if (!n) return;
    const { model: r, layout: e, cue: i } = n, l = this.parts, p = At(r, e, i, this.reduced ? f.still : this.t);
    this.set(l.live, "data-on", p.live ? "1" : "0"), this.set(l.count, "#text", `${p.count} ms`), this.set(l.count, "opacity", gt(p.countO)), this.set(l.head, "opacity", F(p.headO)), this.set(l.head, "transform", `translate(${V(p.headX)} 0)`), p.rows.forEach((c, g) => {
      const b = l.rows[g];
      this.set(b, "data-live", c.live ? "1" : "0"), this.set(b, "opacity", gt(c.o)), this.set(b, "transform", `translate3d(${Bt(c.tx)}px, 0px, 0px)`), this.set(b, "pointer-events", c.pointer ? "auto" : "none"), this.set(l.groups[g], "opacity", F(c.o));
      const M = V(c.w);
      this.set(l.bars[g], "width", M), this.set(l.ons[g], "width", M), this.set(l.ons[g], "opacity", F(c.on)), this.set(l.bads[g], "width", M), this.set(l.bads[g], "opacity", F(c.bad)), this.set(l.durs[g], "opacity", F(c.dur));
      const I = e.rows[g].chip;
      I && (this.set(l.chips[g], "opacity", F(c.chipO)), this.set(l.chips[g], "transform", `translate(${V(I.cx)} ${V(I.cy)}) scale(${F(c.chipS)})`));
    }), p.edges.forEach((c, g) => {
      const b = e.edges[g];
      this.set(l.edges[g], "data-seen", c.seen ? "1" : "0"), this.set(l.draws[g], "stroke-dasharray", `${c.q.toFixed(4)} 2`), this.set(l.draws[g], "opacity", F(c.o));
      const M = c.packetO > 0 && c.q < 1, [I, h] = M ? Ot(b, c.q) : [b.x0, b.y0];
      this.set(l.packets[g], "opacity", M ? F(c.packetO) : "0"), this.set(l.packets[g], "transform", `translate(${V(I)} ${V(h)})`);
    }), p.nodes.forEach((c, g) => {
      const b = e.nodes[g];
      this.set(l.nodes[g], "opacity", F(c.o)), this.set(l.discs[g], "opacity", F(c.on)), this.set(l.badges[g], "opacity", F(c.badO)), this.set(l.badges[g], "transform", `translate(${V(b.cx + b.r * 0.72)} ${V(b.cy - b.r * 0.72)}) scale(${F(c.badS)})`);
    });
  }
}
const Ct = { slow: "Slow", error: "Error", spans: "spans", services: "services" }, it = (s) => `${Math.round(s)} ms`;
function Dt(s, n) {
  const r = s[n], e = s.filter((p) => p.parent === n).map((p) => [Math.max(p.start, r.start), Math.min(p.end, r.end)]).filter(([p, c]) => c > p).sort((p, c) => p[0] - c[0]);
  let i = 0, l = r.start;
  for (const [p, c] of e)
    c <= l || (i += c - Math.max(p, l), l = c);
  return r.duration - i;
}
function Ht(s, n, r, e, i) {
  const l = { ...Ct, ...e }, p = new Map(s.map((o) => [o.id, o])), c = /* @__PURE__ */ new Map();
  for (const o of s) {
    const _ = o.parent !== void 0 && p.has(o.parent) && o.parent !== o.id ? o.parent : void 0;
    c.set(_, [...c.get(_) ?? [], o]);
  }
  for (const o of c.values()) o.sort((_, y) => _.start - y.start);
  const g = s.length ? Math.min(...s.map((o) => o.start)) : 0, b = [], M = /* @__PURE__ */ new Set(), I = (o, _, y) => {
    if (M.has(o.id)) return;
    M.add(o.id);
    const t = b.length;
    b.push({ span: o, depth: _, parent: y });
    for (const a of c.get(o.id) ?? []) I(a, _ + 1, t);
  };
  for (const o of c.get(void 0) ?? []) I(o, 0, -1);
  const h = [];
  for (const o of n) b.some((_) => _.span.service === o.id) && !h.includes(o.id) && h.push(o.id);
  for (const o of b) h.includes(o.span.service) || h.push(o.span.service);
  const x = new Map(h.map((o, _) => [o, _])), d = b.map(({ span: o, depth: _, parent: y }) => ({
    span: o,
    depth: _,
    parent: y,
    start: o.start - g,
    end: o.start - g + o.duration,
    duration: o.duration,
    service: x.get(o.service),
    error: o.error ? typeof o.error == "string" ? o.error : l.error : null,
    slow: !1
  })), j = d.length ? Math.max(...d.map((o) => o.end)) : 0;
  let N = d.findIndex((o) => o.span.slow);
  if (N < 0 && d.length) {
    let o = -1 / 0;
    d.forEach((_, y) => {
      const t = Dt(d, y);
      t > o && (o = t, N = y);
    });
  }
  N >= 0 && (d[N].slow = !0);
  const m = [];
  d.forEach((o, _) => {
    if (o.parent < 0) return;
    const y = d[o.parent].service;
    y === o.service || m.some((t) => t.from === y && t.to === o.service) || m.push({ from: y, to: o.service, row: _ });
  });
  const k = h.map((o) => {
    const _ = n.find((u) => u.id === o), y = d.map((u, $) => u.service === x.get(o) ? $ : -1).filter((u) => u >= 0), t = y.reduce((u, $) => u + d[$].duration, 0), a = _?.label ?? o;
    return {
      id: o,
      label: a,
      icon: _?.icon,
      color: _?.color,
      tag: _?.detail ?? `${a}, ${y.length} ${y.length === 1 ? "span" : "spans"}, ${it(t)}`,
      depth: 0,
      parent: -1,
      slot: 0,
      rows: y,
      inbound: -1
    };
  });
  m.forEach((o, _) => {
    const y = k[o.to];
    y.inbound >= 0 || o.to === d[0]?.service || (y.inbound = _, y.parent = o.from);
  });
  const P = (o) => m.filter((_, y) => k[_.to].inbound === y && _.from === o).map((_) => _.to);
  let C = 0, R = 0;
  const O = (o, _, y) => {
    const t = k[o];
    t.depth = _, R = Math.max(R, _);
    const a = P(o).filter((u) => !y.has(u));
    if (!a.length) {
      t.slot = C++;
      return;
    }
    for (const u of a) O(u, _ + 1, /* @__PURE__ */ new Set([...y, u]));
    t.slot = (k[a[0]].slot + k[a[a.length - 1]].slot) / 2;
  };
  k.forEach((o, _) => {
    o.parent < 0 && O(_, 0, /* @__PURE__ */ new Set([_]));
  });
  const D = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
  for (let o = N >= 0 ? d[N].service : -1; o >= 0 && !A.has(o); o = k[o].parent)
    A.add(o), k[o].inbound >= 0 && D.add(k[o].inbound);
  const q = r ?? d[0]?.span.name ?? "", W = k.map((o) => o.label).join(", "), Y = [
    `Distributed trace of ${q} across ${k.length} ${k.length === 1 ? "service" : "services"}, ${it(j)} in total.`,
    i ? `Spans build one by one along a timeline as the request reaches ${W}.` : `Spans build one by one along a timeline as the request reaches ${W}, and each service lights up in a service map.`
  ];
  N >= 0 && Y.push(`${d[N].span.name} in ${k[d[N].service].label} is the slow span at ${it(d[N].duration)}.`);
  for (const o of d) o.error && Y.push(`${o.span.name} in ${k[o.service].label} fails with ${o.error}.`);
  return {
    rows: d,
    nodes: k,
    edges: m,
    total: j,
    slow: N,
    title: q,
    slots: Math.max(1, C),
    maxDepth: R,
    slowEdges: D,
    slowNodes: A,
    labels: l,
    ariaLabel: Y.join(" ")
  };
}
const Pt = "_root_19fgj_1", Tt = "_frame_19fgj_18", Wt = "_header_19fgj_28", Yt = "_title_19fgj_40", Vt = "_live_19fgj_47", qt = "_name_19fgj_60", Xt = "_meta_19fgj_61", zt = "_count_19fgj_80", Gt = "_stage_19fgj_105", Ut = "_row_19fgj_130", Kt = "_layer_19fgj_134", Qt = "_divider_19fgj_141", Jt = "_grid_19fgj_142", Zt = "_tick_19fgj_151", te = "_dur_19fgj_152", ee = "_band_19fgj_160", se = "_elbow_19fgj_170", ne = "_bar_19fgj_177", oe = "_barOn_19fgj_181", re = "_barBad_19fgj_185", ae = "_slowChip_19fgj_189", ie = "_errorChip_19fgj_196", ce = "_errorDot_19fgj_224", de = "_head_19fgj_28", le = "_headCap_19fgj_238", he = "_rowLabel_19fgj_258", fe = "_rowDot_19fgj_265", ue = "_rowName_19fgj_281", pe = "_edge_19fgj_299", ge = "_edgeOn_19fgj_317", me = "_packet_19fgj_324", we = "_disc_19fgj_328", _e = "_node_19fgj_335", ve = "_discOn_19fgj_339", be = "_core_19fgj_345", xe = "_markInk_19fgj_346", ye = "_markNode_19fgj_350", Me = "_nodeLabel_19fgj_364", Ne = "_nodeBad_19fgj_376", $e = "_nodeBadRing_19fgj_380", ke = "_hit_19fgj_385", Oe = "_tag_19fgj_396", Ie = "_figcaption_19fgj_439", w = {
  root: Pt,
  frame: Tt,
  header: Wt,
  title: Yt,
  live: Vt,
  name: qt,
  meta: Xt,
  count: zt,
  stage: Gt,
  row: Ut,
  layer: Kt,
  divider: Qt,
  grid: Jt,
  tick: Zt,
  dur: te,
  band: ee,
  elbow: se,
  bar: ne,
  barOn: oe,
  barBad: re,
  slowChip: ae,
  errorChip: ie,
  errorDot: ce,
  head: de,
  headCap: le,
  rowLabel: he,
  rowDot: fe,
  rowName: ue,
  edge: pe,
  edgeOn: ge,
  packet: me,
  disc: we,
  node: _e,
  discOn: ve,
  core: be,
  markInk: xe,
  markNode: ye,
  nodeLabel: Me,
  nodeBad: Ne,
  nodeBadRing: $e,
  hit: ke,
  tag: Oe,
  figcaption: Ie
}, je = [], Ee = (s) => /^\s*[Mm][\d\s.,-]/.test(s) && !/[/:]/.test(s);
function Ae({ node: s, box: n }) {
  const r = n.r + 1, { icon: e, color: i } = s;
  return typeof e == "string" && Ee(e) ? /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)}) scale(${(r / 24).toFixed(4)}) translate(-12 -12)`, children: /* @__PURE__ */ v("path", { className: w.markInk, d: e, style: i ? { fill: i } : void 0 }) }) : /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)})`, children: typeof e == "string" ? /* @__PURE__ */ v("image", { href: e, x: -r / 2, y: -r / 2, width: r, height: r }) : e != null ? /* @__PURE__ */ v("foreignObject", { x: -r / 2, y: -r / 2, width: r, height: r, children: /* @__PURE__ */ v("div", { className: w.markNode, style: i ? { color: i } : void 0, children: e }) }) : /* @__PURE__ */ v("circle", { className: w.core, r: 3 }) });
}
function Se(s, n) {
  if (!n) return null;
  const r = n.kind === "row" ? s.rows[n.index].service : n.index, e = new Set(n.kind === "row" ? [n.index] : s.nodes[r].rows), i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  for (let p = r; p >= 0 && !l.has(p); p = s.nodes[p].parent)
    l.add(p), s.nodes[p].inbound >= 0 && i.add(s.nodes[p].inbound);
  return { node: r, rows: e, edges: i };
}
function Ce({
  spans: s,
  services: n = je,
  title: r,
  labels: e,
  speed: i = 1,
  paused: l = !1,
  accent: p,
  hideMap: c = !1,
  label: g,
  caption: b,
  className: M,
  style: I
}) {
  const h = nt(() => Ht(s, n, r, e, c), [s, n, r, e, c]), x = nt(() => Et(h), [h]), d = J(null), [j, N] = dt(0), m = nt(() => j > 0 ? It(h, j, c) : null, [h, j, c]), k = _t(), [P, C] = dt(null), R = Se(h, P), O = J(St()).current, D = J(null);
  D.current ??= new Ft(O);
  const A = D.current;
  ot(() => {
    const t = d.current;
    if (!t) return;
    const a = () => N(t.getBoundingClientRect().width);
    a();
    const u = new ResizeObserver(a);
    return u.observe(t), () => u.disconnect();
  }, []), ot(() => {
    A.setScene(m ? { model: h, layout: m, cue: x } : null);
  }, [A, h, m, x]), ot(() => {
    A.setReduced(k);
  }, [A, k]);
  const q = l ? 0 : Math.max(0, i) * (P ? 0.5 : 1), W = J(!0);
  lt(() => {
    A.setTarget(q, W.current), W.current = !1;
  }, [A, q]), lt(() => {
    const t = d.current;
    if (!t) return;
    const a = new IntersectionObserver(([$]) => A.setVisible($.isIntersecting));
    a.observe(t);
    const u = () => A.kick();
    return document.addEventListener("visibilitychange", u), () => {
      a.disconnect(), document.removeEventListener("visibilitychange", u), A.setVisible(!1), A.stop();
    };
  }, [A]);
  const Y = (t) => (a) => {
    a.pointerType === "mouse" && C(t);
  }, o = () => C(null), _ = p ? { ...I, "--ot-accent": p } : I, y = (t) => t ? "true" : void 0;
  return /* @__PURE__ */ E(
    "figure",
    {
      ref: d,
      className: [w.root, M].filter(Boolean).join(" "),
      style: _,
      "data-ready": m ? "true" : void 0,
      "data-layout": m?.kind,
      children: [
        /* @__PURE__ */ E("div", { className: w.frame, role: "img", "aria-label": g ?? h.ariaLabel, children: [
          /* @__PURE__ */ E("div", { className: w.header, "aria-hidden": "true", children: [
            /* @__PURE__ */ E("span", { className: w.title, children: [
              /* @__PURE__ */ v("span", { ref: (t) => {
                O.live = t;
              }, className: w.live }),
              /* @__PURE__ */ v("span", { className: w.name, children: h.title }),
              /* @__PURE__ */ E("span", { className: w.meta, children: [
                h.rows.length,
                " ",
                h.labels.spans,
                ", ",
                h.nodes.length,
                " ",
                h.labels.services
              ] })
            ] }),
            /* @__PURE__ */ v("span", { ref: (t) => {
              O.count = t;
            }, className: w.count })
          ] }),
          /* @__PURE__ */ E("div", { className: w.stage, "data-map": m?.map || !m && !c ? "true" : void 0, style: m ? { height: m.H } : void 0, children: [
            m && /* @__PURE__ */ E("svg", { className: w.layer, viewBox: `0 0 ${m.W} ${m.H}`, width: m.W, height: m.H, "aria-hidden": "true", children: [
              m.divider && /* @__PURE__ */ v("line", { className: w.divider, x1: m.divider[0], y1: m.divider[1], x2: m.divider[2], y2: m.divider[3] }),
              m.ticks.map((t) => /* @__PURE__ */ E("g", { children: [
                /* @__PURE__ */ v("line", { className: w.grid, x1: t.x.toFixed(2), y1: m.gridY[0], x2: t.x.toFixed(2), y2: m.gridY[1] }),
                /* @__PURE__ */ v("text", { className: w.tick, x: t.x.toFixed(2), y: 20, textAnchor: t.anchor, dominantBaseline: "middle", children: t.label })
              ] }, t.label)),
              m.rows.map((t, a) => /* @__PURE__ */ v(
                "rect",
                {
                  className: w.band,
                  x: t.band.x,
                  y: t.band.y,
                  width: t.band.w,
                  height: t.band.h,
                  rx: 9,
                  "data-on": y(R?.rows.has(a))
                },
                a
              )),
              m.rows.map((t, a) => {
                const u = h.rows[a], $ = { x: t.barX.toFixed(2), y: t.barY, height: 10, rx: 3 };
                return /* @__PURE__ */ E("g", { ref: (S) => {
                  O.groups[a] = S;
                }, children: [
                  t.elbow && /* @__PURE__ */ v("path", { className: w.elbow, d: t.elbow }),
                  /* @__PURE__ */ v("rect", { className: w.bar, ...$, ref: (S) => {
                    O.bars[a] = S;
                  } }),
                  /* @__PURE__ */ v("rect", { className: w.barOn, ...$, ref: (S) => {
                    O.ons[a] = S;
                  } }),
                  u.error && /* @__PURE__ */ v("rect", { className: w.barBad, ...$, ref: (S) => {
                    O.bads[a] = S;
                  } }),
                  !t.chip && /* @__PURE__ */ E(
                    "text",
                    {
                      ref: (S) => {
                        O.durs[a] = S;
                      },
                      className: w.dur,
                      x: t.durX.toFixed(2),
                      y: t.durY,
                      textAnchor: t.durAnchor,
                      dominantBaseline: "middle",
                      children: [
                        Math.round(u.duration),
                        " ms"
                      ]
                    }
                  ),
                  t.chip && /* @__PURE__ */ E(
                    "g",
                    {
                      ref: (S) => {
                        O.chips[a] = S;
                      },
                      className: t.chip.kind === "slow" ? w.slowChip : w.errorChip,
                      "data-inside": t.chip.inside ? "true" : void 0,
                      children: [
                        /* @__PURE__ */ v("rect", { x: -t.chip.w / 2, y: -10, width: t.chip.w, height: 20, rx: 10 }),
                        t.chip.kind === "error" && /* @__PURE__ */ v("circle", { className: w.errorDot, cx: -t.chip.w / 2 + 11, cy: 0, r: 3 }),
                        /* @__PURE__ */ v("text", { x: t.chip.kind === "error" ? 5 : 0, y: 0.5, textAnchor: "middle", dominantBaseline: "middle", children: t.chip.text })
                      ]
                    }
                  )
                ] }, a);
              }),
              /* @__PURE__ */ E("g", { ref: (t) => {
                O.head = t;
              }, children: [
                /* @__PURE__ */ v("line", { className: w.head, x1: 0, y1: m.headY[0], x2: 0, y2: m.headY[1] }),
                /* @__PURE__ */ v("circle", { className: w.headCap, cx: 0, cy: m.headY[0], r: 3 })
              ] }),
              m.map && /* @__PURE__ */ E(wt, { children: [
                m.edges.map((t, a) => /* @__PURE__ */ E("g", { children: [
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    O.edges[a] = u;
                  }, className: w.edge, d: t.d, "data-on": y(R?.edges.has(a)) }),
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    O.draws[a] = u;
                  }, className: w.edgeOn, d: t.d, pathLength: 1 })
                ] }, a)),
                m.edges.map((t, a) => /* @__PURE__ */ v("circle", { ref: (u) => {
                  O.packets[a] = u;
                }, className: w.packet, r: 3.5 }, a)),
                m.nodes.map((t, a) => {
                  const u = h.nodes[a];
                  return /* @__PURE__ */ E("g", { children: [
                    /* @__PURE__ */ E("g", { ref: ($) => {
                      O.nodes[a] = $;
                    }, className: w.node, "data-on": y(R?.node === a), children: [
                      /* @__PURE__ */ v("circle", { className: w.disc, cx: t.cx, cy: t.cy, r: t.r }),
                      /* @__PURE__ */ v("g", { ref: ($) => {
                        O.discs[a] = $;
                      }, children: /* @__PURE__ */ v("circle", { className: w.discOn, cx: t.cx, cy: t.cy, r: t.r }) }),
                      /* @__PURE__ */ v(Ae, { node: u, box: t }),
                      /* @__PURE__ */ v("text", { className: w.nodeLabel, x: t.cx, y: t.labelY, textAnchor: "middle", dominantBaseline: "middle", children: u.label })
                    ] }),
                    /* @__PURE__ */ E("g", { ref: ($) => {
                      O.badges[a] = $;
                    }, className: w.nodeBad, children: [
                      /* @__PURE__ */ v("circle", { r: 5, className: w.nodeBadRing }),
                      /* @__PURE__ */ v("circle", { r: 3.25 })
                    ] })
                  ] }, a);
                })
              ] })
            ] }),
            m?.rows.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                ref: (u) => {
                  O.rows[a] = u;
                },
                className: w.row,
                "data-on": y(R?.rows.has(a)),
                style: { top: t.top, left: t.left, width: t.width, height: t.height },
                onPointerEnter: Y({ kind: "row", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ E("span", { className: w.rowLabel, style: { maxWidth: t.labelMax }, children: [
                  /* @__PURE__ */ v("span", { className: w.rowDot }),
                  /* @__PURE__ */ v("span", { className: w.rowName, children: h.rows[a].span.name })
                ] })
              },
              a
            )),
            m?.map && m.nodes.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                className: w.hit,
                "data-align": t.hit.align ?? void 0,
                "data-on": y(R?.node === a),
                style: { left: t.hit.left, top: t.hit.top, width: t.hit.size, height: t.hit.size },
                onPointerEnter: Y({ kind: "node", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ v("span", { className: w.tag, "aria-hidden": "true", children: h.nodes[a].tag })
              },
              a
            ))
          ] })
        ] }),
        b != null && /* @__PURE__ */ v("figcaption", { className: w.figcaption, children: b })
      ]
    }
  );
}
export {
  Ce as ObservabilityTrace
};
