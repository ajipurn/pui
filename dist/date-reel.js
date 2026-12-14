import "./date-reel.css";
import "./pui-foundation.css";
import { jsxs as E, Fragment as pt, jsx as g } from "react/jsx-runtime";
import { IconLoader2 as se, IconCheck as oe } from "@tabler/icons-react";
import { isComposing as ae, isRTL as ie, isTypeaheadKey as ce } from "@ui-sdk/core";
import { useId as le, useState as K, useMemo as z, useRef as D, useLayoutEffect as st, useEffect as Nt } from "react";
import { u as ue } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
const et = 17.5, he = 12.8, ht = 1 / 3, de = 8, me = 58, fe = 70, Et = [6, 7, 9, 9], At = 20 * Math.PI / 180, Ot = 11, Ft = (Ot - 1) / 2, ge = 0.55, Ct = 2.4, pe = 0.7, dt = (s, t) => (s % t + t) % t, Lt = (s) => (1 - 1 / (s * ge / Ct + 1)) * Ct;
class ye {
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
      u === r.target && r.motion === "rest" || (r.target = u, r.omega = he, r.showTarget = !0, r.drag = null, r.start = n + me * c, r.motion = "spring", e++);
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
    const r = e.drag.samples, [c, u] = r[0], [l, f] = r[r.length - 1], d = n - l < 60 && l > c ? (f - u) / (l - c) * 1e3 : 0;
    e.drag = null;
    const p = e.reel.cyclic || e.pos >= 0 && e.pos <= e.reel.count - 1, b = this.clampTarget(e, Math.round(e.pos + d * ht)), y = b - e.pos;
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
      const c = Et[Math.min(r, Et.length - 1)], u = t[r];
      let l = u - c;
      e.reel.cyclic || (l = Math.max(0, l), l === u && (l = u === e.reel.count - 1 ? 0 : e.reel.count - 1)), e.pos = l, e.target = u, e.v = 0, e.tau = ht, e.handoff = de, e.motion = "glide", e.start = n + fe * r, e.showTarget = !0;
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
    const u = this.row / (2 * Math.sin(At / 2)), l = 4 * u, f = Math.round(r.pos);
    for (let d = -Ft; d <= Ft; d++) {
      const p = f + d, b = dt(p, Ot), y = c.drum[b], w = c.lens[b];
      if (!y || !w) continue;
      const S = r.reel.cyclic || p >= 0 && p < r.reel.count, L = S ? r.reel.text(this.clampIndex(r, p)) : "";
      r.texts[b] !== L && (r.texts[b] = L, y.textContent = L, w.textContent = L);
      const C = S && !!this.hooks.dim?.(t, this.clampIndex(r, p), e);
      r.dims[b] !== C && (r.dims[b] = C, y.toggleAttribute("data-dim", C), w.toggleAttribute("data-dim", C));
      const q = (p - r.pos) * At;
      if (Math.abs(q) >= Math.PI / 2) {
        y.style.opacity = "0", w.style.opacity = "0";
        continue;
      }
      const P = Math.cos(q), O = l / (l + u * (1 - P)), $ = `translate3d(0px, ${+(u * Math.sin(q)).toFixed(2)}px, 0px) scale(${+O.toFixed(4)}, ${+(P * O).toFixed(4)})`;
      y.style.transform = $, w.style.transform = $, y.style.opacity = String(+Math.pow(P, 1.5).toFixed(3)), w.style.opacity = "1";
    }
  }
}
const we = {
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
}, ve = 864e5, W = (s) => new Date(s.getFullYear(), s.getMonth(), s.getDate()), B = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + t), j = (s, t) => Math.round((W(t).getTime() - W(s).getTime()) / ve), yt = (s, t) => new Date(s, t + 1, 0).getDate(), qt = (s) => String(s).padStart(2, "0"), $t = (s) => s.replace(/\d/g, "0"), Yt = /* @__PURE__ */ new Map();
function F(s, t) {
  const n = s + JSON.stringify(t);
  let e = Yt.get(n);
  return e || Yt.set(n, e = new Intl.DateTimeFormat(s, t)), e;
}
const Ut = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
function _e(s) {
  const t = (n) => F(s, { hour: "numeric", hour12: !0 }).formatToParts(new Date(2026, 0, 1, n)).find((e) => e.type === "dayPeriod")?.value ?? (n < 12 ? "AM" : "PM");
  return [t(9), t(21)];
}
function Ht(s, t) {
  const n = j(s.today, t), e = new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" });
  return Math.abs(n) <= 1 ? Ut(e.format(n, "day")) : null;
}
function nt(s, t) {
  return j(s.today, t) === 0 ? Ht(s, t) : F(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t);
}
function rt(s, t) {
  const n = F(s.locale, { hour: "numeric", minute: "2-digit", hourCycle: s.hourCycle === 12 ? "h12" : "h23" }).format(t);
  if (s.mode === "time") return n;
  const e = j(s.today, t);
  let r = Ht(s, t);
  return !r && s.mode === "date" && (r = Ut(new Intl.RelativeTimeFormat(s.locale, { numeric: "auto" }).format(e, "day"))), !r && e > 1 && e < 7 && (r = F(s.locale, { weekday: "long" }).format(t)), r || (r = F(s.locale, { weekday: "short", month: "short", day: "numeric" }).format(t)), s.mode === "date" ? r : `${r} ${s.labels.at} ${n}`;
}
function mt(s, t) {
  return F(s.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(t);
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
    keys: (u) => [e(u)],
    sizer: [...new Set(Array.from({ length: n }, (u, l) => $t(e(l))))]
  };
}
function Me(s) {
  const { labels: t, locale: n } = s, e = [];
  if (s.mode === "datetime") {
    const r = j(s.min, s.max) + 1, c = (l) => B(s.min, l), u = F(n, { weekday: "long" });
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
    const r = F(n, { month: "short" }), c = F(n, { month: "long" }), u = Array.from({ length: 12 }, (d, p) => r.format(new Date(2026, p, 1)));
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
    }), e.push(G("date", t.date, 31, (d) => String(d + 1), 7, "end"));
    const l = s.min.getFullYear(), f = s.max.getFullYear() - l + 1;
    e.push({ ...G("year", t.year, f, (d) => String(l + d), 10, "start"), cyclic: !1 });
  }
  if (s.mode !== "date") {
    s.hourCycle === 12 ? e.push(G("hour", t.hour, 12, (c) => String(c === 0 ? 12 : c), 3, "end")) : e.push(G("hour", t.hour, 24, (c) => qt(c), 6, "end"));
    const r = s.minuteStep;
    if (e.push(G("minute", t.minute, 60 / r, (c) => qt(c * r), Math.max(1, Math.round(15 / r)), "start")), s.hourCycle === 12) {
      const c = _e(n);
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
        return Math.min(e.count - 1, Math.max(0, j(s.min, n)));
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
  return t.forEach((b, y) => {
    const w = n[y];
    switch (b.kind) {
      case "day": {
        const S = B(s.min, w);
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
function xe(s, t, n, e, r) {
  if (t[e].kind !== "date") return !1;
  const c = t.findIndex((f) => f.kind === "month"), u = t.findIndex((f) => f.kind === "year"), l = u >= 0 ? s.min.getFullYear() + n[u] : 2026;
  return r + 1 > yt(l, n[c]);
}
function be(s, t, n) {
  const e = t.findIndex((l) => l.kind === "date");
  if (e < 0) return null;
  const r = t.findIndex((l) => l.kind === "month"), c = t.findIndex((l) => l.kind === "year"), u = yt(s.min.getFullYear() + n[c], n[r]) - 1;
  return n[e] > u ? { reel: e, index: u } : null;
}
const ke = "_root_wnqnu_1", Te = "_body_wnqnu_17", De = "_header_wnqnu_23", Se = "_title_wnqnu_28", Re = "_summary_wnqnu_36", Ie = "_headline_wnqnu_42", Ne = "_detail_wnqnu_43", Ee = "_stage_wnqnu_64", Ae = "_lens_wnqnu_71", Fe = "_reels_wnqnu_85", Ce = "_reel_wnqnu_85", Le = "_sizer_wnqnu_112", qe = "_drum_wnqnu_125", Ye = "_window_wnqnu_126", Pe = "_item_wnqnu_154", Oe = "_lensItem_wnqnu_155", $e = "_footer_wnqnu_194", Ue = "_presets_wnqnu_204", He = "_preset_wnqnu_204", Ke = "_confirm_wnqnu_211", ze = "_confirmStack_wnqnu_278", Ge = "_spin_wnqnu_301", We = "_srOnly_wnqnu_330", m = {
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
  drum: qe,
  window: Ye,
  item: Pe,
  lensItem: Oe,
  footer: $e,
  presets: Ue,
  preset: He,
  confirm: Ke,
  confirmStack: ze,
  spin: Ge,
  srOnly: We
}, Be = new Date(2026, 8, 24, 9, 30), gt = (s, t) => new Date(s.getFullYear(), s.getMonth(), s.getDate(), t, 0), je = [
  { label: "This evening", value: (s) => gt(s, 18) },
  { label: "Tomorrow", value: (s) => gt(B(s, 1), 9) },
  { label: "Monday", value: (s) => gt(B(s, (8 - s.getDay()) % 7 || 7), 9) }
], Je = /* @__PURE__ */ g(se, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", className: m.spin, "aria-hidden": "true" }), Xe = /* @__PURE__ */ g(oe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Pt = Array.from({ length: 11 }, (s, t) => t);
function sn({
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
  presets: p = je,
  title: b,
  onConfirm: y,
  labels: w,
  intro: S = !0,
  speed: L = 1,
  paused: C = !1,
  accent: q,
  label: P = "Date and time",
  className: O,
  style: $
}) {
  const wt = ue(), Kt = `${le()}-status`, [zt, vt] = K(n), N = t ?? zt, _t = W(r ?? t ?? n).getTime(), ot = c?.getTime(), at = u?.getTime(), Mt = JSON.stringify(w ?? {}), R = z(() => ({ ...we, ...JSON.parse(Mt) }), [Mt]), _ = z(() => {
    const o = new Date(_t), a = s === "date" ? { back: 100, ahead: 10 } : null, i = W(ot !== void 0 ? new Date(ot) : a ? new Date(o.getFullYear() - a.back, 0, 1) : B(o, -30)), v = W(at !== void 0 ? new Date(at) : a ? new Date(o.getFullYear() + a.ahead, 11, 31) : new Date(o.getFullYear() + 1, o.getMonth(), o.getDate()));
    return { mode: s, locale: d, today: o, min: i, max: v, minuteStep: l, hourCycle: f, labels: R };
  }, [s, d, _t, ot, at, l, f, R]), x = z(() => Me(_), [_]), xt = z(() => Y(_, x, N), [_, x, N]), [Gt, Wt] = K(S), bt = D(!1), [Bt, J] = K(""), [U, H] = K("idle"), [jt, kt] = K(null), it = D(null), X = D(null), V = D(null), Q = D([]), ct = D(null), Jt = D({ reel: -1, text: "", at: 0 }), Z = D(null), I = D({ cal: _, reels: x, value: N, onChange: e, labels: R, intro: S, controlled: t !== void 0 });
  I.current = { cal: _, reels: x, value: N, onChange: e, labels: R, intro: S, controlled: t !== void 0 };
  const Tt = (o) => {
    const { cal: a, reels: i, value: v } = I.current, A = ft(a, i, o, v), M = rt(a, A), T = mt(a, A);
    X.current && X.current.textContent !== M && (X.current.textContent = M), V.current && V.current.textContent !== T && (V.current.textContent = T);
  }, Dt = D(null);
  Dt.current ??= new ye({ onShown: () => {
  }, onRest: () => {
  } });
  const h = Dt.current;
  h.setHooks({
    onShown: Tt,
    onRest: (o) => {
      const { cal: a, reels: i, value: v, onChange: A, controlled: M } = I.current, T = be(a, i, o);
      if (T) {
        h.jump(T.reel, T.index);
        return;
      }
      const k = ft(a, i, o, v);
      k.getTime() !== v.getTime() && (M || vt(k), A?.(k), J(`${rt(a, k)}. ${mt(a, k)}`), H((tt) => tt === "pending" ? tt : "idle"));
    },
    dim: (o, a, i) => xe(I.current.cal, I.current.reels, i, o, a)
  }), h.instant = wt || C, h.speed = L, st(() => {
    h.setReels(x, Y(_, x, I.current.value)), Tt(Y(_, x, I.current.value));
  }, [x]);
  const Xt = N.getTime();
  st(() => {
    const o = Y(_, x, N);
    h.resting && o.every((a, i) => a === h.index(i)) || h.spinTo(o);
  }, [Xt]), st(() => {
    const o = it.current;
    if (!o) return;
    const a = () => h.setRow(ct.current?.offsetHeight ?? 42);
    a();
    const i = new ResizeObserver(a);
    return i.observe(o), () => i.disconnect();
  }, []), Nt(() => {
    const o = it.current;
    if (!o) return;
    const a = new IntersectionObserver(
      ([i]) => {
        h.setVisible(i.isIntersecting), i.intersectionRatio >= 0.6 && !bt.current && (bt.current = !0, I.current.intro && !h.instant && h.intro(Y(I.current.cal, I.current.reels, I.current.value)), Wt(!1));
      },
      { threshold: [0, 0.6] }
    );
    return a.observe(o), () => {
      a.disconnect(), h.stop();
    };
  }, []), Nt(() => {
    const a = Q.current.slice(0, x.length).map((i, v) => {
      if (!i) return null;
      const A = (M) => {
        if (Math.abs(M.deltaY) < Math.abs(M.deltaX)) return;
        M.preventDefault();
        const T = M.deltaMode === 1 ? 16 : M.deltaMode === 2 ? i.clientHeight : 1;
        h.wheelBy(v, M.deltaY * T);
      };
      return i.addEventListener("wheel", A, { passive: !1 }), () => i.removeEventListener("wheel", A);
    });
    return () => a.forEach((i) => i?.());
  }, [x]);
  const Vt = (o, a) => {
    if (ae(o)) return;
    const i = x[a], v = ie(o.currentTarget) ? -1 : 1, M = {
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
    if (!ce(o.nativeEvent) || o.key === " ") return;
    const T = performance.now(), k = Jt.current;
    k.text = (k.reel === a && T - k.at <= 600 ? k.text : "") + o.key.toLowerCase(), k.reel = a, k.at = T;
    const tt = h.index(a), Rt = k.text.length === 1 ? 1 : 0;
    for (let ut = Rt; ut < i.count + Rt; ut++) {
      const It = (tt + ut) % i.count;
      if (i.keys(It).some((re) => re.startsWith(k.text))) {
        o.preventDefault(), h.jump(a, It);
        return;
      }
    }
  }, Qt = (o, a) => {
    o.button === 0 && (o.currentTarget.setPointerCapture(o.pointerId), Z.current = { reel: a, x: o.clientX, y: o.clientY, t: o.timeStamp, moved: !1 }, h.pointerDown(a, o.clientY, o.timeStamp), kt(a));
  }, Zt = (o, a) => {
    const i = Z.current;
    !i || i.reel !== a || (Math.hypot(o.clientX - i.x, o.clientY - i.y) > 5 && (i.moved = !0), h.pointerMove(a, o.clientY, o.timeStamp));
  }, St = (o, a) => {
    const i = Z.current;
    if (!(!i || i.reel !== a)) {
      if (Z.current = null, kt(null), !i.moved && o.timeStamp - i.t < 500) {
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
      const i = ft(_, x, a, N);
      i.getTime() !== N.getTime() && (t === void 0 && vt(i), e?.(i), J(`${rt(_, i)}. ${mt(_, i)}`), H((v) => v === "pending" ? v : "idle"));
      return;
    }
    h.spinTo(a);
  }, ee = async () => {
    if (!y || U === "pending") return;
    const o = N, a = rt(_, o);
    try {
      const i = y(o);
      i && typeof i.then == "function" && (H("pending"), await i), H("done"), J(`${R.done}. ${a}`);
    } catch {
      H("error"), J(`${R.error}. ${a}`);
    }
  }, ne = [
    ["idle", R.confirm],
    [
      "pending",
      /* @__PURE__ */ E(pt, { children: [
        Je,
        R.pending
      ] })
    ],
    [
      "done",
      /* @__PURE__ */ E(pt, { children: [
        Xe,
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
      style: q ? { ...$, "--dr-accent": q } : $,
      "data-mode": s,
      "data-intro": Gt && S && !wt && !C ? "" : void 0,
      children: [
        /* @__PURE__ */ E("div", { className: m.body, children: [
          /* @__PURE__ */ E("div", { className: m.header, children: [
            b && /* @__PURE__ */ g("h3", { className: m.title, children: b }),
            /* @__PURE__ */ E("p", { className: m.summary, "aria-hidden": "true", children: [
              /* @__PURE__ */ g("span", { ref: X, className: m.headline }),
              /* @__PURE__ */ g("span", { ref: V, className: m.detail })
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
                "data-dragging": jt === a ? "" : void 0,
                style: { "--dr-i": a },
                role: "spinbutton",
                tabIndex: 0,
                "aria-label": o.label,
                "aria-valuemin": 0,
                "aria-valuemax": o.count - 1,
                "aria-valuenow": xt[a],
                "aria-valuetext": o.valueText(xt[a]),
                onKeyDown: (i) => Vt(i, a),
                onPointerDown: (i) => Qt(i, a),
                onPointerMove: (i) => Zt(i, a),
                onPointerUp: (i) => St(i, a),
                onPointerCancel: (i) => St(i, a),
                children: [
                  /* @__PURE__ */ g("span", { ref: a === 0 ? ct : void 0, className: m.sizer, "aria-hidden": "true", "data-row": "true", children: o.sizer.map((i) => /* @__PURE__ */ g("span", { children: i }, i)) }),
                  /* @__PURE__ */ g(Ve, { engine: h, reel: a })
                ]
              },
              o.kind
            )) })
          ] }),
          (lt.length > 0 || y) && /* @__PURE__ */ E("div", { className: m.footer, children: [
            lt.length > 0 && /* @__PURE__ */ g("div", { className: m.presets, role: "group", "aria-label": R.presets, children: lt.map((o) => /* @__PURE__ */ g("button", { type: "button", className: m.preset, "aria-pressed": o.value.getTime() === N.getTime(), onClick: () => te(o.value), children: o.label }, o.label)) }),
            y && /* @__PURE__ */ g("button", { type: "button", className: m.confirm, "data-state": U, "aria-disabled": U === "pending", onClick: ee, children: /* @__PURE__ */ g("span", { className: m.confirmStack, children: ne.map(([o, a]) => /* @__PURE__ */ g("span", { "data-show": o === U ? "true" : void 0, "aria-hidden": o === U ? void 0 : "true", children: a }, o)) }) })
          ] })
        ] }),
        /* @__PURE__ */ g("span", { id: Kt, className: m.srOnly, role: "status", "aria-live": "polite", children: Bt })
      ]
    }
  );
}
function Ve({ engine: s, reel: t }) {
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
  sn as DateReel
};
