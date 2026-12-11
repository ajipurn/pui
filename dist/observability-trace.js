import "./observability-trace.css";
import { jsxs as E, jsx as v, Fragment as gt } from "react/jsx-runtime";
import { useMemo as nt, useRef as Z, useState as dt, useLayoutEffect as ot, useEffect as ht } from "react";
import { u as _t } from "./chunks/use-reduced-motion-K9i__c_f.js";
const vt = 640, bt = 7.1, xt = 20, yt = 10, Mt = 7.1, Nt = 3.5, lt = 16, tt = 40, L = (s) => s.toFixed(2), j = (s, n) => s.length * bt + xt + (n ? yt : 0);
function $t(s) {
  const n = 10 ** Math.floor(Math.log10(s));
  return [1, 2, 2.5, 5, 10].map((r) => r * n).find((r) => r >= s - 1e-9) ?? 10 * n;
}
function qt(s, n, r, e) {
  const i = r - s, h = s + i * 0.6, p = s + i * 0.4, c = new Float64Array((tt + 1) * 3);
  let m = s, b = n, M = 0;
  for (let O = 0; O <= tt; O++) {
    const l = O / tt, x = 1 - l, d = x * x * x * s + 3 * x * x * l * h + 3 * x * l * l * p + l * l * l * r, I = x * x * x * n + 3 * x * x * l * n + 3 * x * l * l * e + l * l * l * e;
    M += Math.hypot(d - m, I - b), c.set([d, I, M], O * 3), m = d, b = I;
  }
  return { d: `M${L(s)} ${L(n)} C${L(h)} ${L(n)} ${L(p)} ${L(e)} ${L(r)} ${L(e)}`, x0: s, y0: n, lut: c };
}
function kt(s, n) {
  const { lut: r } = s, e = r[r.length - 1], i = n * e;
  let h = 0, p = tt;
  for (; p - h > 1; ) {
    const M = h + p >> 1;
    r[M * 3 + 2] < i ? h = M : p = M;
  }
  const c = r[h * 3 + 2], m = r[p * 3 + 2], b = m > c ? (i - c) / (m - c) : 0;
  return [r[h * 3] + (r[p * 3] - r[h * 3]) * b, r[h * 3 + 1] + (r[p * 3 + 1] - r[h * 3 + 1]) * b];
}
function Ot(s, n, r) {
  const e = n >= vt, i = Math.round(n - 2), h = !r && s.nodes.length > 0, p = s.rows.length, c = Math.max(s.total, 1), m = (t) => `${Math.round(t)} ms`, b = e ? 30 : 42, M = 34 + p * b, O = e && h ? Math.max(240, Math.round(i * 0.34)) : 0, l = i - O, x = e ? M + 16 : M + 8 + (h ? 240 : 0);
  let d, I;
  if (e) {
    d = 28 + Math.max(140, Math.round(l * 0.3));
    const t = l - 20;
    let a = 1 / 0;
    for (const u of s.rows) {
      const $ = u.slow ? 6 + j(`${s.labels.slow} ${m(u.duration)}`, !1) : u.error ? 6 + j(u.error, !0) : 8 + m(u.duration).length * Mt;
      u.end > 0 && (a = Math.min(a, (t - d - $) / u.end));
    }
    I = Math.round(d + Math.max(Number.isFinite(a) ? a : (t - d) / c, 0) * c);
  } else
    d = 16, I = i - 16;
  const N = (I - d) / c, w = $t(c / 4), q = [];
  for (let t = 0; t < c - 1e-9; t += w)
    q.push({ x: d + t * N, label: t === 0 ? "0" : e ? `${t} ms` : `${t}`, anchor: t === 0 ? "start" : "middle" });
  const P = s.rows.map((t, a) => {
    const u = 34 + a * b, $ = e ? 20 + t.depth * 14 : 14 + t.depth * 12, S = d + t.start * N, Q = t.duration * N, z = S + Q, J = e ? u + 15 : u + 12;
    let st = null;
    if (t.slow) {
      const T = e ? `${s.labels.slow} ${m(t.duration)}` : m(t.duration), H = j(T, !1), G = z + 6 + H <= l - 20;
      st = e ? { kind: "slow", text: T, w: H, cx: G ? z + 6 + H / 2 : z - 4 - H / 2, cy: J, inside: !G } : { kind: "slow", text: T, w: H, cx: i - 14 - H / 2, cy: J, inside: !1 };
    } else if (t.error) {
      const T = j(t.error, !0);
      st = { kind: "error", text: t.error, w: T, cx: e ? z + 6 + T / 2 : i - 14 - T / 2, cy: J, inside: !1 };
    }
    let ct = null;
    if (e && t.parent >= 0) {
      const T = 34 + t.parent * b, H = 20 + s.rows[t.parent].depth * 14 + 3, G = u + 15;
      ct = `M${L(H)} ${L(T + 21)} V${L(G - 4)} Q${L(H)} ${L(G)} ${L(H + 4)} ${L(G)} H${L($ - 3)}`;
    }
    return {
      top: u,
      left: $,
      width: (e ? l : i) - $,
      height: b,
      labelMax: e ? d - 8 - $ : i - $ - 90,
      band: e ? { x: 12, y: u + 1, w: l - 24, h: b - 2 } : { x: 6, y: u + 1, w: i - 12, h: b - 2 },
      barX: S,
      barY: e ? u + 10 : u + 25,
      barW: Q,
      durX: e ? z + 8 : i - 14,
      durY: J,
      durAnchor: e ? "start" : "end",
      chip: st,
      elbow: ct
    };
  }), C = e ? l : 0, R = e ? O : i, k = e ? 38 : 42, D = e ? 13 : 12, A = e ? 56 : 52, X = e ? 0 : M + 8, W = e ? x : 240, Y = X + W / 2 - 8, o = s.slots > 1 ? Math.min(A, (W - 60) / (s.slots - 1)) : 0, _ = s.nodes.map((t) => {
    const a = R - 2 * k, u = Math.round(C + k + (s.maxDepth ? t.depth * a / s.maxDepth : a / 2)), $ = Math.round(Y + (t.slot - (s.slots - 1) / 2) * o), S = t.tag.length * Nt, Q = u - S - lt < C ? "start" : u + S + lt > i ? "end" : null, z = 2 * D + 12;
    return { cx: u, cy: $, r: D, labelY: $ + D + 12, hit: { left: u - D - 6, top: $ - D - 6, size: z, align: Q } };
  }), y = s.edges.map((t) => {
    const a = _[t.from], u = _[t.to];
    return qt(a.cx + a.r + 4, a.cy, u.cx - u.r - 4, u.cy);
  });
  return {
    kind: e ? "wide" : "narrow",
    W: i,
    H: x,
    map: h,
    divider: h ? e ? [l + 0.5, 0, l + 0.5, x] : [0, M + 8.5, i, M + 8.5] : null,
    x0: d,
    scale: N,
    ticks: q,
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
}, K = f.sweep + f.build, ft = K + f.slowAfter, ut = K + f.exitAfter, et = (s) => s <= 0 ? 0 : s >= 1 ? 1 : s, B = (s) => et(s), U = (s) => (1 - Math.cos(Math.PI * et(s))) / 2, rt = (s) => 1 - (1 - et(s)) ** 3, at = (s) => {
  const n = 1 - et(s);
  return 1 - 2.2 * n * n * n + 1.2 * n * n;
};
function It(s, n) {
  const r = f.build * f.ease, e = n / (f.build - r), i = Math.min(f.build, Math.max(0, s - f.sweep));
  return i < r ? e * i * i / (2 * r) : i < f.build - r ? e * (i - r / 2) : n - e * (f.build - i) ** 2 / (2 * r);
}
function pt(s, n) {
  const r = f.build * f.ease, e = n / (f.build - r), i = e * r / 2;
  return s <= 0 ? f.sweep : s >= n ? K : s < i ? f.sweep + Math.sqrt(2 * r * s / e) : s < n - i ? f.sweep + s / e + r / 2 : K - Math.sqrt(2 * r * (n - s) / e);
}
function Et(s) {
  const n = s.rows.map((i) => ({ start: pt(i.start, s.total), end: pt(i.end, s.total) })), r = s.edges.map((i) => ({ start: n[i.row].start, arrive: n[i.row].start + f.travel })), e = s.nodes.map((i) => {
    const h = i.inbound >= 0 ? r[i.inbound].arrive : f.sweep, p = Math.max(...i.rows.map((m) => n[m].end)), c = i.rows.filter((m) => s.rows[m].error).map((m) => n[m].end);
    return { arrive: h, release: Math.max(h + f.discHold, p), failed: c.length ? Math.min(...c) : 1 / 0 };
  });
  return { rows: n, edges: r, nodes: e };
}
function At(s, n, r, e) {
  const i = It(e, s.total), h = n.x0 + i * n.scale, p = U((e - ut) / f.exit), c = U((e - ft) / f.slowIn) * (1 - p), m = c * (1 - p), b = s.rows.map((l, x) => {
    const d = r.rows[x], I = n.rows[x], N = rt((e - (d.start - f.rowLead)) / f.rowIn), w = U((e - ut - x * f.rowStagger) / f.rowExit), q = l.slow || l.error ? 1 : 1 - f.dim * c, P = U((e - d.start) / f.barOn) * (1 - B((e - d.end) / f.barOff)), C = l.error ? B((e - d.end) / f.badIn) : 0, R = Math.min(Math.max(h - I.barX, 0), I.barW);
    return {
      o: N * q * (1 - w),
      tx: -6 * (1 - N) - 6 * w,
      pointer: N * (1 - w) >= 0.3,
      live: e >= d.start + f.barOn / 2 && e < d.end,
      w: Math.max(f.minBar * rt((e - d.start) / f.barOn), R),
      on: l.slow ? Math.max(P, c) : P * (1 - C),
      bad: C,
      dur: rt((e - d.end) / f.durIn),
      chipO: l.slow ? c : l.error ? B((e - d.end) / f.errIn) : 0,
      chipS: l.slow ? 0.86 + 0.14 * at((e - ft) / f.slowPop) : 0.86 + 0.14 * at((e - d.end) / f.errPop)
    };
  }), M = s.edges.map((l, x) => {
    const d = r.edges[x], I = U((e - d.start) / f.travel), N = B((e - d.start) / f.edgeIn), w = N * (1 - B((e - d.arrive - f.edgeHold) / f.edgeOut));
    return {
      q: I,
      o: s.slowEdges.has(x) ? Math.max(w, m) : w,
      seen: e >= d.arrive && p < 0.5,
      packetO: N * (1 - B((e - (d.arrive - f.packetOut)) / f.packetOut))
    };
  }), O = s.nodes.map((l, x) => {
    const d = r.nodes[x], I = B((e - d.arrive) / f.nodeIn), N = B((e - d.arrive) / f.discIn) * (1 - B((e - d.release) / f.discOut));
    return {
      o: f.idleNode + (1 - f.idleNode) * Math.min(I, 1 - p),
      on: s.slowNodes.has(x) ? Math.max(N, m) : N,
      badO: B((e - d.failed) / f.badgeIn) * (1 - p),
      badS: 0.6 + 0.4 * at((e - d.failed) / f.badgePop)
    };
  });
  return {
    count: Math.round(i),
    countO: Math.min(B(e / f.countIn), 1 - p),
    live: i > 0 && i < s.total,
    headX: h,
    headO: Math.min(B((e - f.headIn[0]) / f.headIn[1]), 1 - B((e - K) / f.headOut)),
    rows: b,
    edges: M,
    nodes: O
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
}), wt = 40, Lt = 2 * Math.sqrt(wt), Rt = 100, V = (s) => s.toFixed(2), F = (s) => s.toFixed(3), mt = (s) => String(Math.round(s * 1e3) / 1e3), Bt = (s) => String(Math.round(s * 100) / 100);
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
    this.rateV += (-wt * (this.rate - this.target) - Lt * this.rateV) * e, this.rate += this.rateV * e, Math.abs(this.rate - this.target) < 1e-4 && Math.abs(this.rateV) < 1e-3 && (this.rate = this.target, this.rateV = 0), this.t = ((this.t + this.rate * r) % f.loop + f.loop) % f.loop, this.paint(), this.shouldRun() && (this.raf = requestAnimationFrame(this.frame));
  };
  set(n, r, e) {
    if (!n) return;
    let i = this.written.get(n);
    i || this.written.set(n, i = /* @__PURE__ */ new Map()), i.get(r) !== e && (i.set(r, e), r === "#text" ? n.textContent = e : (r.startsWith("--") || r === "opacity" || r === "transform" || r === "pointer-events") && n instanceof HTMLElement ? n.style.setProperty(r, e) : n.setAttribute(r, e));
  }
  paint() {
    const n = this.scene;
    if (!n) return;
    const { model: r, layout: e, cue: i } = n, h = this.parts, p = At(r, e, i, this.reduced ? f.still : this.t);
    this.set(h.live, "data-on", p.live ? "1" : "0"), this.set(h.count, "#text", `${p.count} ms`), this.set(h.count, "opacity", mt(p.countO)), this.set(h.head, "opacity", F(p.headO)), this.set(h.head, "transform", `translate(${V(p.headX)} 0)`), p.rows.forEach((c, m) => {
      const b = h.rows[m];
      this.set(b, "data-live", c.live ? "1" : "0"), this.set(b, "opacity", mt(c.o)), this.set(b, "transform", `translate3d(${Bt(c.tx)}px, 0px, 0px)`), this.set(b, "pointer-events", c.pointer ? "auto" : "none"), this.set(h.groups[m], "opacity", F(c.o));
      const M = V(c.w);
      this.set(h.bars[m], "width", M), this.set(h.ons[m], "width", M), this.set(h.ons[m], "opacity", F(c.on)), this.set(h.bads[m], "width", M), this.set(h.bads[m], "opacity", F(c.bad)), this.set(h.durs[m], "opacity", F(c.dur));
      const O = e.rows[m].chip;
      O && (this.set(h.chips[m], "opacity", F(c.chipO)), this.set(h.chips[m], "transform", `translate(${V(O.cx)} ${V(O.cy)}) scale(${F(c.chipS)})`));
    }), p.edges.forEach((c, m) => {
      const b = e.edges[m];
      this.set(h.edges[m], "data-seen", c.seen ? "1" : "0"), this.set(h.draws[m], "stroke-dasharray", `${c.q.toFixed(4)} 2`), this.set(h.draws[m], "opacity", F(c.o));
      const M = c.packetO > 0 && c.q < 1, [O, l] = M ? kt(b, c.q) : [b.x0, b.y0];
      this.set(h.packets[m], "opacity", M ? F(c.packetO) : "0"), this.set(h.packets[m], "transform", `translate(${V(O)} ${V(l)})`);
    }), p.nodes.forEach((c, m) => {
      const b = e.nodes[m];
      this.set(h.nodes[m], "opacity", F(c.o)), this.set(h.discs[m], "opacity", F(c.on)), this.set(h.badges[m], "opacity", F(c.badO)), this.set(h.badges[m], "transform", `translate(${V(b.cx + b.r * 0.72)} ${V(b.cy - b.r * 0.72)}) scale(${F(c.badS)})`);
    });
  }
}
const Ct = { slow: "Slow", error: "Error", spans: "spans", services: "services" }, it = (s) => `${Math.round(s)} ms`;
function Dt(s, n) {
  const r = s[n], e = s.filter((p) => p.parent === n).map((p) => [Math.max(p.start, r.start), Math.min(p.end, r.end)]).filter(([p, c]) => c > p).sort((p, c) => p[0] - c[0]);
  let i = 0, h = r.start;
  for (const [p, c] of e)
    c <= h || (i += c - Math.max(p, h), h = c);
  return r.duration - i;
}
function Ht(s, n, r, e, i) {
  const h = { ...Ct, ...e }, p = new Map(s.map((o) => [o.id, o])), c = /* @__PURE__ */ new Map();
  for (const o of s) {
    const _ = o.parent !== void 0 && p.has(o.parent) && o.parent !== o.id ? o.parent : void 0;
    c.set(_, [...c.get(_) ?? [], o]);
  }
  for (const o of c.values()) o.sort((_, y) => _.start - y.start);
  const m = s.length ? Math.min(...s.map((o) => o.start)) : 0, b = [], M = /* @__PURE__ */ new Set(), O = (o, _, y) => {
    if (M.has(o.id)) return;
    M.add(o.id);
    const t = b.length;
    b.push({ span: o, depth: _, parent: y });
    for (const a of c.get(o.id) ?? []) O(a, _ + 1, t);
  };
  for (const o of c.get(void 0) ?? []) O(o, 0, -1);
  const l = [];
  for (const o of n) b.some((_) => _.span.service === o.id) && !l.includes(o.id) && l.push(o.id);
  for (const o of b) l.includes(o.span.service) || l.push(o.span.service);
  const x = new Map(l.map((o, _) => [o, _])), d = b.map(({ span: o, depth: _, parent: y }) => ({
    span: o,
    depth: _,
    parent: y,
    start: o.start - m,
    end: o.start - m + o.duration,
    duration: o.duration,
    service: x.get(o.service),
    error: o.error ? typeof o.error == "string" ? o.error : h.error : null,
    slow: !1
  })), I = d.length ? Math.max(...d.map((o) => o.end)) : 0;
  let N = d.findIndex((o) => o.span.slow);
  if (N < 0 && d.length) {
    let o = -1 / 0;
    d.forEach((_, y) => {
      const t = Dt(d, y);
      t > o && (o = t, N = y);
    });
  }
  N >= 0 && (d[N].slow = !0);
  const w = [];
  d.forEach((o, _) => {
    if (o.parent < 0) return;
    const y = d[o.parent].service;
    y === o.service || w.some((t) => t.from === y && t.to === o.service) || w.push({ from: y, to: o.service, row: _ });
  });
  const q = l.map((o) => {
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
  w.forEach((o, _) => {
    const y = q[o.to];
    y.inbound >= 0 || o.to === d[0]?.service || (y.inbound = _, y.parent = o.from);
  });
  const P = (o) => w.filter((_, y) => q[_.to].inbound === y && _.from === o).map((_) => _.to);
  let C = 0, R = 0;
  const k = (o, _, y) => {
    const t = q[o];
    t.depth = _, R = Math.max(R, _);
    const a = P(o).filter((u) => !y.has(u));
    if (!a.length) {
      t.slot = C++;
      return;
    }
    for (const u of a) k(u, _ + 1, /* @__PURE__ */ new Set([...y, u]));
    t.slot = (q[a[0]].slot + q[a[a.length - 1]].slot) / 2;
  };
  q.forEach((o, _) => {
    o.parent < 0 && k(_, 0, /* @__PURE__ */ new Set([_]));
  });
  const D = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
  for (let o = N >= 0 ? d[N].service : -1; o >= 0 && !A.has(o); o = q[o].parent)
    A.add(o), q[o].inbound >= 0 && D.add(q[o].inbound);
  const X = r ?? d[0]?.span.name ?? "", W = q.map((o) => o.label).join(", "), Y = [
    `Distributed trace of ${X} across ${q.length} ${q.length === 1 ? "service" : "services"}, ${it(I)} in total.`,
    i ? `Spans build one by one along a timeline as the request reaches ${W}.` : `Spans build one by one along a timeline as the request reaches ${W}, and each service lights up in a service map.`
  ];
  N >= 0 && Y.push(`${d[N].span.name} in ${q[d[N].service].label} is the slow span at ${it(d[N].duration)}.`);
  for (const o of d) o.error && Y.push(`${o.span.name} in ${q[o.service].label} fails with ${o.error}.`);
  return {
    rows: d,
    nodes: q,
    edges: w,
    total: I,
    slow: N,
    title: X,
    slots: Math.max(1, C),
    maxDepth: R,
    slowEdges: D,
    slowNodes: A,
    labels: h,
    ariaLabel: Y.join(" ")
  };
}
const Pt = "_root_1hqfh_1", Tt = "_frame_1hqfh_53", Wt = "_header_1hqfh_63", Yt = "_title_1hqfh_74", Vt = "_live_1hqfh_81", Xt = "_name_1hqfh_94", zt = "_meta_1hqfh_95", Gt = "_count_1hqfh_114", Ut = "_stage_1hqfh_139", Kt = "_row_1hqfh_164", Qt = "_layer_1hqfh_168", Jt = "_divider_1hqfh_175", Zt = "_grid_1hqfh_176", jt = "_tick_1hqfh_185", te = "_dur_1hqfh_186", ee = "_band_1hqfh_194", se = "_elbow_1hqfh_204", ne = "_bar_1hqfh_211", oe = "_barOn_1hqfh_215", re = "_barBad_1hqfh_219", ae = "_slowChip_1hqfh_223", ie = "_errorChip_1hqfh_230", ce = "_errorDot_1hqfh_258", de = "_head_1hqfh_63", he = "_headCap_1hqfh_272", le = "_rowLabel_1hqfh_292", fe = "_rowDot_1hqfh_299", ue = "_rowName_1hqfh_315", pe = "_edge_1hqfh_333", me = "_edgeOn_1hqfh_351", we = "_packet_1hqfh_358", ge = "_node_1hqfh_362", _e = "_disc_1hqfh_366", ve = "_discOn_1hqfh_377", be = "_core_1hqfh_383", xe = "_markInk_1hqfh_384", ye = "_markNode_1hqfh_388", Me = "_nodeLabel_1hqfh_402", Ne = "_nodeBad_1hqfh_414", $e = "_nodeBadRing_1hqfh_418", qe = "_hit_1hqfh_423", ke = "_tag_1hqfh_434", Oe = "_figcaption_1hqfh_477", g = {
  root: Pt,
  frame: Tt,
  header: Wt,
  title: Yt,
  live: Vt,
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
  headCap: he,
  rowLabel: le,
  rowDot: fe,
  rowName: ue,
  edge: pe,
  edgeOn: me,
  packet: we,
  node: ge,
  disc: _e,
  discOn: ve,
  core: be,
  markInk: xe,
  markNode: ye,
  nodeLabel: Me,
  nodeBad: Ne,
  nodeBadRing: $e,
  hit: qe,
  tag: ke,
  figcaption: Oe
}, Ie = [], Ee = (s) => /^\s*[Mm][\d\s.,-]/.test(s) && !/[/:]/.test(s);
function Ae({ node: s, box: n }) {
  const r = n.r + 1, { icon: e, color: i } = s;
  return typeof e == "string" && Ee(e) ? /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)}) scale(${(r / 24).toFixed(4)}) translate(-12 -12)`, children: /* @__PURE__ */ v("path", { className: g.markInk, d: e, style: i ? { fill: i } : void 0 }) }) : /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)})`, children: typeof e == "string" ? /* @__PURE__ */ v("image", { href: e, x: -r / 2, y: -r / 2, width: r, height: r }) : e != null ? /* @__PURE__ */ v("foreignObject", { x: -r / 2, y: -r / 2, width: r, height: r, children: /* @__PURE__ */ v("div", { className: g.markNode, style: i ? { color: i } : void 0, children: e }) }) : /* @__PURE__ */ v("circle", { className: g.core, r: 3 }) });
}
function Se(s, n) {
  if (!n) return null;
  const r = n.kind === "row" ? s.rows[n.index].service : n.index, e = new Set(n.kind === "row" ? [n.index] : s.nodes[r].rows), i = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  for (let p = r; p >= 0 && !h.has(p); p = s.nodes[p].parent)
    h.add(p), s.nodes[p].inbound >= 0 && i.add(s.nodes[p].inbound);
  return { node: r, rows: e, edges: i };
}
function Fe({
  spans: s,
  services: n = Ie,
  title: r,
  labels: e,
  speed: i = 1,
  paused: h = !1,
  accent: p,
  hideMap: c = !1,
  label: m,
  caption: b,
  className: M,
  style: O
}) {
  const l = nt(() => Ht(s, n, r, e, c), [s, n, r, e, c]), x = nt(() => Et(l), [l]), d = Z(null), [I, N] = dt(0), w = nt(() => I > 0 ? Ot(l, I, c) : null, [l, I, c]), q = _t(), [P, C] = dt(null), R = Se(l, P), k = Z(St()).current, D = Z(null);
  D.current ??= new Ft(k);
  const A = D.current;
  ot(() => {
    const t = d.current;
    if (!t) return;
    const a = () => N(t.getBoundingClientRect().width);
    a();
    const u = new ResizeObserver(a);
    return u.observe(t), () => u.disconnect();
  }, []), ot(() => {
    A.setScene(w ? { model: l, layout: w, cue: x } : null);
  }, [A, l, w, x]), ot(() => {
    A.setReduced(q);
  }, [A, q]);
  const X = h ? 0 : Math.max(0, i) * (P ? 0.5 : 1), W = Z(!0);
  ht(() => {
    A.setTarget(X, W.current), W.current = !1;
  }, [A, X]), ht(() => {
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
  }, o = () => C(null), _ = p ? { ...O, "--ot-accent": p } : O, y = (t) => t ? "true" : void 0;
  return /* @__PURE__ */ E(
    "figure",
    {
      ref: d,
      className: [g.root, M].filter(Boolean).join(" "),
      style: _,
      "data-ready": w ? "true" : void 0,
      "data-layout": w?.kind,
      children: [
        /* @__PURE__ */ E("div", { className: g.frame, role: "img", "aria-label": m ?? l.ariaLabel, children: [
          /* @__PURE__ */ E("div", { className: g.header, "aria-hidden": "true", children: [
            /* @__PURE__ */ E("span", { className: g.title, children: [
              /* @__PURE__ */ v("span", { ref: (t) => {
                k.live = t;
              }, className: g.live }),
              /* @__PURE__ */ v("span", { className: g.name, children: l.title }),
              /* @__PURE__ */ E("span", { className: g.meta, children: [
                l.rows.length,
                " ",
                l.labels.spans,
                ", ",
                l.nodes.length,
                " ",
                l.labels.services
              ] })
            ] }),
            /* @__PURE__ */ v("span", { ref: (t) => {
              k.count = t;
            }, className: g.count })
          ] }),
          /* @__PURE__ */ E("div", { className: g.stage, "data-map": w?.map || !w && !c ? "true" : void 0, style: w ? { height: w.H } : void 0, children: [
            w && /* @__PURE__ */ E("svg", { className: g.layer, viewBox: `0 0 ${w.W} ${w.H}`, width: w.W, height: w.H, "aria-hidden": "true", children: [
              w.divider && /* @__PURE__ */ v("line", { className: g.divider, x1: w.divider[0], y1: w.divider[1], x2: w.divider[2], y2: w.divider[3] }),
              w.ticks.map((t) => /* @__PURE__ */ E("g", { children: [
                /* @__PURE__ */ v("line", { className: g.grid, x1: t.x.toFixed(2), y1: w.gridY[0], x2: t.x.toFixed(2), y2: w.gridY[1] }),
                /* @__PURE__ */ v("text", { className: g.tick, x: t.x.toFixed(2), y: 20, textAnchor: t.anchor, dominantBaseline: "middle", children: t.label })
              ] }, t.label)),
              w.rows.map((t, a) => /* @__PURE__ */ v(
                "rect",
                {
                  className: g.band,
                  x: t.band.x,
                  y: t.band.y,
                  width: t.band.w,
                  height: t.band.h,
                  rx: 9,
                  "data-on": y(R?.rows.has(a))
                },
                a
              )),
              w.rows.map((t, a) => {
                const u = l.rows[a], $ = { x: t.barX.toFixed(2), y: t.barY, height: 10, rx: 3 };
                return /* @__PURE__ */ E("g", { ref: (S) => {
                  k.groups[a] = S;
                }, children: [
                  t.elbow && /* @__PURE__ */ v("path", { className: g.elbow, d: t.elbow }),
                  /* @__PURE__ */ v("rect", { className: g.bar, ...$, ref: (S) => {
                    k.bars[a] = S;
                  } }),
                  /* @__PURE__ */ v("rect", { className: g.barOn, ...$, ref: (S) => {
                    k.ons[a] = S;
                  } }),
                  u.error && /* @__PURE__ */ v("rect", { className: g.barBad, ...$, ref: (S) => {
                    k.bads[a] = S;
                  } }),
                  !t.chip && /* @__PURE__ */ E(
                    "text",
                    {
                      ref: (S) => {
                        k.durs[a] = S;
                      },
                      className: g.dur,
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
                        k.chips[a] = S;
                      },
                      className: t.chip.kind === "slow" ? g.slowChip : g.errorChip,
                      "data-inside": t.chip.inside ? "true" : void 0,
                      children: [
                        /* @__PURE__ */ v("rect", { x: -t.chip.w / 2, y: -10, width: t.chip.w, height: 20, rx: 10 }),
                        t.chip.kind === "error" && /* @__PURE__ */ v("circle", { className: g.errorDot, cx: -t.chip.w / 2 + 11, cy: 0, r: 3 }),
                        /* @__PURE__ */ v("text", { x: t.chip.kind === "error" ? 5 : 0, y: 0.5, textAnchor: "middle", dominantBaseline: "middle", children: t.chip.text })
                      ]
                    }
                  )
                ] }, a);
              }),
              /* @__PURE__ */ E("g", { ref: (t) => {
                k.head = t;
              }, children: [
                /* @__PURE__ */ v("line", { className: g.head, x1: 0, y1: w.headY[0], x2: 0, y2: w.headY[1] }),
                /* @__PURE__ */ v("circle", { className: g.headCap, cx: 0, cy: w.headY[0], r: 3 })
              ] }),
              w.map && /* @__PURE__ */ E(gt, { children: [
                w.edges.map((t, a) => /* @__PURE__ */ E("g", { children: [
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    k.edges[a] = u;
                  }, className: g.edge, d: t.d, "data-on": y(R?.edges.has(a)) }),
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    k.draws[a] = u;
                  }, className: g.edgeOn, d: t.d, pathLength: 1 })
                ] }, a)),
                w.edges.map((t, a) => /* @__PURE__ */ v("circle", { ref: (u) => {
                  k.packets[a] = u;
                }, className: g.packet, r: 3.5 }, a)),
                w.nodes.map((t, a) => {
                  const u = l.nodes[a];
                  return /* @__PURE__ */ E("g", { children: [
                    /* @__PURE__ */ E("g", { ref: ($) => {
                      k.nodes[a] = $;
                    }, className: g.node, "data-on": y(R?.node === a), children: [
                      /* @__PURE__ */ v("circle", { className: g.disc, cx: t.cx, cy: t.cy, r: t.r }),
                      /* @__PURE__ */ v("g", { ref: ($) => {
                        k.discs[a] = $;
                      }, children: /* @__PURE__ */ v("circle", { className: g.discOn, cx: t.cx, cy: t.cy, r: t.r }) }),
                      /* @__PURE__ */ v(Ae, { node: u, box: t }),
                      /* @__PURE__ */ v("text", { className: g.nodeLabel, x: t.cx, y: t.labelY, textAnchor: "middle", dominantBaseline: "middle", children: u.label })
                    ] }),
                    /* @__PURE__ */ E("g", { ref: ($) => {
                      k.badges[a] = $;
                    }, className: g.nodeBad, children: [
                      /* @__PURE__ */ v("circle", { r: 5, className: g.nodeBadRing }),
                      /* @__PURE__ */ v("circle", { r: 3.25 })
                    ] })
                  ] }, a);
                })
              ] })
            ] }),
            w?.rows.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                ref: (u) => {
                  k.rows[a] = u;
                },
                className: g.row,
                "data-on": y(R?.rows.has(a)),
                style: { top: t.top, left: t.left, width: t.width, height: t.height },
                onPointerEnter: Y({ kind: "row", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ E("span", { className: g.rowLabel, style: { maxWidth: t.labelMax }, children: [
                  /* @__PURE__ */ v("span", { className: g.rowDot }),
                  /* @__PURE__ */ v("span", { className: g.rowName, children: l.rows[a].span.name })
                ] })
              },
              a
            )),
            w?.map && w.nodes.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                className: g.hit,
                "data-align": t.hit.align ?? void 0,
                "data-on": y(R?.node === a),
                style: { left: t.hit.left, top: t.hit.top, width: t.hit.size, height: t.hit.size },
                onPointerEnter: Y({ kind: "node", index: a }),
                onPointerLeave: o,
                children: /* @__PURE__ */ v("span", { className: g.tag, "aria-hidden": "true", children: l.nodes[a].tag })
              },
              a
            ))
          ] })
        ] }),
        b != null && /* @__PURE__ */ v("figcaption", { className: g.figcaption, children: b })
      ]
    }
  );
}
export {
  Fe as ObservabilityTrace
};
