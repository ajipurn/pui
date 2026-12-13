import "./arming-switch.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as n } from "react/jsx-runtime";
import { isComposing as ot } from "@ui-sdk/core";
import { useId as Vt, useState as E, useRef as $, useEffect as V, useLayoutEffect as Ot } from "react";
import { u as Xt } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const z = -122, O = -58, M = 96, Ct = 1 / 240, ct = (h, e = 0, s = 1) => Math.min(s, Math.max(e, h)), A = (h) => Math.round(h * 100) / 100, m = (h) => Math.round(h * 1e3) / 1e3, U = (h) => h * Math.PI / 180;
class Zt {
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
class Jt {
  nodes = /* @__PURE__ */ new Map();
  cache = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  visible = !0;
  t = { open: !1, armed: !1, holding: !1, running: !1, result: "none", holdMs: 1200, hover: !1, reduced: !1 };
  cover = { a: 0, v: 0, drag: null, wobbleAt: -9 };
  lever = { a: z, v: 0, drag: null };
  lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  jolt = new Zt();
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
    this.cover.a = this.cover.drag ?? (e.open ? M : 0), this.cover.v = 0, this.lever.a = this.lever.drag ?? (e.armed ? O : z), this.lever.v = 0, this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const s of ["amber", "green", "red"]) this.glow[s] = this.glowTarget(s);
    this.lens.s = e.holding ? 0.945 : 1, this.spin.o = e.running ? 1 : 0;
  }
  setLean(e, s) {
    this.t.reduced || (this.lean.tx = ct(e, -1, 1), this.lean.ty = ct(s, -1, 1), this.kick());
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
    else for (let r = s; r > 1e-9; r -= Ct) this.step(Math.min(Ct, r));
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
      const d = s.hover && !s.open ? 3 : 0, [p, k, u] = s.open ? [65.6, 124, 5.34] : d ? [120, d, 14] : [34.8, -28.9, 2.78];
      r.v += (p * (k - r.a) - u * r.v) * e, r.a += r.v * e, r.a > M && (r.v > 40 && this.landCover(0.226, -6), r.a = M, r.v = r.v > 0 ? -r.v * 0.13 : r.v), r.a < 0 && (r.v < -40 && this.landCover(0.4, 17.5), r.a = 0, r.v = r.v < 0 ? -r.v * 0.12 : r.v), s.open && Math.abs(r.a - M) < 0.05 && Math.abs(r.v) < 2 && (r.a = M, r.v = 0), !s.open && Math.abs(r.a - d) < 0.02 && Math.abs(r.v) < 2 && (r.a = d, r.v = 0);
    } else r.a = r.drag;
    !s.open && s.armed && r.a < 12 && r.drag === null && this.onCoverThrow();
    const l = this.lever;
    if (l.drag === null) {
      const d = s.armed ? O : z, p = Math.sign(d - l.a);
      p !== 0 ? (Math.abs(l.v) < 700 && (l.v = 700 * p), l.v += 15e3 * p * e, l.a += l.v * e, (p > 0 && l.a >= d || p < 0 && l.a <= d) && (l.a = d, l.v = 0, this.jolt.kick(s.armed ? -15 : 8))) : l.v = 0;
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
      let p = this.glowTarget(d);
      if (d === "amber" && s.armed && !s.running && s.result === "none") {
        const u = this.time - this.flickerAt;
        u < 0.35 && (p = Gt(u));
      }
      const k = d === "amber" && p < this.glow.amber && s.result !== "none" ? 0.072 : 0.06;
      this.glow[d] += (p - this.glow[d]) * Math.min(1, e / k);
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
    const s = this.cover, r = this.lever, l = s.drag === null && s.v === 0 && s.a === (e.open ? M : e.hover ? 3 : 0) && this.time - s.wobbleAt > 1.5, c = r.drag === null && r.a === (e.armed ? O : z), o = Math.abs(this.lean.x - this.lean.tx) < 1e-3 && Math.abs(this.lean.y - this.lean.ty) < 1e-3 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01, d = ["amber", "green", "red"].every((u) => Math.abs(this.glow[u] - this.glowTarget(u)) < 2e-3) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7, p = !e.holding && !e.running && (this.ring.opacity < 2e-3 || e.result === "done") && (e.result !== "done" || this.time - this.ring.greenAt > 1.2), k = Math.abs(this.lens.s - (e.holding ? 0.945 : 1)) < 5e-4 && Math.abs(this.lens.v) < 5e-3;
    return !(l && c && o && d && p && k && this.jolt.resting && !e.running);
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
    const { lean: e, cover: s, lever: r, glow: l, ring: c, t: o } = this, d = e.x, p = e.y, k = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${m(-k * 0.045)}cqw, 0px) rotateX(${m(6 + 3 * p + k)}deg) rotateY(${m(-6 + 3 * d)}deg)`), this.set("plate", "--as-lx", d.toFixed(3)), this.set("plate", "--as-ly", p.toFixed(3)), this.set("streaks", "transform", `translate3d(${A(-11 * d)}cqw, 0px, 0px)`), this.set("glow", "transform", `translate3d(${A(-6 * d)}cqw, ${A(4 * p)}cqw, 0px)`);
    const u = s.a, S = this.time - s.wobbleAt, X = S < 1.5 ? this.wobbleAmp * Math.exp(-S / 0.195) * Math.sin(2 * Math.PI * S / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${m(u)}deg) rotateZ(${m(X)}deg)`);
    const F = Math.cos(U(u)), D = Math.sin(U(u)), lt = 1.428 + 1.452 * F + 3.642 * D, dt = 13.69 + 2.51 * F - 7.94 * D;
    this.set("coverShadow", "transform", `translate3d(${A(lt)}cqw, ${A(dt)}cqw, 0px) scaleY(${(1.015 * F + 0.3 * D).toFixed(4)})`), this.set("coverShadow", "opacity", m(1.034 - 0.228 * F - 0.564 * D).toString()), this.set("coverContact", "opacity", m(ct(1 - u / 8.8)).toString()), this.set("graze", "opacity", m(0.85 * Math.sin(U(Math.min(90, u * 1.2)))).toString());
    const ht = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(u, 64) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${A(-56 + 128 * u / M + 12 * p)}%, 0px)`), this.set("glare", "opacity", m(0.42 + 0.58 * ht).toString());
    const j = r.a, H = j + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${m(j)}deg)`), this.set("ball", "transform", `rotateX(${m(-j)}deg)`), this.set("band", "transform", `translate3d(0px, ${A(-17 + 34 * (j - z) / (O - z))}%, 0px)`), this.set("ballSpec", "transform", `translate3d(${m(-0.5 * d)}cqw, ${m(-0.3 * (H / 32) - 0.5 * p)}cqw, 0px)`);
    const Z = 0.272 * Math.cos(U(H)), K = -1.356 * Math.sin(U(H)) + 0.458 * Math.cos(U(H));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${A(Math.atan2(K, Z) * 180 / Math.PI)}deg) scaleX(${Math.hypot(Z, K).toFixed(4)})`);
    for (const C of ["amber", "green", "red"]) {
      const N = l[C];
      this.set(`lit-${C}`, "opacity", m(N).toString()), this.set(`bloom-${C}`, "opacity", m(0.95 * N).toString()), this.set(`spill-${C}`, "opacity", m(0.75 * N).toString());
    }
    const J = Math.max(l.amber, l.green, l.red), G = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${m(0.84 + 0.24 * J + (o.holding ? 0.09 * c.p : 0) + G)})`), this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`), this.set("ringFill", "stroke-dashoffset", (1 - c.p).toFixed(4)), this.set("ringFill", "opacity", m(c.opacity).toString()), this.set("head", "transform", `rotate(${A(360 * c.p)}deg)`), this.set("head", "opacity", m(o.holding ? ct(c.p * 30) * c.opacity : 0).toString()), this.set("spin", "transform", `rotate(${A(this.spin.a)}deg)`), this.set("spin", "opacity", m(this.spin.o).toString());
  }
}
function Gt(h) {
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
const Qt = "_root_17x9a_5", te = "_card_17x9a_74", ee = "_header_17x9a_86", ae = "_titles_17x9a_95", se = "_title_17x9a_95", ne = "_description_17x9a_111", re = "_status_17x9a_119", ie = "_statusIcons_17x9a_136", oe = "_statusLabels_17x9a_137", ce = "_statusIcon_17x9a_136", le = "_spin_17x9a_574", de = "_statusLabel_17x9a_137", he = "_stageWrap_17x9a_196", pe = "_stageBox_17x9a_204", ue = "_stage_17x9a_196", me = "_rig_17x9a_220", fe = "_plate_17x9a_226", ge = "_brush_17x9a_249", _e = "_drift_17x9a_259", ve = "_streaks_17x9a_265", be = "_streak_17x9a_265", xe = "_streakFaint_17x9a_279", ye = "_glow_17x9a_289", we = "_spill_17x9a_304", ke = "_base_17x9a_311", Me = "_barrelShadow_17x9a_322", Ne = "_ear_17x9a_333", Ae = "_caustic_17x9a_351", $e = "_coverShadow_17x9a_357", Se = "_coverContact_17x9a_371", Ce = "_leverShadow_17x9a_382", Le = "_engrave_17x9a_396", Te = "_tick_17x9a_418", De = "_led_17x9a_438", Ie = "_screw_17x9a_479", Pe = "_lamp_17x9a_525", Fe = "_ring_17x9a_533", He = "_ringTrack_17x9a_541", qe = "_ringTrackHi_17x9a_547", Re = "_ringFill_17x9a_554", Ee = "_head_17x9a_86", ze = "_headDot_17x9a_568", je = "_spinArc_17x9a_579", Be = "_bezel_17x9a_586", Ue = "_lens_17x9a_606", Ke = "_litWrap_17x9a_618", We = "_lit_17x9a_618", Ye = "_facets_17x9a_631", Ve = "_gloss_17x9a_639", Oe = "_blooms_17x9a_650", Xe = "_bloom_17x9a_650", Ze = "_burst_17x9a_667", Je = "_sweep_17x9a_682", Ge = "_assembly_17x9a_693", Qe = "_washer_17x9a_700", ta = "_nut_17x9a_712", ea = "_bushing_17x9a_723", aa = "_lever_17x9a_382", sa = "_shaft_17x9a_746", na = "_band_17x9a_754", ra = "_ball_17x9a_764", ia = "_ballSpec_17x9a_778", oa = "_barrel_17x9a_322", ca = "_cover_17x9a_357", la = "_wall_17x9a_810", da = "_lid_17x9a_854", ha = "_graze_17x9a_876", pa = "_glare_17x9a_883", ua = "_tab_17x9a_894", ma = "_hits_17x9a_906", fa = "_coverHit_17x9a_913", ga = "_leverHit_17x9a_924", _a = "_lampHit_17x9a_935", va = "_hit_17x9a_906", ba = "_footer_17x9a_1015", xa = "_hint_17x9a_1021", ya = "_hintLine_17x9a_1029", wa = "_sr_17x9a_1047", a = {
  root: Qt,
  card: te,
  header: ee,
  titles: ae,
  title: se,
  description: ne,
  status: re,
  statusIcons: ie,
  statusLabels: oe,
  statusIcon: ce,
  spin: le,
  statusLabel: de,
  stageWrap: he,
  stageBox: pe,
  stage: ue,
  rig: me,
  plate: fe,
  brush: ge,
  drift: _e,
  streaks: ve,
  streak: be,
  streakFaint: xe,
  glow: ye,
  spill: we,
  base: ke,
  barrelShadow: Me,
  ear: Ne,
  caustic: Ae,
  coverShadow: $e,
  coverContact: Se,
  leverShadow: Ce,
  engrave: Le,
  tick: Te,
  led: De,
  screw: Ie,
  lamp: Pe,
  ring: Fe,
  ringTrack: He,
  ringTrackHi: qe,
  ringFill: Re,
  head: Ee,
  headDot: ze,
  spinArc: je,
  bezel: Be,
  lens: Ue,
  litWrap: Ke,
  lit: We,
  facets: Ye,
  gloss: Ve,
  blooms: Oe,
  bloom: Xe,
  burst: Ze,
  sweep: Je,
  assembly: Ge,
  washer: Qe,
  nut: ta,
  bushing: ea,
  lever: aa,
  shaft: sa,
  band: na,
  ball: ra,
  ballSpec: ia,
  barrel: oa,
  cover: ca,
  wall: la,
  lid: da,
  graze: ha,
  glare: pa,
  tab: ua,
  hits: ma,
  coverHit: fa,
  leverHit: ga,
  lampHit: _a,
  hit: va,
  footer: ba,
  hint: xa,
  hintLine: ya,
  sr: wa
}, vt = ["safe", "open", "armed", "running", "done", "failed"], ka = {
  safe: "Safe",
  open: "Cover open",
  armed: "Armed",
  running: "Deploying",
  done: "Deployed",
  failed: "Failed"
}, Ma = {
  safe: "Lift the safety cover to begin.",
  open: "Throw the switch up to arm it.",
  armed: "Press and hold the lamp to deploy.",
  running: "Deploying. This can take a moment.",
  done: "Deployed. Lift the cover to run it again.",
  failed: "The deploy did not finish. Hold the lamp to retry."
}, Na = {
  safe: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  open: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  armed: '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',
  running: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  done: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  failed: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
}, Aa = [
  { left: 5, top: 5, r: 14 },
  { left: 95, top: 5, r: 71 },
  { left: 5, top: 57, r: 43 },
  { left: 95, top: 57, r: 104 }
], $a = "Lift the safety cover first.", bt = "This switch is locked.";
function xt(h, e) {
  const s = $(h), r = $(e);
  r.current = e, V(() => {
    Object.is(s.current, h) || (s.current = h, r.current(h));
  }, [h]);
}
function Ia({
  title: h = "Deploy to production",
  description: e = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel: s = "Arm",
  safeLabel: r = "Safe",
  holdLabel: l = "Hold to deploy",
  readyLabel: c = "Ready",
  statusLabels: o,
  hints: d,
  holdDuration: p = 1200,
  onConfirm: k,
  autoSafe: u = !0,
  disabled: S = !1,
  haptics: X = !0,
  accent: F,
  coverColor: D,
  onStatusChange: lt,
  onCoverChange: dt,
  onArmChange: ht,
  label: j,
  className: H,
  style: Z
}) {
  const K = { ...ka, ...o }, J = { ...Ma, ...d }, G = Math.min(6e3, Math.max(300, p)), C = `${Vt()}-hint`, N = Xt(), [y, pt] = E(!1), [I, Q] = E(!1), [ut, tt] = E(!1), [P, mt] = E(!1), [L, B] = E("none"), [q, yt] = E(null), [Lt, wt] = E(""), R = P ? "running" : L === "done" ? "done" : L === "failed" ? "failed" : I ? "armed" : y ? "open" : "safe", kt = $(null), ft = $(null), v = $(null);
  v.current ??= new Jt();
  const et = $(!1), f = $({ open: y, armed: I, running: P, result: L, disabled: S, onConfirm: k, autoSafe: u, haptics: X });
  f.current = { open: y, armed: I, running: P, result: L, disabled: S, onConfirm: k, autoSafe: u, haptics: X };
  const W = (t) => {
    f.current.haptics && et.current && navigator.vibrate?.(t);
  }, at = (t) => {
    yt({ text: t, key: Date.now() }), wt(t), v.current.hop(f.current.disabled ? 120 : 90), W(12);
  }, gt = (t) => {
    const i = f.current;
    if (i.disabled) return at(bt);
    i.running || t === i.open || (pt(t), t && i.result !== "none" && B("none"), !t && i.result === "failed" && B("none"), !t && N && Q(!1));
  }, _t = (t) => {
    const i = f.current;
    if (i.disabled) return at(bt);
    if (!(i.running || t === i.armed)) {
      if (!i.open) return at($a);
      Q(t), !t && i.result === "failed" && B("none"), W(10);
    }
  }, Mt = () => {
    const t = f.current;
    if (t.disabled) return at(bt);
    !t.armed || t.running || t.result === "done" || (t.result === "failed" && B("none"), tt(!0));
  }, Tt = () => {
    f.current.running || (tt(!1), pt(!1), (N || !f.current.open) && Q(!1));
  };
  V(() => {
    const t = v.current;
    t.onCoverThrow = () => {
      f.current.armed && Q(!1);
    }, t.onComplete = () => {
      tt(!1), W(18);
      const i = () => {
        mt(!1), B("done"), W(24);
      }, g = () => {
        mt(!1), B("failed"), W(40);
      };
      let b;
      try {
        b = f.current.onConfirm?.();
      } catch {
        return g();
      }
      b && typeof b.then == "function" ? (mt(!0), b.then((x) => x === !1 ? g() : i(), g)) : b === !1 ? g() : i();
    };
  }), V(() => {
    if (L !== "done" || !u || !y) return;
    const t = setTimeout(() => pt(!1), N ? 1500 : 1180);
    return () => clearTimeout(t);
  }, [L, u, y, N]), V(() => {
    if (!q) return;
    const t = setTimeout(() => yt(null), 1800);
    return () => clearTimeout(t);
  }, [q]), xt(R, (t) => {
    wt(`${K[t]}. ${J[t]}`), lt?.(t);
  }), xt(y, (t) => dt?.(t)), xt(I, (t) => ht?.(t)), Ot(() => {
    v.current.update({ open: y, armed: I, holding: ut, running: P, result: L, holdMs: G, reduced: N });
  }, [y, I, ut, P, L, G, N]), V(() => {
    const t = v.current, i = kt.current;
    t.attach(i), t.paint();
    let g = !1;
    const b = new IntersectionObserver(([w]) => {
      t.setVisible(w.isIntersecting && document.visibilityState === "visible"), w.isIntersecting && !g && (g = !0, t.hop(60));
    });
    b.observe(i);
    const x = () => t.setVisible(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", x), () => {
      b.disconnect(), document.removeEventListener("visibilitychange", x), t.stop();
    };
  }, []);
  const Dt = (t) => {
    const i = ft.current.getBoundingClientRect();
    v.current.setLean((t.clientX - i.left - i.width / 2) / (i.width / 2), -(t.clientY - i.top - i.height / 2) / (i.height / 2));
  }, st = $(null), Y = $(null), T = $(!1), Nt = () => (ft.current?.getBoundingClientRect().width ?? 456) / 100, It = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), st.current = { id: t.pointerId, y0: t.clientY, a0: v.current.cover.a, moved: !1 }, T.current = !1);
  }, Pt = (t) => {
    const i = st.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 40 * Nt(), b = g * Math.cos(i.a0 * Math.PI / 180), x = Math.max(-1, Math.min(1, (b + t.clientY - i.y0) / g));
    let w = Math.acos(x) * 180 / Math.PI;
    w > M && (w = M + (w - M) * 0.35);
    const it = v.current;
    it.cover.drag = w, it.cover.v = (w - it.cover.a) / 0.016 * 0.5, it.kick();
  }, At = (t) => {
    const i = st.current;
    if (!i || i.id !== t.pointerId) return;
    st.current = null;
    const g = v.current;
    if (i.moved) {
      T.current = !0;
      const b = g.cover.drag ?? g.cover.a;
      g.cover.drag = null;
      const x = b > M / 2 || g.cover.v > 300 ? !(g.cover.v < -300) : !1;
      x !== f.current.open && gt(x), g.kick();
    }
  }, Ft = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    gt(!f.current.open);
  }, Ht = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || !f.current.open || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), Y.current = { id: t.pointerId, y0: t.clientY, a0: v.current.lever.a, moved: !1 }, T.current = !1);
  }, qt = (t) => {
    const i = Y.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 13.5 * Nt(), b = Math.max(z, Math.min(O, i.a0 - (t.clientY - i.y0) / g * (180 / Math.PI))), x = v.current, w = f.current.armed;
    if (w && b < -90 || !w && b > -90) {
      x.lever.drag = null, Y.current = null, T.current = !0, _t(!w);
      return;
    }
    x.lever.drag = b, x.kick();
  }, $t = (t) => {
    const i = Y.current;
    !i || i.id !== t.pointerId || (Y.current = null, i.moved && (T.current = !0, v.current.lever.drag = null, v.current.kick()));
  }, Rt = () => {
    if (T.current) {
      T.current = !1;
      return;
    }
    _t(!f.current.armed);
  }, Et = (t) => {
    et.current ||= t.pointerType === "touch", t.button === 0 && (t.currentTarget.setPointerCapture(t.pointerId), Mt());
  }, nt = () => tt(!1), zt = (t) => {
    ot(t) || (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), gt(t.key === "ArrowUp"));
  }, jt = (t) => {
    ot(t) || (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), _t(t.key === "ArrowUp"));
  }, Bt = (t) => {
    ot(t) || t.key !== "Enter" && t.key !== " " || (t.preventDefault(), t.repeat || Mt());
  }, Ut = (t) => {
    (t.key === "Enter" || t.key === " ") && nt();
  }, Kt = (t) => {
    ot(t) || t.key === "Escape" && Tt();
  }, rt = {};
  F && (rt["--as-ring"] = F), D && (rt["--as-cover"] = D, rt["--as-cover-shadow"] = `color-mix(in oklab, ${D} 60%, black)`);
  const St = q ? null : R, Wt = S || !y || P, Yt = S || !I || P || L === "done";
  return /* @__PURE__ */ _(
    "div",
    {
      ref: kt,
      role: "group",
      "aria-label": j ?? h,
      className: H ? `${a.root} ${H}` : a.root,
      "data-status": R,
      "data-open": y ? "" : void 0,
      "data-holding": ut ? "" : void 0,
      style: { ...rt, ...Z },
      onKeyDown: Kt,
      children: [
        /* @__PURE__ */ _("div", { className: a.card, children: [
          /* @__PURE__ */ _("header", { className: a.header, children: [
            /* @__PURE__ */ _("div", { className: a.titles, children: [
              /* @__PURE__ */ n("h3", { className: a.title, children: h }),
              e ? /* @__PURE__ */ n("p", { className: a.description, children: e }) : null
            ] }),
            /* @__PURE__ */ _("span", { className: a.status, "data-status": R, children: [
              /* @__PURE__ */ n("span", { className: a.statusIcons, "aria-hidden": "true", children: vt.map((t) => /* @__PURE__ */ n("span", { className: a.statusIcon, "data-key": t, "data-active": t === R ? "" : void 0, children: /* @__PURE__ */ n(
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
                  dangerouslySetInnerHTML: { __html: Na[t] }
                }
              ) }, t)) }),
              /* @__PURE__ */ n("span", { className: a.statusLabels, children: vt.map((t) => /* @__PURE__ */ n("span", { className: a.statusLabel, "data-active": t === R ? "" : void 0, "aria-hidden": t === R ? void 0 : "true", children: K[t] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.stageWrap, children: /* @__PURE__ */ n(
            "div",
            {
              ref: ft,
              "data-n": "stageBox",
              className: a.stageBox,
              onPointerMove: Dt,
              onPointerLeave: () => v.current.setLean(0, 0),
              children: /* @__PURE__ */ n("div", { className: a.stage, children: /* @__PURE__ */ _("div", { "data-n": "rig", className: a.rig, style: { transform: "translate3d(0cqw, 0cqw, 0px) rotateX(6deg) rotateY(-6deg)" }, children: [
                /* @__PURE__ */ _("div", { "data-n": "plate", className: a.plate, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: a.brush }),
                  /* @__PURE__ */ n("span", { className: a.drift, children: /* @__PURE__ */ _("span", { "data-n": "streaks", className: a.streaks, children: [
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
                  Aa.map((t) => /* @__PURE__ */ n("span", { className: a.screw, style: { left: `${t.left}cqw`, top: `${t.top}cqw`, "--r": `${t.r}deg` }, children: /* @__PURE__ */ n("i", {}) }, `${t.left}-${t.top}`)),
                  /* @__PURE__ */ _("span", { className: a.lamp, children: [
                    /* @__PURE__ */ _("svg", { className: a.ring, viewBox: "0 0 100 100", focusable: "false", children: [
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
                    /* @__PURE__ */ _("span", { "data-n": "lens", className: a.lens, children: [
                      /* @__PURE__ */ n("span", { className: a.litWrap, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `lit-${t}`, className: a.lit, "data-hue": t }, t)) }),
                      /* @__PURE__ */ n("span", { className: a.facets }),
                      /* @__PURE__ */ n("span", { className: a.gloss })
                    ] }),
                    /* @__PURE__ */ n("span", { "data-n": "blooms", className: a.blooms, children: ["amber", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `bloom-${t}`, className: a.bloom, "data-hue": t }, t)) }),
                    ["accent", "green", "red"].map((t) => /* @__PURE__ */ n("span", { "data-n": `burst-${t}`, className: a.burst, "data-hue": t }, t))
                  ] }),
                  /* @__PURE__ */ n("span", { "data-n": "sweep", className: a.sweep })
                ] }),
                /* @__PURE__ */ _("div", { className: a.assembly, "aria-hidden": "true", children: [
                  /* @__PURE__ */ n("span", { className: a.washer }),
                  /* @__PURE__ */ n("span", { className: a.nut }),
                  /* @__PURE__ */ n("span", { className: a.bushing }),
                  /* @__PURE__ */ _("span", { "data-n": "lever", className: a.lever, children: [
                    /* @__PURE__ */ n("span", { className: a.shaft, children: /* @__PURE__ */ n("span", { "data-n": "band", className: a.band }) }),
                    /* @__PURE__ */ n("span", { "data-n": "ball", className: a.ball, children: /* @__PURE__ */ n("span", { "data-n": "ballSpec", className: a.ballSpec }) })
                  ] }),
                  /* @__PURE__ */ n("span", { className: a.barrel }),
                  /* @__PURE__ */ _("span", { "data-n": "cover", className: a.cover, children: [
                    ["top", "left", "right", "bottom"].map((t) => /* @__PURE__ */ n("span", { className: a.wall, "data-side": t }, t)),
                    /* @__PURE__ */ _("span", { className: a.lid, children: [
                      /* @__PURE__ */ n("span", { "data-n": "graze", className: a.graze }),
                      /* @__PURE__ */ n("span", { "data-n": "glare", className: a.glare })
                    ] }),
                    /* @__PURE__ */ n("span", { className: a.tab })
                  ] })
                ] }),
                /* @__PURE__ */ _("div", { className: a.hits, children: [
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${a.hit} ${a.coverHit}`,
                      "aria-label": y ? "Close safety cover" : "Lift safety cover",
                      "aria-describedby": C,
                      "aria-disabled": S || P ? "true" : void 0,
                      "data-open": y ? "" : void 0,
                      onClick: Ft,
                      onKeyDown: zt,
                      onPointerDown: It,
                      onPointerMove: Pt,
                      onPointerUp: At,
                      onPointerCancel: At,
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
                      "aria-describedby": C,
                      "aria-disabled": Wt ? "true" : void 0,
                      onClick: Rt,
                      onKeyDown: jt,
                      onPointerDown: Ht,
                      onPointerMove: qt,
                      onPointerUp: $t,
                      onPointerCancel: $t
                    }
                  ),
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${a.hit} ${a.lampHit}`,
                      "aria-label": l,
                      "aria-describedby": C,
                      "aria-disabled": Yt ? "true" : void 0,
                      onKeyDown: Bt,
                      onKeyUp: Ut,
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
          /* @__PURE__ */ n("footer", { className: a.footer, children: /* @__PURE__ */ _("p", { "data-n": "hint", id: C, className: a.hint, children: [
            vt.map((t) => /* @__PURE__ */ n("span", { className: a.hintLine, "data-active": t === St ? "" : void 0, "aria-hidden": t === St ? void 0 : "true", children: J[t] }, t)),
            /* @__PURE__ */ n("span", { className: a.hintLine, "data-notice": "", "data-active": q ? "" : void 0, "aria-hidden": q ? void 0 : "true", children: q?.text }, q?.key)
          ] }) })
        ] }),
        /* @__PURE__ */ n("p", { className: a.sr, role: "status", "aria-live": "polite", children: Lt })
      ]
    }
  );
}
export {
  Ia as ArmingSwitch
};
