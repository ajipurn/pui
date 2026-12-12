import "./arming-switch.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as n } from "react/jsx-runtime";
import { isComposing as it } from "@ui-sdk/core";
import { useId as Vt, useState as E, useRef as A, useEffect as V, useLayoutEffect as Ot } from "react";
import { u as Xt } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const z = -122, O = -58, M = 96, St = 1 / 240, ct = (h, e = 0, a = 1) => Math.min(a, Math.max(e, h)), x = (h) => Math.round(h * 100) / 100, m = (h) => Math.round(h * 1e3) / 1e3, U = (h) => h * Math.PI / 180;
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
    this.cover.a = this.cover.drag ?? (e.open ? M : 0), this.cover.v = 0, this.lever.a = this.lever.drag ?? (e.armed ? O : z), this.lever.v = 0, this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const a of ["amber", "green", "red"]) this.glow[a] = this.glowTarget(a);
    this.lens.s = e.holding ? 0.945 : 1, this.spin.o = e.running ? 1 : 0;
  }
  setLean(e, a) {
    this.t.reduced || (this.lean.tx = ct(e, -1, 1), this.lean.ty = ct(a, -1, 1), this.kick());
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
      const d = a.hover && !a.open ? 3 : 0, [p, q, u] = a.open ? [65.6, 124, 5.34] : d ? [120, d, 14] : [34.8, -28.9, 2.78];
      r.v += (p * (q - r.a) - u * r.v) * e, r.a += r.v * e, r.a > M && (r.v > 40 && this.landCover(0.226, -6), r.a = M, r.v = r.v > 0 ? -r.v * 0.13 : r.v), r.a < 0 && (r.v < -40 && this.landCover(0.4, 17.5), r.a = 0, r.v = r.v < 0 ? -r.v * 0.12 : r.v), a.open && Math.abs(r.a - M) < 0.05 && Math.abs(r.v) < 2 && (r.a = M, r.v = 0), !a.open && Math.abs(r.a - d) < 0.02 && Math.abs(r.v) < 2 && (r.a = d, r.v = 0);
    } else r.a = r.drag;
    !a.open && a.armed && r.a < 12 && r.drag === null && this.onCoverThrow();
    const l = this.lever;
    if (l.drag === null) {
      const d = a.armed ? O : z, p = Math.sign(d - l.a);
      p !== 0 ? (Math.abs(l.v) < 700 && (l.v = 700 * p), l.v += 15e3 * p * e, l.a += l.v * e, (p > 0 && l.a >= d || p < 0 && l.a <= d) && (l.a = d, l.v = 0, this.jolt.kick(a.armed ? -15 : 8))) : l.v = 0;
    } else l.a = l.drag;
    const c = this.lean;
    c.vx += (30 * (c.tx - c.x) - 5.75 * c.vx) * e, c.vy += (30 * (c.ty - c.y) - 5.75 * c.vy) * e, c.x += c.vx * e, c.y += c.vy * e, this.jolt.step(e);
    const i = this.ring;
    if (a.holding)
      i.rate += (1e3 / a.holdMs - i.rate) * Math.min(1, e / 0.06), i.p = Math.min(1, i.p + i.rate * e), i.opacity += (1 - i.opacity) * Math.min(1, e / 0.03), i.p >= 1 && this.complete();
    else if (i.rate = 0, !a.running && a.result !== "done")
      i.p = Math.max(0, i.p - 2e3 / a.holdMs * e), i.p === 0 && (i.opacity += (0 - i.opacity) * Math.min(1, e / 0.11));
    else if (a.result === "done") {
      const d = this.time - i.greenAt;
      i.p = 1, i.opacity = d < 0.5 ? i.opacity + (1 - i.opacity) * Math.min(1, e / 0.1) : Math.max(0, 1 - (d - 0.5) / 0.6);
    } else i.opacity += (0 - i.opacity) * Math.min(1, e / 0.11);
    for (const d of ["amber", "green", "red"]) {
      let p = this.glowTarget(d);
      if (d === "amber" && a.armed && !a.running && a.result === "none") {
        const u = this.time - this.flickerAt;
        u < 0.35 && (p = Gt(u));
      }
      const q = d === "amber" && p < this.glow.amber && a.result !== "none" ? 0.072 : 0.06;
      this.glow[d] += (p - this.glow[d]) * Math.min(1, e / q);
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
    const a = this.cover, r = this.lever, l = a.drag === null && a.v === 0 && a.a === (e.open ? M : e.hover ? 3 : 0) && this.time - a.wobbleAt > 1.5, c = r.drag === null && r.a === (e.armed ? O : z), i = Math.abs(this.lean.x - this.lean.tx) < 1e-3 && Math.abs(this.lean.y - this.lean.ty) < 1e-3 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01, d = ["amber", "green", "red"].every((u) => Math.abs(this.glow[u] - this.glowTarget(u)) < 2e-3) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7, p = !e.holding && !e.running && (this.ring.opacity < 2e-3 || e.result === "done") && (e.result !== "done" || this.time - this.ring.greenAt > 1.2), q = Math.abs(this.lens.s - (e.holding ? 0.945 : 1)) < 5e-4 && Math.abs(this.lens.v) < 5e-3;
    return !(l && c && i && d && p && q && this.jolt.resting && !e.running);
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
    const { lean: e, cover: a, lever: r, glow: l, ring: c, t: i } = this, d = e.x, p = e.y, q = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${m(-q * 0.045)}cqw, 0px) rotateX(${m(6 + 3 * p + q)}deg) rotateY(${m(-6 + 3 * d)}deg)`), this.set("plate", "--as-lx", d.toFixed(3)), this.set("plate", "--as-ly", p.toFixed(3)), this.set("streaks", "transform", `translate3d(${x(-11 * d)}cqw, 0px, 0px)`), this.set("glow", "transform", `translate3d(${x(-6 * d)}cqw, ${x(4 * p)}cqw, 0px)`);
    const u = a.a, $ = this.time - a.wobbleAt, X = $ < 1.5 ? this.wobbleAmp * Math.exp(-$ / 0.195) * Math.sin(2 * Math.PI * $ / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${m(u)}deg) rotateZ(${m(X)}deg)`);
    const P = Math.cos(U(u)), T = Math.sin(U(u)), lt = 1.428 + 1.452 * P + 3.642 * T, dt = 13.69 + 2.51 * P - 7.94 * T;
    this.set("coverShadow", "transform", `translate3d(${x(lt)}cqw, ${x(dt)}cqw, 0px) scaleY(${(1.015 * P + 0.3 * T).toFixed(4)})`), this.set("coverShadow", "opacity", m(1.034 - 0.228 * P - 0.564 * T).toString()), this.set("coverContact", "opacity", m(ct(1 - u / 8.8)).toString()), this.set("graze", "opacity", m(0.85 * Math.sin(U(Math.min(90, u * 1.2)))).toString());
    const ht = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(u, 64) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${x(-56 + 128 * u / M + 12 * p)}%, 0px)`), this.set("glare", "opacity", m(0.42 + 0.58 * ht).toString());
    const j = r.a, F = j + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${m(j)}deg)`), this.set("ball", "transform", `rotateX(${m(-j)}deg)`), this.set("band", "transform", `translate3d(0px, ${x(-17 + 34 * (j - z) / (O - z))}%, 0px)`), this.set("ballSpec", "transform", `translate3d(${m(-0.5 * d)}cqw, ${m(-0.3 * (F / 32) - 0.5 * p)}cqw, 0px)`);
    const Z = 0.272 * Math.cos(U(F)), K = -1.356 * Math.sin(U(F)) + 0.458 * Math.cos(U(F));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${x(Math.atan2(K, Z) * 180 / Math.PI)}deg) scaleX(${Math.hypot(Z, K).toFixed(4)})`);
    for (const S of ["amber", "green", "red"]) {
      const N = l[S];
      this.set(`lit-${S}`, "opacity", m(N).toString()), this.set(`bloom-${S}`, "opacity", m(0.95 * N).toString()), this.set(`spill-${S}`, "opacity", m(0.75 * N).toString());
    }
    const J = Math.max(l.amber, l.green, l.red), G = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${m(0.84 + 0.24 * J + (i.holding ? 0.09 * c.p : 0) + G)})`), this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`), this.set("ringFill", "stroke-dashoffset", (1 - c.p).toFixed(4)), this.set("ringFill", "opacity", m(c.opacity).toString()), this.set("head", "transform", `rotate(${x(360 * c.p)}deg)`), this.set("head", "opacity", m(i.holding ? ct(c.p * 30) * c.opacity : 0).toString()), this.set("spin", "transform", `rotate(${x(this.spin.a)}deg)`), this.set("spin", "opacity", m(this.spin.o).toString());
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
  for (let a = 1; a < e.length; a++) {
    const [r, l] = e[a], [c, i] = e[a - 1];
    if (h <= r) return i + (l - i) * (h - c) / (r - c);
  }
  return 0.9;
}
const Qt = "_root_16oqw_5", te = "_card_16oqw_74", ee = "_header_16oqw_86", se = "_titles_16oqw_95", ae = "_title_16oqw_95", ne = "_description_16oqw_111", re = "_status_16oqw_119", oe = "_statusIcons_16oqw_136", ie = "_statusLabels_16oqw_137", ce = "_statusIcon_16oqw_136", le = "_spin_16oqw_574", de = "_statusLabel_16oqw_137", he = "_stageWrap_16oqw_196", pe = "_stageBox_16oqw_204", ue = "_stage_16oqw_196", me = "_rig_16oqw_220", fe = "_plate_16oqw_226", ge = "_brush_16oqw_249", _e = "_drift_16oqw_259", ve = "_streaks_16oqw_265", we = "_streak_16oqw_265", be = "_streakFaint_16oqw_279", ye = "_glow_16oqw_289", ke = "_spill_16oqw_304", qe = "_base_16oqw_311", Me = "_barrelShadow_16oqw_322", Ne = "_ear_16oqw_333", xe = "_caustic_16oqw_351", Ae = "_coverShadow_16oqw_357", $e = "_coverContact_16oqw_371", Se = "_leverShadow_16oqw_382", Ce = "_engrave_16oqw_396", Le = "_tick_16oqw_418", Te = "_led_16oqw_438", De = "_screw_16oqw_479", Ie = "_lamp_16oqw_525", Pe = "_ring_16oqw_533", Fe = "_ringTrack_16oqw_541", He = "_ringTrackHi_16oqw_547", Re = "_ringFill_16oqw_554", Ee = "_head_16oqw_86", ze = "_headDot_16oqw_568", je = "_spinArc_16oqw_579", Be = "_bezel_16oqw_586", Ue = "_lens_16oqw_606", Ke = "_litWrap_16oqw_618", We = "_lit_16oqw_618", Ye = "_facets_16oqw_631", Ve = "_gloss_16oqw_639", Oe = "_blooms_16oqw_650", Xe = "_bloom_16oqw_650", Ze = "_burst_16oqw_667", Je = "_sweep_16oqw_682", Ge = "_assembly_16oqw_693", Qe = "_washer_16oqw_700", ts = "_nut_16oqw_712", es = "_bushing_16oqw_723", ss = "_lever_16oqw_382", as = "_shaft_16oqw_746", ns = "_band_16oqw_754", rs = "_ball_16oqw_764", os = "_ballSpec_16oqw_778", is = "_barrel_16oqw_322", cs = "_cover_16oqw_357", ls = "_wall_16oqw_810", ds = "_lid_16oqw_854", hs = "_graze_16oqw_876", ps = "_glare_16oqw_883", us = "_tab_16oqw_894", ms = "_hits_16oqw_906", fs = "_coverHit_16oqw_913", gs = "_leverHit_16oqw_924", _s = "_lampHit_16oqw_935", vs = "_hit_16oqw_906", ws = "_footer_16oqw_1015", bs = "_hint_16oqw_1021", ys = "_hintLine_16oqw_1029", ks = "_sr_16oqw_1047", s = {
  root: Qt,
  card: te,
  header: ee,
  titles: se,
  title: ae,
  description: ne,
  status: re,
  statusIcons: oe,
  statusLabels: ie,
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
  streak: we,
  streakFaint: be,
  glow: ye,
  spill: ke,
  base: qe,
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
  nut: ts,
  bushing: es,
  lever: ss,
  shaft: as,
  band: ns,
  ball: rs,
  ballSpec: os,
  barrel: is,
  cover: cs,
  wall: ls,
  lid: ds,
  graze: hs,
  glare: ps,
  tab: us,
  hits: ms,
  coverHit: fs,
  leverHit: gs,
  lampHit: _s,
  hit: vs,
  footer: ws,
  hint: bs,
  hintLine: ys,
  sr: ks
}, vt = ["safe", "open", "armed", "running", "done", "failed"], qs = {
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
], As = "Lift the safety cover first.", wt = "This switch is locked.";
function bt(h, e) {
  const a = A(h), r = A(e);
  r.current = e, V(() => {
    Object.is(a.current, h) || (a.current = h, r.current(h));
  }, [h]);
}
function Ds({
  title: h = "Deploy to production",
  description: e = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel: a = "Arm",
  safeLabel: r = "Safe",
  holdLabel: l = "Hold to deploy",
  readyLabel: c = "Ready",
  statusLabels: i,
  hints: d,
  holdDuration: p = 1200,
  onConfirm: q,
  autoSafe: u = !0,
  disabled: $ = !1,
  haptics: X = !0,
  accent: P,
  coverColor: T,
  onStatusChange: lt,
  onCoverChange: dt,
  onArmChange: ht,
  label: j,
  className: F,
  style: Z
}) {
  const K = { ...qs, ...i }, J = { ...Ms, ...d }, G = Math.min(6e3, Math.max(300, p)), S = `${Vt()}-hint`, N = Xt(), [y, pt] = E(!1), [D, Q] = E(!1), [ut, tt] = E(!1), [I, mt] = E(!1), [C, B] = E("none"), [H, yt] = E(null), [Ct, kt] = E(""), R = I ? "running" : C === "done" ? "done" : C === "failed" ? "failed" : D ? "armed" : y ? "open" : "safe", qt = A(null), ft = A(null), v = A(null);
  v.current ??= new Jt();
  const et = A(!1), f = A({ open: y, armed: D, running: I, result: C, disabled: $, onConfirm: q, autoSafe: u, haptics: X });
  f.current = { open: y, armed: D, running: I, result: C, disabled: $, onConfirm: q, autoSafe: u, haptics: X };
  const W = (t) => {
    f.current.haptics && et.current && navigator.vibrate?.(t);
  }, st = (t) => {
    yt({ text: t, key: Date.now() }), kt(t), v.current.hop(f.current.disabled ? 120 : 90), W(12);
  }, gt = (t) => {
    const o = f.current;
    if (o.disabled) return st(wt);
    o.running || t === o.open || (pt(t), t && o.result !== "none" && B("none"), !t && o.result === "failed" && B("none"), !t && N && Q(!1));
  }, _t = (t) => {
    const o = f.current;
    if (o.disabled) return st(wt);
    if (!(o.running || t === o.armed)) {
      if (!o.open) return st(As);
      Q(t), !t && o.result === "failed" && B("none"), W(10);
    }
  }, Mt = () => {
    const t = f.current;
    if (t.disabled) return st(wt);
    !t.armed || t.running || t.result === "done" || (t.result === "failed" && B("none"), tt(!0));
  }, Lt = () => {
    f.current.running || (tt(!1), pt(!1), (N || !f.current.open) && Q(!1));
  };
  V(() => {
    const t = v.current;
    t.onCoverThrow = () => {
      f.current.armed && Q(!1);
    }, t.onComplete = () => {
      tt(!1), W(18);
      const o = () => {
        mt(!1), B("done"), W(24);
      }, g = () => {
        mt(!1), B("failed"), W(40);
      };
      let w;
      try {
        w = f.current.onConfirm?.();
      } catch {
        return g();
      }
      w && typeof w.then == "function" ? (mt(!0), w.then((b) => b === !1 ? g() : o(), g)) : w === !1 ? g() : o();
    };
  }), V(() => {
    if (C !== "done" || !u || !y) return;
    const t = setTimeout(() => pt(!1), N ? 1500 : 1180);
    return () => clearTimeout(t);
  }, [C, u, y, N]), V(() => {
    if (!H) return;
    const t = setTimeout(() => yt(null), 1800);
    return () => clearTimeout(t);
  }, [H]), bt(R, (t) => {
    kt(`${K[t]}. ${J[t]}`), lt?.(t);
  }), bt(y, (t) => dt?.(t)), bt(D, (t) => ht?.(t)), Ot(() => {
    v.current.update({ open: y, armed: D, holding: ut, running: I, result: C, holdMs: G, reduced: N });
  }, [y, D, ut, I, C, G, N]), V(() => {
    const t = v.current, o = qt.current;
    t.attach(o), t.paint();
    let g = !1;
    const w = new IntersectionObserver(([k]) => {
      t.setVisible(k.isIntersecting && document.visibilityState === "visible"), k.isIntersecting && !g && (g = !0, t.hop(60));
    });
    w.observe(o);
    const b = () => t.setVisible(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", b), () => {
      w.disconnect(), document.removeEventListener("visibilitychange", b), t.stop();
    };
  }, []);
  const Tt = (t) => {
    const o = ft.current.getBoundingClientRect();
    v.current.setLean((t.clientX - o.left - o.width / 2) / (o.width / 2), -(t.clientY - o.top - o.height / 2) / (o.height / 2));
  }, at = A(null), Y = A(null), L = A(!1), Nt = () => (ft.current?.getBoundingClientRect().width ?? 456) / 100, Dt = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), at.current = { id: t.pointerId, y0: t.clientY, a0: v.current.cover.a, moved: !1 }, L.current = !1);
  }, It = (t) => {
    const o = at.current;
    if (!o || o.id !== t.pointerId || !o.moved && Math.abs(t.clientY - o.y0) < 4) return;
    o.moved = !0;
    const g = 40 * Nt(), w = g * Math.cos(o.a0 * Math.PI / 180), b = Math.max(-1, Math.min(1, (w + t.clientY - o.y0) / g));
    let k = Math.acos(b) * 180 / Math.PI;
    k > M && (k = M + (k - M) * 0.35);
    const ot = v.current;
    ot.cover.drag = k, ot.cover.v = (k - ot.cover.a) / 0.016 * 0.5, ot.kick();
  }, xt = (t) => {
    const o = at.current;
    if (!o || o.id !== t.pointerId) return;
    at.current = null;
    const g = v.current;
    if (o.moved) {
      L.current = !0;
      const w = g.cover.drag ?? g.cover.a;
      g.cover.drag = null;
      const b = w > M / 2 || g.cover.v > 300 ? !(g.cover.v < -300) : !1;
      b !== f.current.open && gt(b), g.kick();
    }
  }, Pt = () => {
    if (L.current) {
      L.current = !1;
      return;
    }
    gt(!f.current.open);
  }, Ft = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || !f.current.open || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), Y.current = { id: t.pointerId, y0: t.clientY, a0: v.current.lever.a, moved: !1 }, L.current = !1);
  }, Ht = (t) => {
    const o = Y.current;
    if (!o || o.id !== t.pointerId || !o.moved && Math.abs(t.clientY - o.y0) < 4) return;
    o.moved = !0;
    const g = 13.5 * Nt(), w = Math.max(z, Math.min(O, o.a0 - (t.clientY - o.y0) / g * (180 / Math.PI))), b = v.current, k = f.current.armed;
    if (k && w < -90 || !k && w > -90) {
      b.lever.drag = null, Y.current = null, L.current = !0, _t(!k);
      return;
    }
    b.lever.drag = w, b.kick();
  }, At = (t) => {
    const o = Y.current;
    !o || o.id !== t.pointerId || (Y.current = null, o.moved && (L.current = !0, v.current.lever.drag = null, v.current.kick()));
  }, Rt = () => {
    if (L.current) {
      L.current = !1;
      return;
    }
    _t(!f.current.armed);
  }, Et = (t) => {
    et.current ||= t.pointerType === "touch", t.button === 0 && (t.currentTarget.setPointerCapture(t.pointerId), Mt());
  }, nt = () => tt(!1), zt = (t) => {
    it(t) || (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), gt(t.key === "ArrowUp"));
  }, jt = (t) => {
    it(t) || (t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), _t(t.key === "ArrowUp"));
  }, Bt = (t) => {
    it(t) || t.key !== "Enter" && t.key !== " " || (t.preventDefault(), t.repeat || Mt());
  }, Ut = (t) => {
    (t.key === "Enter" || t.key === " ") && nt();
  }, Kt = (t) => {
    it(t) || t.key === "Escape" && Lt();
  }, rt = {};
  P && (rt["--as-ring"] = P), T && (rt["--as-cover"] = T, rt["--as-cover-shadow"] = `color-mix(in oklab, ${T} 60%, black)`);
  const $t = H ? null : R, Wt = $ || !y || I, Yt = $ || !D || I || C === "done";
  return /* @__PURE__ */ _(
    "div",
    {
      ref: qt,
      role: "group",
      "aria-label": j ?? h,
      className: F ? `${s.root} ${F}` : s.root,
      "data-status": R,
      "data-open": y ? "" : void 0,
      "data-holding": ut ? "" : void 0,
      style: { ...rt, ...Z },
      onKeyDown: Kt,
      children: [
        /* @__PURE__ */ _("div", { className: s.card, children: [
          /* @__PURE__ */ _("header", { className: s.header, children: [
            /* @__PURE__ */ _("div", { className: s.titles, children: [
              /* @__PURE__ */ n("h3", { className: s.title, children: h }),
              e ? /* @__PURE__ */ n("p", { className: s.description, children: e }) : null
            ] }),
            /* @__PURE__ */ _("span", { className: s.status, "data-status": R, children: [
              /* @__PURE__ */ n("span", { className: s.statusIcons, "aria-hidden": "true", children: vt.map((t) => /* @__PURE__ */ n("span", { className: s.statusIcon, "data-key": t, "data-active": t === R ? "" : void 0, children: /* @__PURE__ */ n(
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
              /* @__PURE__ */ n("span", { className: s.statusLabels, children: vt.map((t) => /* @__PURE__ */ n("span", { className: s.statusLabel, "data-active": t === R ? "" : void 0, "aria-hidden": t === R ? void 0 : "true", children: K[t] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: s.stageWrap, children: /* @__PURE__ */ n(
            "div",
            {
              ref: ft,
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
                      "aria-label": y ? "Close safety cover" : "Lift safety cover",
                      "aria-describedby": S,
                      "aria-disabled": $ || I ? "true" : void 0,
                      "data-open": y ? "" : void 0,
                      onClick: Pt,
                      onKeyDown: zt,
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
                      "aria-checked": D,
                      className: `${s.hit} ${s.leverHit}`,
                      "aria-label": `${a} switch`,
                      "aria-describedby": S,
                      "aria-disabled": Wt ? "true" : void 0,
                      onClick: Rt,
                      onKeyDown: jt,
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
                      "aria-describedby": S,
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
          /* @__PURE__ */ n("footer", { className: s.footer, children: /* @__PURE__ */ _("p", { "data-n": "hint", id: S, className: s.hint, children: [
            vt.map((t) => /* @__PURE__ */ n("span", { className: s.hintLine, "data-active": t === $t ? "" : void 0, "aria-hidden": t === $t ? void 0 : "true", children: J[t] }, t)),
            /* @__PURE__ */ n("span", { className: s.hintLine, "data-notice": "", "data-active": H ? "" : void 0, "aria-hidden": H ? void 0 : "true", children: H?.text }, H?.key)
          ] }) })
        ] }),
        /* @__PURE__ */ n("p", { className: s.sr, role: "status", "aria-live": "polite", children: Ct })
      ]
    }
  );
}
export {
  Ds as ArmingSwitch
};
