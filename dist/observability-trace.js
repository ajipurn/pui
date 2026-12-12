import "./observability-trace.css";
import "./pui-foundation.css";
import { jsxs as A, jsx as y, Fragment as gt } from "react/jsx-runtime";
/* empty css                               */
import { useMemo as nt, useRef as Z, useState as dt, useLayoutEffect as ot, useEffect as lt } from "react";
import { u as _t } from "./chunks/use-reduced-motion-D6botKIT.js";
const yt = 640, vt = 7.1, bt = 20, xt = 10, Mt = 7.1, Nt = 3.5, ht = 16, tt = 40, R = (s) => s.toFixed(2), j = (s, n) => s.length * vt + bt + (n ? xt : 0);
function $t(s) {
  const n = 10 ** Math.floor(Math.log10(s));
  return [1, 2, 2.5, 5, 10].map((r) => r * n).find((r) => r >= s - 1e-9) ?? 10 * n;
}
function kt(s, n, r, e) {
  const i = r - s, l = s + i * 0.6, f = s + i * 0.4, c = new Float64Array((tt + 1) * 3);
  let m = s, v = n, M = 0;
  for (let I = 0; I <= tt; I++) {
    const h = I / tt, b = 1 - h, d = b * b * b * s + 3 * b * b * h * l + 3 * b * h * h * f + h * h * h * r, E = b * b * b * n + 3 * b * b * h * n + 3 * b * h * h * e + h * h * h * e;
    M += Math.hypot(d - m, E - v), c.set([d, E, M], I * 3), m = d, v = E;
  }
  return { d: `M${R(s)} ${R(n)} C${R(l)} ${R(n)} ${R(f)} ${R(e)} ${R(r)} ${R(e)}`, x0: s, y0: n, lut: c };
}
function Ot(s, n) {
  const { lut: r } = s, e = r[r.length - 1], i = n * e;
  let l = 0, f = tt;
  for (; f - l > 1; ) {
    const M = l + f >> 1;
    r[M * 3 + 2] < i ? l = M : f = M;
  }
  const c = r[l * 3 + 2], m = r[f * 3 + 2], v = m > c ? (i - c) / (m - c) : 0;
  return [r[l * 3] + (r[f * 3] - r[l * 3]) * v, r[l * 3 + 1] + (r[f * 3 + 1] - r[l * 3 + 1]) * v];
}
function It(s, n, r) {
  const e = n >= yt, i = Math.round(n - 2), l = !r && s.nodes.length > 0, f = s.rows.length, c = Math.max(s.total, 1), m = (t) => `${Math.round(t)} ms`, v = e ? 30 : 42, M = 34 + f * v, I = e && l ? Math.max(240, Math.round(i * 0.34)) : 0, h = i - I, b = e ? M + 16 : M + 8 + (l ? 240 : 0);
  let d, E;
  if (e) {
    d = 28 + Math.max(140, Math.round(h * 0.3));
    const t = h - 20;
    let a = 1 / 0;
    for (const p of s.rows) {
      const $ = p.slow ? 6 + j(`${s.labels.slow} ${m(p.duration)}`, !1) : p.error ? 6 + j(p.error, !0) : 8 + m(p.duration).length * Mt;
      p.end > 0 && (a = Math.min(a, (t - d - $) / p.end));
    }
    E = Math.round(d + Math.max(Number.isFinite(a) ? a : (t - d) / c, 0) * c);
  } else
    d = 16, E = i - 16;
  const N = (E - d) / c, w = $t(c / 4), k = [];
  for (let t = 0; t < c - 1e-9; t += w)
    k.push({ x: d + t * N, label: t === 0 ? "0" : e ? `${t} ms` : `${t}`, anchor: t === 0 ? "start" : "middle" });
  const T = s.rows.map((t, a) => {
    const p = 34 + a * v, $ = e ? 20 + t.depth * 14 : 14 + t.depth * 12, L = d + t.start * N, Q = t.duration * N, z = L + Q, J = e ? p + 15 : p + 12;
    let st = null;
    if (t.slow) {
      const W = e ? `${s.labels.slow} ${m(t.duration)}` : m(t.duration), P = j(W, !1), G = z + 6 + P <= h - 20;
      st = e ? { kind: "slow", text: W, w: P, cx: G ? z + 6 + P / 2 : z - 4 - P / 2, cy: J, inside: !G } : { kind: "slow", text: W, w: P, cx: i - 14 - P / 2, cy: J, inside: !1 };
    } else if (t.error) {
      const W = j(t.error, !0);
      st = { kind: "error", text: t.error, w: W, cx: e ? z + 6 + W / 2 : i - 14 - W / 2, cy: J, inside: !1 };
    }
    let ct = null;
    if (e && t.parent >= 0) {
      const W = 34 + t.parent * v, P = 20 + s.rows[t.parent].depth * 14 + 3, G = p + 15;
      ct = `M${R(P)} ${R(W + 21)} V${R(G - 4)} Q${R(P)} ${R(G)} ${R(P + 4)} ${R(G)} H${R($ - 3)}`;
    }
    return {
      top: p,
      left: $,
      width: (e ? h : i) - $,
      height: v,
      labelMax: e ? d - 8 - $ : i - $ - 90,
      band: e ? { x: 12, y: p + 1, w: h - 24, h: v - 2 } : { x: 6, y: p + 1, w: i - 12, h: v - 2 },
      barX: L,
      barY: e ? p + 10 : p + 25,
      barW: Q,
      durX: e ? z + 8 : i - 14,
      durY: J,
      durAnchor: e ? "start" : "end",
      chip: st,
      elbow: ct
    };
  }), D = e ? h : 0, B = e ? I : i, O = e ? 38 : 42, H = e ? 13 : 12, S = e ? 56 : 52, X = e ? 0 : M + 8, Y = e ? b : 240, V = X + Y / 2 - 8, o = s.slots > 1 ? Math.min(S, (Y - 60) / (s.slots - 1)) : 0, _ = s.nodes.map((t) => {
    const a = B - 2 * O, p = Math.round(D + O + (s.maxDepth ? t.depth * a / s.maxDepth : a / 2)), $ = Math.round(V + (t.slot - (s.slots - 1) / 2) * o), L = t.tag.length * Nt, Q = p - L - ht < D ? "start" : p + L + ht > i ? "end" : null, z = 2 * H + 12;
    return { cx: p, cy: $, r: H, labelY: $ + H + 12, hit: { left: p - H - 6, top: $ - H - 6, size: z, align: Q } };
  }), x = s.edges.map((t) => {
    const a = _[t.from], p = _[t.to];
    return kt(a.cx + a.r + 4, a.cy, p.cx - p.r - 4, p.cy);
  });
  return {
    kind: e ? "wide" : "narrow",
    W: i,
    H: b,
    map: l,
    divider: l ? e ? [h + 0.5, 0, h + 0.5, b] : [0, M + 8.5, i, M + 8.5] : null,
    x0: d,
    scale: N,
    ticks: k,
    gridY: [28, e ? b - 12 : M],
    headY: [29, e ? b - 12 : M],
    rows: T,
    nodes: _,
    edges: x
  };
}
const u = {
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
}, K = u.sweep + u.build, ut = K + u.slowAfter, pt = K + u.exitAfter, et = (s) => s <= 0 ? 0 : s >= 1 ? 1 : s, F = (s) => et(s), U = (s) => (1 - Math.cos(Math.PI * et(s))) / 2, rt = (s) => 1 - (1 - et(s)) ** 3, at = (s) => {
  const n = 1 - et(s);
  return 1 - 2.2 * n * n * n + 1.2 * n * n;
};
function Et(s, n) {
  const r = u.build * u.ease, e = n / (u.build - r), i = Math.min(u.build, Math.max(0, s - u.sweep));
  return i < r ? e * i * i / (2 * r) : i < u.build - r ? e * (i - r / 2) : n - e * (u.build - i) ** 2 / (2 * r);
}
function ft(s, n) {
  const r = u.build * u.ease, e = n / (u.build - r), i = e * r / 2;
  return s <= 0 ? u.sweep : s >= n ? K : s < i ? u.sweep + Math.sqrt(2 * r * s / e) : s < n - i ? u.sweep + s / e + r / 2 : K - Math.sqrt(2 * r * (n - s) / e);
}
function At(s) {
  const n = s.rows.map((i) => ({ start: ft(i.start, s.total), end: ft(i.end, s.total) })), r = s.edges.map((i) => ({ start: n[i.row].start, arrive: n[i.row].start + u.travel })), e = s.nodes.map((i) => {
    const l = i.inbound >= 0 ? r[i.inbound].arrive : u.sweep, f = Math.max(...i.rows.map((m) => n[m].end)), c = i.rows.filter((m) => s.rows[m].error).map((m) => n[m].end);
    return { arrive: l, release: Math.max(l + u.discHold, f), failed: c.length ? Math.min(...c) : 1 / 0 };
  });
  return { rows: n, edges: r, nodes: e };
}
function St(s, n, r, e) {
  const i = Et(e, s.total), l = n.x0 + i * n.scale, f = U((e - pt) / u.exit), c = U((e - ut) / u.slowIn) * (1 - f), m = c * (1 - f), v = s.rows.map((h, b) => {
    const d = r.rows[b], E = n.rows[b], N = rt((e - (d.start - u.rowLead)) / u.rowIn), w = U((e - pt - b * u.rowStagger) / u.rowExit), k = h.slow || h.error ? 1 : 1 - u.dim * c, T = U((e - d.start) / u.barOn) * (1 - F((e - d.end) / u.barOff)), D = h.error ? F((e - d.end) / u.badIn) : 0, B = Math.min(Math.max(l - E.barX, 0), E.barW);
    return {
      o: N * k * (1 - w),
      tx: -6 * (1 - N) - 6 * w,
      pointer: N * (1 - w) >= 0.3,
      live: e >= d.start + u.barOn / 2 && e < d.end,
      w: Math.max(u.minBar * rt((e - d.start) / u.barOn), B),
      on: h.slow ? Math.max(T, c) : T * (1 - D),
      bad: D,
      dur: rt((e - d.end) / u.durIn),
      chipO: h.slow ? c : h.error ? F((e - d.end) / u.errIn) : 0,
      chipS: h.slow ? 0.86 + 0.14 * at((e - ut) / u.slowPop) : 0.86 + 0.14 * at((e - d.end) / u.errPop)
    };
  }), M = s.edges.map((h, b) => {
    const d = r.edges[b], E = U((e - d.start) / u.travel), N = F((e - d.start) / u.edgeIn), w = N * (1 - F((e - d.arrive - u.edgeHold) / u.edgeOut));
    return {
      q: E,
      o: s.slowEdges.has(b) ? Math.max(w, m) : w,
      seen: e >= d.arrive && f < 0.5,
      packetO: N * (1 - F((e - (d.arrive - u.packetOut)) / u.packetOut))
    };
  }), I = s.nodes.map((h, b) => {
    const d = r.nodes[b], E = F((e - d.arrive) / u.nodeIn), N = F((e - d.arrive) / u.discIn) * (1 - F((e - d.release) / u.discOut));
    return {
      o: u.idleNode + (1 - u.idleNode) * Math.min(E, 1 - f),
      on: s.slowNodes.has(b) ? Math.max(N, m) : N,
      badO: F((e - d.failed) / u.badgeIn) * (1 - f),
      badS: 0.6 + 0.4 * at((e - d.failed) / u.badgePop)
    };
  });
  return {
    count: Math.round(i),
    countO: Math.min(F(e / u.countIn), 1 - f),
    live: i > 0 && i < s.total,
    headX: l,
    headO: Math.min(F((e - u.headIn[0]) / u.headIn[1]), 1 - F((e - K) / u.headOut)),
    rows: v,
    edges: M,
    nodes: I
  };
}
const Lt = () => ({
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
}), wt = 40, Rt = 2 * Math.sqrt(wt), Bt = 100, q = (s) => s.toFixed(2), C = (s) => s.toFixed(3), mt = (s) => String(Math.round(s * 1e3) / 1e3), Ft = (s) => String(Math.round(s * 100) / 100);
class Ct {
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
    this.target = n, r && (this.rate = n, this.rateV = 0, n === 0 && (this.t = u.still, this.paint())), this.kick();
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
    const r = Math.min(Math.max(n - this.last, 0), Bt);
    this.last = n;
    const e = r / 1e3;
    this.rateV += (-wt * (this.rate - this.target) - Rt * this.rateV) * e, this.rate += this.rateV * e, Math.abs(this.rate - this.target) < 1e-4 && Math.abs(this.rateV) < 1e-3 && (this.rate = this.target, this.rateV = 0), this.t = ((this.t + this.rate * r) % u.loop + u.loop) % u.loop, this.paint(), this.shouldRun() && (this.raf = requestAnimationFrame(this.frame));
  };
  set(n, r, e) {
    if (!n) return;
    let i = this.written.get(n);
    i || this.written.set(n, i = /* @__PURE__ */ new Map()), i.get(r) !== e && (i.set(r, e), r === "#text" ? n.textContent = e : (r.startsWith("--") || r === "opacity" || r === "transform" || r === "pointer-events") && n instanceof HTMLElement ? n.style.setProperty(r, e) : n.setAttribute(r, e));
  }
  paint() {
    const n = this.scene;
    if (!n) return;
    const { model: r, layout: e, cue: i } = n, l = this.parts, f = St(r, e, i, this.reduced ? u.still : this.t);
    this.set(l.live, "data-on", f.live ? "1" : "0"), this.set(l.count, "#text", `${f.count} ms`), this.set(l.count, "opacity", mt(f.countO)), this.set(l.head, "opacity", C(f.headO)), this.set(l.head, "transform", `translate(${q(f.headX)} 0)`), f.rows.forEach((c, m) => {
      const v = l.rows[m];
      this.set(v, "data-live", c.live ? "1" : "0"), this.set(v, "opacity", mt(c.o)), this.set(v, "transform", `translate3d(${Ft(c.tx)}px, 0px, 0px)`), this.set(v, "pointer-events", c.pointer ? "auto" : "none"), this.set(l.groups[m], "opacity", C(c.o));
      const M = q(c.w);
      this.set(l.bars[m], "width", M), this.set(l.ons[m], "width", M), this.set(l.ons[m], "opacity", C(c.on)), this.set(l.bads[m], "width", M), this.set(l.bads[m], "opacity", C(c.bad)), this.set(l.durs[m], "opacity", C(c.dur));
      const I = e.rows[m].chip;
      I && (this.set(l.chips[m], "opacity", C(c.chipO)), this.set(l.chips[m], "transform", `translate(${q(I.cx)} ${q(I.cy)}) scale(${C(c.chipS)})`));
    }), f.edges.forEach((c, m) => {
      const v = e.edges[m];
      this.set(l.edges[m], "data-seen", c.seen ? "1" : "0"), this.set(l.draws[m], "stroke-dasharray", `${c.q.toFixed(4)} 2`), this.set(l.draws[m], "opacity", C(c.o));
      const M = c.packetO > 0 && c.q < 1, [I, h] = M ? Ot(v, c.q) : [v.x0, v.y0];
      this.set(l.packets[m], "opacity", M ? C(c.packetO) : "0"), this.set(l.packets[m], "transform", `translate(${q(I)} ${q(h)})`);
    }), f.nodes.forEach((c, m) => {
      const v = e.nodes[m];
      this.set(l.nodes[m], "opacity", C(c.o)), this.set(l.discs[m], "opacity", C(c.on)), this.set(l.badges[m], "opacity", C(c.badO)), this.set(l.badges[m], "transform", `translate(${q(v.cx + v.r * 0.72)} ${q(v.cy - v.r * 0.72)}) scale(${C(c.badS)})`);
    });
  }
}
const Dt = { slow: "Slow", error: "Error", spans: "spans", services: "services" }, it = (s) => `${Math.round(s)} ms`;
function Ht(s, n) {
  const r = s[n], e = s.filter((f) => f.parent === n).map((f) => [Math.max(f.start, r.start), Math.min(f.end, r.end)]).filter(([f, c]) => c > f).sort((f, c) => f[0] - c[0]);
  let i = 0, l = r.start;
  for (const [f, c] of e)
    c <= l || (i += c - Math.max(f, l), l = c);
  return r.duration - i;
}
function Pt(s, n, r, e, i) {
  const l = { ...Dt, ...e }, f = new Map(s.map((o) => [o.id, o])), c = /* @__PURE__ */ new Map();
  for (const o of s) {
    const _ = o.parent !== void 0 && f.has(o.parent) && o.parent !== o.id ? o.parent : void 0;
    c.set(_, [...c.get(_) ?? [], o]);
  }
  for (const o of c.values()) o.sort((_, x) => _.start - x.start);
  const m = s.length ? Math.min(...s.map((o) => o.start)) : 0, v = [], M = /* @__PURE__ */ new Set(), I = (o, _, x) => {
    if (M.has(o.id)) return;
    M.add(o.id);
    const t = v.length;
    v.push({ span: o, depth: _, parent: x });
    for (const a of c.get(o.id) ?? []) I(a, _ + 1, t);
  };
  for (const o of c.get(void 0) ?? []) I(o, 0, -1);
  const h = [];
  for (const o of n) v.some((_) => _.span.service === o.id) && !h.includes(o.id) && h.push(o.id);
  for (const o of v) h.includes(o.span.service) || h.push(o.span.service);
  const b = new Map(h.map((o, _) => [o, _])), d = v.map(({ span: o, depth: _, parent: x }) => ({
    span: o,
    depth: _,
    parent: x,
    start: o.start - m,
    end: o.start - m + o.duration,
    duration: o.duration,
    service: b.get(o.service),
    error: o.error ? typeof o.error == "string" ? o.error : l.error : null,
    slow: !1
  })), E = d.length ? Math.max(...d.map((o) => o.end)) : 0;
  let N = d.findIndex((o) => o.span.slow);
  if (N < 0 && d.length) {
    let o = -1 / 0;
    d.forEach((_, x) => {
      const t = Ht(d, x);
      t > o && (o = t, N = x);
    });
  }
  N >= 0 && (d[N].slow = !0);
  const w = [];
  d.forEach((o, _) => {
    if (o.parent < 0) return;
    const x = d[o.parent].service;
    x === o.service || w.some((t) => t.from === x && t.to === o.service) || w.push({ from: x, to: o.service, row: _ });
  });
  const k = h.map((o) => {
    const _ = n.find((p) => p.id === o), x = d.map((p, $) => p.service === b.get(o) ? $ : -1).filter((p) => p >= 0), t = x.reduce((p, $) => p + d[$].duration, 0), a = _?.label ?? o;
    return {
      id: o,
      label: a,
      icon: _?.icon,
      color: _?.color,
      tag: _?.detail ?? `${a}, ${x.length} ${x.length === 1 ? "span" : "spans"}, ${it(t)}`,
      depth: 0,
      parent: -1,
      slot: 0,
      rows: x,
      inbound: -1
    };
  });
  w.forEach((o, _) => {
    const x = k[o.to];
    x.inbound >= 0 || o.to === d[0]?.service || (x.inbound = _, x.parent = o.from);
  });
  const T = (o) => w.filter((_, x) => k[_.to].inbound === x && _.from === o).map((_) => _.to);
  let D = 0, B = 0;
  const O = (o, _, x) => {
    const t = k[o];
    t.depth = _, B = Math.max(B, _);
    const a = T(o).filter((p) => !x.has(p));
    if (!a.length) {
      t.slot = D++;
      return;
    }
    for (const p of a) O(p, _ + 1, /* @__PURE__ */ new Set([...x, p]));
    t.slot = (k[a[0]].slot + k[a[a.length - 1]].slot) / 2;
  };
  k.forEach((o, _) => {
    o.parent < 0 && O(_, 0, /* @__PURE__ */ new Set([_]));
  });
  const H = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set();
  for (let o = N >= 0 ? d[N].service : -1; o >= 0 && !S.has(o); o = k[o].parent)
    S.add(o), k[o].inbound >= 0 && H.add(k[o].inbound);
  const X = r ?? d[0]?.span.name ?? "", Y = k.map((o) => o.label).join(", "), V = [
    `Distributed trace of ${X} across ${k.length} ${k.length === 1 ? "service" : "services"}, ${it(E)} in total.`,
    i ? `Spans build one by one along a timeline as the request reaches ${Y}.` : `Spans build one by one along a timeline as the request reaches ${Y}, and each service lights up in a service map.`
  ];
  N >= 0 && V.push(`${d[N].span.name} in ${k[d[N].service].label} is the slow span at ${it(d[N].duration)}.`);
  for (const o of d) o.error && V.push(`${o.span.name} in ${k[o.service].label} fails with ${o.error}.`);
  return {
    rows: d,
    nodes: k,
    edges: w,
    total: E,
    slow: N,
    title: X,
    slots: Math.max(1, D),
    maxDepth: B,
    slowEdges: H,
    slowNodes: S,
    labels: l,
    ariaLabel: V.join(" ")
  };
}
const Tt = "_root_c7t7y_1", Wt = "_frame_c7t7y_25", Yt = "_header_c7t7y_35", Vt = "_title_c7t7y_47", qt = "_live_c7t7y_54", Xt = "_name_c7t7y_67", zt = "_meta_c7t7y_68", Gt = "_count_c7t7y_87", Ut = "_stage_c7t7y_112", Kt = "_row_c7t7y_137", Qt = "_layer_c7t7y_141", Jt = "_divider_c7t7y_148", Zt = "_grid_c7t7y_149", jt = "_tick_c7t7y_158", te = "_dur_c7t7y_159", ee = "_band_c7t7y_167", se = "_elbow_c7t7y_177", ne = "_bar_c7t7y_184", oe = "_barOn_c7t7y_188", re = "_barBad_c7t7y_192", ae = "_slowChip_c7t7y_196", ie = "_errorChip_c7t7y_203", ce = "_errorDot_c7t7y_231", de = "_head_c7t7y_35", le = "_headCap_c7t7y_245", he = "_rowLabel_c7t7y_265", ue = "_rowDot_c7t7y_272", pe = "_rowName_c7t7y_288", fe = "_edge_c7t7y_306", me = "_edgeOn_c7t7y_324", we = "_packet_c7t7y_331", ge = "_disc_c7t7y_335", _e = "_node_c7t7y_342", ye = "_discOn_c7t7y_346", ve = "_core_c7t7y_352", be = "_markInk_c7t7y_353", xe = "_markNode_c7t7y_357", Me = "_nodeLabel_c7t7y_371", Ne = "_nodeBad_c7t7y_383", $e = "_nodeBadRing_c7t7y_387", ke = "_hit_c7t7y_392", Oe = "_tag_c7t7y_403", Ie = "_figcaption_c7t7y_446", g = {
  root: Tt,
  frame: Wt,
  header: Yt,
  title: Vt,
  live: qt,
  name: Xt,
  meta: zt,
  count: Gt,
  stage: Ut,
  row: Kt,
  layer: Qt,
  divider: Jt,
  grid: Zt,
  tick: jt,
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
  rowDot: ue,
  rowName: pe,
  edge: fe,
  edgeOn: me,
  packet: we,
  disc: ge,
  node: _e,
  discOn: ye,
  core: ve,
  markInk: be,
  markNode: xe,
  nodeLabel: Me,
  nodeBad: Ne,
  nodeBadRing: $e,
  hit: ke,
  tag: Oe,
  figcaption: Ie
}, Ee = [], Ae = (s) => /^\s*[Mm][\d\s.,-]/.test(s) && !/[/:]/.test(s);
function Se({ node: s, box: n }) {
  const r = n.r + 1, { icon: e, color: i } = s;
  return typeof e == "string" && Ae(e) ? /* @__PURE__ */ y("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)}) scale(${(r / 24).toFixed(4)}) translate(-12 -12)`, children: /* @__PURE__ */ y("path", { className: g.markInk, d: e, style: i ? { fill: i } : void 0 }) }) : /* @__PURE__ */ y("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)})`, children: typeof e == "string" ? /* @__PURE__ */ y("image", { href: e, x: -r / 2, y: -r / 2, width: r, height: r }) : e != null ? /* @__PURE__ */ y("foreignObject", { x: -r / 2, y: -r / 2, width: r, height: r, children: /* @__PURE__ */ y("div", { className: g.markNode, style: i ? { color: i } : void 0, children: e }) }) : /* @__PURE__ */ y("circle", { className: g.core, r: 3 }) });
}
function Le(s, n) {
  if (!n) return null;
  const r = n.kind === "row" ? s.rows[n.index].service : n.index, e = new Set(n.kind === "row" ? [n.index] : s.nodes[r].rows), i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  for (let f = r; f >= 0 && !l.has(f); f = s.nodes[f].parent)
    l.add(f), s.nodes[f].inbound >= 0 && i.add(s.nodes[f].inbound);
  return { node: r, rows: e, edges: i };
}
function De({
  spans: s,
  services: n = Ee,
  title: r,
  labels: e,
  speed: i = 1,
  paused: l = !1,
  accent: f,
  hideMap: c = !1,
  label: m,
  caption: v,
  className: M,
  style: I
}) {
  const h = nt(() => Pt(s, n, r, e, c), [s, n, r, e, c]), b = nt(() => At(h), [h]), d = Z(null), [E, N] = dt(0), w = nt(() => E > 0 ? It(h, E, c) : null, [h, E, c]), k = _t(), [T, D] = dt(null), B = Le(h, T), O = Z(Lt()).current, H = Z(null);
  H.current ??= new Ct(O);
  const S = H.current;
  ot(() => {
    const t = d.current;
    if (!t) return;
    const a = () => N(t.getBoundingClientRect().width);
    a();
    const p = new ResizeObserver(a);
    return p.observe(t), () => p.disconnect();
  }, []), ot(() => {
    S.setScene(w ? { model: h, layout: w, cue: b } : null);
  }, [S, h, w, b]), ot(() => {
    S.setReduced(k);
  }, [S, k]);
  const X = l ? 0 : Math.max(0, i) * (T ? 0.5 : 1), Y = Z(!0);
  lt(() => {
    S.setTarget(X, Y.current), Y.current = !1;
  }, [S, X]), lt(() => {
    const t = d.current;
    if (!t) return;
    const a = new IntersectionObserver(([$]) => S.setVisible($.isIntersecting));
    a.observe(t);
    const p = () => S.kick();
    return document.addEventListener("visibilitychange", p), () => {
      a.disconnect(), document.removeEventListener("visibilitychange", p), S.setVisible(!1), S.stop();
    };
  }, [S]);
  const V = (t) => (a) => {
    a.pointerType === "mouse" && D(t);
  }, o = () => D(null), _ = f ? { ...I, "--ot-accent": f } : I, x = (t) => t ? "true" : void 0;
  return /* @__PURE__ */ A(
    "figure",
    {
      ref: d,
      className: [g.root, M].filter(Boolean).join(" "),
      style: _,
      "data-ready": w ? "true" : void 0,
      "data-layout": w?.kind,
      children: [
        /* @__PURE__ */ A("div", { className: g.frame, role: "img", "aria-label": m ?? h.ariaLabel, children: [
          /* @__PURE__ */ A("div", { className: g.header, "aria-hidden": "true", children: [
            /* @__PURE__ */ A("span", { className: g.title, children: [
              /* @__PURE__ */ y("span", { ref: (t) => {
                O.live = t;
              }, className: g.live }),
              /* @__PURE__ */ y("span", { className: g.name, children: h.title }),
              /* @__PURE__ */ A("span", { className: g.meta, children: [
                h.rows.length,
                " ",
                h.labels.spans,
                ", ",
                h.nodes.length,
                " ",
                h.labels.services
              ] })
            ] }),
            /* @__PURE__ */ y("span", { ref: (t) => {
              O.count = t;
            }, className: g.count })
          ] }),
          /* @__PURE__ */ A("div", { className: g.stage, "data-map": w?.map || !w && !c ? "true" : void 0, style: w ? { height: w.H } : void 0, children: [
            w && /* @__PURE__ */ A("svg", { className: g.layer, viewBox: `0 0 ${w.W} ${w.H}`, width: w.W, height: w.H, "aria-hidden": "true", children: [
              w.divider && /* @__PURE__ */ y("line", { className: g.divider, x1: w.divider[0], y1: w.divider[1], x2: w.divider[2], y2: w.divider[3] }),
              w.ticks.map((t) => /* @__PURE__ */ A("g", { children: [
                /* @__PURE__ */ y("line", { className: g.grid, x1: t.x.toFixed(2), y1: w.gridY[0], x2: t.x.toFixed(2), y2: w.gridY[1] }),
                /* @__PURE__ */ y("text", { className: g.tick, x: t.x.toFixed(2), y: 20, textAnchor: t.anchor, dominantBaseline: "middle", children: t.label })
              ] }, t.label)),
              w.rows.map((t, a) => /* @__PURE__ */ y(
                "rect",
                {
                  className: g.band,
                  x: t.band.x,
                  y: t.band.y,
                  width: t.band.w,
                  height: t.band.h,
                  rx: 9,
                  "data-on": x(B?.rows.has(a))
                },
                a
              )),
              w.rows.map((t, a) => {
                const p = h.rows[a], $ = { x: t.barX.toFixed(2), y: t.barY, height: 10, rx: 3 };
                return /* @__PURE__ */ A("g", { ref: (L) => {
                  O.groups[a] = L;
                }, children: [
                  t.elbow && /* @__PURE__ */ y("path", { className: g.elbow, d: t.elbow }),
                  /* @__PURE__ */ y("rect", { className: g.bar, ...$, ref: (L) => {
                    O.bars[a] = L;
                  } }),
                  /* @__PURE__ */ y("rect", { className: g.barOn, ...$, ref: (L) => {
                    O.ons[a] = L;
                  } }),
                  p.error && /* @__PURE__ */ y("rect", { className: g.barBad, ...$, ref: (L) => {
                    O.bads[a] = L;
                  } }),
                  !t.chip && /* @__PURE__ */ A(
                    "text",
                    {
                      ref: (L) => {
                        O.durs[a] = L;
                      },
                      className: g.dur,
                      x: t.durX.toFixed(2),
                      y: t.durY,
                      textAnchor: t.durAnchor,
                      dominantBaseline: "middle",
                      children: [
                        Math.round(p.duration),
                        " ms"
                      ]
                    }
                  ),
                  t.chip && /* @__PURE__ */ A(
                    "g",
                    {
                      ref: (L) => {
                        O.chips[a] = L;
                      },
                      className: t.chip.kind === "slow" ? g.slowChip : g.errorChip,
                      "data-inside": t.chip.inside ? "true" : void 0,
                      children: [
                        /* @__PURE__ */ y("rect", { x: -t.chip.w / 2, y: -10, width: t.chip.w, height: 20, rx: 10 }),
                        t.chip.kind === "error" && /* @__PURE__ */ y("circle", { className: g.errorDot, cx: -t.chip.w / 2 + 11, cy: 0, r: 3 }),
                        /* @__PURE__ */ y("text", { x: t.chip.kind === "error" ? 5 : 0, y: 0.5, textAnchor: "middle", dominantBaseline: "middle", children: t.chip.text })
                      ]
                    }
                  )
                ] }, a);
              }),
              /* @__PURE__ */ A("g", { ref: (t) => {
                O.head = t;
              }, children: [
                /* @__PURE__ */ y("line", { className: g.head, x1: 0, y1: w.headY[0], x2: 0, y2: w.headY[1] }),
                /* @__PURE__ */ y("circle", { className: g.headCap, cx: 0, cy: w.headY[0], r: 3 })
              ] }),
              w.map && /* @__PURE__ */ A(gt, { children: [
                w.edges.map((t, a) => /* @__PURE__ */ A("g", { children: [
                  /* @__PURE__ */ y("path", { ref: (p) => {
                    O.edges[a] = p;
                  }, className: g.edge, d: t.d, "data-on": x(B?.edges.has(a)) }),
                  /* @__PURE__ */ y("path", { ref: (p) => {
                    O.draws[a] = p;
                  }, className: g.edgeOn, d: t.d, pathLength: 1 })
                ] }, a)),
                w.edges.map((t, a) => /* @__PURE__ */ y("circle", { ref: (p) => {
                  O.packets[a] = p;
                }, className: g.packet, r: 3.5 }, a)),
                w.nodes.map((t, a) => {
                  const p = h.nodes[a];
                  return /* @__PURE__ */ A("g", { children: [
                    /* @__PURE__ */ A("g", { ref: ($) => {
                      O.nodes[a] = $;
                    }, className: g.node, "data-on": x(B?.node === a), children: [
                      /* @__PURE__ */ y("circle", { className: g.disc, cx: t.cx, cy: t.cy, r: t.r }),
                      /* @__PURE__ */ y("g", { ref: ($) => {
                        O.discs[a] = $;
                      }, children: /* @__PURE__ */ y("circle", { className: g.discOn, cx: t.cx, cy: t.cy, r: t.r }) }),
                      /* @__PURE__ */ y(Se, { node: p, box: t }),
                      /* @__PURE__ */ y("text", { className: g.nodeLabel, x: t.cx, y: t.labelY, textAnchor: "middle", dominantBaseline: "middle", children: p.label })
                    ] }),
                    /* @__PURE__ */ A("g", { ref: ($) => {
                      O.badges[a] = $;
                    }, className: g.nodeBad, children: [
                      /* @__PURE__ */ y("circle", { r: 5, className: g.nodeBadRing }),
                      /* @__PURE__ */ y("circle", { r: 3.25 })
                    ] })
                  ] }, a);
                })
              ] })
            ] }),
            w?.rows.map((t, a) => /* @__PURE__ */ y(
              "div",
              {
                ref: (p) => {
                  O.rows[a] = p;
                },
                className: g.row,
                "data-on": x(B?.rows.has(a)),
                style: { top: t.top, left: t.left, width: t.width, height: t.height },
                onPointerEnter: V({ kind: "row", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ A("span", { className: g.rowLabel, style: { maxWidth: t.labelMax }, children: [
                  /* @__PURE__ */ y("span", { className: g.rowDot }),
                  /* @__PURE__ */ y("span", { className: g.rowName, children: h.rows[a].span.name })
                ] })
              },
              a
            )),
            w?.map && w.nodes.map((t, a) => /* @__PURE__ */ y(
              "div",
              {
                className: g.hit,
                "data-align": t.hit.align ?? void 0,
                "data-on": x(B?.node === a),
                style: { left: t.hit.left, top: t.hit.top, width: t.hit.size, height: t.hit.size },
                onPointerEnter: V({ kind: "node", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ y("span", { className: g.tag, "aria-hidden": "true", children: h.nodes[a].tag })
              },
              a
            ))
          ] })
        ] }),
        v != null && /* @__PURE__ */ y("figcaption", { className: g.figcaption, children: v })
      ]
    }
  );
}
export {
  De as ObservabilityTrace
};
