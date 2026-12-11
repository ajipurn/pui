import "./arming-switch.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as n } from "react/jsx-runtime";
import { useId as Yt, useState as E, useRef as $, useEffect as V, useLayoutEffect as Vt } from "react";
import { u as Ot } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
const z = -122, O = -58, N = 96, St = 1 / 240, ot = (h, e = 0, a = 1) => Math.min(a, Math.max(e, h)), A = (h) => Math.round(h * 100) / 100, u = (h) => Math.round(h * 1e3) / 1e3, U = (h) => h * Math.PI / 180;
class Xt {
  x = 0;
  v = 0;
  kick(e) {
    this.v += e;
  }
  step(e) {
    this.v += (-600 * this.x - 20 * this.v) * e, this.x += this.v * e;
  }
  get resting() {
    return Math.abs(this.x) < 2e-3 && Math.abs(this.v) < 0.02;
  }
}
class Zt {
  nodes = /* @__PURE__ */ new Map();
  cache = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  visible = !0;
  t = { open: !1, armed: !1, holding: !1, running: !1, result: "none", holdMs: 1200, hover: !1, reduced: !1 };
  cover = { a: 0, v: 0, drag: null, wobbleAt: -9 };
  lever = { a: z, v: 0, drag: null };
  lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  jolt = new Xt();
  glow = { amber: 0, green: 0, red: 0 };
  lens = { s: 1, v: 0 };
  ring = { p: 0, rate: 0, opacity: 0, green: 0, greenAt: -9 };
  spin = { a: 0, o: 0 };
  flickerAt = -9;
  completeAt = -9;
  failedAt = -9;
  time = 0;
  /** Called when the hold fills completely; and when a closing cover throws the switch to safe. */
  onComplete = () => {
  };
  onCoverThrow = () => {
  };
  attach(e) {
    this.nodes.clear(), this.cache.clear();
    for (const a of e.querySelectorAll("[data-n]")) this.nodes.set(a.dataset.n, a);
  }
  setVisible(e) {
    this.visible = e, e ? this.kick() : this.stop();
  }
  update(e) {
    const a = this.t;
    this.t = { ...a, ...e }, this.t.armed && !a.armed && (this.flickerAt = this.time), this.t.result === "failed" && a.result !== "failed" && (this.failedAt = this.time), this.t.result === "done" && a.result !== "done" && (this.ring.greenAt = this.time, this.jolt.kick(-9), this.burst("green", 2.05), this.sweep()), this.t.reduced && this.settle(), this.kick();
  }
  /** Reduced motion: every part jumps to its pose for the current targets. */
  settle() {
    const e = this.t;
    this.cover.a = this.cover.drag ?? (e.open ? N : 0), this.cover.v = 0, this.lever.a = this.lever.drag ?? (e.armed ? O : z), this.lever.v = 0, this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const a of ["amber", "green", "red"]) this.glow[a] = this.glowTarget(a);
    this.lens.s = e.holding ? 0.945 : 1, this.spin.o = e.running ? 1 : 0;
  }
  setLean(e, a) {
    this.t.reduced || (this.lean.tx = ot(e, -1, 1), this.lean.ty = ot(a, -1, 1), this.kick());
  }
  hop(e = 70) {
    this.t.reduced || (this.cover.v += e, this.kick());
  }
  burst(e, a) {
    const r = this.nodes.get(`burst-${e}`);
    !r || this.t.reduced || r.animate(
      [
        { opacity: 0.9, transform: "scale(1)" },
        { opacity: 0, transform: `scale(${a})` }
      ],
      { duration: 820, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }
  sweep() {
    const e = this.nodes.get("sweep");
    !e || this.t.reduced || e.animate(
      [
        { opacity: 0, transform: "translate3d(-40cqw, 0, 0)" },
        { opacity: 0.95, transform: "translate3d(20cqw, 0, 0)", offset: 0.45 },
        { opacity: 0, transform: "translate3d(110cqw, 0, 0)" }
      ],
      { duration: 1050, easing: "cubic-bezier(0.45, 0, 0.55, 1)" }
    );
  }
  kick() {
    this.raf || !this.visible || (this.last = 0, this.raf = requestAnimationFrame(this.tick));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  tick = (e) => {
    const a = this.last ? Math.min(0.064, (e - this.last) / 1e3) : 0;
    if (this.last = e, this.raf = 0, this.t.reduced) this.stepReduced(a);
    else for (let r = a; r > 1e-9; r -= St) this.step(Math.min(St, r));
    this.paint(), this.awake() && (this.raf = requestAnimationFrame(this.tick));
  };
  glowTarget(e) {
    const a = this.t;
    if (e === "amber")
      return a.running ? 0.85 + 0.15 * Math.cos(2 * Math.PI * (this.time - this.completeAt) / 0.63) : a.armed && a.result === "none" ? a.holding ? 1 : 0.9 : 0;
    if (e === "green") return a.result === "done" ? 1 : 0;
    if (a.result !== "failed") return 0;
    const r = this.time - this.failedAt;
    return r < 0.6 ? Math.floor(r / 0.15) % 2 === 0 ? 1 : 0.15 : 0.9;
  }
  stepReduced(e) {
    this.time += e;
    const a = this.t;
    a.holding ? this.ring.p = Math.min(1, this.ring.p + e * 1e3 / a.holdMs) : !a.running && a.result === "none" && (this.ring.p = 0), this.ring.opacity = a.holding || a.result === "done" ? 1 : 0, this.ring.p >= 1 && a.holding && (this.ring.p = 1, this.onComplete());
    for (const r of ["amber", "green", "red"]) this.glow[r] = this.glowTarget(r);
    this.spin.o = a.running ? 1 : 0;
  }
  step(e) {
    this.time += e;
    const a = this.t, r = this.cover;
    if (r.drag === null) {
      const d = a.hover && !a.open ? 3 : 0, [p, M, g] = a.open ? [65.6, 124, 5.34] : d ? [120, d, 14] : [34.8, -28.9, 2.78];
      r.v += (p * (M - r.a) - g * r.v) * e, r.a += r.v * e, r.a > N && (r.v > 40 && this.landCover(0.226, -6), r.a = N, r.v = r.v > 0 ? -r.v * 0.13 : r.v), r.a < 0 && (r.v < -40 && this.landCover(0.4, 17.5), r.a = 0, r.v = r.v < 0 ? -r.v * 0.12 : r.v), a.open && Math.abs(r.a - N) < 0.05 && Math.abs(r.v) < 2 && (r.a = N, r.v = 0), !a.open && Math.abs(r.a - d) < 0.02 && Math.abs(r.v) < 2 && (r.a = d, r.v = 0);
    } else r.a = r.drag;
    !a.open && a.armed && r.a < 12 && r.drag === null && this.onCoverThrow();
    const l = this.lever;
    if (l.drag === null) {
      const d = a.armed ? O : z, p = Math.sign(d - l.a);
      p !== 0 ? (Math.abs(l.v) < 700 && (l.v = 700 * p), l.v += 15e3 * p * e, l.a += l.v * e, (p > 0 && l.a >= d || p < 0 && l.a <= d) && (l.a = d, l.v = 0, this.jolt.kick(a.armed ? -15 : 8))) : l.v = 0;
    } else l.a = l.drag;
    const c = this.lean;
    c.vx += (30 * (c.tx - c.x) - 5.75 * c.vx) * e, c.vy += (30 * (c.ty - c.y) - 5.75 * c.vy) * e, c.x += c.vx * e, c.y += c.vy * e, this.jolt.step(e);
    const o = this.ring;
    if (a.holding)
      o.rate += (1e3 / a.holdMs - o.rate) * Math.min(1, e / 0.06), o.p = Math.min(1, o.p + o.rate * e), o.opacity += (1 - o.opacity) * Math.min(1, e / 0.03), o.p >= 1 && this.complete();
    else if (o.rate = 0, !a.running && a.result !== "done")
      o.p = Math.max(0, o.p - 2e3 / a.holdMs * e), o.p === 0 && (o.opacity += (0 - o.opacity) * Math.min(1, e / 0.11));
    else if (a.result === "done") {
      const d = this.time - o.greenAt;
      o.p = 1, o.opacity = d < 0.5 ? o.opacity + (1 - o.opacity) * Math.min(1, e / 0.1) : Math.max(0, 1 - (d - 0.5) / 0.6);
    } else o.opacity += (0 - o.opacity) * Math.min(1, e / 0.11);
    for (const d of ["amber", "green", "red"]) {
      let p = this.glowTarget(d);
      if (d === "amber" && a.armed && !a.running && a.result === "none") {
        const g = this.time - this.flickerAt;
        g < 0.35 && (p = Jt(g));
      }
      const M = d === "amber" && p < this.glow.amber && a.result !== "none" ? 0.072 : 0.06;
      this.glow[d] += (p - this.glow[d]) * Math.min(1, e / M);
    }
    this.lens.v += (930 * ((a.holding ? 0.945 : 1) - this.lens.s) - 29.5 * this.lens.v) * e, this.lens.s += this.lens.v * e, this.spin.o += ((a.running ? 1 : 0) - this.spin.o) * Math.min(1, e / 0.1), this.spin.o > 1e-3 && (this.spin.a = (this.spin.a + 420 * e) % 360);
  }
  wobbleAmp = 0;
  landCover(e, a) {
    this.cover.wobbleAt = this.time, this.wobbleAmp = e, this.jolt.kick(a);
  }
  complete() {
    this.completeAt > this.time - 0.2 || (this.completeAt = this.time, this.ring.p = 1, this.burst("accent", 1.7), this.jolt.kick(-9), this.lens.v += 1.2, this.onComplete());
  }
  awake() {
    const e = this.t;
    if (e.reduced) return e.holding;
    const a = this.cover, r = this.lever, l = a.drag === null && a.v === 0 && a.a === (e.open ? N : e.hover ? 3 : 0) && this.time - a.wobbleAt > 1.5, c = r.drag === null && r.a === (e.armed ? O : z), o = Math.abs(this.lean.x - this.lean.tx) < 1e-3 && Math.abs(this.lean.y - this.lean.ty) < 1e-3 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01, d = ["amber", "green", "red"].every((g) => Math.abs(this.glow[g] - this.glowTarget(g)) < 2e-3) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7, p = !e.holding && !e.running && (this.ring.opacity < 2e-3 || e.result === "done") && (e.result !== "done" || this.time - this.ring.greenAt > 1.2), M = Math.abs(this.lens.s - (e.holding ? 0.945 : 1)) < 5e-4 && Math.abs(this.lens.v) < 5e-3;
    return !(l && c && o && d && p && M && this.jolt.resting && !e.running);
  }
  /* ---------- Paint ---------- */
  set(e, a, r) {
    const l = `${e}.${a}`;
    if (this.cache.get(l) === r) return;
    this.cache.set(l, r);
    const c = this.nodes.get(e);
    c && (a === "transform" || a === "opacity" || a.startsWith("--") ? c.style.setProperty(a, r) : c.setAttribute(a, r));
  }
  paint() {
    const { lean: e, cover: a, lever: r, glow: l, ring: c, t: o } = this, d = e.x, p = e.y, M = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${u(-M * 0.045)}cqw, 0px) rotateX(${u(6 + 3 * p + M)}deg) rotateY(${u(-6 + 3 * d)}deg)`), this.set("plate", "--as-lx", d.toFixed(3)), this.set("plate", "--as-ly", p.toFixed(3)), this.set("streaks", "transform", `translate3d(${A(-11 * d)}cqw, 0px, 0px)`), this.set("glow", "transform", `translate3d(${A(-6 * d)}cqw, ${A(4 * p)}cqw, 0px)`);
    const g = a.a, S = this.time - a.wobbleAt, X = S < 1.5 ? this.wobbleAmp * Math.exp(-S / 0.195) * Math.sin(2 * Math.PI * S / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${u(g)}deg) rotateZ(${u(X)}deg)`);
    const F = Math.cos(U(g)), D = Math.sin(U(g)), ct = 1.428 + 1.452 * F + 3.642 * D, lt = 13.69 + 2.51 * F - 7.94 * D;
    this.set("coverShadow", "transform", `translate3d(${A(ct)}cqw, ${A(lt)}cqw, 0px) scaleY(${(1.015 * F + 0.3 * D).toFixed(4)})`), this.set("coverShadow", "opacity", u(1.034 - 0.228 * F - 0.564 * D).toString()), this.set("coverContact", "opacity", u(ot(1 - g / 8.8)).toString()), this.set("graze", "opacity", u(0.85 * Math.sin(U(Math.min(90, g * 1.2)))).toString());
    const dt = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(g, 64) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${A(-56 + 128 * g / N + 12 * p)}%, 0px)`), this.set("glare", "opacity", u(0.42 + 0.58 * dt).toString());
    const j = r.a, H = j + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${u(j)}deg)`), this.set("ball", "transform", `rotateX(${u(-j)}deg)`), this.set("band", "transform", `translate3d(0px, ${A(-17 + 34 * (j - z) / (O - z))}%, 0px)`), this.set("ballSpec", "transform", `translate3d(${u(-0.5 * d)}cqw, ${u(-0.3 * (H / 32) - 0.5 * p)}cqw, 0px)`);
    const Z = 0.272 * Math.cos(U(H)), K = -1.356 * Math.sin(U(H)) + 0.458 * Math.cos(U(H));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${A(Math.atan2(K, Z) * 180 / Math.PI)}deg) scaleX(${Math.hypot(Z, K).toFixed(4)})`);
    for (const C of ["amber", "green", "red"]) {
      const x = l[C];
      this.set(`lit-${C}`, "opacity", u(x).toString()), this.set(`bloom-${C}`, "opacity", u(0.95 * x).toString()), this.set(`spill-${C}`, "opacity", u(0.75 * x).toString());
    }
    const J = Math.max(l.amber, l.green, l.red), G = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${u(0.84 + 0.24 * J + (o.holding ? 0.09 * c.p : 0) + G)})`), this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`), this.set("ringFill", "stroke-dashoffset", (1 - c.p).toFixed(4)), this.set("ringFill", "opacity", u(c.opacity).toString()), this.set("head", "transform", `rotate(${A(360 * c.p)}deg)`), this.set("head", "opacity", u(o.holding ? ot(c.p * 30) * c.opacity : 0).toString()), this.set("spin", "transform", `rotate(${A(this.spin.a)}deg)`), this.set("spin", "opacity", u(this.spin.o).toString());
  }
}
function Jt(h) {
  const e = [
    [0, 0],
    [0.05, 0.31],
    [0.085, 0.27],
    [0.15, 0.67],
    [0.2, 0.585],
    [0.35, 0.9]
  ];
  for (let a = 1; a < e.length; a++) {
    const [r, l] = e[a], [c, o] = e[a - 1];
    if (h <= r) return o + (l - o) * (h - c) / (r - c);
  }
  return 0.9;
}
const Gt = "_root_43yge_5", Qt = "_card_43yge_72", te = "_header_43yge_83", ee = "_titles_43yge_92", se = "_title_43yge_92", ae = "_description_43yge_108", ne = "_status_43yge_116", re = "_statusIcons_43yge_131", ie = "_statusLabels_43yge_132", oe = "_statusIcon_43yge_131", ce = "_spin_43yge_616", le = "_statusLabel_43yge_132", de = "_stageWrap_43yge_180", he = "_stageBox_43yge_188", pe = "_stage_43yge_180", ge = "_rig_43yge_204", ue = "_plate_43yge_211", me = "_brush_43yge_234", fe = "_drift_43yge_244", _e = "_streaks_43yge_250", ve = "_streak_43yge_250", ye = "_streakFaint_43yge_265", be = "_glow_43yge_275", we = "_spill_43yge_285", ke = "_base_43yge_309", Me = "_barrelShadow_43yge_320", Ne = "_ear_43yge_331", xe = "_caustic_43yge_353", Ae = "_coverShadow_43yge_359", $e = "_coverContact_43yge_374", Se = "_leverShadow_43yge_385", Ce = "_engrave_43yge_399", Le = "_tick_43yge_417", Te = "_led_43yge_461", De = "_screw_43yge_521", Ie = "_lamp_43yge_567", Pe = "_ring_43yge_575", Fe = "_ringTrack_43yge_583", He = "_ringTrackHi_43yge_589", qe = "_ringFill_43yge_596", Re = "_head_43yge_83", Ee = "_headDot_43yge_610", ze = "_spinArc_43yge_621", je = "_bezel_43yge_628", Be = "_lens_43yge_648", Ue = "_litWrap_43yge_661", Ke = "_lit_43yge_661", We = "_facets_43yge_690", Ye = "_gloss_43yge_698", Ve = "_blooms_43yge_709", Oe = "_bloom_43yge_709", Xe = "_burst_43yge_743", Ze = "_sweep_43yge_779", Je = "_assembly_43yge_791", Ge = "_washer_43yge_798", Qe = "_nut_43yge_810", ts = "_bushing_43yge_821", es = "_lever_43yge_385", ss = "_shaft_43yge_844", as = "_band_43yge_852", ns = "_ball_43yge_863", rs = "_ballSpec_43yge_877", is = "_barrel_43yge_320", os = "_cover_43yge_359", cs = "_wall_43yge_910", ls = "_lid_43yge_954", ds = "_graze_43yge_976", hs = "_glare_43yge_983", ps = "_tab_43yge_995", gs = "_hits_43yge_1007", us = "_coverHit_43yge_1014", ms = "_leverHit_43yge_1025", fs = "_lampHit_43yge_1036", _s = "_hit_43yge_1007", vs = "_footer_43yge_1110", ys = "_hint_43yge_1116", bs = "_hintLine_43yge_1124", ws = "_sr_43yge_1142", s = {
  root: Gt,
  card: Qt,
  header: te,
  titles: ee,
  title: se,
  description: ae,
  status: ne,
  statusIcons: re,
  statusLabels: ie,
  statusIcon: oe,
  spin: ce,
  statusLabel: le,
  stageWrap: de,
  stageBox: he,
  stage: pe,
  rig: ge,
  plate: ue,
  brush: me,
  drift: fe,
  streaks: _e,
  streak: ve,
  streakFaint: ye,
  glow: be,
  spill: we,
  base: ke,
  barrelShadow: Me,
  ear: Ne,
  caustic: xe,
  coverShadow: Ae,
  coverContact: $e,
  leverShadow: Se,
  engrave: Ce,
  tick: Le,
  led: Te,
  screw: De,
  lamp: Ie,
  ring: Pe,
  ringTrack: Fe,
  ringTrackHi: He,
  ringFill: qe,
  head: Re,
  headDot: Ee,
  spinArc: ze,
  bezel: je,
  lens: Be,
  litWrap: Ue,
  lit: Ke,
  facets: We,
  gloss: Ye,
  blooms: Ve,
  bloom: Oe,
  burst: Xe,
  sweep: Ze,
  assembly: Je,
  washer: Ge,
  nut: Qe,
  bushing: ts,
  lever: es,
  shaft: ss,
  band: as,
  ball: ns,
  ballSpec: rs,
  barrel: is,
  cover: os,
  wall: cs,
  lid: ls,
  graze: ds,
  glare: hs,
  tab: ps,
  hits: gs,
  coverHit: us,
  leverHit: ms,
  lampHit: fs,
  hit: _s,
  footer: vs,
  hint: ys,
  hintLine: bs,
  sr: ws
}, _t = ["safe", "open", "armed", "running", "done", "failed"], ks = {
  safe: "Safe",
  open: "Cover open",
  armed: "Armed",
  running: "Deploying",
  done: "Deployed",
  failed: "Failed"
}, Ms = {
  safe: "Lift the safety cover to begin.",
  open: "Throw the switch up to arm it.",
  armed: "Press and hold the lamp to deploy.",
  running: "Deploying. This can take a moment.",
  done: "Deployed. Lift the cover to run it again.",
  failed: "The deploy did not finish. Hold the lamp to retry."
}, Ns = {
  safe: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  open: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  armed: '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
  running: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  done: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  failed: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
}, xs = [
  { left: 5, top: 5, r: 14 },
  { left: 95, top: 5, r: 71 },
  { left: 5, top: 57, r: 43 },
  { left: 95, top: 57, r: 104 }
], As = "Lift the safety cover first.", vt = "This switch is locked.";
function yt(h, e) {
  const a = $(h), r = $(e);
  r.current = e, V(() => {
    Object.is(a.current, h) || (a.current = h, r.current(h));
  }, [h]);
}
function Ts({
  title: h = "Deploy to production",
  description: e = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel: a = "Arm",
  safeLabel: r = "Safe",
  holdLabel: l = "Hold to deploy",
  readyLabel: c = "Ready",
  statusLabels: o,
  hints: d,
  holdDuration: p = 1200,
  onConfirm: M,
  autoSafe: g = !0,
  disabled: S = !1,
  haptics: X = !0,
  accent: F,
  coverColor: D,
  onStatusChange: ct,
  onCoverChange: lt,
  onArmChange: dt,
  label: j,
  className: H,
  style: Z
}) {
  const K = { ...ks, ...o }, J = { ...Ms, ...d }, G = Math.min(6e3, Math.max(300, p)), C = `${Yt()}-hint`, x = Ot(), [w, ht] = E(!1), [I, Q] = E(!1), [pt, tt] = E(!1), [P, gt] = E(!1), [L, B] = E("none"), [q, bt] = E(null), [Ct, wt] = E(""), R = P ? "running" : L === "done" ? "done" : L === "failed" ? "failed" : I ? "armed" : w ? "open" : "safe", kt = $(null), ut = $(null), v = $(null);
  v.current ??= new Zt();
  const et = $(!1), m = $({ open: w, armed: I, running: P, result: L, disabled: S, onConfirm: M, autoSafe: g, haptics: X });
  m.current = { open: w, armed: I, running: P, result: L, disabled: S, onConfirm: M, autoSafe: g, haptics: X };
  const W = (t) => {
    m.current.haptics && et.current && navigator.vibrate?.(t);
  }, st = (t) => {
    bt({ text: t, key: Date.now() }), wt(t), v.current.hop(m.current.disabled ? 120 : 90), W(12);
  }, mt = (t) => {
    const i = m.current;
    if (i.disabled) return st(vt);
    i.running || t === i.open || (ht(t), t && i.result !== "none" && B("none"), !t && i.result === "failed" && B("none"), !t && x && Q(!1));
  }, ft = (t) => {
    const i = m.current;
    if (i.disabled) return st(vt);
    if (!(i.running || t === i.armed)) {
      if (!i.open) return st(As);
      Q(t), !t && i.result === "failed" && B("none"), W(10);
    }
  }, Mt = () => {
    const t = m.current;
    if (t.disabled) return st(vt);
    !t.armed || t.running || t.result === "done" || (t.result === "failed" && B("none"), tt(!0));
  }, Lt = () => {
    m.current.running || (tt(!1), ht(!1), (x || !m.current.open) && Q(!1));
  };
  V(() => {
    const t = v.current;
    t.onCoverThrow = () => {
      m.current.armed && Q(!1);
    }, t.onComplete = () => {
      tt(!1), W(18);
      const i = () => {
        gt(!1), B("done"), W(24);
      }, f = () => {
        gt(!1), B("failed"), W(40);
      };
      let y;
      try {
        y = m.current.onConfirm?.();
      } catch {
        return f();
      }
      y && typeof y.then == "function" ? (gt(!0), y.then((b) => b === !1 ? f() : i(), f)) : y === !1 ? f() : i();
    };
  }), V(() => {
    if (L !== "done" || !g || !w) return;
    const t = setTimeout(() => ht(!1), x ? 1500 : 1180);
    return () => clearTimeout(t);
  }, [L, g, w, x]), V(() => {
    if (!q) return;
    const t = setTimeout(() => bt(null), 1800);
    return () => clearTimeout(t);
  }, [q]), yt(R, (t) => {
    wt(`${K[t]}. ${J[t]}`), ct?.(t);
  }), yt(w, (t) => lt?.(t)), yt(I, (t) => dt?.(t)), Vt(() => {
    v.current.update({ open: w, armed: I, holding: pt, running: P, result: L, holdMs: G, reduced: x });
  }, [w, I, pt, P, L, G, x]), V(() => {
    const t = v.current, i = kt.current;
    t.attach(i), t.paint();
    let f = !1;
    const y = new IntersectionObserver(([k]) => {
      t.setVisible(k.isIntersecting && document.visibilityState === "visible"), k.isIntersecting && !f && (f = !0, t.hop(60));
    });
    y.observe(i);
    const b = () => t.setVisible(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", b), () => {
      y.disconnect(), document.removeEventListener("visibilitychange", b), t.stop();
    };
  }, []);
  const Tt = (t) => {
    const i = ut.current.getBoundingClientRect();
    v.current.setLean((t.clientX - i.left - i.width / 2) / (i.width / 2), -(t.clientY - i.top - i.height / 2) / (i.height / 2));
  }, at = $(null), Y = $(null), T = $(!1), Nt = () => (ut.current?.getBoundingClientRect().width ?? 456) / 100, Dt = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || m.current.disabled || m.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), at.current = { id: t.pointerId, y0: t.clientY, a0: v.current.cover.a, moved: !1 }, T.current = !1);
  }, It = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const f = 40 * Nt(), y = f * Math.cos(i.a0 * Math.PI / 180), b = Math.max(-1, Math.min(1, (y + t.clientY - i.y0) / f));
    let k = Math.acos(b) * 180 / Math.PI;
    k > N && (k = N + (k - N) * 0.35);
    const it = v.current;
    it.cover.drag = k, it.cover.v = (k - it.cover.a) / 0.016 * 0.5, it.kick();
  }, xt = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId) return;
    at.current = null;
    const f = v.current;
    if (i.moved) {
      T.current = !0;
      const y = f.cover.drag ?? f.cover.a;
      f.cover.drag = null;
      const b = y > N / 2 || f.cover.v > 300 ? !(f.cover.v < -300) : !1;
      b !== m.current.open && mt(b), f.kick();
    }
  }, Pt = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    mt(!m.current.open);
  }, Ft = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || !m.current.open || m.current.disabled || m.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), Y.current = { id: t.pointerId, y0: t.clientY, a0: v.current.lever.a, moved: !1 }, T.current = !1);
  }, Ht = (t) => {
    const i = Y.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const f = 13.5 * Nt(), y = Math.max(z, Math.min(O, i.a0 - (t.clientY - i.y0) / f * (180 / Math.PI))), b = v.current, k = m.current.armed;
    if (k && y < -90 || !k && y > -90) {
      b.lever.drag = null, Y.current = null, T.current = !0, ft(!k);
      return;
    }
    b.lever.drag = y, b.kick();
  }, At = (t) => {
    const i = Y.current;
    !i || i.id !== t.pointerId || (Y.current = null, i.moved && (T.current = !0, v.current.lever.drag = null, v.current.kick()));
  }, qt = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    ft(!m.current.armed);
  }, Rt = (t) => {
    et.current ||= t.pointerType === "touch", t.button === 0 && (t.currentTarget.setPointerCapture(t.pointerId), Mt());
  }, nt = () => tt(!1), Et = (t) => {
    (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), mt(t.key === "ArrowUp"));
  }, zt = (t) => {
    (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), ft(t.key === "ArrowUp"));
  }, jt = (t) => {
    t.key !== "Enter" && t.key !== " " || (t.preventDefault(), t.repeat || Mt());
  }, Bt = (t) => {
    (t.key === "Enter" || t.key === " ") && nt();
  }, Ut = (t) => {
    t.key === "Escape" && Lt();
  }, rt = {};
  F && (rt["--as-ring"] = F), D && (rt["--as-cover"] = D, rt["--as-cover-shadow"] = `color-mix(in oklab, ${D} 60%, black)`);
  const $t = q ? null : R, Kt = S || !w || P, Wt = S || !I || P || L === "done";
  return /* @__PURE__ */ _(
    "div",
    {
      ref: kt,
      role: "group",
      "aria-label": j ?? h,
      className: H ? `${s.root} ${H}` : s.root,
      "data-status": R,
      "data-open": w ? "" : void 0,
      "data-holding": pt ? "" : void 0,
      style: { ...rt, ...Z },
      onKeyDown: Ut,
      children: [
        /* @__PURE__ */ _("div", { className: s.card, children: [
          /* @__PURE__ */ _("header", { className: s.header, children: [
            /* @__PURE__ */ _("div", { className: s.titles, children: [
              /* @__PURE__ */ n("h3", { className: s.title, children: h }),
              e ? /* @__PURE__ */ n("p", { className: s.description, children: e }) : null
            ] }),
            /* @__PURE__ */ _("span", { className: s.status, "data-status": R, children: [
              /* @__PURE__ */ n("span", { className: s.statusIcons, "aria-hidden": "true", children: _t.map((t) => /* @__PURE__ */ n("span", { className: s.statusIcon, "data-key": t, "data-active": t === R ? "" : void 0, children: /* @__PURE__ */ n(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.75",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  dangerouslySetInnerHTML: { __html: Ns[t] }
                }
              ) }, t)) }),
              /* @__PURE__ */ n("span", { className: s.statusLabels, children: _t.map((t) => /* @__PURE__ */ n("span", { className: s.statusLabel, "data-active": t === R ? "" : void 0, "aria-hidden": t === R ? void 0 : "true", children: K[t] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: s.stageWrap, children: /* @__PURE__ */ n(
            "div",
            {
              ref: ut,
              "data-n": "stageBox",
              className: s.stageBox,
              onPointerMove: Tt,
              onPointerLeave: () => v.current.setLean(0, 0),
              children: /* @__PURE__ */ n("div", { className: s.stage, children: /* @__PURE__ */ _("div", { "data-n": "rig", className: s.rig, style: { transform: "translate3d(0cqw, 0cqw, 0px) rotateX(6deg) rotateY(-6deg)" }, children: [
                /* @__PURE__ */ _("div", { "data-n": "plate", className: s.plate, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: s.brush }),
                  /* @__PURE__ */ n("span", { className: s.drift, children: /* @__PURE__ */ _("span", { "data-n": "streaks", className: s.streaks, children: [
                    /* @__PURE__ */ n("span", { className: s.streak }),
                    /* @__PURE__ */ n("span", { className: s.streakFaint })
                  ] }) }),
                  /* @__PURE__ */ n("span", { "data-n": "glow", className: s.glow }),
                  ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `spill-${t}`, className: s.spill, "data-hue": t }, t)),
                  /* @__PURE__ */ n("span", { className: s.base }),
                  /* @__PURE__ */ n("span", { className: s.barrelShadow }),
                  /* @__PURE__ */ n("span", { className: s.ear, "data-side": "left" }),
                  /* @__PURE__ */ n("span", { className: s.ear, "data-side": "right" }),
                  /* @__PURE__ */ n("span", { className: s.caustic, children: /* @__PURE__ */ n("span", { "data-n": "coverShadow", className: s.coverShadow }) }),
                  /* @__PURE__ */ n("span", { "data-n": "coverContact", className: s.coverContact }),
                  /* @__PURE__ */ n("span", { "data-n": "leverShadow", className: s.leverShadow }),
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "arm", children: a }),
                  /* @__PURE__ */ n("span", { className: s.tick, "data-at": "arm" }),
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "safe", children: r }),
                  /* @__PURE__ */ n("span", { className: s.tick, "data-at": "safe" }),
                  /* @__PURE__ */ n("span", { className: s.led }),
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "ready", children: c }),
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "hold", children: l }),
                  xs.map((t) => /* @__PURE__ */ n("span", { className: s.screw, style: { left: `${t.left}cqw`, top: `${t.top}cqw`, "--r": `${t.r}deg` }, children: /* @__PURE__ */ n("i", {}) }, `${t.left}-${t.top}`)),
                  /* @__PURE__ */ _("span", { className: s.lamp, children: [
                    /* @__PURE__ */ _("svg", { className: s.ring, viewBox: "0 0 100 100", focusable: "false", children: [
                      /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", className: s.ringTrack }),
                      /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", className: s.ringTrackHi }),
                      /* @__PURE__ */ n(
                        "circle",
                        {
                          "data-n": "ringFill",
                          cx: "50",
                          cy: "50",
                          r: "46",
                          pathLength: 1,
                          strokeDasharray: "1 1",
                          strokeDashoffset: "1",
                          transform: "rotate(-90 50 50)",
                          className: s.ringFill,
                          style: { opacity: 0 }
                        }
                      ),
                      /* @__PURE__ */ n("g", { "data-n": "head", className: s.head, children: /* @__PURE__ */ n("circle", { cx: "50", cy: "4", r: "2.4", className: s.headDot }) }),
                      /* @__PURE__ */ n("g", { "data-n": "spin", className: s.spin, children: /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", pathLength: 1, strokeDasharray: ".22 .78", className: s.spinArc }) })
                    ] }),
                    /* @__PURE__ */ n("span", { className: s.bezel }),
                    /* @__PURE__ */ _("span", { "data-n": "lens", className: s.lens, children: [
                      /* @__PURE__ */ n("span", { className: s.litWrap, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `lit-${t}`, className: s.lit, "data-hue": t }, t)) }),
                      /* @__PURE__ */ n("span", { className: s.facets }),
                      /* @__PURE__ */ n("span", { className: s.gloss })
                    ] }),
                    /* @__PURE__ */ n("span", { "data-n": "blooms", className: s.blooms, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `bloom-${t}`, className: s.bloom, "data-hue": t }, t)) }),
                    ["accent", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `burst-${t}`, className: s.burst, "data-hue": t }, t))
                  ] }),
                  /* @__PURE__ */ n("span", { "data-n": "sweep", className: s.sweep })
                ] }),
                /* @__PURE__ */ _("div", { className: s.assembly, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: s.washer }),
                  /* @__PURE__ */ n("span", { className: s.nut }),
                  /* @__PURE__ */ n("span", { className: s.bushing }),
                  /* @__PURE__ */ _("span", { "data-n": "lever", className: s.lever, children: [
                    /* @__PURE__ */ n("span", { className: s.shaft, children: /* @__PURE__ */ n("span", { "data-n": "band", className: s.band }) }),
                    /* @__PURE__ */ n("span", { "data-n": "ball", className: s.ball, children: /* @__PURE__ */ n("span", { "data-n": "ballSpec", className: s.ballSpec }) })
                  ] }),
                  /* @__PURE__ */ n("span", { className: s.barrel }),
                  /* @__PURE__ */ _("span", { "data-n": "cover", className: s.cover, children: [
                    ["top", "left", "right", "bottom"].map((t) => /* @__PURE__ */ n("span", { className: s.wall, "data-side": t }, t)),
                    /* @__PURE__ */ _("span", { className: s.lid, children: [
                      /* @__PURE__ */ n("span", { "data-n": "graze", className: s.graze }),
                      /* @__PURE__ */ n("span", { "data-n": "glare", className: s.glare })
                    ] }),
                    /* @__PURE__ */ n("span", { className: s.tab })
                  ] })
                ] }),
                /* @__PURE__ */ _("div", { className: s.hits, children: [
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${s.hit} ${s.coverHit}`,
                      "aria-label": w ? "Close safety cover" : "Lift safety cover",
                      "aria-describedby": C,
                      "aria-disabled": S || P ? "true" : void 0,
                      "data-open": w ? "" : void 0,
                      onClick: Pt,
                      onKeyDown: Et,
                      onPointerDown: Dt,
                      onPointerMove: It,
                      onPointerUp: xt,
                      onPointerCancel: xt,
                      onPointerEnter: () => v.current.update({ hover: !0 }),
                      onPointerLeave: () => v.current.update({ hover: !1 })
                    }
                  ),
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      role: "switch",
                      "aria-checked": I,
                      className: `${s.hit} ${s.leverHit}`,
                      "aria-label": `${a} switch`,
                      "aria-describedby": C,
                      "aria-disabled": Kt ? "true" : void 0,
                      onClick: qt,
                      onKeyDown: zt,
                      onPointerDown: Ft,
                      onPointerMove: Ht,
                      onPointerUp: At,
                      onPointerCancel: At
                    }
                  ),
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${s.hit} ${s.lampHit}`,
                      "aria-label": l,
                      "aria-describedby": C,
                      "aria-disabled": Wt ? "true" : void 0,
                      onKeyDown: jt,
                      onKeyUp: Bt,
                      onBlur: nt,
                      onPointerDown: Rt,
                      onPointerUp: nt,
                      onPointerCancel: nt,
                      onContextMenu: (t) => t.preventDefault()
                    }
                  )
                ] })
              ] }) })
            }
          ) }),
          /* @__PURE__ */ n("footer", { className: s.footer, children: /* @__PURE__ */ _("p", { "data-n": "hint", id: C, className: s.hint, children: [
            _t.map((t) => /* @__PURE__ */ n("span", { className: s.hintLine, "data-active": t === $t ? "" : void 0, "aria-hidden": t === $t ? void 0 : "true", children: J[t] }, t)),
            /* @__PURE__ */ n("span", { className: s.hintLine, "data-notice": "", "data-active": q ? "" : void 0, "aria-hidden": q ? void 0 : "true", children: q?.text }, q?.key)
          ] }) })
        ] }),
        /* @__PURE__ */ n("p", { className: s.sr, role: "status", "aria-live": "polite", children: Ct })
      ]
    }
  );
}
export {
  Ts as ArmingSwitch
};
