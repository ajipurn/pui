import "./arming-switch.css";
import { jsxs as k, jsx as n } from "react/jsx-runtime";
import { useId as Yt, useState as F, useRef as $, useEffect as K, useLayoutEffect as Vt } from "react";
const z = -122, O = -58, N = 96, St = 1 / 240, ot = (h, e = 0, s = 1) => Math.min(s, Math.max(e, h)), A = (h) => Math.round(h * 100) / 100, m = (h) => Math.round(h * 1e3) / 1e3, U = (h) => h * Math.PI / 180;
class Ot {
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
class Xt {
  nodes = /* @__PURE__ */ new Map();
  cache = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  visible = !0;
  t = { open: !1, armed: !1, holding: !1, running: !1, result: "none", holdMs: 1200, hover: !1, reduced: !1 };
  cover = { a: 0, v: 0, drag: null, wobbleAt: -9 };
  lever = { a: z, v: 0, drag: null };
  lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  jolt = new Ot();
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
    for (const s of e.querySelectorAll("[data-n]")) this.nodes.set(s.dataset.n, s);
  }
  setVisible(e) {
    this.visible = e, e ? this.kick() : this.stop();
  }
  update(e) {
    const s = this.t;
    this.t = { ...s, ...e }, this.t.armed && !s.armed && (this.flickerAt = this.time), this.t.result === "failed" && s.result !== "failed" && (this.failedAt = this.time), this.t.result === "done" && s.result !== "done" && (this.ring.greenAt = this.time, this.jolt.kick(-9), this.burst("green", 2.05), this.sweep()), this.t.reduced && this.settle(), this.kick();
  }
  /** Reduced motion: every part jumps to its pose for the current targets. */
  settle() {
    const e = this.t;
    this.cover.a = this.cover.drag ?? (e.open ? N : 0), this.cover.v = 0, this.lever.a = this.lever.drag ?? (e.armed ? O : z), this.lever.v = 0, this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const s of ["amber", "green", "red"]) this.glow[s] = this.glowTarget(s);
    this.lens.s = e.holding ? 0.945 : 1, this.spin.o = e.running ? 1 : 0;
  }
  setLean(e, s) {
    this.t.reduced || (this.lean.tx = ot(e, -1, 1), this.lean.ty = ot(s, -1, 1), this.kick());
  }
  hop(e = 70) {
    this.t.reduced || (this.cover.v += e, this.kick());
  }
  burst(e, s) {
    const r = this.nodes.get(`burst-${e}`);
    !r || this.t.reduced || r.animate(
      [
        { opacity: 0.9, transform: "scale(1)" },
        { opacity: 0, transform: `scale(${s})` }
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
    const s = this.last ? Math.min(0.064, (e - this.last) / 1e3) : 0;
    if (this.last = e, this.raf = 0, this.t.reduced) this.stepReduced(s);
    else for (let r = s; r > 1e-9; r -= St) this.step(Math.min(St, r));
    this.paint(), this.awake() && (this.raf = requestAnimationFrame(this.tick));
  };
  glowTarget(e) {
    const s = this.t;
    if (e === "amber")
      return s.running ? 0.85 + 0.15 * Math.cos(2 * Math.PI * (this.time - this.completeAt) / 0.63) : s.armed && s.result === "none" ? s.holding ? 1 : 0.9 : 0;
    if (e === "green") return s.result === "done" ? 1 : 0;
    if (s.result !== "failed") return 0;
    const r = this.time - this.failedAt;
    return r < 0.6 ? Math.floor(r / 0.15) % 2 === 0 ? 1 : 0.15 : 0.9;
  }
  stepReduced(e) {
    this.time += e;
    const s = this.t;
    s.holding ? this.ring.p = Math.min(1, this.ring.p + e * 1e3 / s.holdMs) : !s.running && s.result === "none" && (this.ring.p = 0), this.ring.opacity = s.holding || s.result === "done" ? 1 : 0, this.ring.p >= 1 && s.holding && (this.ring.p = 1, this.onComplete());
    for (const r of ["amber", "green", "red"]) this.glow[r] = this.glowTarget(r);
    this.spin.o = s.running ? 1 : 0;
  }
  step(e) {
    this.time += e;
    const s = this.t, r = this.cover;
    if (r.drag === null) {
      const d = s.hover && !s.open ? 3 : 0, [u, M, p] = s.open ? [65.6, 124, 5.34] : d ? [120, d, 14] : [34.8, -28.9, 2.78];
      r.v += (u * (M - r.a) - p * r.v) * e, r.a += r.v * e, r.a > N && (r.v > 40 && this.landCover(0.226, -6), r.a = N, r.v = r.v > 0 ? -r.v * 0.13 : r.v), r.a < 0 && (r.v < -40 && this.landCover(0.4, 17.5), r.a = 0, r.v = r.v < 0 ? -r.v * 0.12 : r.v), s.open && Math.abs(r.a - N) < 0.05 && Math.abs(r.v) < 2 && (r.a = N, r.v = 0), !s.open && Math.abs(r.a - d) < 0.02 && Math.abs(r.v) < 2 && (r.a = d, r.v = 0);
    } else r.a = r.drag;
    !s.open && s.armed && r.a < 12 && r.drag === null && this.onCoverThrow();
    const l = this.lever;
    if (l.drag === null) {
      const d = s.armed ? O : z, u = Math.sign(d - l.a);
      u !== 0 ? (Math.abs(l.v) < 700 && (l.v = 700 * u), l.v += 15e3 * u * e, l.a += l.v * e, (u > 0 && l.a >= d || u < 0 && l.a <= d) && (l.a = d, l.v = 0, this.jolt.kick(s.armed ? -15 : 8))) : l.v = 0;
    } else l.a = l.drag;
    const c = this.lean;
    c.vx += (30 * (c.tx - c.x) - 5.75 * c.vx) * e, c.vy += (30 * (c.ty - c.y) - 5.75 * c.vy) * e, c.x += c.vx * e, c.y += c.vy * e, this.jolt.step(e);
    const o = this.ring;
    if (s.holding)
      o.rate += (1e3 / s.holdMs - o.rate) * Math.min(1, e / 0.06), o.p = Math.min(1, o.p + o.rate * e), o.opacity += (1 - o.opacity) * Math.min(1, e / 0.03), o.p >= 1 && this.complete();
    else if (o.rate = 0, !s.running && s.result !== "done")
      o.p = Math.max(0, o.p - 2e3 / s.holdMs * e), o.p === 0 && (o.opacity += (0 - o.opacity) * Math.min(1, e / 0.11));
    else if (s.result === "done") {
      const d = this.time - o.greenAt;
      o.p = 1, o.opacity = d < 0.5 ? o.opacity + (1 - o.opacity) * Math.min(1, e / 0.1) : Math.max(0, 1 - (d - 0.5) / 0.6);
    } else o.opacity += (0 - o.opacity) * Math.min(1, e / 0.11);
    for (const d of ["amber", "green", "red"]) {
      let u = this.glowTarget(d);
      if (d === "amber" && s.armed && !s.running && s.result === "none") {
        const p = this.time - this.flickerAt;
        p < 0.35 && (u = Zt(p));
      }
      const M = d === "amber" && u < this.glow.amber && s.result !== "none" ? 0.072 : 0.06;
      this.glow[d] += (u - this.glow[d]) * Math.min(1, e / M);
    }
    this.lens.v += (930 * ((s.holding ? 0.945 : 1) - this.lens.s) - 29.5 * this.lens.v) * e, this.lens.s += this.lens.v * e, this.spin.o += ((s.running ? 1 : 0) - this.spin.o) * Math.min(1, e / 0.1), this.spin.o > 1e-3 && (this.spin.a = (this.spin.a + 420 * e) % 360);
  }
  wobbleAmp = 0;
  landCover(e, s) {
    this.cover.wobbleAt = this.time, this.wobbleAmp = e, this.jolt.kick(s);
  }
  complete() {
    this.completeAt > this.time - 0.2 || (this.completeAt = this.time, this.ring.p = 1, this.burst("accent", 1.7), this.jolt.kick(-9), this.lens.v += 1.2, this.onComplete());
  }
  awake() {
    const e = this.t;
    if (e.reduced) return e.holding;
    const s = this.cover, r = this.lever, l = s.drag === null && s.v === 0 && s.a === (e.open ? N : e.hover ? 3 : 0) && this.time - s.wobbleAt > 1.5, c = r.drag === null && r.a === (e.armed ? O : z), o = Math.abs(this.lean.x - this.lean.tx) < 1e-3 && Math.abs(this.lean.y - this.lean.ty) < 1e-3 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01, d = ["amber", "green", "red"].every((p) => Math.abs(this.glow[p] - this.glowTarget(p)) < 2e-3) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7, u = !e.holding && !e.running && (this.ring.opacity < 2e-3 || e.result === "done") && (e.result !== "done" || this.time - this.ring.greenAt > 1.2), M = Math.abs(this.lens.s - (e.holding ? 0.945 : 1)) < 5e-4 && Math.abs(this.lens.v) < 5e-3;
    return !(l && c && o && d && u && M && this.jolt.resting && !e.running);
  }
  /* ---------- Paint ---------- */
  set(e, s, r) {
    const l = `${e}.${s}`;
    if (this.cache.get(l) === r) return;
    this.cache.set(l, r);
    const c = this.nodes.get(e);
    c && (s === "transform" || s === "opacity" || s.startsWith("--") ? c.style.setProperty(s, r) : c.setAttribute(s, r));
  }
  paint() {
    const { lean: e, cover: s, lever: r, glow: l, ring: c, t: o } = this, d = e.x, u = e.y, M = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${m(-M * 0.045)}cqw, 0px) rotateX(${m(6 + 3 * u + M)}deg) rotateY(${m(-6 + 3 * d)}deg)`), this.set("plate", "--as-lx", d.toFixed(3)), this.set("plate", "--as-ly", u.toFixed(3)), this.set("streaks", "transform", `translate3d(${A(-11 * d)}cqw, 0px, 0px)`), this.set("glow", "transform", `translate3d(${A(-6 * d)}cqw, ${A(4 * u)}cqw, 0px)`);
    const p = s.a, S = this.time - s.wobbleAt, X = S < 1.5 ? this.wobbleAmp * Math.exp(-S / 0.195) * Math.sin(2 * Math.PI * S / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${m(p)}deg) rotateZ(${m(X)}deg)`);
    const H = Math.cos(U(p)), D = Math.sin(U(p)), ct = 1.428 + 1.452 * H + 3.642 * D, lt = 13.69 + 2.51 * H - 7.94 * D;
    this.set("coverShadow", "transform", `translate3d(${A(ct)}cqw, ${A(lt)}cqw, 0px) scaleY(${(1.015 * H + 0.3 * D).toFixed(4)})`), this.set("coverShadow", "opacity", m(1.034 - 0.228 * H - 0.564 * D).toString()), this.set("coverContact", "opacity", m(ot(1 - p / 8.8)).toString()), this.set("graze", "opacity", m(0.85 * Math.sin(U(Math.min(90, p * 1.2)))).toString());
    const dt = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(p, 64) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${A(-56 + 128 * p / N + 12 * u)}%, 0px)`), this.set("glare", "opacity", m(0.42 + 0.58 * dt).toString());
    const j = r.a, q = j + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${m(j)}deg)`), this.set("ball", "transform", `rotateX(${m(-j)}deg)`), this.set("band", "transform", `translate3d(0px, ${A(-17 + 34 * (j - z) / (O - z))}%, 0px)`), this.set("ballSpec", "transform", `translate3d(${m(-0.5 * d)}cqw, ${m(-0.3 * (q / 32) - 0.5 * u)}cqw, 0px)`);
    const Z = 0.272 * Math.cos(U(q)), W = -1.356 * Math.sin(U(q)) + 0.458 * Math.cos(U(q));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${A(Math.atan2(W, Z) * 180 / Math.PI)}deg) scaleX(${Math.hypot(Z, W).toFixed(4)})`);
    for (const L of ["amber", "green", "red"]) {
      const x = l[L];
      this.set(`lit-${L}`, "opacity", m(x).toString()), this.set(`bloom-${L}`, "opacity", m(0.95 * x).toString()), this.set(`spill-${L}`, "opacity", m(0.75 * x).toString());
    }
    const J = Math.max(l.amber, l.green, l.red), G = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${m(0.84 + 0.24 * J + (o.holding ? 0.09 * c.p : 0) + G)})`), this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`), this.set("ringFill", "stroke-dashoffset", (1 - c.p).toFixed(4)), this.set("ringFill", "opacity", m(c.opacity).toString()), this.set("head", "transform", `rotate(${A(360 * c.p)}deg)`), this.set("head", "opacity", m(o.holding ? ot(c.p * 30) * c.opacity : 0).toString()), this.set("spin", "transform", `rotate(${A(this.spin.a)}deg)`), this.set("spin", "opacity", m(this.spin.o).toString());
  }
}
function Zt(h) {
  const e = [
    [0, 0],
    [0.05, 0.31],
    [0.085, 0.27],
    [0.15, 0.67],
    [0.2, 0.585],
    [0.35, 0.9]
  ];
  for (let s = 1; s < e.length; s++) {
    const [r, l] = e[s], [c, o] = e[s - 1];
    if (h <= r) return o + (l - o) * (h - c) / (r - c);
  }
  return 0.9;
}
const Jt = "_root_w2kk0_5", Gt = "_card_w2kk0_72", Qt = "_header_w2kk0_83", te = "_titles_w2kk0_92", ee = "_title_w2kk0_92", se = "_description_w2kk0_108", ae = "_status_w2kk0_116", ne = "_statusIcons_w2kk0_131", re = "_statusLabels_w2kk0_132", ie = "_statusIcon_w2kk0_131", oe = "_spin_w2kk0_616", ce = "_statusLabel_w2kk0_132", le = "_stageWrap_w2kk0_180", de = "_stageBox_w2kk0_188", he = "_stage_w2kk0_180", ue = "_rig_w2kk0_204", pe = "_plate_w2kk0_211", me = "_brush_w2kk0_234", fe = "_drift_w2kk0_244", ge = "_streaks_w2kk0_250", ke = "_streak_w2kk0_250", ve = "_streakFaint_w2kk0_265", _e = "_glow_w2kk0_275", we = "_spill_w2kk0_285", be = "_base_w2kk0_309", ye = "_barrelShadow_w2kk0_320", Me = "_ear_w2kk0_331", Ne = "_caustic_w2kk0_353", xe = "_coverShadow_w2kk0_359", Ae = "_coverContact_w2kk0_374", $e = "_leverShadow_w2kk0_385", Se = "_engrave_w2kk0_399", Le = "_tick_w2kk0_417", Ce = "_led_w2kk0_461", Te = "_screw_w2kk0_521", De = "_lamp_w2kk0_567", Ie = "_ring_w2kk0_575", Pe = "_ringTrack_w2kk0_583", Fe = "_ringTrackHi_w2kk0_589", He = "_ringFill_w2kk0_596", qe = "_head_w2kk0_83", Ee = "_headDot_w2kk0_610", Re = "_spinArc_w2kk0_621", ze = "_bezel_w2kk0_628", je = "_lens_w2kk0_648", Be = "_litWrap_w2kk0_661", Ue = "_lit_w2kk0_661", Ke = "_facets_w2kk0_690", We = "_gloss_w2kk0_698", Ye = "_blooms_w2kk0_709", Ve = "_bloom_w2kk0_709", Oe = "_burst_w2kk0_743", Xe = "_sweep_w2kk0_779", Ze = "_assembly_w2kk0_791", Je = "_washer_w2kk0_798", Ge = "_nut_w2kk0_810", Qe = "_bushing_w2kk0_821", ts = "_lever_w2kk0_385", es = "_shaft_w2kk0_844", ss = "_band_w2kk0_852", as = "_ball_w2kk0_863", ns = "_ballSpec_w2kk0_877", rs = "_barrel_w2kk0_320", is = "_cover_w2kk0_359", os = "_wall_w2kk0_910", cs = "_lid_w2kk0_954", ls = "_graze_w2kk0_976", ds = "_glare_w2kk0_983", hs = "_tab_w2kk0_995", us = "_hits_w2kk0_1007", ps = "_coverHit_w2kk0_1014", ms = "_leverHit_w2kk0_1025", fs = "_lampHit_w2kk0_1036", gs = "_hit_w2kk0_1007", ks = "_footer_w2kk0_1110", vs = "_hint_w2kk0_1116", _s = "_hintLine_w2kk0_1124", ws = "_sr_w2kk0_1142", a = {
  root: Jt,
  card: Gt,
  header: Qt,
  titles: te,
  title: ee,
  description: se,
  status: ae,
  statusIcons: ne,
  statusLabels: re,
  statusIcon: ie,
  spin: oe,
  statusLabel: ce,
  stageWrap: le,
  stageBox: de,
  stage: he,
  rig: ue,
  plate: pe,
  brush: me,
  drift: fe,
  streaks: ge,
  streak: ke,
  streakFaint: ve,
  glow: _e,
  spill: we,
  base: be,
  barrelShadow: ye,
  ear: Me,
  caustic: Ne,
  coverShadow: xe,
  coverContact: Ae,
  leverShadow: $e,
  engrave: Se,
  tick: Le,
  led: Ce,
  screw: Te,
  lamp: De,
  ring: Ie,
  ringTrack: Pe,
  ringTrackHi: Fe,
  ringFill: He,
  head: qe,
  headDot: Ee,
  spinArc: Re,
  bezel: ze,
  lens: je,
  litWrap: Be,
  lit: Ue,
  facets: Ke,
  gloss: We,
  blooms: Ye,
  bloom: Ve,
  burst: Oe,
  sweep: Xe,
  assembly: Ze,
  washer: Je,
  nut: Ge,
  bushing: Qe,
  lever: ts,
  shaft: es,
  band: ss,
  ball: as,
  ballSpec: ns,
  barrel: rs,
  cover: is,
  wall: os,
  lid: cs,
  graze: ls,
  glare: ds,
  tab: hs,
  hits: us,
  coverHit: ps,
  leverHit: ms,
  lampHit: fs,
  hit: gs,
  footer: ks,
  hint: vs,
  hintLine: _s,
  sr: ws
}, kt = ["safe", "open", "armed", "running", "done", "failed"], bs = {
  safe: "Safe",
  open: "Cover open",
  armed: "Armed",
  running: "Deploying",
  done: "Deployed",
  failed: "Failed"
}, ys = {
  safe: "Lift the safety cover to begin.",
  open: "Throw the switch up to arm it.",
  armed: "Press and hold the lamp to deploy.",
  running: "Deploying. This can take a moment.",
  done: "Deployed. Lift the cover to run it again.",
  failed: "The deploy did not finish. Hold the lamp to retry."
}, Ms = {
  safe: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  open: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  armed: '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
  running: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  done: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  failed: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
}, Ns = [
  { left: 5, top: 5, r: 14 },
  { left: 95, top: 5, r: 71 },
  { left: 5, top: 57, r: 43 },
  { left: 95, top: 57, r: 104 }
], xs = "Lift the safety cover first.", vt = "This switch is locked.";
function As() {
  const [h, e] = F(() => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return K(() => {
    const s = matchMedia("(prefers-reduced-motion: reduce)"), r = () => e(s.matches);
    return s.addEventListener("change", r), () => s.removeEventListener("change", r);
  }, []), h;
}
function _t(h, e) {
  const s = $(h), r = $(e);
  r.current = e, K(() => {
    Object.is(s.current, h) || (s.current = h, r.current(h));
  }, [h]);
}
function Ls({
  title: h = "Deploy to production",
  description: e = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel: s = "Arm",
  safeLabel: r = "Safe",
  holdLabel: l = "Hold to deploy",
  readyLabel: c = "Ready",
  statusLabels: o,
  hints: d,
  holdDuration: u = 1200,
  onConfirm: M,
  autoSafe: p = !0,
  disabled: S = !1,
  haptics: X = !0,
  accent: H,
  coverColor: D,
  onStatusChange: ct,
  onCoverChange: lt,
  onArmChange: dt,
  label: j,
  className: q,
  style: Z
}) {
  const W = { ...bs, ...o }, J = { ...ys, ...d }, G = Math.min(6e3, Math.max(300, u)), L = `${Yt()}-hint`, x = As(), [b, ht] = F(!1), [I, Q] = F(!1), [ut, tt] = F(!1), [P, pt] = F(!1), [C, B] = F("none"), [E, wt] = F(null), [Lt, bt] = F(""), R = P ? "running" : C === "done" ? "done" : C === "failed" ? "failed" : I ? "armed" : b ? "open" : "safe", yt = $(null), mt = $(null), v = $(null);
  v.current ??= new Xt();
  const et = $(!1), f = $({ open: b, armed: I, running: P, result: C, disabled: S, onConfirm: M, autoSafe: p, haptics: X });
  f.current = { open: b, armed: I, running: P, result: C, disabled: S, onConfirm: M, autoSafe: p, haptics: X };
  const Y = (t) => {
    f.current.haptics && et.current && navigator.vibrate?.(t);
  }, st = (t) => {
    wt({ text: t, key: Date.now() }), bt(t), v.current.hop(f.current.disabled ? 120 : 90), Y(12);
  }, ft = (t) => {
    const i = f.current;
    if (i.disabled) return st(vt);
    i.running || t === i.open || (ht(t), t && i.result !== "none" && B("none"), !t && i.result === "failed" && B("none"), !t && x && Q(!1));
  }, gt = (t) => {
    const i = f.current;
    if (i.disabled) return st(vt);
    if (!(i.running || t === i.armed)) {
      if (!i.open) return st(xs);
      Q(t), !t && i.result === "failed" && B("none"), Y(10);
    }
  }, Mt = () => {
    const t = f.current;
    if (t.disabled) return st(vt);
    !t.armed || t.running || t.result === "done" || (t.result === "failed" && B("none"), tt(!0));
  }, Ct = () => {
    f.current.running || (tt(!1), ht(!1), (x || !f.current.open) && Q(!1));
  };
  K(() => {
    const t = v.current;
    t.onCoverThrow = () => {
      f.current.armed && Q(!1);
    }, t.onComplete = () => {
      tt(!1), Y(18);
      const i = () => {
        pt(!1), B("done"), Y(24);
      }, g = () => {
        pt(!1), B("failed"), Y(40);
      };
      let _;
      try {
        _ = f.current.onConfirm?.();
      } catch {
        return g();
      }
      _ && typeof _.then == "function" ? (pt(!0), _.then((w) => w === !1 ? g() : i(), g)) : _ === !1 ? g() : i();
    };
  }), K(() => {
    if (C !== "done" || !p || !b) return;
    const t = setTimeout(() => ht(!1), x ? 1500 : 1180);
    return () => clearTimeout(t);
  }, [C, p, b, x]), K(() => {
    if (!E) return;
    const t = setTimeout(() => wt(null), 1800);
    return () => clearTimeout(t);
  }, [E]), _t(R, (t) => {
    bt(`${W[t]}. ${J[t]}`), ct?.(t);
  }), _t(b, (t) => lt?.(t)), _t(I, (t) => dt?.(t)), Vt(() => {
    v.current.update({ open: b, armed: I, holding: ut, running: P, result: C, holdMs: G, reduced: x });
  }, [b, I, ut, P, C, G, x]), K(() => {
    const t = v.current, i = yt.current;
    t.attach(i), t.paint();
    let g = !1;
    const _ = new IntersectionObserver(([y]) => {
      t.setVisible(y.isIntersecting && document.visibilityState === "visible"), y.isIntersecting && !g && (g = !0, t.hop(60));
    });
    _.observe(i);
    const w = () => t.setVisible(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", w), () => {
      _.disconnect(), document.removeEventListener("visibilitychange", w), t.stop();
    };
  }, []);
  const Tt = (t) => {
    const i = mt.current.getBoundingClientRect();
    v.current.setLean((t.clientX - i.left - i.width / 2) / (i.width / 2), -(t.clientY - i.top - i.height / 2) / (i.height / 2));
  }, at = $(null), V = $(null), T = $(!1), Nt = () => (mt.current?.getBoundingClientRect().width ?? 456) / 100, Dt = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), at.current = { id: t.pointerId, y0: t.clientY, a0: v.current.cover.a, moved: !1 }, T.current = !1);
  }, It = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 40 * Nt(), _ = g * Math.cos(i.a0 * Math.PI / 180), w = Math.max(-1, Math.min(1, (_ + t.clientY - i.y0) / g));
    let y = Math.acos(w) * 180 / Math.PI;
    y > N && (y = N + (y - N) * 0.35);
    const it = v.current;
    it.cover.drag = y, it.cover.v = (y - it.cover.a) / 0.016 * 0.5, it.kick();
  }, xt = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId) return;
    at.current = null;
    const g = v.current;
    if (i.moved) {
      T.current = !0;
      const _ = g.cover.drag ?? g.cover.a;
      g.cover.drag = null;
      const w = _ > N / 2 || g.cover.v > 300 ? !(g.cover.v < -300) : !1;
      w !== f.current.open && ft(w), g.kick();
    }
  }, Pt = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    ft(!f.current.open);
  }, Ft = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || !f.current.open || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), V.current = { id: t.pointerId, y0: t.clientY, a0: v.current.lever.a, moved: !1 }, T.current = !1);
  }, Ht = (t) => {
    const i = V.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 13.5 * Nt(), _ = Math.max(z, Math.min(O, i.a0 - (t.clientY - i.y0) / g * (180 / Math.PI))), w = v.current, y = f.current.armed;
    if (y && _ < -90 || !y && _ > -90) {
      w.lever.drag = null, V.current = null, T.current = !0, gt(!y);
      return;
    }
    w.lever.drag = _, w.kick();
  }, At = (t) => {
    const i = V.current;
    !i || i.id !== t.pointerId || (V.current = null, i.moved && (T.current = !0, v.current.lever.drag = null, v.current.kick()));
  }, qt = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    gt(!f.current.armed);
  }, Et = (t) => {
    et.current ||= t.pointerType === "touch", t.button === 0 && (t.currentTarget.setPointerCapture(t.pointerId), Mt());
  }, nt = () => tt(!1), Rt = (t) => {
    (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), ft(t.key === "ArrowUp"));
  }, zt = (t) => {
    (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), gt(t.key === "ArrowUp"));
  }, jt = (t) => {
    t.key !== "Enter" && t.key !== " " || (t.preventDefault(), t.repeat || Mt());
  }, Bt = (t) => {
    (t.key === "Enter" || t.key === " ") && nt();
  }, Ut = (t) => {
    t.key === "Escape" && Ct();
  }, rt = {};
  H && (rt["--as-ring"] = H), D && (rt["--as-cover"] = D, rt["--as-cover-shadow"] = `color-mix(in oklab, ${D} 60%, black)`);
  const $t = E ? null : R, Kt = S || !b || P, Wt = S || !I || P || C === "done";
  return /* @__PURE__ */ k(
    "div",
    {
      ref: yt,
      role: "group",
      "aria-label": j ?? h,
      className: q ? `${a.root} ${q}` : a.root,
      "data-status": R,
      "data-open": b ? "" : void 0,
      "data-holding": ut ? "" : void 0,
      style: { ...rt, ...Z },
      onKeyDown: Ut,
      children: [
        /* @__PURE__ */ k("div", { className: a.card, children: [
          /* @__PURE__ */ k("header", { className: a.header, children: [
            /* @__PURE__ */ k("div", { className: a.titles, children: [
              /* @__PURE__ */ n("h3", { className: a.title, children: h }),
              e ? /* @__PURE__ */ n("p", { className: a.description, children: e }) : null
            ] }),
            /* @__PURE__ */ k("span", { className: a.status, "data-status": R, children: [
              /* @__PURE__ */ n("span", { className: a.statusIcons, "aria-hidden": "true", children: kt.map((t) => /* @__PURE__ */ n("span", { className: a.statusIcon, "data-key": t, "data-active": t === R ? "" : void 0, children: /* @__PURE__ */ n(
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
                  dangerouslySetInnerHTML: { __html: Ms[t] }
                }
              ) }, t)) }),
              /* @__PURE__ */ n("span", { className: a.statusLabels, children: kt.map((t) => /* @__PURE__ */ n("span", { className: a.statusLabel, "data-active": t === R ? "" : void 0, "aria-hidden": t === R ? void 0 : "true", children: W[t] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.stageWrap, children: /* @__PURE__ */ n(
            "div",
            {
              ref: mt,
              "data-n": "stageBox",
              className: a.stageBox,
              onPointerMove: Tt,
              onPointerLeave: () => v.current.setLean(0, 0),
              children: /* @__PURE__ */ n("div", { className: a.stage, children: /* @__PURE__ */ k("div", { "data-n": "rig", className: a.rig, style: { transform: "translate3d(0cqw, 0cqw, 0px) rotateX(6deg) rotateY(-6deg)" }, children: [
                /* @__PURE__ */ k("div", { "data-n": "plate", className: a.plate, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: a.brush }),
                  /* @__PURE__ */ n("span", { className: a.drift, children: /* @__PURE__ */ k("span", { "data-n": "streaks", className: a.streaks, children: [
                    /* @__PURE__ */ n("span", { className: a.streak }),
                    /* @__PURE__ */ n("span", { className: a.streakFaint })
                  ] }) }),
                  /* @__PURE__ */ n("span", { "data-n": "glow", className: a.glow }),
                  ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `spill-${t}`, className: a.spill, "data-hue": t }, t)),
                  /* @__PURE__ */ n("span", { className: a.base }),
                  /* @__PURE__ */ n("span", { className: a.barrelShadow }),
                  /* @__PURE__ */ n("span", { className: a.ear, "data-side": "left" }),
                  /* @__PURE__ */ n("span", { className: a.ear, "data-side": "right" }),
                  /* @__PURE__ */ n("span", { className: a.caustic, children: /* @__PURE__ */ n("span", { "data-n": "coverShadow", className: a.coverShadow }) }),
                  /* @__PURE__ */ n("span", { "data-n": "coverContact", className: a.coverContact }),
                  /* @__PURE__ */ n("span", { "data-n": "leverShadow", className: a.leverShadow }),
                  /* @__PURE__ */ n("span", { className: a.engrave, "data-at": "arm", children: s }),
                  /* @__PURE__ */ n("span", { className: a.tick, "data-at": "arm" }),
                  /* @__PURE__ */ n("span", { className: a.engrave, "data-at": "safe", children: r }),
                  /* @__PURE__ */ n("span", { className: a.tick, "data-at": "safe" }),
                  /* @__PURE__ */ n("span", { className: a.led }),
                  /* @__PURE__ */ n("span", { className: a.engrave, "data-at": "ready", children: c }),
                  /* @__PURE__ */ n("span", { className: a.engrave, "data-at": "hold", children: l }),
                  Ns.map((t) => /* @__PURE__ */ n("span", { className: a.screw, style: { left: `${t.left}cqw`, top: `${t.top}cqw`, "--r": `${t.r}deg` }, children: /* @__PURE__ */ n("i", {}) }, `${t.left}-${t.top}`)),
                  /* @__PURE__ */ k("span", { className: a.lamp, children: [
                    /* @__PURE__ */ k("svg", { className: a.ring, viewBox: "0 0 100 100", focusable: "false", children: [
                      /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", className: a.ringTrack }),
                      /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", className: a.ringTrackHi }),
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
                          className: a.ringFill,
                          style: { opacity: 0 }
                        }
                      ),
                      /* @__PURE__ */ n("g", { "data-n": "head", className: a.head, children: /* @__PURE__ */ n("circle", { cx: "50", cy: "4", r: "2.4", className: a.headDot }) }),
                      /* @__PURE__ */ n("g", { "data-n": "spin", className: a.spin, children: /* @__PURE__ */ n("circle", { cx: "50", cy: "50", r: "46", pathLength: 1, strokeDasharray: ".22 .78", className: a.spinArc }) })
                    ] }),
                    /* @__PURE__ */ n("span", { className: a.bezel }),
                    /* @__PURE__ */ k("span", { "data-n": "lens", className: a.lens, children: [
                      /* @__PURE__ */ n("span", { className: a.litWrap, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `lit-${t}`, className: a.lit, "data-hue": t }, t)) }),
                      /* @__PURE__ */ n("span", { className: a.facets }),
                      /* @__PURE__ */ n("span", { className: a.gloss })
                    ] }),
                    /* @__PURE__ */ n("span", { "data-n": "blooms", className: a.blooms, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `bloom-${t}`, className: a.bloom, "data-hue": t }, t)) }),
                    ["accent", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `burst-${t}`, className: a.burst, "data-hue": t }, t))
                  ] }),
                  /* @__PURE__ */ n("span", { "data-n": "sweep", className: a.sweep })
                ] }),
                /* @__PURE__ */ k("div", { className: a.assembly, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: a.washer }),
                  /* @__PURE__ */ n("span", { className: a.nut }),
                  /* @__PURE__ */ n("span", { className: a.bushing }),
                  /* @__PURE__ */ k("span", { "data-n": "lever", className: a.lever, children: [
                    /* @__PURE__ */ n("span", { className: a.shaft, children: /* @__PURE__ */ n("span", { "data-n": "band", className: a.band }) }),
                    /* @__PURE__ */ n("span", { "data-n": "ball", className: a.ball, children: /* @__PURE__ */ n("span", { "data-n": "ballSpec", className: a.ballSpec }) })
                  ] }),
                  /* @__PURE__ */ n("span", { className: a.barrel }),
                  /* @__PURE__ */ k("span", { "data-n": "cover", className: a.cover, children: [
                    ["top", "left", "right", "bottom"].map((t) => /* @__PURE__ */ n("span", { className: a.wall, "data-side": t }, t)),
                    /* @__PURE__ */ k("span", { className: a.lid, children: [
                      /* @__PURE__ */ n("span", { "data-n": "graze", className: a.graze }),
                      /* @__PURE__ */ n("span", { "data-n": "glare", className: a.glare })
                    ] }),
                    /* @__PURE__ */ n("span", { className: a.tab })
                  ] })
                ] }),
                /* @__PURE__ */ k("div", { className: a.hits, children: [
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${a.hit} ${a.coverHit}`,
                      "aria-label": b ? "Close safety cover" : "Lift safety cover",
                      "aria-describedby": L,
                      "aria-disabled": S || P ? "true" : void 0,
                      "data-open": b ? "" : void 0,
                      onClick: Pt,
                      onKeyDown: Rt,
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
                      className: `${a.hit} ${a.leverHit}`,
                      "aria-label": `${s} switch`,
                      "aria-describedby": L,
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
                      className: `${a.hit} ${a.lampHit}`,
                      "aria-label": l,
                      "aria-describedby": L,
                      "aria-disabled": Wt ? "true" : void 0,
                      onKeyDown: jt,
                      onKeyUp: Bt,
                      onBlur: nt,
                      onPointerDown: Et,
                      onPointerUp: nt,
                      onPointerCancel: nt,
                      onContextMenu: (t) => t.preventDefault()
                    }
                  )
                ] })
              ] }) })
            }
          ) }),
          /* @__PURE__ */ n("footer", { className: a.footer, children: /* @__PURE__ */ k("p", { "data-n": "hint", id: L, className: a.hint, children: [
            kt.map((t) => /* @__PURE__ */ n("span", { className: a.hintLine, "data-active": t === $t ? "" : void 0, "aria-hidden": t === $t ? void 0 : "true", children: J[t] }, t)),
            /* @__PURE__ */ n("span", { className: a.hintLine, "data-notice": "", "data-active": E ? "" : void 0, "aria-hidden": E ? void 0 : "true", children: E?.text }, E?.key)
          ] }) })
        ] }),
        /* @__PURE__ */ n("p", { className: a.sr, role: "status", "aria-live": "polite", children: Lt })
      ]
    }
  );
}
export {
  Ls as ArmingSwitch
};
