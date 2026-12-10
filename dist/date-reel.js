import "./date-reel.css";
import { jsxs as I, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { useState as O, useEffect as yt, useId as se, useMemo as j, useRef as T, useLayoutEffect as st } from "react";
const et = 17.5, oe = 12.8, ht = 1 / 3, ae = 8, ie = 58, ce = 70, Et = [6, 7, 9, 9], It = 20 * Math.PI / 180, $t = 11, At = ($t - 1) / 2, le = 0.55, Ft = 2.4, de = 0.7, ut = (s, t) => (s % t + t) % t, Lt = (s) => (1 - 1 / (s * le / Ft + 1)) * Ft;
class he {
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
      const d = this.nearest(r, t[c]);
      d === r.target && r.motion === "rest" || (r.target = d, r.omega = oe, r.showTarget = !0, r.drag = null, r.start = n + ie * c, r.motion = "spring", e++);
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
    (!e.wheel || r - e.wheel.at > 200) && (e.wheel = { base: Math.round(e.target), rows: 0, at: r }), e.wheel.rows += n * de / this.row, e.wheel.at = r, this.aim(e, this.clampTarget(e, e.wheel.base + Math.round(e.wheel.rows)));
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
    const r = e.drag.samples, [c, d] = r[0], [l, f] = r[r.length - 1], u = n - l < 60 && l > c ? (f - d) / (l - c) * 1e3 : 0;
    e.drag = null;
    const p = e.reel.cyclic || e.pos >= 0 && e.pos <= e.reel.count - 1, b = this.clampTarget(e, Math.round(e.pos + u * ht)), y = b - e.pos;
    if (!this.instant && p && Math.abs(u) > 0.5 && Math.sign(y) === Math.sign(u) && Math.abs(y) > 0.5) {
      e.v = u, e.target = b, e.tau = Math.min(1, Math.max(0.05, y / u)), e.handoff = et, e.motion = "glide", e.start = 0, this.run();
      return;
    }
    e.v = p ? u : 0, this.aim(e, this.clampTarget(e, Math.round(e.pos)));
  }
  /** Spin every reel into place from a little way off, one after another. */
  intro(t) {
    if (this.instant) return;
    const n = performance.now();
    this.wheels.forEach((e, r) => {
      const c = Et[Math.min(r, Et.length - 1)], d = t[r];
      let l = d - c;
      e.reel.cyclic || (l = Math.max(0, l), l === d && (l = d === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = d, e.v = 0, e.tau = ht, e.handoff = ae, e.motion = "glide", e.start = n + ce * r, e.showTarget = !0;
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
    return t.reel.cyclic ? ut(n, t.reel.count) : Math.min(t.reel.count - 1, Math.max(0, n));
  }
  clampTarget(t, n) {
    return t.reel.cyclic ? n : Math.min(t.reel.count - 1, Math.max(0, n));
  }
  /** The representative of an entry nearest the reel's course: the short way round on a cyclic reel. */
  nearest(t, n) {
    if (!t.reel.cyclic) return this.clampTarget(t, n);
    const e = t.reel.count, r = Math.round(t.target);
    let c = ut(n - r, e);
    return c > e / 2 && (c -= e), r + c;
  }
  rubberband(t, n) {
    if (t.reel.cyclic) return n;
    const e = t.reel.count - 1;
    return n < 0 ? -Lt(-n) : n > e ? e + Lt(n - e) : n;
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
    const r = t.pos - t.target, c = Math.exp(-t.omega * n), d = t.v + t.omega * r, l = (r + d * n) * c;
    t.v = (t.v - t.omega * d * n) * c, t.pos = t.target + l, Math.abs(l) < 1e-3 && Math.abs(t.v) < 0.01 && (t.pos = t.target, t.v = 0, t.motion = "rest");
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
    this.wheels.forEach((c, d) => this.drawWheel(d, t || r, n)), r && (this.shownKey = e, this.hooks.onShown(n));
  }
  drawWheel(t, n, e = this.shown()) {
    const r = this.wheels[t], c = this.nodes[t];
    if (!r || !c || !n && r.pos === r.drawn) return;
    r.drawn = r.pos;
    const d = this.row / (2 * Math.sin(It / 2)), l = 4 * d, f = Math.round(r.pos);
    for (let u = -At; u <= At; u++) {
      const p = f + u, b = ut(p, $t), y = c.drum[b], w = c.lens[b];
      if (!y || !w) continue;
      const D = r.reel.cyclic || p >= 0 && p < r.reel.count, C = D ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[b] !== C && (r.texts[b] = C, y.textContent = C, w.textContent = C);
      const F = D && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[b] !== F && (r.dims[b] = F, y.toggleAttribute("data-dim", F), w.toggleAttribute("data-dim", F));
      const Y = (p - r.pos) * It;
      if (Math.abs(Y) >= Math.PI / 2) {
        y.style.opacity = "0", w.style.opacity = "0";
        continue;
      }
      const $ = Math.cos(Y), K = l / (l + d * (1 - $)), U = `translate3d(0px, ${+(d * Math.sin(Y)).toFixed(2)}px, 0px) scale(${+K.toFixed(4)}, ${+($ * K).toFixed(4)})`;
      y.style.transform = U, w.style.transform = U, y.style.opacity = String(+Math.pow($, 1.5).toFixed(3)), w.style.opacity = "1";
    }
  }
}
const ue = {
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
}, me = 864e5, W = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), J = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), X = (s, t) => Math.round((W(t).getTime() - W(s).getTime()) / me), wt = (s, t) => new Date(s, t + 1, 0).getDate(), Ct = (s) => String(s).padStart(2, "0"), Kt = (s) => s.replace(/\d/g, "0"), Yt = /* @__PURE__ */ new Map();
function A(s, t) {
  const n = s + JSON.stringify(t);
  let e = Yt.get(n);
  return e || Yt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const Ut = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function fe(s) {
  const t = (n) => A(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Ht(s, t) {
  const n = X(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? Ut(e.format(n, "day")) : null;
}
function nt(s, t) {
  return X(s.today, t) === 0 ? Ht(s, t) : A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = A(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = X(s.today, t);
  let r = Ht(s, t);
  return !r && s.mode === "date" && (r = Ut(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = A(s.locale, { weekday: "long" }).format(t)), r || (r = A(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return A(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
}
function G(s, t, n, e, r, c) {
  return {
    kind: s,
    label: t,
    count: n,
    cyclic: !0,
    align: c,
    page: r,
    text: e,
    valueText: e,
    keys: (d) => [e(d)],
    sizer: [...new Set(Array.from({ length: n }, (d, l) => Kt(e(l))))]
  };
}
function ge(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = X(s.min, s.max) + 1, c = (l) => J(s.min, l), d = A(n, { weekday: "long" });
    e.push({
      kind: "day",
      label: t.day,
      count: r,
      cyclic: !1,
      align: "end",
      page: 7,
      text: (l) => nt(s, c(l)),
      valueText: (l) => nt(s, c(l)),
      keys: (l) => [nt(s, c(l)).toLowerCase(), String(c(l).getDate()), d.format(c(l)).toLowerCase()],
      sizer: [...new Set(Array.from({ length: r }, (l, f) => Kt(nt(s, c(f)))))]
    });
  }
  if (s.mode === "date") {
    const r = A(n, { month: "short" }), c = A(n, { month: "long" }), d = Array.from({ length: 12 }, (u, p) => r.format(new Date(2026, p, 1)));
    e.push({
      kind: "month",
      label: t.month,
      count: 12,
      cyclic: !0,
      align: "end",
      page: 3,
      text: (u) => d[u],
      valueText: (u) => c.format(new Date(2026, u, 1)),
      keys: (u) => [d[u].toLowerCase(), c.format(new Date(2026, u, 1)).toLowerCase()],
      sizer: [...new Set(d)]
    }), e.push(G("date", t.date, 31, (u) => String(u + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...G("year", t.year, f, (u) => String(l + u), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(G("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(G("hour", t.hour, 24, (c) => Ct(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(G("minute", t.minute, 60 / r, (c) => Ct(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = fe(n);
      e.push({
        kind: "period",
        label: t.period,
        count: 2,
        cyclic: !1,
        align: "start",
        page: 1,
        text: (d) => c[d],
        valueText: (d) => c[d],
        keys: (d) => [c[d].toLowerCase()],
        sizer: c
      });
    }
  }
  return e;
}
function P(s, t, n) {
  return t.map((e) => {
    switch (e.kind) {
      case "day":
        return Math.min(e.count - 1, Math.max(0, X(s.min, n)));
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
  let r = e.getFullYear(), c = e.getMonth(), d = e.getDate(), l = e.getHours(), f = e.getMinutes(), u = l >= 12, p = null;
  return t.forEach((b, y) => {
    const w = n[y];
    switch (b.kind) {
      case "day": {
        const D = J(s.min, w);
        [r, c, d] = [D.getFullYear(), D.getMonth(), D.getDate()];
        break;
      }
      case "month":
        c = w;
        break;
      case "date":
        d = w + 1;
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
        u = w === 1;
        break;
    }
  }), p !== null && (l = p + (u ? 12 : 0)), s.mode === "date" && ([l, f] = [0, 0]), new Date(r, c, Math.min(d, wt(r, c)), l, f);
}
function pe(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), d = t.findIndex((f) => f.kind === "year"), l = d >= 0 ? s.min.getFullYear() + n[d] : 2026;
  return r + 1 > wt(l, n[c]);
}
function ye(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), d = wt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > d ? { reel: e, index: d } : null;
}
const Pt = "(prefers-reduced-motion: reduce)";
function we() {
  const [s, t] = O(() => typeof matchMedia == "function" && matchMedia(Pt).matches);
  return yt(() => {
    const n = matchMedia(Pt), e = () => t(n.matches);
    return e(), n.addEventListener("change", e), () => n.removeEventListener("change", e);
  }, []), s;
}
const ve = "_root_1li4d_1", Me = "_body_1li4d_38", _e = "_header_1li4d_44", xe = "_title_1li4d_50", ke = "_summary_1li4d_60", be = "_headline_1li4d_66", Te = "_detail_1li4d_67", De = "_stage_1li4d_87", Se = "_lens_1li4d_94", Re = "_reels_1li4d_108", Ne = "_reel_1li4d_108", Ee = "_sizer_1li4d_144", Ie = "_drum_1li4d_157", Ae = "_window_1li4d_158", Fe = "_item_1li4d_185", Le = "_lensItem_1li4d_186", Ce = "_footer_1li4d_225", Ye = "_presets_1li4d_235", Pe = "_preset_1li4d_235", Oe = "_confirm_1li4d_282", $e = "_confirmStack_1li4d_317", Ke = "_spin_1li4d_340", Ue = "_srOnly_1li4d_359", m = {
  root: ve,
  body: Me,
  header: _e,
  title: xe,
  summary: ke,
  headline: be,
  detail: Te,
  stage: De,
  lens: Se,
  reels: Re,
  reel: Ne,
  sizer: Ee,
  drum: Ie,
  window: Ae,
  item: Fe,
  lensItem: Le,
  footer: Ce,
  presets: Ye,
  preset: Pe,
  confirm: Oe,
  confirmStack: $e,
  spin: Ke,
  srOnly: Ue
}, He = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), ze = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(J(s, 1), 9) },
  { label: "Monday", value: (s) => gt(J(s, (8 - s.getDay()) % 7 || 7), 9) }
], Be = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", className: m.spin, "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), je = /* @__PURE__ */ g("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ g("path", { d: "M20 6 9 17l-5-5" }) }), Ot = Array.from({ length: 11 }, (s, t) => t);
function Xe({
  mode: s = "datetime",
  value: t,
  defaultValue: n = He,
  onChange: e,
  today: r,
  minDate: c,
  maxDate: d,
  minuteStep: l = 5,
  hourCycle: f = 12,
  locale: u = "en-US",
  presets: p = ze,
  title: b,
  onConfirm: y,
  labels: w,
  intro: D = !0,
  speed: C = 1,
  paused: F = !1,
  accent: Y,
  label: $ = "Date and time",
  className: K,
  style: U
}) {
  const vt = we(), zt = `${se()}-status`, [Bt, Mt] = O(n), E = t ?? Bt, _t = W(r ?? t ?? n).getTime(), ot = c?.getTime(), at = d?.getTime(), xt = JSON.stringify(w ?? {}), S = j(() => ({ ...ue, ...JSON.parse(xt) }), [xt]), M = j(() => {
    const o = new Date(_t), a = s === "date" ? { back: 100, ahead: 10 } : null, i = W(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : J(o, -30)), k = W(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: u, today: o, min: i, max: k, minuteStep: l, hourCycle: f, labels: S };
  }, [s, u, _t, ot, at, l, f, S]), x = j(() => ge(M), [M]), kt = j(() => P(M, x, E), [M, x, E]), [jt, Gt] = O(D), bt = T(!1), [Wt, q] = O(""), [H, z] = O("idle"), [Jt, Tt] = O(null), it = T(null), V = T(null), Q = T(null), Z = T([]), ct = T(null), Xt = T({ text: "", at: 0 }), tt = T(null), R = T({ cal: M, reels: x, value: E, onChange: e, labels: S, intro: D, controlled: t !== void 0 });
  R.current = { cal: M, reels: x, value: E, onChange: e, labels: S, intro: D, controlled: t !== void 0 };
  const Dt = (o) => {
    const { cal: a, reels: i, value: k } = R.current, N = ft(a, i, o, k), _ = rt(a, N), v = mt(a, N);
    V.current && V.current.textContent !== _ && (V.current.textContent = _), Q.current && Q.current.textContent !== v && (Q.current.textContent = v);
  }, St = T(null);
  St.current ??= new he({ onShown: () => {
  }, onRest: () => {
  } });
  const h = St.current;
  h.setHooks({
    onShown: Dt,
    onRest: (o) => {
      const { cal: a, reels: i, value: k, onChange: N, controlled: _ } = R.current, v = ye(a, i, o);
      if (v) {
        h.jump(v.reel, v.index);
        return;
      }
      const L = ft(a, i, o, k);
      L.getTime() !== k.getTime() && (_ || Mt(L), N?.(L), q(`${rt(a, L)}. ${mt(a, L)}`), z((B) => B === "pending" ? B : "idle"));
    },
    dim: (o, a, i) => pe(R.current.cal, R.current.reels, i, o, a)
  }), h.instant = vt || F, h.speed = C, st(() => {
    h.setReels(x, P(M, x, R.current.value)), Dt(P(M, x, R.current.value));
  }, [x]);
  const qt = E.getTime();
  st(() => {
    const o = P(M, x, E);
    h.resting && o.every((a, i) => a === h.index(i)) || h.spinTo(o);
  }, [qt]), st(() => {
    const o = it.current;
    if (!o) return;
    const a = () => h.setRow(ct.current?.offsetHeight ?? 42);
    a();
    const i = new ResizeObserver(a);
    return i.observe(o), () => i.disconnect();
  }, []), yt(() => {
    const o = it.current;
    if (!o) return;
    const a = new IntersectionObserver(
      ([i]) => {
        h.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !bt.current && (bt.current = !0, R.current.intro && !h.instant && h.intro(P(R.current.cal, R.current.reels, R.current.value)), Gt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), h.stop();
    };
  }, []), yt(() => {
    const a = Z.current.slice(0, x.length).map((i, k) => {
      if (!i) return null;
      const N = (_) => {
        if (Math.abs(_.deltaY) < Math.abs(_.deltaX)) return;
        _.preventDefault();
        const v = _.deltaMode === 1 ? 16 : _.deltaMode === 2 ? i.clientHeight : 1;
        h.wheelBy(k, _.deltaY * v);
      };
      return i.addEventListener("wheel", N, { passive: !1 }), () => i.removeEventListener("wheel", N);
    });
    return () => a.forEach((i) => i?.());
  }, [x]);
  const Vt = (o, a) => {
    const i = x[a], N = {
      ArrowUp: () => h.step(a, -1),
      ArrowDown: () => h.step(a, 1),
      PageUp: () => h.step(a, -i.page),
      PageDown: () => h.step(a, i.page),
      Home: () => h.jump(a, 0),
      End: () => h.jump(a, i.count - 1),
      ArrowLeft: () => Z.current[a - 1]?.focus(),
      ArrowRight: () => Z.current[a + 1]?.focus()
    }[o.key];
    if (N) {
      o.preventDefault(), N();
      return;
    }
    if (o.key.length !== 1 || o.ctrlKey || o.metaKey || o.altKey || o.key === " ") return;
    const _ = performance.now(), v = Xt.current;
    v.text = _ - v.at > 600 ? o.key.toLowerCase() : v.text + o.key.toLowerCase(), v.at = _;
    const L = h.index(a), B = v.text.length === 1 ? 1 : 0;
    for (let dt = B; dt < i.count + B; dt++) {
      const Nt = (L + dt) % i.count;
      if (i.keys(Nt).some((re) => re.startsWith(v.text))) {
        o.preventDefault(), h.jump(a, Nt);
        return;
      }
    }
  }, Qt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), tt.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, h.pointerDown(a, o.clientY, o.timeStamp), Tt(a));
  }, Zt = (o, a) => {
    const i = tt.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), h.pointerMove(a, o.clientY, o.timeStamp));
  }, Rt = (o, a) => {
    const i = tt.current;
    if (!(!i || i.reel !== a)) {
      if (tt.current = null, Tt(null), !i.moved && o.timeStamp - i.t < 500) {
        const k = o.currentTarget.getBoundingClientRect(), _ = (ct.current?.offsetHeight ?? 42) / (2 * Math.sin(Math.PI / 18)), v = Math.max(-1, Math.min(1, (o.clientY - (k.top + k.height / 2)) / _));
        h.pointerUp(a, o.timeStamp), h.tap(a, Math.asin(v) / (Math.PI / 9));
        return;
      }
      h.pointerUp(a, o.timeStamp);
    }
  }, lt = j(
    () => p === !1 ? [] : p.map((o) => ({ label: o.label, value: typeof o.value == "function" ? o.value(M.today) : o.value })),
    [p, M.today]
  ), te = (o) => {
    const a = P(M, x, o);
    if (h.instant) {
      h.place(a);
      const i = ft(M, x, a, E);
      i.getTime() !== E.getTime() && (t === void 0 && Mt(i), e?.(i), q(`${rt(M, i)}. ${mt(M, i)}`), z((k) => k === "pending" ? k : "idle"));
      return;
    }
    h.spinTo(a);
  }, ee = async () => {
    if (!y || H === "pending") return;
    const o = E, a = rt(M, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (z("pending"), await i), z("done"), q(`${S.done}. ${a}`);
    } catch {
      z("error"), q(`${S.error}. ${a}`);
    }
  }, ne = [
    ["idle", S.confirm],
    [
      "pending",
      /* @__PURE__ */ I(pt, { children: [
        Be,
        S.pending
      ] })
    ],
    [
      "done",
      /* @__PURE__ */ I(pt, { children: [
        je,
        S.done
      ] })
    ],
    ["error", S.error]
  ];
  return /* @__PURE__ */ I(
    "div",
    {
      ref: it,
      role: "group",
      "aria-label": $,
      className: K ? `${m.root} ${K}` : m.root,
      style: Y ? { ...U, "--dr-accent": Y } : U,
      "data-mode": s,
      "data-intro": jt && D && !vt && !F ? "" : void 0,
      children: [
        /* @__PURE__ */ I("div", { className: m.body, children: [
          /* @__PURE__ */ I("div", { className: m.header, children: [
            b && /* @__PURE__ */ g("h3", { className: m.title, children: b }),
            /* @__PURE__ */ I("p", { className: m.summary, "aria-hidden": "true", children: [
              /* @__PURE__ */ g("span", { ref: V, className: m.headline }),
              /* @__PURE__ */ g("span", { ref: Q, className: m.detail })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { className: m.stage, children: [
            /* @__PURE__ */ g("div", { className: m.lens, "aria-hidden": "true" }),
            /* @__PURE__ */ g("div", { className: m.reels, children: x.map((o, a) => /* @__PURE__ */ I(
              "div",
              {
                ref: (i) => {
                  Z.current[a] = i;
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
                "aria-valuenow": kt[a],
                "aria-valuetext": o.valueText(kt[a]),
                onKeyDown: (i) => Vt(i, a),
                onPointerDown: (i) => Qt(i, a),
                onPointerMove: (i) => Zt(i, a),
                onPointerUp: (i) => Rt(i, a),
                onPointerCancel: (i) => Rt(i, a),
                children: [
                  /* @__PURE__ */ g("span", { ref: a === 0 ? ct : void 0, className: m.sizer, "aria-hidden": "true", "data-row": "true", children: o.sizer.map((i) => /* @__PURE__ */ g("span", { children: i }, i)) }),
                  /* @__PURE__ */ g(Ge, { engine: h, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ I("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": S.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === E.getTime(), onClick: () => te(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": H, "aria-disabled": H === "pending", onClick: ee, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ne.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === H ? "true" : void 0, "aria-hidden": o === H ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: zt, className: m.srOnly, role: "status", "aria-live": "polite", children: Wt })
      ]
    }
  );
}
function Ge({ engine: s, reel: t }) {
  const n = T([]), e = T([]);
  return st(() => {
    s.attach(t, n.current, e.current);
  }, [s, t]), /* @__PURE__ */ I(pt, { children: [
    /* @__PURE__ */ g("span", { className: m.drum, "aria-hidden": "true", children: Ot.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      n.current[r] = c;
    }, className: m.item }, r)) }),
    /* @__PURE__ */ g("span", { className: m.window, "aria-hidden": "true", children: Ot.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      e.current[r] = c;
    }, className: m.lensItem }, r)) })
  ] });
}
export {
  Xe as DateReel
};
