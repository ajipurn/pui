import "./date-reel.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { isComposing as se, isRTL as oe, isTypeaheadKey as ae } from "@ui-sdk/core";
import { useId as ie, useState as H, useMemo as K, useRef as D, useLayoutEffect as st, useEffect as It } from "react";
import { u as ce } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const et = 17.5, le = 12.8, ut = 1 / 3, he = 8, ue = 58, de = 70, Et = [6, 7, 9, 9], zt = 20 * Math.PI / 180, Pt = 11, jt = (Pt - 1) / 2, me = 0.55, At = 2.4, fe = 0.7, dt = (s, t) => (s % t + t) % t, Ft = (s) => (1 - 1 / (s * me / At + 1)) * At;
class ge {
  constructor(t) {
    this.hooks = t;
  }
  hooks;
  wheels = [];
  /** Recycled nodes per reel, attached by the drums before the reels are known. */
  nodes = [];
  raf = 0;
  last = 0;
  row = 42;
  visible = !0;
  moving = !1;
  shownKey = "";
  /** Reduced motion or paused: every change lands at once. */
  instant = !1;
  speed = 1;
  setHooks(t) {
    this.hooks = t;
  }
  setReels(t, n) {
    this.wheels = t.map((e, r) => ({
      reel: e,
      pos: n[r],
      v: 0,
      target: n[r],
      motion: "rest",
      omega: et,
      handoff: et,
      tau: ut,
      start: 0,
      showTarget: !1,
      drag: null,
      wheel: null,
      texts: [],
      dims: [],
      drawn: NaN
    })), this.shownKey = "", this.draw(!0);
  }
  attach(t, n, e) {
    this.nodes[t] = { drum: n, lens: e };
    const r = this.wheels[t];
    r && (r.texts = [], r.dims = [], r.drawn = NaN, this.drawWheel(t, !0));
  }
  setRow(t) {
    !t || t === this.row || (this.row = t, this.draw(!0));
  }
  setVisible(t) {
    this.visible = t, t && this.moving && this.kick();
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  /** The entry a reel is headed for, within its range. */
  index(t) {
    const n = this.wheels[t];
    return this.clampIndex(n, Math.round(n.target));
  }
  indices() {
    return this.wheels.map((t, n) => this.index(n));
  }
  get resting() {
    return this.wheels.every((t) => t.motion === "rest");
  }
  /** Snap every reel to these entries. */
  place(t) {
    this.wheels.forEach((n, e) => {
      n.pos = n.target = t[e], n.v = 0, n.motion = "rest", n.drag = null, n.showTarget = !1;
    }), this.draw(!0);
  }
  /** Spin every reel to these entries, the short way round, one after another. */
  spinTo(t) {
    const n = performance.now();
    let e = 0;
    this.wheels.forEach((r, c) => {
      const h = this.nearest(r, t[c]);
      h === r.target && r.motion === "rest" || (r.target = h, r.omega = le, r.showTarget = !0, r.drag = null, r.start = n + ue * c, r.motion = "spring", e++);
    }), e && this.run();
  }
  /** Turn by a number of entries, adding to any spin already under way. */
  step(t, n) {
    const e = this.wheels[t];
    this.aim(e, this.clampTarget(e, Math.round(e.target) + n));
  }
  /** Spin to one entry, the short way round. */
  jump(t, n) {
    const e = this.wheels[t];
    this.aim(e, this.nearest(e, n));
  }
  /** A tap on a drawn entry, this many rows from the lens. */
  tap(t, n) {
    const e = this.wheels[t];
    this.aim(e, this.clampTarget(e, Math.round(e.pos + n)));
  }
  wheelBy(t, n) {
    const e = this.wheels[t], r = performance.now();
    (!e.wheel || r - e.wheel.at > 200) && (e.wheel = { base: Math.round(e.target), rows: 0, at: r }), e.wheel.rows += n * fe / this.row, e.wheel.at = r, this.aim(e, this.clampTarget(e, e.wheel.base + Math.round(e.wheel.rows)));
  }
  pointerDown(t, n, e) {
    const r = this.wheels[t];
    r.drag = { y: n, pos: r.pos, samples: [[e, r.pos]] }, r.motion = "drag", r.v = 0, r.showTarget = !1, this.run();
  }
  pointerMove(t, n, e) {
    const r = this.wheels[t];
    if (!r.drag) return;
    const c = r.drag.pos + (r.drag.y - n) / this.row;
    for (r.pos = this.rubberband(r, c), r.drag.samples.push([e, r.pos]); r.drag.samples.length > 2 && e - r.drag.samples[0][0] > 100; ) r.drag.samples.shift();
    this.run();
  }
  /** Release: a flick glides on its velocity and lands on an entry; a slow release settles on the nearest one. */
  pointerUp(t, n) {
    const e = this.wheels[t];
    if (!e.drag) return;
    const r = e.drag.samples, [c, h] = r[0], [l, f] = r[r.length - 1], d = n - l < 60 && l > c ? (f - h) / (l - c) * 1e3 : 0;
    e.drag = null;
    const p = e.reel.cyclic || e.pos >= 0 && e.pos <= e.reel.count - 1, x = this.clampTarget(e, Math.round(e.pos + d * ut)), y = x - e.pos;
    if (!this.instant && p && Math.abs(d) > 0.5 && Math.sign(y) === Math.sign(d) && Math.abs(y) > 0.5) {
      e.v = d, e.target = x, e.tau = Math.min(1, Math.max(0.05, y / d)), e.handoff = et, e.motion = "glide", e.start = 0, this.run();
      return;
    }
    e.v = p ? d : 0, this.aim(e, this.clampTarget(e, Math.round(e.pos)));
  }
  /** Spin every reel into place from a little way off, one after another. */
  intro(t) {
    if (this.instant) return;
    const n = performance.now();
    this.wheels.forEach((e, r) => {
      const c = Et[Math.min(r, Et.length - 1)], h = t[r];
      let l = h - c;
      e.reel.cyclic || (l = Math.max(0, l), l === h && (l = h === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = h, e.v = 0, e.tau = ut, e.handoff = he, e.motion = "glide", e.start = n + de * r, e.showTarget = !0;
    }), this.draw(!0), this.run();
  }
  aim(t, n) {
    if (t.target = n, t.omega = et, t.drag = null, t.start = 0, t.showTarget = !1, this.instant) {
      t.pos = n, t.v = 0, t.motion = "rest", this.draw(!1), this.settle();
      return;
    }
    t.motion = "spring", this.run();
  }
  clampIndex(t, n) {
    return t.reel.cyclic ? dt(n, t.reel.count) : Math.min(t.reel.count - 1, Math.max(0, n));
  }
  clampTarget(t, n) {
    return t.reel.cyclic ? n : Math.min(t.reel.count - 1, Math.max(0, n));
  }
  /** The representative of an entry nearest the reel's course: the short way round on a cyclic reel. */
  nearest(t, n) {
    if (!t.reel.cyclic) return this.clampTarget(t, n);
    const e = t.reel.count, r = Math.round(t.target);
    let c = dt(n - r, e);
    return c > e / 2 && (c -= e), r + c;
  }
  rubberband(t, n) {
    if (t.reel.cyclic) return n;
    const e = t.reel.count - 1;
    return n < 0 ? -Ft(-n) : n > e ? e + Ft(n - e) : n;
  }
  run() {
    if (this.moving = !0, this.instant) {
      this.wheels.forEach((t) => {
        (t.motion === "spring" || t.motion === "glide") && (t.pos = t.target, t.v = 0, t.motion = "rest");
      }), this.draw(!1), this.resting && this.settle();
      return;
    }
    this.kick();
  }
  kick() {
    this.raf || !this.visible || (this.last = performance.now(), this.raf = requestAnimationFrame(this.frame));
  }
  frame = (t) => {
    this.raf = 0;
    const n = Math.min(0.064, Math.max(0, (t - this.last) / 1e3)) * this.speed;
    this.last = t;
    for (const e of this.wheels) this.advance(e, n, t);
    if (this.draw(!1), this.resting) {
      this.settle();
      return;
    }
    this.visible && this.kick();
  };
  advance(t, n, e) {
    if (t.motion === "rest" || t.motion === "drag" || e < t.start) return;
    if (t.motion === "glide") {
      const f = (t.target - t.pos) * Math.exp(-n / t.tau);
      t.pos = t.target - f, t.v = f / t.tau, Math.abs(f) < 0.5 && (t.motion = "spring", t.omega = t.handoff);
      return;
    }
    const r = t.pos - t.target, c = Math.exp(-t.omega * n), h = t.v + t.omega * r, l = (r + h * n) * c;
    t.v = (t.v - t.omega * h * n) * c, t.pos = t.target + l, Math.abs(l) < 1e-3 && Math.abs(t.v) < 0.01 && (t.pos = t.target, t.v = 0, t.motion = "rest");
  }
  /** All reels are still: fold cyclic positions back into range and report where they landed. */
  settle() {
    this.moving = !1;
    for (const t of this.wheels)
      if (t.showTarget = !1, t.reel.cyclic) {
        const n = Math.floor(t.target / t.reel.count) * t.reel.count;
        t.target -= n, t.pos -= n, t.drawn = NaN;
      }
    this.draw(!0), this.hooks.onRest(this.indices());
  }
  shown() {
    return this.wheels.map((t) => this.clampIndex(t, Math.round(t.showTarget ? t.target : t.pos)));
  }
  draw(t) {
    const n = this.shown(), e = n.join(","), r = e !== this.shownKey;
    this.wheels.forEach((c, h) => this.drawWheel(h, t || r, n)), r && (this.shownKey = e, this.hooks.onShown(n));
  }
  drawWheel(t, n, e = this.shown()) {
    const r = this.wheels[t], c = this.nodes[t];
    if (!r || !c || !n && r.pos === r.drawn) return;
    r.drawn = r.pos;
    const h = this.row / (2 * Math.sin(zt / 2)), l = 4 * h, f = Math.round(r.pos);
    for (let d = -jt; d <= jt; d++) {
      const p = f + d, x = dt(p, Pt), y = c.drum[x], w = c.lens[x];
      if (!y || !w) continue;
      const S = r.reel.cyclic || p >= 0 && p < r.reel.count, F = S ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[x] !== F && (r.texts[x] = F, y.textContent = F, w.textContent = F);
      const A = S && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[x] !== A && (r.dims[x] = A, y.toggleAttribute("data-dim", A), w.toggleAttribute("data-dim", A));
      const C = (p - r.pos) * zt;
      if (Math.abs(C) >= Math.PI / 2) {
        y.style.opacity = "0", w.style.opacity = "0";
        continue;
      }
      const Y = Math.cos(C), P = l / (l + h * (1 - Y)), O = `translate3d(0px, ${+(h * Math.sin(C)).toFixed(2)}px, 0px) scale(${+P.toFixed(4)}, ${+(Y * P).toFixed(4)})`;
      y.style.transform = O, w.style.transform = O, y.style.opacity = String(+Math.pow(Y, 1.5).toFixed(3)), w.style.opacity = "1";
    }
  }
}
const pe = {
  day: "Day",
  month: "Month",
  date: "Day",
  year: "Year",
  hour: "Hour",
  minute: "Minute",
  period: "AM or PM",
  at: "at",
  presets: "Quick picks",
  confirm: "Schedule",
  pending: "Scheduling",
  done: "Scheduled",
  error: "Try again"
}, ye = 864e5, G = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), W = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), J = (s, t) => Math.round((G(t).getTime() - G(s).getTime()) / ye), yt = (s, t) => new Date(s, t + 1, 0).getDate(), Ct = (s) => String(s).padStart(2, "0"), Ot = (s) => s.replace(/\d/g, "0"), Lt = /* @__PURE__ */ new Map();
function j(s, t) {
  const n = s + JSON.stringify(t);
  let e = Lt.get(n);
  return e || Lt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const $t = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function we(s) {
  const t = (n) => j(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Ut(s, t) {
  const n = J(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? $t(e.format(n, "day")) : null;
}
function nt(s, t) {
  return J(s.today, t) === 0 ? Ut(s, t) : j(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = j(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = J(s.today, t);
  let r = Ut(s, t);
  return !r && s.mode === "date" && (r = $t(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = j(s.locale, { weekday: "long" }).format(t)), r || (r = j(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return j(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
}
function B(s, t, n, e, r, c) {
  return {
    kind: s,
    label: t,
    count: n,
    cyclic: !0,
    align: c,
    page: r,
    text: e,
    valueText: e,
    keys: (h) => [e(h)],
    sizer: [...new Set(Array.from({ length: n }, (h, l) => Ot(e(l))))]
  };
}
function ke(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = J(s.min, s.max) + 1, c = (l) => W(s.min, l), h = j(n, { weekday: "long" });
    e.push({
      kind: "day",
      label: t.day,
      count: r,
      cyclic: !1,
      align: "end",
      page: 7,
      text: (l) => nt(s, c(l)),
      valueText: (l) => nt(s, c(l)),
      keys: (l) => [nt(s, c(l)).toLowerCase(), String(c(l).getDate()), h.format(c(l)).toLowerCase()],
      sizer: [...new Set(Array.from({ length: r }, (l, f) => Ot(nt(s, c(f)))))]
    });
  }
  if (s.mode === "date") {
    const r = j(n, { month: "short" }), c = j(n, { month: "long" }), h = Array.from({ length: 12 }, (d, p) => r.format(new Date(2026, p, 1)));
    e.push({
      kind: "month",
      label: t.month,
      count: 12,
      cyclic: !0,
      align: "end",
      page: 3,
      text: (d) => h[d],
      valueText: (d) => c.format(new Date(2026, d, 1)),
      keys: (d) => [h[d].toLowerCase(), c.format(new Date(2026, d, 1)).toLowerCase()],
      sizer: [...new Set(h)]
    }), e.push(B("date", t.date, 31, (d) => String(d + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...B("year", t.year, f, (d) => String(l + d), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(B("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(B("hour", t.hour, 24, (c) => Ct(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(B("minute", t.minute, 60 / r, (c) => Ct(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = we(n);
      e.push({
        kind: "period",
        label: t.period,
        count: 2,
        cyclic: !1,
        align: "start",
        page: 1,
        text: (h) => c[h],
        valueText: (h) => c[h],
        keys: (h) => [c[h].toLowerCase()],
        sizer: c
      });
    }
  }
  return e;
}
function L(s, t, n) {
  return t.map((e) => {
    switch (e.kind) {
      case "day":
        return Math.min(e.count - 1, Math.max(0, J(s.min, n)));
      case "month":
        return n.getMonth();
      case "date":
        return n.getDate() - 1;
      case "year":
        return Math.min(e.count - 1, Math.max(0, n.getFullYear() - s.min.getFullYear()));
      case "hour":
        return s.hourCycle === 12 ? n.getHours() % 12 : n.getHours();
      case "minute":
        return Math.floor(n.getMinutes() / s.minuteStep);
      case "period":
        return n.getHours() >= 12 ? 1 : 0;
    }
  });
}
function ft(s, t, n, e) {
  let r = e.getFullYear(), c = e.getMonth(), h = e.getDate(), l = e.getHours(), f = e.getMinutes(), d = l >= 12, p = null;
  return t.forEach((x, y) => {
    const w = n[y];
    switch (x.kind) {
      case "day": {
        const S = W(s.min, w);
        [r, c, h] = [S.getFullYear(), S.getMonth(), S.getDate()];
        break;
      }
      case "month":
        c = w;
        break;
      case "date":
        h = w + 1;
        break;
      case "year":
        r = s.min.getFullYear() + w;
        break;
      case "hour":
        s.hourCycle === 12 ? p = w : l = w;
        break;
      case "minute":
        f = w * s.minuteStep;
        break;
      case "period":
        d = w === 1;
        break;
    }
  }), p !== null && (l = p + (d ? 12 : 0)), s.mode === "date" && ([l, f] = [0, 0]), new Date(r, c, Math.min(h, yt(r, c)), l, f);
}
function ve(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), h = t.findIndex((f) => f.kind === "year"), l = h >= 0 ? s.min.getFullYear() + n[h] : 2026;
  return r + 1 > yt(l, n[c]);
}
function _e(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), h = yt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > h ? { reel: e, index: h } : null;
}
const Me = "_root_jzkrl_1", xe = "_body_jzkrl_17", be = "_header_jzkrl_23", Te = "_title_jzkrl_28", De = "_summary_jzkrl_36", Se = "_headline_jzkrl_42", Re = "_detail_jzkrl_43", Ne = "_stage_jzkrl_64", Ie = "_lens_jzkrl_71", Ee = "_reels_jzkrl_85", ze = "_reel_jzkrl_85", je = "_sizer_jzkrl_112", Ae = "_drum_jzkrl_125", Fe = "_window_jzkrl_126", Ce = "_item_jzkrl_154", Le = "_lensItem_jzkrl_155", Ye = "_footer_jzkrl_194", Pe = "_presets_jzkrl_204", Oe = "_preset_jzkrl_204", $e = "_confirm_jzkrl_211", Ue = "_confirmStack_jzkrl_278", He = "_spin_jzkrl_301", Ke = "_srOnly_jzkrl_330", m = {
  root: Me,
  body: xe,
  header: be,
  title: Te,
  summary: De,
  headline: Se,
  detail: Re,
  stage: Ne,
  lens: Ie,
  reels: Ee,
  reel: ze,
  sizer: je,
  drum: Ae,
  window: Fe,
  item: Ce,
  lensItem: Le,
  footer: Ye,
  presets: Pe,
  preset: Oe,
  confirm: $e,
  confirmStack: Ue,
  spin: He,
  srOnly: Ke
}, Be = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), Ge = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(W(s, 1), 9) },
  { label: "Monday", value: (s) => gt(W(s, (8 - s.getDay()) % 7 || 7), 9) }
], We = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", className: m.spin, "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Je = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M20 6 9 17l-5-5" }) }), Yt = Array.from({ length: 11 }, (s, t) => t);
function en({
  mode: s = "datetime",
  value: t,
  defaultValue: n = Be,
  onChange: e,
  today: r,
  minDate: c,
  maxDate: h,
  minuteStep: l = 5,
  hourCycle: f = 12,
  locale: d = "en-US",
  presets: p = Ge,
  title: x,
  onConfirm: y,
  labels: w,
  intro: S = !0,
  speed: F = 1,
  paused: A = !1,
  accent: C,
  label: Y = "Date and time",
  className: P,
  style: O
}) {
  const wt = ce(), Ht = `${ie()}-status`, [Kt, kt] = H(n), I = t ?? Kt, vt = G(r ?? t ?? n).getTime(), ot = c?.getTime(), at = h?.getTime(), _t = JSON.stringify(w ?? {}), R = K(() => ({ ...pe, ...JSON.parse(_t) }), [_t]), v = K(() => {
    const o = new Date(vt), a = s === "date" ? { back: 100, ahead: 10 } : null, i = G(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : W(o, -30)), k = G(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: d, today: o, min: i, max: k, minuteStep: l, hourCycle: f, labels: R };
  }, [s, d, vt, ot, at, l, f, R]), M = K(() => ke(v), [v]), Mt = K(() => L(v, M, I), [v, M, I]), [Bt, Gt] = H(S), xt = D(!1), [Wt, X] = H(""), [$, U] = H("idle"), [Jt, bt] = H(null), it = D(null), V = D(null), q = D(null), Q = D([]), ct = D(null), Xt = D({ reel: -1, text: "", at: 0 }), Z = D(null), N = D({ cal: v, reels: M, value: I, onChange: e, labels: R, intro: S, controlled: t !== void 0 });
  N.current = { cal: v, reels: M, value: I, onChange: e, labels: R, intro: S, controlled: t !== void 0 };
  const Tt = (o) => {
    const { cal: a, reels: i, value: k } = N.current, z = ft(a, i, o, k), _ = rt(a, z), T = mt(a, z);
    V.current && V.current.textContent !== _ && (V.current.textContent = _), q.current && q.current.textContent !== T && (q.current.textContent = T);
  }, Dt = D(null);
  Dt.current ??= new ge({ onShown: () => {
  }, onRest: () => {
  } });
  const u = Dt.current;
  u.setHooks({
    onShown: Tt,
    onRest: (o) => {
      const { cal: a, reels: i, value: k, onChange: z, controlled: _ } = N.current, T = _e(a, i, o);
      if (T) {
        u.jump(T.reel, T.index);
        return;
      }
      const b = ft(a, i, o, k);
      b.getTime() !== k.getTime() && (_ || kt(b), z?.(b), X(`${rt(a, b)}. ${mt(a, b)}`), U((tt) => tt === "pending" ? tt : "idle"));
    },
    dim: (o, a, i) => ve(N.current.cal, N.current.reels, i, o, a)
  }), u.instant = wt || A, u.speed = F, st(() => {
    u.setReels(M, L(v, M, N.current.value)), Tt(L(v, M, N.current.value));
  }, [M]);
  const Vt = I.getTime();
  st(() => {
    const o = L(v, M, I);
    u.resting && o.every((a, i) => a === u.index(i)) || u.spinTo(o);
  }, [Vt]), st(() => {
    const o = it.current;
    if (!o) return;
    const a = () => u.setRow(ct.current?.offsetHeight ?? 42);
    a();
    const i = new ResizeObserver(a);
    return i.observe(o), () => i.disconnect();
  }, []), It(() => {
    const o = it.current;
    if (!o) return;
    const a = new IntersectionObserver(
      ([i]) => {
        u.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !xt.current && (xt.current = !0, N.current.intro && !u.instant && u.intro(L(N.current.cal, N.current.reels, N.current.value)), Gt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), u.stop();
    };
  }, []), It(() => {
    const a = Q.current.slice(0, M.length).map((i, k) => {
      if (!i) return null;
      const z = (_) => {
        if (Math.abs(_.deltaY) < Math.abs(_.deltaX)) return;
        _.preventDefault();
        const T = _.deltaMode === 1 ? 16 : _.deltaMode === 2 ? i.clientHeight : 1;
        u.wheelBy(k, _.deltaY * T);
      };
      return i.addEventListener("wheel", z, { passive: !1 }), () => i.removeEventListener("wheel", z);
    });
    return () => a.forEach((i) => i?.());
  }, [M]);
  const qt = (o, a) => {
    if (se(o)) return;
    const i = M[a], k = oe(o.currentTarget) ? -1 : 1, _ = {
      ArrowUp: () => u.step(a, -1),
      ArrowDown: () => u.step(a, 1),
      PageUp: () => u.step(a, -i.page),
      PageDown: () => u.step(a, i.page),
      Home: () => u.jump(a, 0),
      End: () => u.jump(a, i.count - 1),
      ArrowLeft: () => Q.current[a - k]?.focus(),
      ArrowRight: () => Q.current[a + k]?.focus()
    }[o.key];
    if (_) {
      o.preventDefault(), _();
      return;
    }
    if (!ae(o.nativeEvent) || o.key === " ") return;
    const T = performance.now(), b = Xt.current;
    b.text = (b.reel === a && T - b.at <= 600 ? b.text : "") + o.key.toLowerCase(), b.reel = a, b.at = T;
    const tt = u.index(a), Rt = b.text.length === 1 ? 1 : 0;
    for (let ht = Rt; ht < i.count + Rt; ht++) {
      const Nt = (tt + ht) % i.count;
      if (i.keys(Nt).some((re) => re.startsWith(b.text))) {
        o.preventDefault(), u.jump(a, Nt);
        return;
      }
    }
  }, Qt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), Z.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, u.pointerDown(a, o.clientY, o.timeStamp), bt(a));
  }, Zt = (o, a) => {
    const i = Z.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), u.pointerMove(a, o.clientY, o.timeStamp));
  }, St = (o, a) => {
    const i = Z.current;
    if (!(!i || i.reel !== a)) {
      if (Z.current = null, bt(null), !i.moved && o.timeStamp - i.t < 500) {
        const k = o.currentTarget.getBoundingClientRect(), _ = (ct.current?.offsetHeight ?? 42) / (2 * Math.sin(Math.PI / 18)), T = Math.max(-1, Math.min(1, (o.clientY - (k.top + k.height / 2)) / _));
        u.pointerUp(a, o.timeStamp), u.tap(a, Math.asin(T) / (Math.PI / 9));
        return;
      }
      u.pointerUp(a, o.timeStamp);
    }
  }, lt = K(
    () => p === !1 ? [] : p.map((o) => ({ label: o.label, value: typeof o.value == "function" ? o.value(v.today) : o.value })),
    [p, v.today]
  ), te = (o) => {
    const a = L(v, M, o);
    if (u.instant) {
      u.place(a);
      const i = ft(v, M, a, I);
      i.getTime() !== I.getTime() && (t === void 0 && kt(i), e?.(i), X(`${rt(v, i)}. ${mt(v, i)}`), U((k) => k === "pending" ? k : "idle"));
      return;
    }
    u.spinTo(a);
  }, ee = async () => {
    if (!y || $ === "pending") return;
    const o = I, a = rt(v, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (U("pending"), await i), U("done"), X(`${R.done}. ${a}`);
    } catch {
      U("error"), X(`${R.error}. ${a}`);
    }
  }, ne = [
    ["idle", R.confirm],
    [
      "pending",
      /* @__PURE__ */ E(pt, { children: [
        We,
        R.pending
      ] })
    ],
    [
      "done",
      /* @__PURE__ */ E(pt, { children: [
        Je,
        R.done
      ] })
    ],
    ["error", R.error]
  ];
  return /* @__PURE__ */ E(
    "div",
    {
      ref: it,
      role: "group",
      "aria-label": Y,
      className: P ? `${m.root} ${P}` : m.root,
      style: C ? { ...O, "--dr-accent": C } : O,
      "data-mode": s,
      "data-intro": Bt && S && !wt && !A ? "" : void 0,
      children: [
        /* @__PURE__ */ E("div", { className: m.body, children: [
          /* @__PURE__ */ E("div", { className: m.header, children: [
            x && /* @__PURE__ */ g("h3", { className: m.title, children: x }),
            /* @__PURE__ */ E("p", { className: m.summary, "aria-hidden": "true", children: [
              /* @__PURE__ */ g("span", { ref: V, className: m.headline }),
              /* @__PURE__ */ g("span", { ref: q, className: m.detail })
            ] })
          ] }),
          /* @__PURE__ */ E("div", { className: m.stage, children: [
            /* @__PURE__ */ g("div", { className: m.lens, "aria-hidden": "true" }),
            /* @__PURE__ */ g("div", { className: m.reels, children: M.map((o, a) => /* @__PURE__ */ E(
              "div",
              {
                ref: (i) => {
                  Q.current[a] = i;
                },
                className: m.reel,
                "data-align": o.align,
                "data-dragging": Jt === a ? "" : void 0,
                style: { "--dr-i": a },
                role: "spinbutton",
                tabIndex: 0,
                "aria-label": o.label,
                "aria-valuemin": 0,
                "aria-valuemax": o.count - 1,
                "aria-valuenow": Mt[a],
                "aria-valuetext": o.valueText(Mt[a]),
                onKeyDown: (i) => qt(i, a),
                onPointerDown: (i) => Qt(i, a),
                onPointerMove: (i) => Zt(i, a),
                onPointerUp: (i) => St(i, a),
                onPointerCancel: (i) => St(i, a),
                children: [
                  /* @__PURE__ */ g("span", { ref: a === 0 ? ct : void 0, className: m.sizer, "aria-hidden": "true", "data-row": "true", children: o.sizer.map((i) => /* @__PURE__ */ g("span", { children: i }, i)) }),
                  /* @__PURE__ */ g(Xe, { engine: u, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ E("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": R.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === I.getTime(), onClick: () => te(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": $, "aria-disabled": $ === "pending", onClick: ee, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ne.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === $ ? "true" : void 0, "aria-hidden": o === $ ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: Ht, className: m.srOnly, role: "status", "aria-live": "polite", children: Wt })
      ]
    }
  );
}
function Xe({ engine: s, reel: t }) {
  const n = D([]), e = D([]);
  return st(() => {
    s.attach(t, n.current, e.current);
  }, [s, t]), /* @__PURE__ */ E(pt, { children: [
    /* @__PURE__ */ g("span", { className: m.drum, "aria-hidden": "true", children: Yt.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      n.current[r] = c;
    }, className: m.item }, r)) }),
    /* @__PURE__ */ g("span", { className: m.window, "aria-hidden": "true", children: Yt.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      e.current[r] = c;
    }, className: m.lensItem }, r)) })
  ] });
}
export {
  en as DateReel
};
