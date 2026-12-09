import "./observability-trace.css";
import { jsxs as I, jsx as v, Fragment as _t } from "react/jsx-runtime";
import { useState as ct, useEffect as dt, useMemo as nt, useRef as Z, useLayoutEffect as rt } from "react";
const vt = 640, bt = 7.1, yt = 20, xt = 10, Mt = 7.1, $t = 3.5, lt = 16, tt = 40, L = (s) => s.toFixed(2), j = (s, n) => s.length * bt + yt + (n ? xt : 0);
function kt(s) {
  const n = 10 ** Math.floor(Math.log10(s));
  return [1, 2, 2.5, 5, 10].map((o) => o * n).find((o) => o >= s - 1e-9) ?? 10 * n;
}
function Nt(s, n, o, e) {
  const i = o - s, h = s + i * 0.6, p = s + i * 0.4, c = new Float64Array((tt + 1) * 3);
  let m = s, b = n, M = 0;
  for (let E = 0; E <= tt; E++) {
    const l = E / tt, y = 1 - l, d = y * y * y * s + 3 * y * y * l * h + 3 * y * l * l * p + l * l * l * o, O = y * y * y * n + 3 * y * y * l * n + 3 * y * l * l * e + l * l * l * e;
    M += Math.hypot(d - m, O - b), c.set([d, O, M], E * 3), m = d, b = O;
  }
  return { d: `M${L(s)} ${L(n)} C${L(h)} ${L(n)} ${L(p)} ${L(e)} ${L(o)} ${L(e)}`, x0: s, y0: n, lut: c };
}
function qt(s, n) {
  const { lut: o } = s, e = o[o.length - 1], i = n * e;
  let h = 0, p = tt;
  for (; p - h > 1; ) {
    const M = h + p >> 1;
    o[M * 3 + 2] < i ? h = M : p = M;
  }
  const c = o[h * 3 + 2], m = o[p * 3 + 2], b = m > c ? (i - c) / (m - c) : 0;
  return [o[h * 3] + (o[p * 3] - o[h * 3]) * b, o[h * 3 + 1] + (o[p * 3 + 1] - o[h * 3 + 1]) * b];
}
function Et(s, n, o) {
  const e = n >= vt, i = Math.round(n - 2), h = !o && s.nodes.length > 0, p = s.rows.length, c = Math.max(s.total, 1), m = (t) => `${Math.round(t)} ms`, b = e ? 30 : 42, M = 34 + p * b, E = e && h ? Math.max(240, Math.round(i * 0.34)) : 0, l = i - E, y = e ? M + 16 : M + 8 + (h ? 240 : 0);
  let d, O;
  if (e) {
    d = 28 + Math.max(140, Math.round(l * 0.3));
    const t = l - 20;
    let a = 1 / 0;
    for (const u of s.rows) {
      const k = u.slow ? 6 + j(`${s.labels.slow} ${m(u.duration)}`, !1) : u.error ? 6 + j(u.error, !0) : 8 + m(u.duration).length * Mt;
      u.end > 0 && (a = Math.min(a, (t - d - k) / u.end));
    }
    O = Math.round(d + Math.max(a, 0) * c);
  } else
    d = 16, O = i - 16;
  const $ = (O - d) / c, g = kt(c / 4), N = [];
  for (let t = 0; t < c - 1e-9; t += g)
    N.push({ x: d + t * $, label: t === 0 ? "0" : e ? `${t} ms` : `${t}`, anchor: t === 0 ? "start" : "middle" });
  const D = s.rows.map((t, a) => {
    const u = 34 + a * b, k = e ? 20 + t.depth * 14 : 14 + t.depth * 12, A = d + t.start * $, Q = t.duration * $, z = A + Q, J = e ? u + 15 : u + 12;
    let st = null;
    if (t.slow) {
      const H = e ? `${s.labels.slow} ${m(t.duration)}` : m(t.duration), T = j(H, !1), G = z + 6 + T <= l - 20;
      st = e ? { kind: "slow", text: H, w: T, cx: G ? z + 6 + T / 2 : z - 4 - T / 2, cy: J, inside: !G } : { kind: "slow", text: H, w: T, cx: i - 14 - T / 2, cy: J, inside: !1 };
    } else if (t.error) {
      const H = j(t.error, !0);
      st = { kind: "error", text: t.error, w: H, cx: e ? z + 6 + H / 2 : i - 14 - H / 2, cy: J, inside: !1 };
    }
    let ht = null;
    if (e && t.parent >= 0) {
      const H = 34 + t.parent * b, T = 20 + s.rows[t.parent].depth * 14 + 3, G = u + 15;
      ht = `M${L(T)} ${L(H + 21)} V${L(G - 4)} Q${L(T)} ${L(G)} ${L(T + 4)} ${L(G)} H${L(k - 3)}`;
    }
    return {
      top: u,
      left: k,
      width: (e ? l : i) - k,
      height: b,
      labelMax: e ? d - 8 - k : i - k - 90,
      band: e ? { x: 12, y: u + 1, w: l - 24, h: b - 2 } : { x: 6, y: u + 1, w: i - 12, h: b - 2 },
      barX: A,
      barY: e ? u + 10 : u + 25,
      barW: Q,
      durX: e ? z + 8 : i - 14,
      durY: J,
      durAnchor: e ? "start" : "end",
      chip: st,
      elbow: ht
    };
  }), P = e ? l : 0, C = e ? E : i, q = e ? 38 : 42, F = e ? 13 : 12, S = e ? 56 : 52, X = e ? 0 : M + 8, W = e ? y : 240, Y = X + W / 2 - 8, r = s.slots > 1 ? Math.min(S, (W - 60) / (s.slots - 1)) : 0, _ = s.nodes.map((t) => {
    const a = C - 2 * q, u = Math.round(P + q + (s.maxDepth ? t.depth * a / s.maxDepth : a / 2)), k = Math.round(Y + (t.slot - (s.slots - 1) / 2) * r), A = t.tag.length * $t, Q = u - A - lt < P ? "start" : u + A + lt > i ? "end" : null, z = 2 * F + 12;
    return { cx: u, cy: k, r: F, labelY: k + F + 12, hit: { left: u - F - 6, top: k - F - 6, size: z, align: Q } };
  }), x = s.edges.map((t) => {
    const a = _[t.from], u = _[t.to];
    return Nt(a.cx + a.r + 4, a.cy, u.cx - u.r - 4, u.cy);
  });
  return {
    kind: e ? "wide" : "narrow",
    W: i,
    H: y,
    map: h,
    divider: h ? e ? [l + 0.5, 0, l + 0.5, y] : [0, M + 8.5, i, M + 8.5] : null,
    x0: d,
    scale: $,
    ticks: N,
    gridY: [28, e ? y - 12 : M],
    headY: [29, e ? y - 12 : M],
    rows: D,
    nodes: _,
    edges: x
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
}, K = f.sweep + f.build, ut = K + f.slowAfter, ft = K + f.exitAfter, et = (s) => s <= 0 ? 0 : s >= 1 ? 1 : s, R = (s) => et(s), U = (s) => (1 - Math.cos(Math.PI * et(s))) / 2, ot = (s) => 1 - (1 - et(s)) ** 3, at = (s) => {
  const n = 1 - et(s);
  return 1 - 2.2 * n * n * n + 1.2 * n * n;
};
function Ot(s, n) {
  const o = f.build * f.ease, e = n / (f.build - o), i = Math.min(f.build, Math.max(0, s - f.sweep));
  return i < o ? e * i * i / (2 * o) : i < f.build - o ? e * (i - o / 2) : n - e * (f.build - i) ** 2 / (2 * o);
}
function pt(s, n) {
  const o = f.build * f.ease, e = n / (f.build - o), i = e * o / 2;
  return s <= 0 ? f.sweep : s >= n ? K : s < i ? f.sweep + Math.sqrt(2 * o * s / e) : s < n - i ? f.sweep + s / e + o / 2 : K - Math.sqrt(2 * o * (n - s) / e);
}
function It(s) {
  const n = s.rows.map((i) => ({ start: pt(i.start, s.total), end: pt(i.end, s.total) })), o = s.edges.map((i) => ({ start: n[i.row].start, arrive: n[i.row].start + f.travel })), e = s.nodes.map((i) => {
    const h = i.inbound >= 0 ? o[i.inbound].arrive : f.sweep, p = Math.max(...i.rows.map((m) => n[m].end)), c = i.rows.filter((m) => s.rows[m].error).map((m) => n[m].end);
    return { arrive: h, release: Math.max(h + f.discHold, p), failed: c.length ? Math.min(...c) : 1 / 0 };
  });
  return { rows: n, edges: o, nodes: e };
}
function St(s, n, o, e) {
  const i = Ot(e, s.total), h = n.x0 + i * n.scale, p = U((e - ft) / f.exit), c = U((e - ut) / f.slowIn) * (1 - p), m = c * (1 - p), b = s.rows.map((l, y) => {
    const d = o.rows[y], O = n.rows[y], $ = ot((e - (d.start - f.rowLead)) / f.rowIn), g = U((e - ft - y * f.rowStagger) / f.rowExit), N = l.slow || l.error ? 1 : 1 - f.dim * c, D = U((e - d.start) / f.barOn) * (1 - R((e - d.end) / f.barOff)), P = l.error ? R((e - d.end) / f.badIn) : 0, C = Math.min(Math.max(h - O.barX, 0), O.barW);
    return {
      o: $ * N * (1 - g),
      tx: -6 * (1 - $) - 6 * g,
      pointer: $ * (1 - g) >= 0.3,
      live: e >= d.start + f.barOn / 2 && e < d.end,
      w: Math.max(f.minBar * ot((e - d.start) / f.barOn), C),
      on: l.slow ? Math.max(D, c) : D * (1 - P),
      bad: P,
      dur: ot((e - d.end) / f.durIn),
      chipO: l.slow ? c : l.error ? R((e - d.end) / f.errIn) : 0,
      chipS: l.slow ? 0.86 + 0.14 * at((e - ut) / f.slowPop) : 0.86 + 0.14 * at((e - d.end) / f.errPop)
    };
  }), M = s.edges.map((l, y) => {
    const d = o.edges[y], O = U((e - d.start) / f.travel), $ = R((e - d.start) / f.edgeIn), g = $ * (1 - R((e - d.arrive - f.edgeHold) / f.edgeOut));
    return {
      q: O,
      o: s.slowEdges.has(y) ? Math.max(g, m) : g,
      seen: e >= d.arrive && p < 0.5,
      packetO: $ * (1 - R((e - (d.arrive - f.packetOut)) / f.packetOut))
    };
  }), E = s.nodes.map((l, y) => {
    const d = o.nodes[y], O = R((e - d.arrive) / f.nodeIn), $ = R((e - d.arrive) / f.discIn) * (1 - R((e - d.release) / f.discOut));
    return {
      o: f.idleNode + (1 - f.idleNode) * Math.min(O, 1 - p),
      on: s.slowNodes.has(y) ? Math.max($, m) : $,
      badO: R((e - d.failed) / f.badgeIn) * (1 - p),
      badS: 0.6 + 0.4 * at((e - d.failed) / f.badgePop)
    };
  });
  return {
    count: Math.round(i),
    countO: Math.min(R(e / f.countIn), 1 - p),
    live: i > 0 && i < s.total,
    headX: h,
    headO: Math.min(R((e - f.headIn[0]) / f.headIn[1]), 1 - R((e - K) / f.headOut)),
    rows: b,
    edges: M,
    nodes: E
  };
}
const At = () => ({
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
}), wt = 40, Lt = 2 * Math.sqrt(wt), Ct = 100, V = (s) => s.toFixed(2), B = (s) => s.toFixed(3), mt = (s) => String(Math.round(s * 1e3) / 1e3), Rt = (s) => String(Math.round(s * 100) / 100);
class Bt {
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
  /** The pace the story eases to; `snap` jumps there, as on first mount. */
  setTarget(n, o = !1) {
    this.target = n, o && (this.rate = n, this.rateV = 0), this.kick();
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
    const o = Math.min(Math.max(n - this.last, 0), Ct);
    this.last = n;
    const e = o / 1e3;
    this.rateV += (-wt * (this.rate - this.target) - Lt * this.rateV) * e, this.rate += this.rateV * e, Math.abs(this.rate - this.target) < 1e-4 && Math.abs(this.rateV) < 1e-3 && (this.rate = this.target, this.rateV = 0), this.t = ((this.t + this.rate * o) % f.loop + f.loop) % f.loop, this.paint(), this.shouldRun() && (this.raf = requestAnimationFrame(this.frame));
  };
  set(n, o, e) {
    if (!n) return;
    let i = this.written.get(n);
    i || this.written.set(n, i = /* @__PURE__ */ new Map()), i.get(o) !== e && (i.set(o, e), o === "#text" ? n.textContent = e : (o.startsWith("--") || o === "opacity" || o === "transform" || o === "pointer-events") && n instanceof HTMLElement ? n.style.setProperty(o, e) : n.setAttribute(o, e));
  }
  paint() {
    const n = this.scene;
    if (!n) return;
    const { model: o, layout: e, cue: i } = n, h = this.parts, p = St(o, e, i, this.reduced ? f.still : this.t);
    this.set(h.live, "data-on", p.live ? "1" : "0"), this.set(h.count, "#text", `${p.count} ms`), this.set(h.count, "opacity", mt(p.countO)), this.set(h.head, "opacity", B(p.headO)), this.set(h.head, "transform", `translate(${V(p.headX)} 0)`), p.rows.forEach((c, m) => {
      const b = h.rows[m];
      this.set(b, "data-live", c.live ? "1" : "0"), this.set(b, "opacity", mt(c.o)), this.set(b, "transform", `translate3d(${Rt(c.tx)}px, 0px, 0px)`), this.set(b, "pointer-events", c.pointer ? "auto" : "none"), this.set(h.groups[m], "opacity", B(c.o));
      const M = V(c.w);
      this.set(h.bars[m], "width", M), this.set(h.ons[m], "width", M), this.set(h.ons[m], "opacity", B(c.on)), this.set(h.bads[m], "width", M), this.set(h.bads[m], "opacity", B(c.bad)), this.set(h.durs[m], "opacity", B(c.dur));
      const E = e.rows[m].chip;
      E && (this.set(h.chips[m], "opacity", B(c.chipO)), this.set(h.chips[m], "transform", `translate(${V(E.cx)} ${V(E.cy)}) scale(${B(c.chipS)})`));
    }), p.edges.forEach((c, m) => {
      const b = e.edges[m];
      this.set(h.edges[m], "data-seen", c.seen ? "1" : "0"), this.set(h.draws[m], "stroke-dasharray", `${c.q.toFixed(4)} 2`), this.set(h.draws[m], "opacity", B(c.o));
      const M = c.packetO > 0 && c.q < 1, [E, l] = M ? qt(b, c.q) : [b.x0, b.y0];
      this.set(h.packets[m], "opacity", M ? B(c.packetO) : "0"), this.set(h.packets[m], "transform", `translate(${V(E)} ${V(l)})`);
    }), p.nodes.forEach((c, m) => {
      const b = e.nodes[m];
      this.set(h.nodes[m], "opacity", B(c.o)), this.set(h.discs[m], "opacity", B(c.on)), this.set(h.badges[m], "opacity", B(c.badO)), this.set(h.badges[m], "transform", `translate(${V(b.cx + b.r * 0.72)} ${V(b.cy - b.r * 0.72)}) scale(${B(c.badS)})`);
    });
  }
}
const Pt = { slow: "Slow", error: "Error", spans: "spans", services: "services" }, it = (s) => `${Math.round(s)} ms`;
function Ft(s, n) {
  const o = s[n], e = s.filter((p) => p.parent === n).map((p) => [Math.max(p.start, o.start), Math.min(p.end, o.end)]).filter(([p, c]) => c > p).sort((p, c) => p[0] - c[0]);
  let i = 0, h = o.start;
  for (const [p, c] of e)
    c <= h || (i += c - Math.max(p, h), h = c);
  return o.duration - i;
}
function Tt(s, n, o, e, i) {
  const h = { ...Pt, ...e }, p = new Map(s.map((r) => [r.id, r])), c = /* @__PURE__ */ new Map();
  for (const r of s) {
    const _ = r.parent !== void 0 && p.has(r.parent) && r.parent !== r.id ? r.parent : void 0;
    c.set(_, [...c.get(_) ?? [], r]);
  }
  for (const r of c.values()) r.sort((_, x) => _.start - x.start);
  const m = s.length ? Math.min(...s.map((r) => r.start)) : 0, b = [], M = /* @__PURE__ */ new Set(), E = (r, _, x) => {
    if (M.has(r.id)) return;
    M.add(r.id);
    const t = b.length;
    b.push({ span: r, depth: _, parent: x });
    for (const a of c.get(r.id) ?? []) E(a, _ + 1, t);
  };
  for (const r of c.get(void 0) ?? []) E(r, 0, -1);
  const l = [];
  for (const r of n) b.some((_) => _.span.service === r.id) && !l.includes(r.id) && l.push(r.id);
  for (const r of b) l.includes(r.span.service) || l.push(r.span.service);
  const y = new Map(l.map((r, _) => [r, _])), d = b.map(({ span: r, depth: _, parent: x }) => ({
    span: r,
    depth: _,
    parent: x,
    start: r.start - m,
    end: r.start - m + r.duration,
    duration: r.duration,
    service: y.get(r.service),
    error: r.error ? typeof r.error == "string" ? r.error : h.error : null,
    slow: !1
  })), O = d.length ? Math.max(...d.map((r) => r.end)) : 0;
  let $ = d.findIndex((r) => r.span.slow);
  if ($ < 0 && d.length) {
    let r = -1 / 0;
    d.forEach((_, x) => {
      const t = Ft(d, x);
      t > r && (r = t, $ = x);
    });
  }
  $ >= 0 && (d[$].slow = !0);
  const g = [];
  d.forEach((r, _) => {
    if (r.parent < 0) return;
    const x = d[r.parent].service;
    x === r.service || g.some((t) => t.from === x && t.to === r.service) || g.push({ from: x, to: r.service, row: _ });
  });
  const N = l.map((r) => {
    const _ = n.find((u) => u.id === r), x = d.map((u, k) => u.service === y.get(r) ? k : -1).filter((u) => u >= 0), t = x.reduce((u, k) => u + d[k].duration, 0), a = _?.label ?? r;
    return {
      id: r,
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
  g.forEach((r, _) => {
    const x = N[r.to];
    x.inbound >= 0 || r.to === d[0]?.service || (x.inbound = _, x.parent = r.from);
  });
  const D = (r) => g.filter((_, x) => N[_.to].inbound === x && _.from === r).map((_) => _.to);
  let P = 0, C = 0;
  const q = (r, _, x) => {
    const t = N[r];
    t.depth = _, C = Math.max(C, _);
    const a = D(r).filter((u) => !x.has(u));
    if (!a.length) {
      t.slot = P++;
      return;
    }
    for (const u of a) q(u, _ + 1, /* @__PURE__ */ new Set([...x, u]));
    t.slot = (N[a[0]].slot + N[a[a.length - 1]].slot) / 2;
  };
  N.forEach((r, _) => {
    r.parent < 0 && q(_, 0, /* @__PURE__ */ new Set([_]));
  });
  const F = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set();
  for (let r = $ >= 0 ? d[$].service : -1; r >= 0 && !S.has(r); r = N[r].parent)
    S.add(r), N[r].inbound >= 0 && F.add(N[r].inbound);
  const X = o ?? d[0]?.span.name ?? "", W = N.map((r) => r.label).join(", "), Y = [
    `Distributed trace of ${X} across ${N.length} ${N.length === 1 ? "service" : "services"}, ${it(O)} in total.`,
    i ? `Spans build one by one along a timeline as the request reaches ${W}.` : `Spans build one by one along a timeline as the request reaches ${W}, and each service lights up in a service map.`
  ];
  $ >= 0 && Y.push(`${d[$].span.name} in ${N[d[$].service].label} is the slow span at ${it(d[$].duration)}.`);
  for (const r of d) r.error && Y.push(`${r.span.name} in ${N[r.service].label} fails with ${r.error}.`);
  return {
    rows: d,
    nodes: N,
    edges: g,
    total: O,
    slow: $,
    title: X,
    slots: Math.max(1, P),
    maxDepth: C,
    slowEdges: F,
    slowNodes: S,
    labels: h,
    ariaLabel: Y.join(" ")
  };
}
const gt = "(prefers-reduced-motion: reduce)";
function Dt() {
  const [s, n] = ct(() => typeof matchMedia == "function" && matchMedia(gt).matches);
  return dt(() => {
    const o = matchMedia(gt), e = () => n(o.matches);
    return e(), o.addEventListener("change", e), () => o.removeEventListener("change", e);
  }, []), s;
}
const Ht = [
  { id: "root", name: "GET /checkout", service: "gateway", start: 0, duration: 842 },
  { id: "auth", name: "auth.verify", service: "auth", parent: "root", start: 14, duration: 46 },
  { id: "order", name: "checkout.create", service: "checkout", parent: "root", start: 68, duration: 762 },
  { id: "stock", name: "inventory.reserve", service: "inventory", parent: "order", start: 82, duration: 108 },
  { id: "query", name: "SELECT stock", service: "postgres", parent: "stock", start: 96, duration: 64 },
  { id: "charge", name: "payments.charge", service: "payments", parent: "order", start: 202, duration: 520 },
  { id: "email", name: "email.send", service: "email", parent: "order", start: 736, duration: 78, error: "503" }
], Wt = "data:image/svg+xml,%3Csvg role='img' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23635BFF' d='M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z'/%3E%3C/svg%3E", Yt = [
  { id: "gateway", label: "Gateway", detail: "Edge gateway, receives the request" },
  { id: "auth", label: "Auth" },
  { id: "checkout", label: "Checkout" },
  { id: "inventory", label: "Inventory" },
  { id: "postgres", label: "Postgres" },
  { id: "payments", label: "Payments", icon: Wt, detail: "Charges the card with Stripe" },
  { id: "email", label: "Email", detail: "Receipt email, fails with 503" }
], Vt = "_root_1hqfh_1", Xt = "_frame_1hqfh_53", zt = "_header_1hqfh_63", Gt = "_title_1hqfh_74", Ut = "_live_1hqfh_81", Kt = "_name_1hqfh_94", Qt = "_meta_1hqfh_95", Jt = "_count_1hqfh_114", Zt = "_stage_1hqfh_139", jt = "_row_1hqfh_164", te = "_layer_1hqfh_168", ee = "_divider_1hqfh_175", se = "_grid_1hqfh_176", ne = "_tick_1hqfh_185", re = "_dur_1hqfh_186", oe = "_band_1hqfh_194", ae = "_elbow_1hqfh_204", ie = "_bar_1hqfh_211", ce = "_barOn_1hqfh_215", de = "_barBad_1hqfh_219", he = "_slowChip_1hqfh_223", le = "_errorChip_1hqfh_230", ue = "_errorDot_1hqfh_258", fe = "_head_1hqfh_63", pe = "_headCap_1hqfh_272", me = "_rowLabel_1hqfh_292", ge = "_rowDot_1hqfh_299", we = "_rowName_1hqfh_315", _e = "_edge_1hqfh_333", ve = "_edgeOn_1hqfh_351", be = "_packet_1hqfh_358", ye = "_node_1hqfh_362", xe = "_disc_1hqfh_366", Me = "_discOn_1hqfh_377", $e = "_core_1hqfh_383", ke = "_markInk_1hqfh_384", Ne = "_markNode_1hqfh_388", qe = "_nodeLabel_1hqfh_402", Ee = "_nodeBad_1hqfh_414", Oe = "_nodeBadRing_1hqfh_418", Ie = "_hit_1hqfh_423", Se = "_tag_1hqfh_434", Ae = "_figcaption_1hqfh_477", w = {
  root: Vt,
  frame: Xt,
  header: zt,
  title: Gt,
  live: Ut,
  name: Kt,
  meta: Qt,
  count: Jt,
  stage: Zt,
  row: jt,
  layer: te,
  divider: ee,
  grid: se,
  tick: ne,
  dur: re,
  band: oe,
  elbow: ae,
  bar: ie,
  barOn: ce,
  barBad: de,
  slowChip: he,
  errorChip: le,
  errorDot: ue,
  head: fe,
  headCap: pe,
  rowLabel: me,
  rowDot: ge,
  rowName: we,
  edge: _e,
  edgeOn: ve,
  packet: be,
  node: ye,
  disc: xe,
  discOn: Me,
  core: $e,
  markInk: ke,
  markNode: Ne,
  nodeLabel: qe,
  nodeBad: Ee,
  nodeBadRing: Oe,
  hit: Ie,
  tag: Se,
  figcaption: Ae
}, Le = (s) => /^\s*[Mm][\d\s.,-]/.test(s) && !/[/:]/.test(s);
function Ce({ node: s, box: n }) {
  const o = n.r + 1, { icon: e, color: i } = s;
  return typeof e == "string" && Le(e) ? /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)}) scale(${(o / 24).toFixed(4)}) translate(-12 -12)`, children: /* @__PURE__ */ v("path", { className: w.markInk, d: e, style: i ? { fill: i } : void 0 }) }) : /* @__PURE__ */ v("g", { transform: `translate(${n.cx.toFixed(2)} ${n.cy.toFixed(2)})`, children: typeof e == "string" ? /* @__PURE__ */ v("image", { href: e, x: -o / 2, y: -o / 2, width: o, height: o }) : e != null ? /* @__PURE__ */ v("foreignObject", { x: -o / 2, y: -o / 2, width: o, height: o, children: /* @__PURE__ */ v("div", { className: w.markNode, style: i ? { color: i } : void 0, children: e }) }) : /* @__PURE__ */ v("circle", { className: w.core, r: 3 }) });
}
function Re(s, n) {
  if (!n) return null;
  const o = n.kind === "row" ? s.rows[n.index].service : n.index, e = new Set(n.kind === "row" ? [n.index] : s.nodes[o].rows), i = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  for (let p = o; p >= 0 && !h.has(p); p = s.nodes[p].parent)
    h.add(p), s.nodes[p].inbound >= 0 && i.add(s.nodes[p].inbound);
  return { node: o, rows: e, edges: i };
}
function Fe({
  spans: s = Ht,
  services: n = Yt,
  title: o,
  labels: e,
  speed: i = 1,
  paused: h = !1,
  accent: p,
  hideMap: c = !1,
  label: m,
  caption: b,
  className: M,
  style: E
}) {
  const l = nt(() => Tt(s, n, o, e, c), [s, n, o, e, c]), y = nt(() => It(l), [l]), d = Z(null), [O, $] = ct(0), g = nt(() => O > 0 ? Et(l, O, c) : null, [l, O, c]), N = Dt(), [D, P] = ct(null), C = Re(l, D), q = Z(At()).current, F = Z(null);
  F.current ??= new Bt(q);
  const S = F.current;
  rt(() => {
    const t = d.current;
    if (!t) return;
    const a = () => $(t.getBoundingClientRect().width);
    a();
    const u = new ResizeObserver(a);
    return u.observe(t), () => u.disconnect();
  }, []), rt(() => {
    S.setScene(g ? { model: l, layout: g, cue: y } : null);
  }, [S, l, g, y]), rt(() => {
    S.setReduced(N);
  }, [S, N]);
  const X = h ? 0 : Math.max(0, i) * (D ? 0.5 : 1), W = Z(!0);
  dt(() => {
    S.setTarget(X, W.current), W.current = !1;
  }, [S, X]), dt(() => {
    const t = d.current;
    if (!t) return;
    const a = new IntersectionObserver(([k]) => S.setVisible(k.isIntersecting));
    a.observe(t);
    const u = () => S.kick();
    return document.addEventListener("visibilitychange", u), () => {
      a.disconnect(), document.removeEventListener("visibilitychange", u), S.setVisible(!1), S.stop();
    };
  }, [S]);
  const Y = (t) => (a) => {
    a.pointerType === "mouse" && P(t);
  }, r = () => P(null), _ = p ? { ...E, "--ot-accent": p } : E, x = (t) => t ? "true" : void 0;
  return /* @__PURE__ */ I(
    "figure",
    {
      ref: d,
      className: [w.root, M].filter(Boolean).join(" "),
      style: _,
      "data-ready": g ? "true" : void 0,
      "data-layout": g?.kind,
      children: [
        /* @__PURE__ */ I("div", { className: w.frame, role: "img", "aria-label": m ?? l.ariaLabel, children: [
          /* @__PURE__ */ I("div", { className: w.header, "aria-hidden": "true", children: [
            /* @__PURE__ */ I("span", { className: w.title, children: [
              /* @__PURE__ */ v("span", { ref: (t) => {
                q.live = t;
              }, className: w.live }),
              /* @__PURE__ */ v("span", { className: w.name, children: l.title }),
              /* @__PURE__ */ I("span", { className: w.meta, children: [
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
              q.count = t;
            }, className: w.count })
          ] }),
          /* @__PURE__ */ I("div", { className: w.stage, "data-map": g?.map || !g && !c ? "true" : void 0, style: g ? { height: g.H } : void 0, children: [
            g && /* @__PURE__ */ I("svg", { className: w.layer, viewBox: `0 0 ${g.W} ${g.H}`, width: g.W, height: g.H, "aria-hidden": "true", children: [
              g.divider && /* @__PURE__ */ v("line", { className: w.divider, x1: g.divider[0], y1: g.divider[1], x2: g.divider[2], y2: g.divider[3] }),
              g.ticks.map((t) => /* @__PURE__ */ I("g", { children: [
                /* @__PURE__ */ v("line", { className: w.grid, x1: t.x.toFixed(2), y1: g.gridY[0], x2: t.x.toFixed(2), y2: g.gridY[1] }),
                /* @__PURE__ */ v("text", { className: w.tick, x: t.x.toFixed(2), y: 20, textAnchor: t.anchor, dominantBaseline: "middle", children: t.label })
              ] }, t.label)),
              g.rows.map((t, a) => /* @__PURE__ */ v(
                "rect",
                {
                  className: w.band,
                  x: t.band.x,
                  y: t.band.y,
                  width: t.band.w,
                  height: t.band.h,
                  rx: 9,
                  "data-on": x(C?.rows.has(a))
                },
                a
              )),
              g.rows.map((t, a) => {
                const u = l.rows[a], k = { x: t.barX.toFixed(2), y: t.barY, height: 10, rx: 3 };
                return /* @__PURE__ */ I("g", { ref: (A) => {
                  q.groups[a] = A;
                }, children: [
                  t.elbow && /* @__PURE__ */ v("path", { className: w.elbow, d: t.elbow }),
                  /* @__PURE__ */ v("rect", { className: w.bar, ...k, ref: (A) => {
                    q.bars[a] = A;
                  } }),
                  /* @__PURE__ */ v("rect", { className: w.barOn, ...k, ref: (A) => {
                    q.ons[a] = A;
                  } }),
                  u.error && /* @__PURE__ */ v("rect", { className: w.barBad, ...k, ref: (A) => {
                    q.bads[a] = A;
                  } }),
                  !t.chip && /* @__PURE__ */ I(
                    "text",
                    {
                      ref: (A) => {
                        q.durs[a] = A;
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
                  t.chip && /* @__PURE__ */ I(
                    "g",
                    {
                      ref: (A) => {
                        q.chips[a] = A;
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
              /* @__PURE__ */ I("g", { ref: (t) => {
                q.head = t;
              }, children: [
                /* @__PURE__ */ v("line", { className: w.head, x1: 0, y1: g.headY[0], x2: 0, y2: g.headY[1] }),
                /* @__PURE__ */ v("circle", { className: w.headCap, cx: 0, cy: g.headY[0], r: 3 })
              ] }),
              g.map && /* @__PURE__ */ I(_t, { children: [
                g.edges.map((t, a) => /* @__PURE__ */ I("g", { children: [
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    q.edges[a] = u;
                  }, className: w.edge, d: t.d, "data-on": x(C?.edges.has(a)) }),
                  /* @__PURE__ */ v("path", { ref: (u) => {
                    q.draws[a] = u;
                  }, className: w.edgeOn, d: t.d, pathLength: 1 })
                ] }, a)),
                g.edges.map((t, a) => /* @__PURE__ */ v("circle", { ref: (u) => {
                  q.packets[a] = u;
                }, className: w.packet, r: 3.5 }, a)),
                g.nodes.map((t, a) => {
                  const u = l.nodes[a];
                  return /* @__PURE__ */ I("g", { children: [
                    /* @__PURE__ */ I("g", { ref: (k) => {
                      q.nodes[a] = k;
                    }, className: w.node, "data-on": x(C?.node === a), children: [
                      /* @__PURE__ */ v("circle", { className: w.disc, cx: t.cx, cy: t.cy, r: t.r }),
                      /* @__PURE__ */ v("g", { ref: (k) => {
                        q.discs[a] = k;
                      }, children: /* @__PURE__ */ v("circle", { className: w.discOn, cx: t.cx, cy: t.cy, r: t.r }) }),
                      /* @__PURE__ */ v(Ce, { node: u, box: t }),
                      /* @__PURE__ */ v("text", { className: w.nodeLabel, x: t.cx, y: t.labelY, textAnchor: "middle", dominantBaseline: "middle", children: u.label })
                    ] }),
                    /* @__PURE__ */ I("g", { ref: (k) => {
                      q.badges[a] = k;
                    }, className: w.nodeBad, children: [
                      /* @__PURE__ */ v("circle", { r: 5, className: w.nodeBadRing }),
                      /* @__PURE__ */ v("circle", { r: 3.25 })
                    ] })
                  ] }, a);
                })
              ] })
            ] }),
            g?.rows.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                ref: (u) => {
                  q.rows[a] = u;
                },
                className: w.row,
                "data-on": x(C?.rows.has(a)),
                style: { top: t.top, left: t.left, width: t.width, height: t.height },
                onPointerEnter: Y({ kind: "row", index: a }),
                onPointerLeave: r,
                children: /* @__PURE__ */ I("span", { className: w.rowLabel, style: { maxWidth: t.labelMax }, children: [
                  /* @__PURE__ */ v("span", { className: w.rowDot }),
                  /* @__PURE__ */ v("span", { className: w.rowName, children: l.rows[a].span.name })
                ] })
              },
              a
            )),
            g?.map && g.nodes.map((t, a) => /* @__PURE__ */ v(
              "div",
              {
                className: w.hit,
                "data-align": t.hit.align ?? void 0,
                "data-on": x(C?.node === a),
                style: { left: t.hit.left, top: t.hit.top, width: t.hit.size, height: t.hit.size },
                onPointerEnter: Y({ kind: "node", index: a }),
                onPointerLeave: r,
                children: /* @__PURE__ */ v("span", { className: w.tag, "aria-hidden": "true", children: l.nodes[a].tag })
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
  Fe as ObservabilityTrace,
  Yt as SAMPLE_SERVICES,
  Ht as SAMPLE_SPANS
};
