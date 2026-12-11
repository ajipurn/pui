import "./date-reel.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { useId as re, useState as z, useMemo as B, useRef as T, useLayoutEffect as st, useEffect as Nt } from "react";
import { u as se } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
const et = 17.5, oe = 12.8, ut = 1 / 3, ae = 8, ie = 58, ce = 70, It = [6, 7, 9, 9], Et = 20 * Math.PI / 180, Pt = 11, At = (Pt - 1) / 2, le = 0.55, Ft = 2.4, he = 0.7, dt = (s, t) => (s % t + t) % t, Ct = (s) => (1 - 1 / (s * le / Ft + 1)) * Ft;
class ue {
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
      h === r.target && r.motion === "rest" || (r.target = h, r.omega = oe, r.showTarget = !0, r.drag = null, r.start = n + ie * c, r.motion = "spring", e++);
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
    (!e.wheel || r - e.wheel.at > 200) && (e.wheel = { base: Math.round(e.target), rows: 0, at: r }), e.wheel.rows += n * he / this.row, e.wheel.at = r, this.aim(e, this.clampTarget(e, e.wheel.base + Math.round(e.wheel.rows)));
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
    const p = e.reel.cyclic || e.pos >= 0 && e.pos <= e.reel.count - 1, b = this.clampTarget(e, Math.round(e.pos + d * ut)), y = b - e.pos;
    if (!this.instant && p && Math.abs(d) > 0.5 && Math.sign(y) === Math.sign(d) && Math.abs(y) > 0.5) {
      e.v = d, e.target = b, e.tau = Math.min(1, Math.max(0.05, y / d)), e.handoff = et, e.motion = "glide", e.start = 0, this.run();
      return;
    }
    e.v = p ? d : 0, this.aim(e, this.clampTarget(e, Math.round(e.pos)));
  }
  /** Spin every reel into place from a little way off, one after another. */
  intro(t) {
    if (this.instant) return;
    const n = performance.now();
    this.wheels.forEach((e, r) => {
      const c = It[Math.min(r, It.length - 1)], h = t[r];
      let l = h - c;
      e.reel.cyclic || (l = Math.max(0, l), l === h && (l = h === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = h, e.v = 0, e.tau = ut, e.handoff = ae, e.motion = "glide", e.start = n + ce * r, e.showTarget = !0;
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
    const h = this.row / (2 * Math.sin(Et / 2)), l = 4 * h, f = Math.round(r.pos);
    for (let d = -At; d <= At; d++) {
      const p = f + d, b = dt(p, Pt), y = c.drum[b], w = c.lens[b];
      if (!y || !w) continue;
      const D = r.reel.cyclic || p >= 0 && p < r.reel.count, L = D ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[b] !== L && (r.texts[b] = L, y.textContent = L, w.textContent = L);
      const F = D && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[b] !== F && (r.dims[b] = F, y.toggleAttribute("data-dim", F), w.toggleAttribute("data-dim", F));
      const q = (p - r.pos) * Et;
      if (Math.abs(q) >= Math.PI / 2) {
        y.style.opacity = "0", w.style.opacity = "0";
        continue;
      }
      const P = Math.cos(q), O = l / (l + h * (1 - P)), $ = `translate3d(0px, ${+(h * Math.sin(q)).toFixed(2)}px, 0px) scale(${+O.toFixed(4)}, ${+(P * O).toFixed(4)})`;
      y.style.transform = $, w.style.transform = $, y.style.opacity = String(+Math.pow(P, 1.5).toFixed(3)), w.style.opacity = "1";
    }
  }
}
const de = {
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
}, me = 864e5, G = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), W = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), J = (s, t) => Math.round((G(t).getTime() - G(s).getTime()) / me), yt = (s, t) => new Date(s, t + 1, 0).getDate(), Lt = (s) => String(s).padStart(2, "0"), Ot = (s) => s.replace(/\d/g, "0"), qt = /* @__PURE__ */ new Map();
function A(s, t) {
  const n = s + JSON.stringify(t);
  let e = qt.get(n);
  return e || qt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const $t = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function fe(s) {
  const t = (n) => A(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Kt(s, t) {
  const n = J(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? $t(e.format(n, "day")) : null;
}
function nt(s, t) {
  return J(s.today, t) === 0 ? Kt(s, t) : A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = A(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = J(s.today, t);
  let r = Kt(s, t);
  return !r && s.mode === "date" && (r = $t(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = A(s.locale, { weekday: "long" }).format(t)), r || (r = A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return A(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
}
function j(s, t, n, e, r, c) {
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
function ge(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = J(s.min, s.max) + 1, c = (l) => W(s.min, l), h = A(n, { weekday: "long" });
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
    const r = A(n, { month: "short" }), c = A(n, { month: "long" }), h = Array.from({ length: 12 }, (d, p) => r.format(new Date(2026, p, 1)));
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
    }), e.push(j("date", t.date, 31, (d) => String(d + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...j("year", t.year, f, (d) => String(l + d), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(j("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(j("hour", t.hour, 24, (c) => Lt(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(j("minute", t.minute, 60 / r, (c) => Lt(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = fe(n);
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
  let r = e.getFullYear(), c = e.getMonth(), h = e.getDate(), l = e.getHours(), f = e.getMinutes(), d = l >= 12, p = null;
  return t.forEach((b, y) => {
    const w = n[y];
    switch (b.kind) {
      case "day": {
        const D = W(s.min, w);
        [r, c, h] = [D.getFullYear(), D.getMonth(), D.getDate()];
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
function pe(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), h = t.findIndex((f) => f.kind === "year"), l = h >= 0 ? s.min.getFullYear() + n[h] : 2026;
  return r + 1 > yt(l, n[c]);
}
function ye(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), h = yt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > h ? { reel: e, index: h } : null;
}
const we = "_root_huqid_1", ve = "_body_huqid_38", _e = "_header_huqid_44", Me = "_title_huqid_50", xe = "_summary_huqid_60", ke = "_headline_huqid_66", be = "_detail_huqid_67", Te = "_stage_huqid_87", De = "_lens_huqid_94", Se = "_reels_huqid_108", Re = "_reel_huqid_108", Ne = "_sizer_huqid_144", Ie = "_drum_huqid_157", Ee = "_window_huqid_158", Ae = "_item_huqid_185", Fe = "_lensItem_huqid_186", Ce = "_footer_huqid_225", Le = "_presets_huqid_235", qe = "_preset_huqid_235", Ye = "_confirm_huqid_282", Pe = "_confirmStack_huqid_317", Oe = "_spin_huqid_340", $e = "_srOnly_huqid_359", m = {
  root: we,
  body: ve,
  header: _e,
  title: Me,
  summary: xe,
  headline: ke,
  detail: be,
  stage: Te,
  lens: De,
  reels: Se,
  reel: Re,
  sizer: Ne,
  drum: Ie,
  window: Ee,
  item: Ae,
  lensItem: Fe,
  footer: Ce,
  presets: Le,
  preset: qe,
  confirm: Ye,
  confirmStack: Pe,
  spin: Oe,
  srOnly: $e
}, Ke = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), Ue = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(W(s, 1), 9) },
  { label: "Monday", value: (s) => gt(W(s, (8 - s.getDay()) % 7 || 7), 9) }
], He = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", className: m.spin, "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), ze = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M20 6 9 17l-5-5" }) }), Yt = Array.from({ length: 11 }, (s, t) => t);
function Xe({
  mode: s = "datetime",
  value: t,
  defaultValue: n = Ke,
  onChange: e,
  today: r,
  minDate: c,
  maxDate: h,
  minuteStep: l = 5,
  hourCycle: f = 12,
  locale: d = "en-US",
  presets: p = Ue,
  title: b,
  onConfirm: y,
  labels: w,
  intro: D = !0,
  speed: L = 1,
  paused: F = !1,
  accent: q,
  label: P = "Date and time",
  className: O,
  style: $
}) {
  const wt = se(), Ut = `${re()}-status`, [Ht, vt] = z(n), I = t ?? Ht, _t = G(r ?? t ?? n).getTime(), ot = c?.getTime(), at = h?.getTime(), Mt = JSON.stringify(w ?? {}), S = B(() => ({ ...de, ...JSON.parse(Mt) }), [Mt]), _ = B(() => {
    const o = new Date(_t), a = s === "date" ? { back: 100, ahead: 10 } : null, i = G(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : W(o, -30)), k = G(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: d, today: o, min: i, max: k, minuteStep: l, hourCycle: f, labels: S };
  }, [s, d, _t, ot, at, l, f, S]), x = B(() => ge(_), [_]), xt = B(() => Y(_, x, I), [_, x, I]), [zt, Bt] = z(D), kt = T(!1), [jt, X] = z(""), [K, U] = z("idle"), [Gt, bt] = z(null), it = T(null), V = T(null), Q = T(null), Z = T([]), ct = T(null), Wt = T({ text: "", at: 0 }), tt = T(null), R = T({ cal: _, reels: x, value: I, onChange: e, labels: S, intro: D, controlled: t !== void 0 });
  R.current = { cal: _, reels: x, value: I, onChange: e, labels: S, intro: D, controlled: t !== void 0 };
  const Tt = (o) => {
    const { cal: a, reels: i, value: k } = R.current, N = ft(a, i, o, k), M = rt(a, N), v = mt(a, N);
    V.current && V.current.textContent !== M && (V.current.textContent = M), Q.current && Q.current.textContent !== v && (Q.current.textContent = v);
  }, Dt = T(null);
  Dt.current ??= new ue({ onShown: () => {
  }, onRest: () => {
  } });
  const u = Dt.current;
  u.setHooks({
    onShown: Tt,
    onRest: (o) => {
      const { cal: a, reels: i, value: k, onChange: N, controlled: M } = R.current, v = ye(a, i, o);
      if (v) {
        u.jump(v.reel, v.index);
        return;
      }
      const C = ft(a, i, o, k);
      C.getTime() !== k.getTime() && (M || vt(C), N?.(C), X(`${rt(a, C)}. ${mt(a, C)}`), U((H) => H === "pending" ? H : "idle"));
    },
    dim: (o, a, i) => pe(R.current.cal, R.current.reels, i, o, a)
  }), u.instant = wt || F, u.speed = L, st(() => {
    u.setReels(x, Y(_, x, R.current.value)), Tt(Y(_, x, R.current.value));
  }, [x]);
  const Jt = I.getTime();
  st(() => {
    const o = Y(_, x, I);
    u.resting && o.every((a, i) => a === u.index(i)) || u.spinTo(o);
  }, [Jt]), st(() => {
    const o = it.current;
    if (!o) return;
    const a = () => u.setRow(ct.current?.offsetHeight ?? 42);
    a();
    const i = new ResizeObserver(a);
    return i.observe(o), () => i.disconnect();
  }, []), Nt(() => {
    const o = it.current;
    if (!o) return;
    const a = new IntersectionObserver(
      ([i]) => {
        u.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !kt.current && (kt.current = !0, R.current.intro && !u.instant && u.intro(Y(R.current.cal, R.current.reels, R.current.value)), Bt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), u.stop();
    };
  }, []), Nt(() => {
    const a = Z.current.slice(0, x.length).map((i, k) => {
      if (!i) return null;
      const N = (M) => {
        if (Math.abs(M.deltaY) < Math.abs(M.deltaX)) return;
        M.preventDefault();
        const v = M.deltaMode === 1 ? 16 : M.deltaMode === 2 ? i.clientHeight : 1;
        u.wheelBy(k, M.deltaY * v);
      };
      return i.addEventListener("wheel", N, { passive: !1 }), () => i.removeEventListener("wheel", N);
    });
    return () => a.forEach((i) => i?.());
  }, [x]);
  const Xt = (o, a) => {
    const i = x[a], N = {
      ArrowUp: () => u.step(a, -1),
      ArrowDown: () => u.step(a, 1),
      PageUp: () => u.step(a, -i.page),
      PageDown: () => u.step(a, i.page),
      Home: () => u.jump(a, 0),
      End: () => u.jump(a, i.count - 1),
      ArrowLeft: () => Z.current[a - 1]?.focus(),
      ArrowRight: () => Z.current[a + 1]?.focus()
    }[o.key];
    if (N) {
      o.preventDefault(), N();
      return;
    }
    if (o.key.length !== 1 || o.ctrlKey || o.metaKey || o.altKey || o.key === " ") return;
    const M = performance.now(), v = Wt.current;
    v.text = M - v.at > 600 ? o.key.toLowerCase() : v.text + o.key.toLowerCase(), v.at = M;
    const C = u.index(a), H = v.text.length === 1 ? 1 : 0;
    for (let ht = H; ht < i.count + H; ht++) {
      const Rt = (C + ht) % i.count;
      if (i.keys(Rt).some((ne) => ne.startsWith(v.text))) {
        o.preventDefault(), u.jump(a, Rt);
        return;
      }
    }
  }, Vt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), tt.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, u.pointerDown(a, o.clientY, o.timeStamp), bt(a));
  }, Qt = (o, a) => {
    const i = tt.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), u.pointerMove(a, o.clientY, o.timeStamp));
  }, St = (o, a) => {
    const i = tt.current;
    if (!(!i || i.reel !== a)) {
      if (tt.current = null, bt(null), !i.moved && o.timeStamp - i.t < 500) {
        const k = o.currentTarget.getBoundingClientRect(), M = (ct.current?.offsetHeight ?? 42) / (2 * Math.sin(Math.PI / 18)), v = Math.max(-1, Math.min(1, (o.clientY - (k.top + k.height / 2)) / M));
        u.pointerUp(a, o.timeStamp), u.tap(a, Math.asin(v) / (Math.PI / 9));
        return;
      }
      u.pointerUp(a, o.timeStamp);
    }
  }, lt = B(
    () => p === !1 ? [] : p.map((o) => ({ label: o.label, value: typeof o.value == "function" ? o.value(_.today) : o.value })),
    [p, _.today]
  ), Zt = (o) => {
    const a = Y(_, x, o);
    if (u.instant) {
      u.place(a);
      const i = ft(_, x, a, I);
      i.getTime() !== I.getTime() && (t === void 0 && vt(i), e?.(i), X(`${rt(_, i)}. ${mt(_, i)}`), U((k) => k === "pending" ? k : "idle"));
      return;
    }
    u.spinTo(a);
  }, te = async () => {
    if (!y || K === "pending") return;
    const o = I, a = rt(_, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (U("pending"), await i), U("done"), X(`${S.done}. ${a}`);
    } catch {
      U("error"), X(`${S.error}. ${a}`);
    }
  }, ee = [
    ["idle", S.confirm],
    [
      "pending",
      /* @__PURE__ */ E(pt, { children: [
        He,
        S.pending
      ] })
    ],
    [
      "done",
      /* @__PURE__ */ E(pt, { children: [
        ze,
        S.done
      ] })
    ],
    ["error", S.error]
  ];
  return /* @__PURE__ */ E(
    "div",
    {
      ref: it,
      role: "group",
      "aria-label": P,
      className: O ? `${m.root} ${O}` : m.root,
      style: q ? { ...$, "--dr-accent": q } : $,
      "data-mode": s,
      "data-intro": zt && D && !wt && !F ? "" : void 0,
      children: [
        /* @__PURE__ */ E("div", { className: m.body, children: [
          /* @__PURE__ */ E("div", { className: m.header, children: [
            b && /* @__PURE__ */ g("h3", { className: m.title, children: b }),
            /* @__PURE__ */ E("p", { className: m.summary, "aria-hidden": "true", children: [
              /* @__PURE__ */ g("span", { ref: V, className: m.headline }),
              /* @__PURE__ */ g("span", { ref: Q, className: m.detail })
            ] })
          ] }),
          /* @__PURE__ */ E("div", { className: m.stage, children: [
            /* @__PURE__ */ g("div", { className: m.lens, "aria-hidden": "true" }),
            /* @__PURE__ */ g("div", { className: m.reels, children: x.map((o, a) => /* @__PURE__ */ E(
              "div",
              {
                ref: (i) => {
                  Z.current[a] = i;
                },
                className: m.reel,
                "data-align": o.align,
                "data-dragging": Gt === a ? "" : void 0,
                style: { "--dr-i": a },
                role: "spinbutton",
                tabIndex: 0,
                "aria-label": o.label,
                "aria-valuemin": 0,
                "aria-valuemax": o.count - 1,
                "aria-valuenow": xt[a],
                "aria-valuetext": o.valueText(xt[a]),
                onKeyDown: (i) => Xt(i, a),
                onPointerDown: (i) => Vt(i, a),
                onPointerMove: (i) => Qt(i, a),
                onPointerUp: (i) => St(i, a),
                onPointerCancel: (i) => St(i, a),
                children: [
                  /* @__PURE__ */ g("span", { ref: a === 0 ? ct : void 0, className: m.sizer, "aria-hidden": "true", "data-row": "true", children: o.sizer.map((i) => /* @__PURE__ */ g("span", { children: i }, i)) }),
                  /* @__PURE__ */ g(Be, { engine: u, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ E("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": S.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === I.getTime(), onClick: () => Zt(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": K, "aria-disabled": K === "pending", onClick: te, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ee.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === K ? "true" : void 0, "aria-hidden": o === K ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: Ut, className: m.srOnly, role: "status", "aria-live": "polite", children: jt })
      ]
    }
  );
}
function Be({ engine: s, reel: t }) {
  const n = T([]), e = T([]);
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
  Xe as DateReel
};
