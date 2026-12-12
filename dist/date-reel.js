import "./date-reel.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { isComposing as se, isRTL as oe, isTypeaheadKey as ae } from "@ui-sdk/core";
import { useId as ie, useState as K, useMemo as z, useRef as D, useLayoutEffect as st, useEffect as It } from "react";
import { u as ce } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const et = 17.5, le = 12.8, ht = 1 / 3, ue = 8, he = 58, de = 70, Et = [6, 7, 9, 9], jt = 20 * Math.PI / 180, Ot = 11, At = (Ot - 1) / 2, me = 0.55, Ft = 2.4, fe = 0.7, dt = (s, t) => (s % t + t) % t, Ct = (s) => (1 - 1 / (s * me / Ft + 1)) * Ft;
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
      tau: ht,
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
      const u = this.nearest(r, t[c]);
      u === r.target && r.motion === "rest" || (r.target = u, r.omega = le, r.showTarget = !0, r.drag = null, r.start = n + he * c, r.motion = "spring", e++);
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
    const r = e.drag.samples, [c, u] = r[0], [l, f] = r[r.length - 1], d = n - l < 60 && l > c ? (f - u) / (l - c) * 1e3 : 0;
    e.drag = null;
    const p = e.reel.cyclic || e.pos >= 0 && e.pos <= e.reel.count - 1, k = this.clampTarget(e, Math.round(e.pos + d * ht)), y = k - e.pos;
    if (!this.instant && p && Math.abs(d) > 0.5 && Math.sign(y) === Math.sign(d) && Math.abs(y) > 0.5) {
      e.v = d, e.target = k, e.tau = Math.min(1, Math.max(0.05, y / d)), e.handoff = et, e.motion = "glide", e.start = 0, this.run();
      return;
    }
    e.v = p ? d : 0, this.aim(e, this.clampTarget(e, Math.round(e.pos)));
  }
  /** Spin every reel into place from a little way off, one after another. */
  intro(t) {
    if (this.instant) return;
    const n = performance.now();
    this.wheels.forEach((e, r) => {
      const c = Et[Math.min(r, Et.length - 1)], u = t[r];
      let l = u - c;
      e.reel.cyclic || (l = Math.max(0, l), l === u && (l = u === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = u, e.v = 0, e.tau = ht, e.handoff = ue, e.motion = "glide", e.start = n + de * r, e.showTarget = !0;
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
    return n < 0 ? -Ct(-n) : n > e ? e + Ct(n - e) : n;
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
    const r = t.pos - t.target, c = Math.exp(-t.omega * n), u = t.v + t.omega * r, l = (r + u * n) * c;
    t.v = (t.v - t.omega * u * n) * c, t.pos = t.target + l, Math.abs(l) < 1e-3 && Math.abs(t.v) < 0.01 && (t.pos = t.target, t.v = 0, t.motion = "rest");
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
    this.wheels.forEach((c, u) => this.drawWheel(u, t || r, n)), r && (this.shownKey = e, this.hooks.onShown(n));
  }
  drawWheel(t, n, e = this.shown()) {
    const r = this.wheels[t], c = this.nodes[t];
    if (!r || !c || !n && r.pos === r.drawn) return;
    r.drawn = r.pos;
    const u = this.row / (2 * Math.sin(jt / 2)), l = 4 * u, f = Math.round(r.pos);
    for (let d = -At; d <= At; d++) {
      const p = f + d, k = dt(p, Ot), y = c.drum[k], w = c.lens[k];
      if (!y || !w) continue;
      const S = r.reel.cyclic || p >= 0 && p < r.reel.count, C = S ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[k] !== C && (r.texts[k] = C, y.textContent = C, w.textContent = C);
      const F = S && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[k] !== F && (r.dims[k] = F, y.toggleAttribute("data-dim", F), w.toggleAttribute("data-dim", F));
      const L = (p - r.pos) * jt;
      if (Math.abs(L) >= Math.PI / 2) {
        y.style.opacity = "0", w.style.opacity = "0";
        continue;
      }
      const P = Math.cos(L), O = l / (l + u * (1 - P)), $ = `translate3d(0px, ${+(u * Math.sin(L)).toFixed(2)}px, 0px) scale(${+O.toFixed(4)}, ${+(P * O).toFixed(4)})`;
      y.style.transform = $, w.style.transform = $, y.style.opacity = String(+Math.pow(P, 1.5).toFixed(3)), w.style.opacity = "1";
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
}, ye = 864e5, G = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), W = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), J = (s, t) => Math.round((G(t).getTime() - G(s).getTime()) / ye), yt = (s, t) => new Date(s, t + 1, 0).getDate(), Lt = (s) => String(s).padStart(2, "0"), $t = (s) => s.replace(/\d/g, "0"), Yt = /* @__PURE__ */ new Map();
function A(s, t) {
  const n = s + JSON.stringify(t);
  let e = Yt.get(n);
  return e || Yt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const Ut = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function we(s) {
  const t = (n) => A(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Ht(s, t) {
  const n = J(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? Ut(e.format(n, "day")) : null;
}
function nt(s, t) {
  return J(s.today, t) === 0 ? Ht(s, t) : A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = A(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = J(s.today, t);
  let r = Ht(s, t);
  return !r && s.mode === "date" && (r = Ut(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = A(s.locale, { weekday: "long" }).format(t)), r || (r = A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return A(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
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
    keys: (u) => [e(u)],
    sizer: [...new Set(Array.from({ length: n }, (u, l) => $t(e(l))))]
  };
}
function ve(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = J(s.min, s.max) + 1, c = (l) => W(s.min, l), u = A(n, { weekday: "long" });
    e.push({
      kind: "day",
      label: t.day,
      count: r,
      cyclic: !1,
      align: "end",
      page: 7,
      text: (l) => nt(s, c(l)),
      valueText: (l) => nt(s, c(l)),
      keys: (l) => [nt(s, c(l)).toLowerCase(), String(c(l).getDate()), u.format(c(l)).toLowerCase()],
      sizer: [...new Set(Array.from({ length: r }, (l, f) => $t(nt(s, c(f)))))]
    });
  }
  if (s.mode === "date") {
    const r = A(n, { month: "short" }), c = A(n, { month: "long" }), u = Array.from({ length: 12 }, (d, p) => r.format(new Date(2026, p, 1)));
    e.push({
      kind: "month",
      label: t.month,
      count: 12,
      cyclic: !0,
      align: "end",
      page: 3,
      text: (d) => u[d],
      valueText: (d) => c.format(new Date(2026, d, 1)),
      keys: (d) => [u[d].toLowerCase(), c.format(new Date(2026, d, 1)).toLowerCase()],
      sizer: [...new Set(u)]
    }), e.push(B("date", t.date, 31, (d) => String(d + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...B("year", t.year, f, (d) => String(l + d), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(B("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(B("hour", t.hour, 24, (c) => Lt(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(B("minute", t.minute, 60 / r, (c) => Lt(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = we(n);
      e.push({
        kind: "period",
        label: t.period,
        count: 2,
        cyclic: !1,
        align: "start",
        page: 1,
        text: (u) => c[u],
        valueText: (u) => c[u],
        keys: (u) => [c[u].toLowerCase()],
        sizer: c
      });
    }
  }
  return e;
}
function Y(s, t, n) {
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
  let r = e.getFullYear(), c = e.getMonth(), u = e.getDate(), l = e.getHours(), f = e.getMinutes(), d = l >= 12, p = null;
  return t.forEach((k, y) => {
    const w = n[y];
    switch (k.kind) {
      case "day": {
        const S = W(s.min, w);
        [r, c, u] = [S.getFullYear(), S.getMonth(), S.getDate()];
        break;
      }
      case "month":
        c = w;
        break;
      case "date":
        u = w + 1;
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
  }), p !== null && (l = p + (d ? 12 : 0)), s.mode === "date" && ([l, f] = [0, 0]), new Date(r, c, Math.min(u, yt(r, c)), l, f);
}
function _e(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), u = t.findIndex((f) => f.kind === "year"), l = u >= 0 ? s.min.getFullYear() + n[u] : 2026;
  return r + 1 > yt(l, n[c]);
}
function Me(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), u = yt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > u ? { reel: e, index: u } : null;
}
const xe = "_root_j5u4e_1", ke = "_body_j5u4e_24", be = "_header_j5u4e_30", Te = "_title_j5u4e_35", De = "_summary_j5u4e_43", Se = "_headline_j5u4e_49", Re = "_detail_j5u4e_50", Ne = "_stage_j5u4e_71", Ie = "_lens_j5u4e_78", Ee = "_reels_j5u4e_92", je = "_reel_j5u4e_92", Ae = "_sizer_j5u4e_119", Fe = "_drum_j5u4e_132", Ce = "_window_j5u4e_133", Le = "_item_j5u4e_161", Ye = "_lensItem_j5u4e_162", Pe = "_footer_j5u4e_201", Oe = "_presets_j5u4e_211", $e = "_preset_j5u4e_211", Ue = "_confirm_j5u4e_218", He = "_confirmStack_j5u4e_285", Ke = "_spin_j5u4e_308", ze = "_srOnly_j5u4e_337", m = {
  root: xe,
  body: ke,
  header: be,
  title: Te,
  summary: De,
  headline: Se,
  detail: Re,
  stage: Ne,
  lens: Ie,
  reels: Ee,
  reel: je,
  sizer: Ae,
  drum: Fe,
  window: Ce,
  item: Le,
  lensItem: Ye,
  footer: Pe,
  presets: Oe,
  preset: $e,
  confirm: Ue,
  confirmStack: He,
  spin: Ke,
  srOnly: ze
}, Be = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), Ge = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(W(s, 1), 9) },
  { label: "Monday", value: (s) => gt(W(s, (8 - s.getDay()) % 7 || 7), 9) }
], We = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", className: m.spin, "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Je = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M20 6 9 17l-5-5" }) }), Pt = Array.from({ length: 11 }, (s, t) => t);
function en({
  mode: s = "datetime",
  value: t,
  defaultValue: n = Be,
  onChange: e,
  today: r,
  minDate: c,
  maxDate: u,
  minuteStep: l = 5,
  hourCycle: f = 12,
  locale: d = "en-US",
  presets: p = Ge,
  title: k,
  onConfirm: y,
  labels: w,
  intro: S = !0,
  speed: C = 1,
  paused: F = !1,
  accent: L,
  label: P = "Date and time",
  className: O,
  style: $
}) {
  const wt = ce(), Kt = `${ie()}-status`, [zt, vt] = K(n), I = t ?? zt, _t = G(r ?? t ?? n).getTime(), ot = c?.getTime(), at = u?.getTime(), Mt = JSON.stringify(w ?? {}), R = z(() => ({ ...pe, ...JSON.parse(Mt) }), [Mt]), _ = z(() => {
    const o = new Date(_t), a = s === "date" ? { back: 100, ahead: 10 } : null, i = G(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : W(o, -30)), v = G(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: d, today: o, min: i, max: v, minuteStep: l, hourCycle: f, labels: R };
  }, [s, d, _t, ot, at, l, f, R]), x = z(() => ve(_), [_]), xt = z(() => Y(_, x, I), [_, x, I]), [Bt, Gt] = K(S), kt = D(!1), [Wt, X] = K(""), [U, H] = K("idle"), [Jt, bt] = K(null), it = D(null), V = D(null), q = D(null), Q = D([]), ct = D(null), Xt = D({ reel: -1, text: "", at: 0 }), Z = D(null), N = D({ cal: _, reels: x, value: I, onChange: e, labels: R, intro: S, controlled: t !== void 0 });
  N.current = { cal: _, reels: x, value: I, onChange: e, labels: R, intro: S, controlled: t !== void 0 };
  const Tt = (o) => {
    const { cal: a, reels: i, value: v } = N.current, j = ft(a, i, o, v), M = rt(a, j), T = mt(a, j);
    V.current && V.current.textContent !== M && (V.current.textContent = M), q.current && q.current.textContent !== T && (q.current.textContent = T);
  }, Dt = D(null);
  Dt.current ??= new ge({ onShown: () => {
  }, onRest: () => {
  } });
  const h = Dt.current;
  h.setHooks({
    onShown: Tt,
    onRest: (o) => {
      const { cal: a, reels: i, value: v, onChange: j, controlled: M } = N.current, T = Me(a, i, o);
      if (T) {
        h.jump(T.reel, T.index);
        return;
      }
      const b = ft(a, i, o, v);
      b.getTime() !== v.getTime() && (M || vt(b), j?.(b), X(`${rt(a, b)}. ${mt(a, b)}`), H((tt) => tt === "pending" ? tt : "idle"));
    },
    dim: (o, a, i) => _e(N.current.cal, N.current.reels, i, o, a)
  }), h.instant = wt || F, h.speed = C, st(() => {
    h.setReels(x, Y(_, x, N.current.value)), Tt(Y(_, x, N.current.value));
  }, [x]);
  const Vt = I.getTime();
  st(() => {
    const o = Y(_, x, I);
    h.resting && o.every((a, i) => a === h.index(i)) || h.spinTo(o);
  }, [Vt]), st(() => {
    const o = it.current;
    if (!o) return;
    const a = () => h.setRow(ct.current?.offsetHeight ?? 42);
    a();
    const i = new ResizeObserver(a);
    return i.observe(o), () => i.disconnect();
  }, []), It(() => {
    const o = it.current;
    if (!o) return;
    const a = new IntersectionObserver(
      ([i]) => {
        h.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !kt.current && (kt.current = !0, N.current.intro && !h.instant && h.intro(Y(N.current.cal, N.current.reels, N.current.value)), Gt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), h.stop();
    };
  }, []), It(() => {
    const a = Q.current.slice(0, x.length).map((i, v) => {
      if (!i) return null;
      const j = (M) => {
        if (Math.abs(M.deltaY) < Math.abs(M.deltaX)) return;
        M.preventDefault();
        const T = M.deltaMode === 1 ? 16 : M.deltaMode === 2 ? i.clientHeight : 1;
        h.wheelBy(v, M.deltaY * T);
      };
      return i.addEventListener("wheel", j, { passive: !1 }), () => i.removeEventListener("wheel", j);
    });
    return () => a.forEach((i) => i?.());
  }, [x]);
  const qt = (o, a) => {
    if (se(o)) return;
    const i = x[a], v = oe(o.currentTarget) ? -1 : 1, M = {
      ArrowUp: () => h.step(a, -1),
      ArrowDown: () => h.step(a, 1),
      PageUp: () => h.step(a, -i.page),
      PageDown: () => h.step(a, i.page),
      Home: () => h.jump(a, 0),
      End: () => h.jump(a, i.count - 1),
      ArrowLeft: () => Q.current[a - v]?.focus(),
      ArrowRight: () => Q.current[a + v]?.focus()
    }[o.key];
    if (M) {
      o.preventDefault(), M();
      return;
    }
    if (!ae(o.nativeEvent) || o.key === " ") return;
    const T = performance.now(), b = Xt.current;
    b.text = (b.reel === a && T - b.at <= 600 ? b.text : "") + o.key.toLowerCase(), b.reel = a, b.at = T;
    const tt = h.index(a), Rt = b.text.length === 1 ? 1 : 0;
    for (let ut = Rt; ut < i.count + Rt; ut++) {
      const Nt = (tt + ut) % i.count;
      if (i.keys(Nt).some((re) => re.startsWith(b.text))) {
        o.preventDefault(), h.jump(a, Nt);
        return;
      }
    }
  }, Qt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), Z.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, h.pointerDown(a, o.clientY, o.timeStamp), bt(a));
  }, Zt = (o, a) => {
    const i = Z.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), h.pointerMove(a, o.clientY, o.timeStamp));
  }, St = (o, a) => {
    const i = Z.current;
    if (!(!i || i.reel !== a)) {
      if (Z.current = null, bt(null), !i.moved && o.timeStamp - i.t < 500) {
        const v = o.currentTarget.getBoundingClientRect(), M = (ct.current?.offsetHeight ?? 42) / (2 * Math.sin(Math.PI / 18)), T = Math.max(-1, Math.min(1, (o.clientY - (v.top + v.height / 2)) / M));
        h.pointerUp(a, o.timeStamp), h.tap(a, Math.asin(T) / (Math.PI / 9));
        return;
      }
      h.pointerUp(a, o.timeStamp);
    }
  }, lt = z(
    () => p === !1 ? [] : p.map((o) => ({ label: o.label, value: typeof o.value == "function" ? o.value(_.today) : o.value })),
    [p, _.today]
  ), te = (o) => {
    const a = Y(_, x, o);
    if (h.instant) {
      h.place(a);
      const i = ft(_, x, a, I);
      i.getTime() !== I.getTime() && (t === void 0 && vt(i), e?.(i), X(`${rt(_, i)}. ${mt(_, i)}`), H((v) => v === "pending" ? v : "idle"));
      return;
    }
    h.spinTo(a);
  }, ee = async () => {
    if (!y || U === "pending") return;
    const o = I, a = rt(_, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (H("pending"), await i), H("done"), X(`${R.done}. ${a}`);
    } catch {
      H("error"), X(`${R.error}. ${a}`);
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
      "aria-label": P,
      className: O ? `${m.root} ${O}` : m.root,
      style: L ? { ...$, "--dr-accent": L } : $,
      "data-mode": s,
      "data-intro": Bt && S && !wt && !F ? "" : void 0,
      children: [
        /* @__PURE__ */ E("div", { className: m.body, children: [
          /* @__PURE__ */ E("div", { className: m.header, children: [
            k && /* @__PURE__ */ g("h3", { className: m.title, children: k }),
            /* @__PURE__ */ E("p", { className: m.summary, "aria-hidden": "true", children: [
              /* @__PURE__ */ g("span", { ref: V, className: m.headline }),
              /* @__PURE__ */ g("span", { ref: q, className: m.detail })
            ] })
          ] }),
          /* @__PURE__ */ E("div", { className: m.stage, children: [
            /* @__PURE__ */ g("div", { className: m.lens, "aria-hidden": "true" }),
            /* @__PURE__ */ g("div", { className: m.reels, children: x.map((o, a) => /* @__PURE__ */ E(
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
                "aria-valuenow": xt[a],
                "aria-valuetext": o.valueText(xt[a]),
                onKeyDown: (i) => qt(i, a),
                onPointerDown: (i) => Qt(i, a),
                onPointerMove: (i) => Zt(i, a),
                onPointerUp: (i) => St(i, a),
                onPointerCancel: (i) => St(i, a),
                children: [
                  /* @__PURE__ */ g("span", { ref: a === 0 ? ct : void 0, className: m.sizer, "aria-hidden": "true", "data-row": "true", children: o.sizer.map((i) => /* @__PURE__ */ g("span", { children: i }, i)) }),
                  /* @__PURE__ */ g(Xe, { engine: h, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ E("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": R.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === I.getTime(), onClick: () => te(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": U, "aria-disabled": U === "pending", onClick: ee, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ne.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === U ? "true" : void 0, "aria-hidden": o === U ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: Kt, className: m.srOnly, role: "status", "aria-live": "polite", children: Wt })
      ]
    }
  );
}
function Xe({ engine: s, reel: t }) {
  const n = D([]), e = D([]);
  return st(() => {
    s.attach(t, n.current, e.current);
  }, [s, t]), /* @__PURE__ */ E(pt, { children: [
    /* @__PURE__ */ g("span", { className: m.drum, "aria-hidden": "true", children: Pt.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      n.current[r] = c;
    }, className: m.item }, r)) }),
    /* @__PURE__ */ g("span", { className: m.window, "aria-hidden": "true", children: Pt.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      e.current[r] = c;
    }, className: m.lensItem }, r)) })
  ] });
}
export {
  en as DateReel
};
