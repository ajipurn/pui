import "./arming-switch.css";
import "./pui-foundation.css";
import { jsxs as _, jsx as n } from "react/jsx-runtime";
import { IconAlertTriangle as Ot, IconCircleCheck as Vt, IconLoader2 as Xt, IconBolt as Zt, IconShieldExclamation as Jt, IconShieldCheck as Gt } from "@tabler/icons-react";
import { isComposing as ot } from "@ui-sdk/core";
import { useId as Qt, useState as R, useRef as A, useEffect as O, useLayoutEffect as te } from "react";
import { u as ee } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const z = -122, V = -58, M = 96, Ct = 1 / 240, lt = (h, e = 0, a = 1) => Math.min(a, Math.max(e, h)), $ = (h) => Math.round(h * 100) / 100, m = (h) => Math.round(h * 1e3) / 1e3, U = (h) => h * Math.PI / 180;
class se {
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
class ae {
  nodes = /* @__PURE__ */ new Map();
  cache = /* @__PURE__ */ new Map();
  raf = 0;
  last = 0;
  visible = !0;
  t = { open: !1, armed: !1, holding: !1, running: !1, result: "none", holdMs: 1200, hover: !1, reduced: !1 };
  cover = { a: 0, v: 0, drag: null, wobbleAt: -9 };
  lever = { a: z, v: 0, drag: null };
  lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  jolt = new se();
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
    this.cover.a = this.cover.drag ?? (e.open ? M : 0), this.cover.v = 0, this.lever.a = this.lever.drag ?? (e.armed ? V : z), this.lever.v = 0, this.lean = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
    for (const a of ["amber", "green", "red"]) this.glow[a] = this.glowTarget(a);
    this.lens.s = e.holding ? 0.945 : 1, this.spin.o = e.running ? 1 : 0;
  }
  setLean(e, a) {
    this.t.reduced || (this.lean.tx = lt(e, -1, 1), this.lean.ty = lt(a, -1, 1), this.kick());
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
    else for (let r = a; r > 1e-9; r -= Ct) this.step(Math.min(Ct, r));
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
      const d = a.hover && !a.open ? 3 : 0, [u, N, p] = a.open ? [65.6, 124, 5.34] : d ? [120, d, 14] : [34.8, -28.9, 2.78];
      r.v += (u * (N - r.a) - p * r.v) * e, r.a += r.v * e, r.a > M && (r.v > 40 && this.landCover(0.226, -6), r.a = M, r.v = r.v > 0 ? -r.v * 0.13 : r.v), r.a < 0 && (r.v < -40 && this.landCover(0.4, 17.5), r.a = 0, r.v = r.v < 0 ? -r.v * 0.12 : r.v), a.open && Math.abs(r.a - M) < 0.05 && Math.abs(r.v) < 2 && (r.a = M, r.v = 0), !a.open && Math.abs(r.a - d) < 0.02 && Math.abs(r.v) < 2 && (r.a = d, r.v = 0);
    } else r.a = r.drag;
    !a.open && a.armed && r.a < 12 && r.drag === null && this.onCoverThrow();
    const c = this.lever;
    if (c.drag === null) {
      const d = a.armed ? V : z, u = Math.sign(d - c.a);
      u !== 0 ? (Math.abs(c.v) < 700 && (c.v = 700 * u), c.v += 15e3 * u * e, c.a += c.v * e, (u > 0 && c.a >= d || u < 0 && c.a <= d) && (c.a = d, c.v = 0, this.jolt.kick(a.armed ? -15 : 8))) : c.v = 0;
    } else c.a = c.drag;
    const l = this.lean;
    l.vx += (30 * (l.tx - l.x) - 5.75 * l.vx) * e, l.vy += (30 * (l.ty - l.y) - 5.75 * l.vy) * e, l.x += l.vx * e, l.y += l.vy * e, this.jolt.step(e);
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
      let u = this.glowTarget(d);
      if (d === "amber" && a.armed && !a.running && a.result === "none") {
        const p = this.time - this.flickerAt;
        p < 0.35 && (u = ne(p));
      }
      const N = d === "amber" && u < this.glow.amber && a.result !== "none" ? 0.072 : 0.06;
      this.glow[d] += (u - this.glow[d]) * Math.min(1, e / N);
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
    const a = this.cover, r = this.lever, c = a.drag === null && a.v === 0 && a.a === (e.open ? M : e.hover ? 3 : 0) && this.time - a.wobbleAt > 1.5, l = r.drag === null && r.a === (e.armed ? V : z), o = Math.abs(this.lean.x - this.lean.tx) < 1e-3 && Math.abs(this.lean.y - this.lean.ty) < 1e-3 && Math.abs(this.lean.vx) + Math.abs(this.lean.vy) < 0.01, d = ["amber", "green", "red"].every((p) => Math.abs(this.glow[p] - this.glowTarget(p)) < 2e-3) && this.time - this.flickerAt > 0.4 && this.time - this.failedAt > 0.7, u = !e.holding && !e.running && (this.ring.opacity < 2e-3 || e.result === "done") && (e.result !== "done" || this.time - this.ring.greenAt > 1.2), N = Math.abs(this.lens.s - (e.holding ? 0.945 : 1)) < 5e-4 && Math.abs(this.lens.v) < 5e-3;
    return !(c && l && o && d && u && N && this.jolt.resting && !e.running);
  }
  /* ---------- Paint ---------- */
  set(e, a, r) {
    const c = `${e}.${a}`;
    if (this.cache.get(c) === r) return;
    this.cache.set(c, r);
    const l = this.nodes.get(e);
    l && (a === "transform" || a === "opacity" || a.startsWith("--") ? l.style.setProperty(a, r) : l.setAttribute(a, r));
  }
  paint() {
    const { lean: e, cover: a, lever: r, glow: c, ring: l, t: o } = this, d = e.x, u = e.y, N = this.jolt.x;
    this.set("rig", "transform", `translate3d(0cqw, ${m(-N * 0.045)}cqw, 0px) rotateX(${m(6 + 3 * u + N)}deg) rotateY(${m(-6 + 3 * d)}deg)`), this.set("plate", "--as-lx", d.toFixed(3)), this.set("plate", "--as-ly", u.toFixed(3)), this.set("streaks", "transform", `translate3d(${$(-11 * d)}cqw, 0px, 0px)`), this.set("glow", "transform", `translate3d(${$(-6 * d)}cqw, ${$(4 * u)}cqw, 0px)`);
    const p = a.a, S = this.time - a.wobbleAt, X = S < 1.5 ? this.wobbleAmp * Math.exp(-S / 0.195) * Math.sin(2 * Math.PI * S / 0.27) : 0;
    this.set("cover", "transform", `rotateX(${m(p)}deg) rotateZ(${m(X)}deg)`);
    const F = Math.cos(U(p)), T = Math.sin(U(p)), ct = 1.428 + 1.452 * F + 3.642 * T, dt = 13.69 + 2.51 * F - 7.94 * T;
    this.set("coverShadow", "transform", `translate3d(${$(ct)}cqw, ${$(dt)}cqw, 0px) scaleY(${(1.015 * F + 0.3 * T).toFixed(4)})`), this.set("coverShadow", "opacity", m(1.034 - 0.228 * F - 0.564 * T).toString()), this.set("coverContact", "opacity", m(lt(1 - p / 8.8)).toString()), this.set("graze", "opacity", m(0.85 * Math.sin(U(Math.min(90, p * 1.2)))).toString());
    const ht = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(p, 64) / 64)), 0.7);
    this.set("glare", "transform", `translate3d(0px, ${$(-56 + 128 * p / M + 12 * u)}%, 0px)`), this.set("glare", "opacity", m(0.42 + 0.58 * ht).toString());
    const j = r.a, H = j + 90;
    this.set("lever", "transform", `translateZ(1.6cqw) rotateX(${m(j)}deg)`), this.set("ball", "transform", `rotateX(${m(-j)}deg)`), this.set("band", "transform", `translate3d(0px, ${$(-17 + 34 * (j - z) / (V - z))}%, 0px)`), this.set("ballSpec", "transform", `translate3d(${m(-0.5 * d)}cqw, ${m(-0.3 * (H / 32) - 0.5 * u)}cqw, 0px)`);
    const Z = 0.272 * Math.cos(U(H)), K = -1.356 * Math.sin(U(H)) + 0.458 * Math.cos(U(H));
    this.set("leverShadow", "transform", `translate3d(32cqw, 34cqw, 0px) rotate(${$(Math.atan2(K, Z) * 180 / Math.PI)}deg) scaleX(${Math.hypot(Z, K).toFixed(4)})`);
    for (const C of ["amber", "green", "red"]) {
      const x = c[C];
      this.set(`lit-${C}`, "opacity", m(x).toString()), this.set(`bloom-${C}`, "opacity", m(0.95 * x).toString()), this.set(`spill-${C}`, "opacity", m(0.75 * x).toString());
    }
    const J = Math.max(c.amber, c.green, c.red), G = Math.max(0, 0.12 * Math.exp(-(this.time - this.completeAt) / 0.25));
    this.set("blooms", "transform", `scale(${m(0.84 + 0.24 * J + (o.holding ? 0.09 * l.p : 0) + G)})`), this.set("lens", "transform", `scale(${this.lens.s.toFixed(4)})`), this.set("ringFill", "stroke-dashoffset", (1 - l.p).toFixed(4)), this.set("ringFill", "opacity", m(l.opacity).toString()), this.set("head", "transform", `rotate(${$(360 * l.p)}deg)`), this.set("head", "opacity", m(o.holding ? lt(l.p * 30) * l.opacity : 0).toString()), this.set("spin", "transform", `rotate(${$(this.spin.a)}deg)`), this.set("spin", "opacity", m(this.spin.o).toString());
  }
}
function ne(h) {
  const e = [
    [0, 0],
    [0.05, 0.31],
    [0.085, 0.27],
    [0.15, 0.67],
    [0.2, 0.585],
    [0.35, 0.9]
  ];
  for (let a = 1; a < e.length; a++) {
    const [r, c] = e[a], [l, o] = e[a - 1];
    if (h <= r) return o + (c - o) * (h - l) / (r - l);
  }
  return 0.9;
}
const re = "_root_1yl6a_5", ie = "_card_1yl6a_74", oe = "_header_1yl6a_86", le = "_titles_1yl6a_95", ce = "_title_1yl6a_95", de = "_description_1yl6a_111", he = "_status_1yl6a_119", ue = "_statusIcons_1yl6a_136", pe = "_statusLabels_1yl6a_137", me = "_statusIcon_1yl6a_136", fe = "_spin_1yl6a_574", ge = "_statusLabel_1yl6a_137", _e = "_stageWrap_1yl6a_196", ve = "_stageBox_1yl6a_204", ye = "_stage_1yl6a_196", be = "_rig_1yl6a_220", we = "_plate_1yl6a_226", ke = "_brush_1yl6a_249", Ne = "_drift_1yl6a_259", Me = "_streaks_1yl6a_265", xe = "_streak_1yl6a_265", $e = "_streakFaint_1yl6a_279", Ae = "_glow_1yl6a_289", Se = "_spill_1yl6a_304", Ce = "_base_1yl6a_311", Ie = "_barrelShadow_1yl6a_322", Le = "_ear_1yl6a_333", Te = "_caustic_1yl6a_351", De = "_coverShadow_1yl6a_357", Pe = "_coverContact_1yl6a_371", Fe = "_leverShadow_1yl6a_382", He = "_engrave_1yl6a_396", qe = "_tick_1yl6a_418", Ee = "_led_1yl6a_438", Re = "_screw_1yl6a_479", ze = "_lamp_1yl6a_525", je = "_ring_1yl6a_533", Be = "_ringTrack_1yl6a_541", Ue = "_ringTrackHi_1yl6a_547", Ke = "_ringFill_1yl6a_554", We = "_head_1yl6a_86", Ye = "_headDot_1yl6a_568", Oe = "_spinArc_1yl6a_579", Ve = "_bezel_1yl6a_586", Xe = "_lens_1yl6a_606", Ze = "_litWrap_1yl6a_618", Je = "_lit_1yl6a_618", Ge = "_facets_1yl6a_631", Qe = "_gloss_1yl6a_639", ts = "_blooms_1yl6a_650", es = "_bloom_1yl6a_650", ss = "_burst_1yl6a_667", as = "_sweep_1yl6a_682", ns = "_assembly_1yl6a_693", rs = "_washer_1yl6a_700", is = "_nut_1yl6a_712", os = "_bushing_1yl6a_723", ls = "_lever_1yl6a_382", cs = "_shaft_1yl6a_746", ds = "_band_1yl6a_754", hs = "_ball_1yl6a_764", us = "_ballSpec_1yl6a_778", ps = "_barrel_1yl6a_322", ms = "_cover_1yl6a_357", fs = "_wall_1yl6a_810", gs = "_lid_1yl6a_854", _s = "_graze_1yl6a_876", vs = "_glare_1yl6a_883", ys = "_tab_1yl6a_894", bs = "_hits_1yl6a_906", ws = "_coverHit_1yl6a_913", ks = "_leverHit_1yl6a_924", Ns = "_lampHit_1yl6a_935", Ms = "_hit_1yl6a_906", xs = "_footer_1yl6a_1015", $s = "_hint_1yl6a_1021", As = "_hintLine_1yl6a_1029", Ss = "_sr_1yl6a_1047", s = {
  root: re,
  card: ie,
  header: oe,
  titles: le,
  title: ce,
  description: de,
  status: he,
  statusIcons: ue,
  statusLabels: pe,
  statusIcon: me,
  spin: fe,
  statusLabel: ge,
  stageWrap: _e,
  stageBox: ve,
  stage: ye,
  rig: be,
  plate: we,
  brush: ke,
  drift: Ne,
  streaks: Me,
  streak: xe,
  streakFaint: $e,
  glow: Ae,
  spill: Se,
  base: Ce,
  barrelShadow: Ie,
  ear: Le,
  caustic: Te,
  coverShadow: De,
  coverContact: Pe,
  leverShadow: Fe,
  engrave: He,
  tick: qe,
  led: Ee,
  screw: Re,
  lamp: ze,
  ring: je,
  ringTrack: Be,
  ringTrackHi: Ue,
  ringFill: Ke,
  head: We,
  headDot: Ye,
  spinArc: Oe,
  bezel: Ve,
  lens: Xe,
  litWrap: Ze,
  lit: Je,
  facets: Ge,
  gloss: Qe,
  blooms: ts,
  bloom: es,
  burst: ss,
  sweep: as,
  assembly: ns,
  washer: rs,
  nut: is,
  bushing: os,
  lever: ls,
  shaft: cs,
  band: ds,
  ball: hs,
  ballSpec: us,
  barrel: ps,
  cover: ms,
  wall: fs,
  lid: gs,
  graze: _s,
  glare: vs,
  tab: ys,
  hits: bs,
  coverHit: ws,
  leverHit: ks,
  lampHit: Ns,
  hit: Ms,
  footer: xs,
  hint: $s,
  hintLine: As,
  sr: Ss
}, vt = ["safe", "open", "armed", "running", "done", "failed"], Cs = {
  safe: "Safe",
  open: "Cover open",
  armed: "Armed",
  running: "Deploying",
  done: "Deployed",
  failed: "Failed"
}, Is = {
  safe: "Lift the safety cover to begin.",
  open: "Throw the switch up to arm it.",
  armed: "Press and hold the lamp to deploy.",
  running: "Deploying. This can take a moment.",
  done: "Deployed. Lift the cover to run it again.",
  failed: "The deploy did not finish. Hold the lamp to retry."
}, Ls = {
  safe: Gt,
  open: Jt,
  armed: Zt,
  running: Xt,
  done: Vt,
  failed: Ot
}, Ts = [
  { left: 5, top: 5, r: 14 },
  { left: 95, top: 5, r: 71 },
  { left: 5, top: 57, r: 43 },
  { left: 95, top: 57, r: 104 }
], Ds = "Lift the safety cover first.", yt = "This switch is locked.";
function bt(h, e) {
  const a = A(h), r = A(e);
  r.current = e, O(() => {
    Object.is(a.current, h) || (a.current = h, r.current(h));
  }, [h]);
}
function zs({
  title: h = "Deploy to production",
  description: e = "api-gateway v2.14.0 to eu-west-1 and us-east-1",
  armLabel: a = "Arm",
  safeLabel: r = "Safe",
  holdLabel: c = "Hold to deploy",
  readyLabel: l = "Ready",
  statusLabels: o,
  hints: d,
  holdDuration: u = 1200,
  onConfirm: N,
  autoSafe: p = !0,
  disabled: S = !1,
  haptics: X = !0,
  accent: F,
  coverColor: T,
  onStatusChange: ct,
  onCoverChange: dt,
  onArmChange: ht,
  label: j,
  className: H,
  style: Z
}) {
  const K = { ...Cs, ...o }, J = { ...Is, ...d }, G = Math.min(6e3, Math.max(300, u)), C = `${Qt()}-hint`, x = ee(), [w, ut] = R(!1), [D, Q] = R(!1), [pt, tt] = R(!1), [P, mt] = R(!1), [I, B] = R("none"), [q, wt] = R(null), [It, kt] = R(""), E = P ? "running" : I === "done" ? "done" : I === "failed" ? "failed" : D ? "armed" : w ? "open" : "safe", Nt = A(null), ft = A(null), v = A(null);
  v.current ??= new ae();
  const et = A(!1), f = A({ open: w, armed: D, running: P, result: I, disabled: S, onConfirm: N, autoSafe: p, haptics: X });
  f.current = { open: w, armed: D, running: P, result: I, disabled: S, onConfirm: N, autoSafe: p, haptics: X };
  const W = (t) => {
    f.current.haptics && et.current && navigator.vibrate?.(t);
  }, st = (t) => {
    wt({ text: t, key: Date.now() }), kt(t), v.current.hop(f.current.disabled ? 120 : 90), W(12);
  }, gt = (t) => {
    const i = f.current;
    if (i.disabled) return st(yt);
    i.running || t === i.open || (ut(t), t && i.result !== "none" && B("none"), !t && i.result === "failed" && B("none"), !t && x && Q(!1));
  }, _t = (t) => {
    const i = f.current;
    if (i.disabled) return st(yt);
    if (!(i.running || t === i.armed)) {
      if (!i.open) return st(Ds);
      Q(t), !t && i.result === "failed" && B("none"), W(10);
    }
  }, Mt = () => {
    const t = f.current;
    if (t.disabled) return st(yt);
    !t.armed || t.running || t.result === "done" || (t.result === "failed" && B("none"), tt(!0));
  }, Lt = () => {
    f.current.running || (tt(!1), ut(!1), (x || !f.current.open) && Q(!1));
  };
  O(() => {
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
      let y;
      try {
        y = f.current.onConfirm?.();
      } catch {
        return g();
      }
      y && typeof y.then == "function" ? (mt(!0), y.then((b) => b === !1 ? g() : i(), g)) : y === !1 ? g() : i();
    };
  }), O(() => {
    if (I !== "done" || !p || !w) return;
    const t = setTimeout(() => ut(!1), x ? 1500 : 1180);
    return () => clearTimeout(t);
  }, [I, p, w, x]), O(() => {
    if (!q) return;
    const t = setTimeout(() => wt(null), 1800);
    return () => clearTimeout(t);
  }, [q]), bt(E, (t) => {
    kt(`${K[t]}. ${J[t]}`), ct?.(t);
  }), bt(w, (t) => dt?.(t)), bt(D, (t) => ht?.(t)), te(() => {
    v.current.update({ open: w, armed: D, holding: pt, running: P, result: I, holdMs: G, reduced: x });
  }, [w, D, pt, P, I, G, x]), O(() => {
    const t = v.current, i = Nt.current;
    t.attach(i), t.paint();
    let g = !1;
    const y = new IntersectionObserver(([k]) => {
      t.setVisible(k.isIntersecting && document.visibilityState === "visible"), k.isIntersecting && !g && (g = !0, t.hop(60));
    });
    y.observe(i);
    const b = () => t.setVisible(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", b), () => {
      y.disconnect(), document.removeEventListener("visibilitychange", b), t.stop();
    };
  }, []);
  const Tt = (t) => {
    const i = ft.current.getBoundingClientRect();
    v.current.setLean((t.clientX - i.left - i.width / 2) / (i.width / 2), -(t.clientY - i.top - i.height / 2) / (i.height / 2));
  }, at = A(null), Y = A(null), L = A(!1), xt = () => (ft.current?.getBoundingClientRect().width ?? 456) / 100, Dt = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), at.current = { id: t.pointerId, y0: t.clientY, a0: v.current.cover.a, moved: !1 }, L.current = !1);
  }, Pt = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 40 * xt(), y = g * Math.cos(i.a0 * Math.PI / 180), b = Math.max(-1, Math.min(1, (y + t.clientY - i.y0) / g));
    let k = Math.acos(b) * 180 / Math.PI;
    k > M && (k = M + (k - M) * 0.35);
    const it = v.current;
    it.cover.drag = k, it.cover.v = (k - it.cover.a) / 0.016 * 0.5, it.kick();
  }, $t = (t) => {
    const i = at.current;
    if (!i || i.id !== t.pointerId) return;
    at.current = null;
    const g = v.current;
    if (i.moved) {
      L.current = !0;
      const y = g.cover.drag ?? g.cover.a;
      g.cover.drag = null;
      const b = y > M / 2 || g.cover.v > 300 ? !(g.cover.v < -300) : !1;
      b !== f.current.open && gt(b), g.kick();
    }
  }, Ft = () => {
    if (L.current) {
      L.current = !1;
      return;
    }
    gt(!f.current.open);
  }, Ht = (t) => {
    et.current ||= t.pointerType === "touch", !(t.button !== 0 || !f.current.open || f.current.disabled || f.current.running) && (t.currentTarget.setPointerCapture(t.pointerId), Y.current = { id: t.pointerId, y0: t.clientY, a0: v.current.lever.a, moved: !1 }, L.current = !1);
  }, qt = (t) => {
    const i = Y.current;
    if (!i || i.id !== t.pointerId || !i.moved && Math.abs(t.clientY - i.y0) < 4) return;
    i.moved = !0;
    const g = 13.5 * xt(), y = Math.max(z, Math.min(V, i.a0 - (t.clientY - i.y0) / g * (180 / Math.PI))), b = v.current, k = f.current.armed;
    if (k && y < -90 || !k && y > -90) {
      b.lever.drag = null, Y.current = null, L.current = !0, _t(!k);
      return;
    }
    b.lever.drag = y, b.kick();
  }, At = (t) => {
    const i = Y.current;
    !i || i.id !== t.pointerId || (Y.current = null, i.moved && (L.current = !0, v.current.lever.drag = null, v.current.kick()));
  }, Et = () => {
    if (L.current) {
      L.current = !1;
      return;
    }
    _t(!f.current.armed);
  }, Rt = (t) => {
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
    ot(t) || t.key === "Escape" && Lt();
  }, rt = {};
  F && (rt["--as-ring"] = F), T && (rt["--as-cover"] = T, rt["--as-cover-shadow"] = `color-mix(in oklab, ${T} 60%, black)`);
  const St = q ? null : E, Wt = S || !w || P, Yt = S || !D || P || I === "done";
  return /* @__PURE__ */ _(
    "div",
    {
      ref: Nt,
      role: "group",
      "aria-label": j ?? h,
      className: H ? `${s.root} ${H}` : s.root,
      "data-status": E,
      "data-open": w ? "" : void 0,
      "data-holding": pt ? "" : void 0,
      style: { ...rt, ...Z },
      onKeyDown: Kt,
      children: [
        /* @__PURE__ */ _("div", { className: s.card, children: [
          /* @__PURE__ */ _("header", { className: s.header, children: [
            /* @__PURE__ */ _("div", { className: s.titles, children: [
              /* @__PURE__ */ n("h3", { className: s.title, children: h }),
              e ? /* @__PURE__ */ n("p", { className: s.description, children: e }) : null
            ] }),
            /* @__PURE__ */ _("span", { className: s.status, "data-status": E, children: [
              /* @__PURE__ */ n("span", { className: s.statusIcons, "aria-hidden": "true", children: vt.map((t) => {
                const i = Ls[t];
                return /* @__PURE__ */ n("span", { className: s.statusIcon, "data-key": t, "data-active": t === E ? "" : void 0, children: /* @__PURE__ */ n(i, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }) }, t);
              }) }),
              /* @__PURE__ */ n("span", { className: s.statusLabels, children: vt.map((t) => /* @__PURE__ */ n("span", { className: s.statusLabel, "data-active": t === E ? "" : void 0, "aria-hidden": t === E ? void 0 : "true", children: K[t] }, t)) })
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
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "ready", children: l }),
                  /* @__PURE__ */ n("span", { className: s.engrave, "data-at": "hold", children: c }),
                  Ts.map((t) => /* @__PURE__ */ n("span", { className: s.screw, style: { left: `${t.left}cqw`, top: `${t.top}cqw`, "--r": `${t.r}deg` }, children: /* @__PURE__ */ n("i", {}) }, `${t.left}-${t.top}`)),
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
                      onClick: Ft,
                      onKeyDown: zt,
                      onPointerDown: Dt,
                      onPointerMove: Pt,
                      onPointerUp: $t,
                      onPointerCancel: $t,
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
                      "aria-describedby": C,
                      "aria-disabled": Wt ? "true" : void 0,
                      onClick: Et,
                      onKeyDown: jt,
                      onPointerDown: Ht,
                      onPointerMove: qt,
                      onPointerUp: At,
                      onPointerCancel: At
                    }
                  ),
                  /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      className: `${s.hit} ${s.lampHit}`,
                      "aria-label": c,
                      "aria-describedby": C,
                      "aria-disabled": Yt ? "true" : void 0,
                      onKeyDown: Bt,
                      onKeyUp: Ut,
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
            vt.map((t) => /* @__PURE__ */ n("span", { className: s.hintLine, "data-active": t === St ? "" : void 0, "aria-hidden": t === St ? void 0 : "true", children: J[t] }, t)),
            /* @__PURE__ */ n("span", { className: s.hintLine, "data-notice": "", "data-active": q ? "" : void 0, "aria-hidden": q ? void 0 : "true", children: q?.text }, q?.key)
          ] }) })
        ] }),
        /* @__PURE__ */ n("p", { className: s.sr, role: "status", "aria-live": "polite", children: It })
      ]
    }
  );
}
export {
  zs as ArmingSwitch
};
