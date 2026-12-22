import "./date-reel.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { IconLoader2 as se, IconCheck as oe } from "@tabler/icons-react";
import { isComposing as ae, isRTL as ie, isTypeaheadKey as ce } from "@ui-sdk/core";
import { useId as le, useState as z, useMemo as G, useRef as D, useLayoutEffect as st, useEffect as Nt } from "react";
import { u as he } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const et = 17.5, ue = 12.8, ut = 1 / 3, de = 8, me = 58, fe = 70, Et = [6, 7, 9, 9], At = 20 * Math.PI / 180, $t = 11, Ft = ($t - 1) / 2, ge = 0.55, Ct = 2.4, pe = 0.7, dt = (s, t) => (s % t + t) % t, Lt = (s) => (1 - 1 / (s * ge / Ct + 1)) * Ct;
class ye {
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
  hooks;
  constructor(t) {
    this.hooks = t;
  }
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
      h === r.target && r.motion === "rest" || (r.target = h, r.omega = ue, r.showTarget = !0, r.drag = null, r.start = n + me * c, r.motion = "spring", e++);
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
    (!e.wheel || r - e.wheel.at > 200) && (e.wheel = { base: Math.round(e.target), rows: 0, at: r }), e.wheel.rows += n * pe / this.row, e.wheel.at = r, this.aim(e, this.clampTarget(e, e.wheel.base + Math.round(e.wheel.rows)));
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
      const c = Et[Math.min(r, Et.length - 1)], h = t[r];
      let l = h - c;
      e.reel.cyclic || (l = Math.max(0, l), l === h && (l = h === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = h, e.v = 0, e.tau = ut, e.handoff = de, e.motion = "glide", e.start = n + fe * r, e.showTarget = !0;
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
    const h = this.row / (2 * Math.sin(At / 2)), l = 4 * h, f = Math.round(r.pos);
    for (let d = -Ft; d <= Ft; d++) {
      const p = f + d, b = dt(p, $t), y = c.drum[b], v = c.lens[b];
      if (!y || !v) continue;
      const S = r.reel.cyclic || p >= 0 && p < r.reel.count, Y = S ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[b] !== Y && (r.texts[b] = Y, y.textContent = Y, v.textContent = Y);
      const C = S && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[b] !== C && (r.dims[b] = C, y.toggleAttribute("data-dim", C), v.toggleAttribute("data-dim", C));
      const L = (p - r.pos) * At;
      if (Math.abs(L) >= Math.PI / 2) {
        y.style.opacity = "0", v.style.opacity = "0";
        continue;
      }
      const O = Math.cos(L), $ = l / (l + h * (1 - O)), U = `translate3d(0px, ${+(h * Math.sin(L)).toFixed(2)}px, 0px) scale(${+$.toFixed(4)}, ${+(O * $).toFixed(4)})`;
      y.style.transform = U, v.style.transform = U, y.style.opacity = String(+Math.pow(O, 1.5).toFixed(3)), v.style.opacity = "1";
    }
  }
}
const ve = {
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
}, we = 864e5, B = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), j = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), J = (s, t) => Math.round((B(t).getTime() - B(s).getTime()) / we), yt = (s, t) => new Date(s, t + 1, 0).getDate(), Yt = (s) => String(s).padStart(2, "0"), Ut = (s) => s.replace(/\d/g, "0"), Pt = /* @__PURE__ */ new Map();
function F(s, t) {
  const n = s + JSON.stringify(t);
  let e = Pt.get(n);
  return e || Pt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const Ht = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function _e(s) {
  const t = (n) => F(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Kt(s, t) {
  const n = J(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? Ht(e.format(n, "day")) : null;
}
function nt(s, t) {
  return J(s.today, t) === 0 ? Kt(s, t) : F(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = F(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = J(s.today, t);
  let r = Kt(s, t);
  return !r && s.mode === "date" && (r = Ht(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = F(s.locale, { weekday: "long" }).format(t)), r || (r = F(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return F(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
}
function W(s, t, n, e, r, c) {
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
    sizer: [...new Set(Array.from({ length: n }, (h, l) => Ut(e(l))))]
  };
}
function Me(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = J(s.min, s.max) + 1, c = (l) => j(s.min, l), h = F(n, { weekday: "long" });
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
      sizer: [...new Set(Array.from({ length: r }, (l, f) => Ut(nt(s, c(f)))))]
    });
  }
  if (s.mode === "date") {
    const r = F(n, { month: "short" }), c = F(n, { month: "long" }), h = Array.from({ length: 12 }, (d, p) => r.format(new Date(2026, p, 1)));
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
    }), e.push(W("date", t.date, 31, (d) => String(d + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...W("year", t.year, f, (d) => String(l + d), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(W("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(W("hour", t.hour, 24, (c) => Yt(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(W("minute", t.minute, 60 / r, (c) => Yt(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = _e(n);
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
function P(s, t, n) {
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
    const v = n[y];
    switch (b.kind) {
      case "day": {
        const S = j(s.min, v);
        [r, c, h] = [S.getFullYear(), S.getMonth(), S.getDate()];
        break;
      }
      case "month":
        c = v;
        break;
      case "date":
        h = v + 1;
        break;
      case "year":
        r = s.min.getFullYear() + v;
        break;
      case "hour":
        s.hourCycle === 12 ? p = v : l = v;
        break;
      case "minute":
        f = v * s.minuteStep;
        break;
      case "period":
        d = v === 1;
        break;
    }
  }), p !== null && (l = p + (d ? 12 : 0)), s.mode === "date" && ([l, f] = [0, 0]), new Date(r, c, Math.min(h, yt(r, c)), l, f);
}
function xe(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), h = t.findIndex((f) => f.kind === "year"), l = h >= 0 ? s.min.getFullYear() + n[h] : 2026;
  return r + 1 > yt(l, n[c]);
}
function be(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), h = yt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > h ? { reel: e, index: h } : null;
}
const ke = "_root_1ro8s_1", Te = "_body_1ro8s_18", De = "_header_1ro8s_24", Se = "_title_1ro8s_29", Re = "_summary_1ro8s_37", Ie = "_headline_1ro8s_43", Ne = "_detail_1ro8s_44", Ee = "_stage_1ro8s_65", Ae = "_lens_1ro8s_72", Fe = "_reels_1ro8s_86", Ce = "_reel_1ro8s_86", Le = "_sizer_1ro8s_113", Ye = "_drum_1ro8s_126", Pe = "_window_1ro8s_127", Oe = "_item_1ro8s_155", $e = "_lensItem_1ro8s_156", Ue = "_footer_1ro8s_195", He = "_presets_1ro8s_205", Ke = "_preset_1ro8s_205", ze = "_confirm_1ro8s_212", Ge = "_confirmStack_1ro8s_280", We = "_spin_1ro8s_303", Be = "_srOnly_1ro8s_332", m = {
  root: ke,
  body: Te,
  header: De,
  title: Se,
  summary: Re,
  headline: Ie,
  detail: Ne,
  stage: Ee,
  lens: Ae,
  reels: Fe,
  reel: Ce,
  sizer: Le,
  drum: Ye,
  window: Pe,
  item: Oe,
  lensItem: $e,
  footer: Ue,
  presets: He,
  preset: Ke,
  confirm: ze,
  confirmStack: Ge,
  spin: We,
  srOnly: Be
}, je = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), Je = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(j(s, 1), 9) },
  { label: "Monday", value: (s) => gt(j(s, (8 - s.getDay()) % 7 || 7), 9) }
], Xe = /* @__PURE__ */ g(se, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", className: m.spin, "aria-hidden": "true" }), Ve = /* @__PURE__ */ g(oe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Ot = Array.from({ length: 11 }, (s, t) => t);
function sn({
  mode: s = "datetime",
  value: t,
  defaultValue: n = je,
  onChange: e,
  today: r,
  minDate: c,
  maxDate: h,
  minuteStep: l = 5,
  hourCycle: f = 12,
  locale: d = "en-US",
  presets: p = Je,
  title: b,
  onConfirm: y,
  labels: v,
  intro: S = !0,
  speed: Y = 1,
  paused: C = !1,
  accent: L,
  label: O = "Date and time",
  className: $,
  style: U
}) {
  const vt = he(), zt = `${le()}-status`, [Gt, wt] = z(n), N = t ?? Gt, _t = B(r ?? t ?? n).getTime(), ot = c?.getTime(), at = h?.getTime(), Mt = JSON.stringify(v ?? {}), R = G(() => ({ ...ve, ...JSON.parse(Mt) }), [Mt]), _ = G(() => {
    const o = new Date(_t), a = s === "date" ? { back: 100, ahead: 10 } : null, i = B(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : j(o, -30)), w = B(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: d, today: o, min: i, max: w, minuteStep: l, hourCycle: f, labels: R };
  }, [s, d, _t, ot, at, l, f, R]), x = G(() => Me(_), [_]), xt = G(() => P(_, x, N), [_, x, N]), [Wt, Bt] = z(S), bt = D(!1), [jt, X] = z(""), [H, K] = z("idle"), [Jt, kt] = z(null), it = D(null), V = D(null), q = D(null), Q = D([]), ct = D(null), Xt = D({ reel: -1, text: "", at: 0 }), Z = D(null), I = D({ cal: _, reels: x, value: N, onChange: e, labels: R, intro: S, controlled: t !== void 0 });
  I.current = { cal: _, reels: x, value: N, onChange: e, labels: R, intro: S, controlled: t !== void 0 };
  const Tt = (o) => {
    const { cal: a, reels: i, value: w } = I.current, A = ft(a, i, o, w), M = rt(a, A), T = mt(a, A);
    V.current && V.current.textContent !== M && (V.current.textContent = M), q.current && q.current.textContent !== T && (q.current.textContent = T);
  }, Dt = D(null);
  Dt.current ??= new ye({ onShown: () => {
  }, onRest: () => {
  } });
  const u = Dt.current;
  u.setHooks({
    onShown: Tt,
    onRest: (o) => {
      const { cal: a, reels: i, value: w, onChange: A, controlled: M } = I.current, T = be(a, i, o);
      if (T) {
        u.jump(T.reel, T.index);
        return;
      }
      const k = ft(a, i, o, w);
      k.getTime() !== w.getTime() && (M || wt(k), A?.(k), X(`${rt(a, k)}. ${mt(a, k)}`), K((tt) => tt === "pending" ? tt : "idle"));
    },
    dim: (o, a, i) => xe(I.current.cal, I.current.reels, i, o, a)
  }), u.instant = vt || C, u.speed = Y, st(() => {
    u.setReels(x, P(_, x, I.current.value)), Tt(P(_, x, I.current.value));
  }, [x]);
  const Vt = N.getTime();
  st(() => {
    const o = P(_, x, N);
    u.resting && o.every((a, i) => a === u.index(i)) || u.spinTo(o);
  }, [Vt]), st(() => {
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
        u.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !bt.current && (bt.current = !0, I.current.intro && !u.instant && u.intro(P(I.current.cal, I.current.reels, I.current.value)), Bt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), u.stop();
    };
  }, []), Nt(() => {
    const a = Q.current.slice(0, x.length).map((i, w) => {
      if (!i) return null;
      const A = (M) => {
        if (Math.abs(M.deltaY) < Math.abs(M.deltaX)) return;
        M.preventDefault();
        const T = M.deltaMode === 1 ? 16 : M.deltaMode === 2 ? i.clientHeight : 1;
        u.wheelBy(w, M.deltaY * T);
      };
      return i.addEventListener("wheel", A, { passive: !1 }), () => i.removeEventListener("wheel", A);
    });
    return () => a.forEach((i) => i?.());
  }, [x]);
  const qt = (o, a) => {
    if (ae(o)) return;
    const i = x[a], w = ie(o.currentTarget) ? -1 : 1, M = {
      ArrowUp: () => u.step(a, -1),
      ArrowDown: () => u.step(a, 1),
      PageUp: () => u.step(a, -i.page),
      PageDown: () => u.step(a, i.page),
      Home: () => u.jump(a, 0),
      End: () => u.jump(a, i.count - 1),
      ArrowLeft: () => Q.current[a - w]?.focus(),
      ArrowRight: () => Q.current[a + w]?.focus()
    }[o.key];
    if (M) {
      o.preventDefault(), M();
      return;
    }
    if (!ce(o.nativeEvent) || o.key === " ") return;
    const T = performance.now(), k = Xt.current;
    k.text = (k.reel === a && T - k.at <= 600 ? k.text : "") + o.key.toLowerCase(), k.reel = a, k.at = T;
    const tt = u.index(a), Rt = k.text.length === 1 ? 1 : 0;
    for (let ht = Rt; ht < i.count + Rt; ht++) {
      const It = (tt + ht) % i.count;
      if (i.keys(It).some((re) => re.startsWith(k.text))) {
        o.preventDefault(), u.jump(a, It);
        return;
      }
    }
  }, Qt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), Z.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, u.pointerDown(a, o.clientY, o.timeStamp), kt(a));
  }, Zt = (o, a) => {
    const i = Z.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), u.pointerMove(a, o.clientY, o.timeStamp));
  }, St = (o, a) => {
    const i = Z.current;
    if (!(!i || i.reel !== a)) {
      if (Z.current = null, kt(null), !i.moved && o.timeStamp - i.t < 500) {
        const w = o.currentTarget.getBoundingClientRect(), M = (ct.current?.offsetHeight ?? 42) / (2 * Math.sin(Math.PI / 18)), T = Math.max(-1, Math.min(1, (o.clientY - (w.top + w.height / 2)) / M));
        u.pointerUp(a, o.timeStamp), u.tap(a, Math.asin(T) / (Math.PI / 9));
        return;
      }
      u.pointerUp(a, o.timeStamp);
    }
  }, lt = G(
    () => p === !1 ? [] : p.map((o) => ({ label: o.label, value: typeof o.value == "function" ? o.value(_.today) : o.value })),
    [p, _.today]
  ), te = (o) => {
    const a = P(_, x, o);
    if (u.instant) {
      u.place(a);
      const i = ft(_, x, a, N);
      i.getTime() !== N.getTime() && (t === void 0 && wt(i), e?.(i), X(`${rt(_, i)}. ${mt(_, i)}`), K((w) => w === "pending" ? w : "idle"));
      return;
    }
    u.spinTo(a);
  }, ee = async () => {
    if (!y || H === "pending") return;
    const o = N, a = rt(_, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (K("pending"), await i), K("done"), X(`${R.done}. ${a}`);
    } catch {
      K("error"), X(`${R.error}. ${a}`);
    }
  }, ne = [
    ["idle", R.confirm],
    [
      "pending",
      /* @__PURE__ */ E(pt, { children: [
        Xe,
        R.pending
      ] })
    ],
    [
      "done",
      /* @__PURE__ */ E(pt, { children: [
        Ve,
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
      "aria-label": O,
      className: $ ? `${m.root} ${$}` : m.root,
      style: L ? { ...U, "--dr-accent": L, "--dr-accent-hover": `color-mix(in oklab, ${L} 84%, var(--pui-foreground))` } : U,
      "data-mode": s,
      "data-intro": Wt && S && !vt && !C ? "" : void 0,
      children: [
        /* @__PURE__ */ E("div", { className: m.body, children: [
          /* @__PURE__ */ E("div", { className: m.header, children: [
            b && /* @__PURE__ */ g("h3", { className: m.title, children: b }),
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
                  /* @__PURE__ */ g(qe, { engine: u, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ E("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": R.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === N.getTime(), onClick: () => te(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": H, "aria-disabled": H === "pending", onClick: ee, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ne.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === H ? "true" : void 0, "aria-hidden": o === H ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: zt, className: m.srOnly, role: "status", "aria-live": "polite", children: jt })
      ]
    }
  );
}
function qe({ engine: s, reel: t }) {
  const n = D([]), e = D([]);
  return st(() => {
    s.attach(t, n.current, e.current);
  }, [s, t]), /* @__PURE__ */ E(pt, { children: [
    /* @__PURE__ */ g("span", { className: m.drum, "aria-hidden": "true", children: Ot.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      n.current[r] = c;
    }, className: m.item }, r)) }),
    /* @__PURE__ */ g("span", { className: m.window, "aria-hidden": "true", children: Ot.map((r) => /* @__PURE__ */ g("span", { ref: (c) => {
      e.current[r] = c;
    }, className: m.lensItem }, r)) })
  ] });
}
export {
  sn as DateReel
};
