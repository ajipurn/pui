import "./undo-toast.css";
import { jsxs as R, jsx as c, Fragment as Ut } from "react/jsx-runtime";
import { useState as P, useEffect as I, useCallback as lt, useRef as m, useLayoutEffect as j, memo as Xt, useReducer as Jt, useId as Qt, useImperativeHandle as te } from "react";
import { createPortal as ee } from "react-dom";
function ut({ size: t, strokeWidth: e = 1.75, name: n, children: s, ...r }) {
  return /* @__PURE__ */ c(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: e,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `lucide lucide-${n}`,
      "aria-hidden": "true",
      ...r,
      children: s
    }
  );
}
const ne = ({ size: t = 16 }) => /* @__PURE__ */ R(ut, { size: t, name: "archive", children: [
  /* @__PURE__ */ c("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
  /* @__PURE__ */ c("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
  /* @__PURE__ */ c("path", { d: "M10 12h4" })
] }), se = ({ size: t = 16 }) => /* @__PURE__ */ R(ut, { size: t, name: "trash lucide-trash-2", children: [
  /* @__PURE__ */ c("path", { d: "M10 11v6" }),
  /* @__PURE__ */ c("path", { d: "M14 11v6" }),
  /* @__PURE__ */ c("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
  /* @__PURE__ */ c("path", { d: "M3 6h18" }),
  /* @__PURE__ */ c("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
] }), re = () => /* @__PURE__ */ c(ut, { size: 16, strokeWidth: 2, name: "check", children: /* @__PURE__ */ c("path", { d: "M20 6 9 17l-5-5" }) }), oe = () => /* @__PURE__ */ R(ut, { size: 16, strokeWidth: 2, name: "circle-alert", children: [
  /* @__PURE__ */ c("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ c("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ c("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ae = ({ className: t }) => /* @__PURE__ */ c(ut, { size: 16, strokeWidth: 2, name: "loader-circle", className: `lucide lucide-loader-circle${t ? ` ${t}` : ""}`, children: /* @__PURE__ */ c("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), St = { type: "spring", stiffness: 330, damping: 37 }, K = { type: "spring", stiffness: 330, damping: 37 }, W = { type: "spring", stiffness: 650, damping: 50 };
function ft(t, e, n, s) {
  const r = (o, i, a) => 3 * o * a * (1 - a) ** 2 + 3 * i * a * a * (1 - a) + a ** 3;
  return (o) => {
    if (o <= 0) return 0;
    if (o >= 1) return 1;
    let i = 0, a = 1;
    for (let d = 0; d < 24; d++) {
      const f = (i + a) / 2;
      r(t, n, f) < o ? i = f : a = f;
    }
    return r(e, s, (i + a) / 2);
  };
}
const ce = ft(0.16, 1, 0.3, 1), ie = ft(0.7, 0, 0.84, 0), le = ft(0.22, 1, 0.36, 1), kt = ft(0, 0, 0.58, 1), ue = (t) => t, z = (t, e, n = 0) => ({ type: "tween", duration: t, ease: e, delay: n }), Et = (t = 0) => z(0.2, kt, t), de = 1 / 1e3;
class he {
  constructor(e) {
    this.x = e, this.target = e;
  }
  x;
  v = 0;
  target;
  run = null;
  /** Advances to `now`; returns true while still moving. */
  step(e) {
    const n = this.run;
    if (!n) return !1;
    const s = n.transition, r = (s.delay ?? 0) * 1e3;
    if (e < n.startAt + r)
      return n.lastTime = e, !0;
    if (s.type === "tween") {
      const f = Math.min(1, (e - n.startAt - r) / (s.duration * 1e3)), y = n.from + (this.target - n.from) * s.ease(f), b = Math.max(1e-3, (e - n.lastTime) / 1e3);
      return this.v = (y - this.x) / b, this.x = y, n.lastTime = e, f >= 1 ? this.finish() : !0;
    }
    const o = Math.max(n.lastTime, n.startAt + r);
    let i = Math.min(0.064, (e - o) / 1e3);
    for (n.lastTime = e; i > 1e-9; ) {
      const f = Math.min(de, i);
      this.v += (-s.stiffness * (this.x - this.target) - s.damping * this.v) * f, this.x += this.v * f, i -= f;
    }
    const a = Math.max(Math.abs(this.target - n.from), 1e-3), d = Math.max(1e-4, a * 5e-4);
    return Math.abs(this.x - this.target) < d && Math.abs(this.v) < d * 20 ? this.finish() : !0;
  }
  finish() {
    const e = this.run;
    return this.x = this.target, this.v = 0, this.run = null, e?.done(!0), !1;
  }
  start(e, n, s, r) {
    if (this.run?.done(!1), this.target = e, n.type === "spring" && n.velocity && (this.v += n.velocity), n.type === "tween" && n.duration <= 0) {
      this.x = e, this.v = 0, this.run = null, r(!0);
      return;
    }
    this.run = { transition: n, startAt: s, from: this.x, lastTime: s, done: r };
  }
  jump(e) {
    this.run?.done(!1), this.run = null, this.x = this.target = e, this.v = 0;
  }
}
const ct = /* @__PURE__ */ new Set();
let pt = 0;
function Ht(t) {
  pt = 0;
  for (const e of [...ct]) e.tick(t) || ct.delete(e);
  ct.size && (pt = requestAnimationFrame(Ht));
}
function pe(t) {
  ct.add(t), pt || (pt = requestAnimationFrame(Ht));
}
class Z {
  constructor(e, n) {
    this.render = n, this.tracks = Object.fromEntries(Object.entries(e).map(([s, r]) => [s, new he(r)]));
  }
  render;
  tracks;
  get(e) {
    return this.tracks[e].x;
  }
  values() {
    return Object.fromEntries(Object.entries(this.tracks).map(([e, n]) => [e, n.x]));
  }
  /** Jumps to values with no motion and renders once. */
  set(e) {
    for (const [n, s] of Object.entries(e)) this.tracks[n].jump(s);
    this.render(this.values());
  }
  /** Animates to values; resolves true when every value arrives, false when any was retargeted first. */
  to(e, n) {
    const s = performance.now(), r = Object.entries(e);
    return r.length ? new Promise((o) => {
      let i = r.length, a = !0;
      for (const [d, f] of r) {
        const y = "type" in n ? n : n[d];
        if (!y) {
          this.tracks[d].jump(f), --i === 0 && o(a);
          continue;
        }
        this.tracks[d].start(f, y, s, (b) => {
          a &&= b, --i === 0 && o(a);
        });
      }
      pe(this), i === 0 && this.render(this.values());
    }) : Promise.resolve(!0);
  }
  stop() {
    for (const e of Object.values(this.tracks))
      e.run?.done(!1), e.run = null, e.v = 0, e.target = e.x;
    ct.delete(this);
  }
  /** @internal Steps every track; returns true while any is moving. */
  tick(e) {
    let n = !1;
    for (const s of Object.values(this.tracks)) s.step(e) && (n = !0);
    return this.render(this.values()), n;
  }
}
const Ft = "(prefers-reduced-motion: reduce)";
function fe() {
  const [t, e] = P(() => typeof matchMedia == "function" && matchMedia(Ft).matches);
  return I(() => {
    const n = matchMedia(Ft), s = () => e(n.matches);
    return s(), n.addEventListener("change", s), () => n.removeEventListener("change", s);
  }, []), t;
}
const me = (t) => `blur(${Math.max(0, Math.round(t * 1e3) / 1e3)}px)`, ye = "_root_s2pp6_1", ge = "_toastLayer_s2pp6_2", ve = "_list_s2pp6_43", _e = "_row_s2pp6_50", be = "_rowInner_s2pp6_55", xe = "_flash_s2pp6_61", we = "_item_s2pp6_91", ke = "_leading_s2pp6_113", Ee = "_body_s2pp6_119", Me = "_title_s2pp6_125", Te = "_description_s2pp6_126", Ne = "_trailing_s2pp6_141", Le = "_meta_s2pp6_147", Se = "_actions_s2pp6_148", Fe = "_rowAction_s2pp6_197", $e = "_empty_s2pp6_231", Ae = "_toastShell_s2pp6_253", Re = "_toast_s2pp6_2", Oe = "_lead_s2pp6_113", Ie = "_leadFace_s2pp6_286", De = "_spin_s2pp6_306", Ce = "_countdown_s2pp6_316", je = "_ring_s2pp6_324", Ue = "_ringTrack_s2pp6_333", He = "_ringFill_s2pp6_334", Pe = "_seconds_s2pp6_348", qe = "_roll_s2pp6_356", Ye = "_rollDigit_s2pp6_362", Ge = "_message_s2pp6_366", Be = "_messageFace_s2pp6_374", Ke = "_undo_s2pp6_382", ze = "_kbd_s2pp6_418", Ze = "_srOnly_s2pp6_441", p = {
  root: ye,
  toastLayer: ge,
  list: ve,
  row: _e,
  rowInner: be,
  flash: xe,
  item: we,
  leading: ke,
  body: Ee,
  title: Me,
  description: Te,
  trailing: Ne,
  meta: Le,
  actions: Se,
  rowAction: Fe,
  empty: $e,
  toastShell: Ae,
  toast: Re,
  lead: Oe,
  leadFace: Ie,
  spin: De,
  countdown: Ce,
  ring: je,
  ringTrack: Ue,
  ringFill: He,
  seconds: Pe,
  roll: qe,
  rollDigit: Ye,
  message: Ge,
  messageFace: Be,
  undo: Ke,
  kbd: ze,
  srOnly: Ze
}, T = { opacity: 1, blur: 0, x: 0, y: 0, scale: 1, rotate: 0 }, at = (t) => String(Math.round(t * 1e5) / 1e5);
function it(t, e, n, s = "px") {
  n.includes("opacity") && (t.style.opacity = at(e.opacity)), n.includes("blur") && (e.blur > 0 || t.style.filter) && (t.style.filter = me(e.blur));
  const r = [];
  n.includes("x") && Math.abs(e.x) > 1e-4 && r.push(`translateX(${at(e.x)}px)`), n.includes("y") && Math.abs(e.y) > 1e-4 && r.push(`translateY(${at(e.y)}${s})`), n.includes("scale") && Math.abs(e.scale - 1) > 1e-6 && r.push(`scale(${at(e.scale)})`), n.includes("rotate") && Math.abs(e.rotate) > 1e-4 && r.push(`rotate(${at(e.rotate)}deg)`), n.some((o) => o === "x" || o === "y" || o === "scale" || o === "rotate") && (t.style.transform = r.length ? r.join(" ") : "none");
}
function xt(t, e) {
  const [n, s] = P(() => ({ key: t, seq: 1, layers: [{ id: 0, key: t, value: e, leaving: !1, appear: !1 }] }));
  let r = n;
  n.key !== t && (r = {
    key: t,
    seq: n.seq + 1,
    layers: [...n.layers.map((a) => a.leaving ? a : { ...a, leaving: !0 }), { id: n.seq, key: t, value: e, leaving: !1, appear: !0 }]
  }, s(r));
  const o = r.layers.map((a) => a.leaving ? a : { ...a, value: e }), i = lt((a) => s((d) => ({ ...d, layers: d.layers.filter((f) => f.id !== a) })), []);
  return [o, i];
}
function wt({ className: t, attrs: e, children: n, leaving: s, ...r }) {
  const o = m(null);
  return Pt(o, { leaving: s, ...r }), /* @__PURE__ */ c("span", { ref: o, className: t, "aria-hidden": s || void 0, ...e, children: n });
}
function Pt(t, { appear: e, leaving: n, from: s, exit: r, keys: o, transition: i = W, unit: a, reduced: d, onExited: f }) {
  const y = m(null), b = m(f);
  b.current = f;
  const N = { opacity: i, x: i, y: i, scale: i, rotate: i, blur: Et() };
  j(() => {
    const x = t.current, M = new Z({ ...T, ...e && !d ? s : {} }, (g) => it(x, g, o, a));
    return y.current = M, M.set({}), e && !d && M.to(T, N), () => M.stop();
  }, []);
  const D = m(n);
  j(() => {
    const x = y.current;
    if (!(!x || D.current === n)) {
      if (D.current = n, !n) {
        (x.get("opacity") !== 1 || x.get("scale") !== 1) && x.to(T, N);
        return;
      }
      if (d) {
        b.current();
        return;
      }
      x.to({ ...T, ...r }, N).then((M) => M && b.current());
    }
  }, [n]);
}
function Mt(t) {
  const [e, n] = P(t);
  t && !e && n(!0);
  const s = lt(() => n(!1), []);
  return [t || e, s];
}
const Ve = ["opacity", "blur", "y"];
function qt({ digit: t, reduced: e }) {
  const [n, s] = xt(t, t);
  return /* @__PURE__ */ c("span", { className: p.roll, children: n.map((r) => /* @__PURE__ */ c(
    wt,
    {
      className: p.rollDigit,
      appear: r.appear,
      leaving: r.leaving,
      from: { y: 80, opacity: 0, blur: 2 },
      exit: { y: -80, opacity: 0, blur: 2 },
      keys: Ve,
      unit: "%",
      reduced: e,
      onExited: () => s(r.id),
      children: r.value
    },
    r.id
  )) });
}
function $t({ value: t, reduced: e }) {
  const n = String(t).split("");
  return /* @__PURE__ */ c(Ut, { children: n.map((s, r) => /* @__PURE__ */ c(qt, { digit: s, reduced: e }, n.length - r)) });
}
const At = (t) => "text" in t ? t.text : `${t.count}${t.after}`, We = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function Yt(t, e, n) {
  return t === 1 ? { shape: `one:${e[0]} ${n}`, text: `${We(e[0])} ${n}` } : { shape: `many:${e[1]} ${n}`, count: t, after: ` ${e[1]} ${n}` };
}
function Gt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const s of Object.keys(e)) n.set(s, 0);
  for (const s of t) n.set(s.kind, (n.get(s.kind) ?? 0) + 1);
  return [...n].filter(([, s]) => s > 0);
}
function Xe(t, e, n) {
  const s = Gt(t, e);
  if (s.length === 1) {
    const [o, i] = s[0];
    return Yt(i, n, e[o]?.done ?? o);
  }
  const r = s.map(([o, i]) => `${i} ${e[o]?.done ?? o}`).join(", ");
  return { shape: `mixed:${r}`, text: r };
}
const Je = (t, e) => Yt(t, e, "restored");
function Qe(t, e, n) {
  const s = Gt(t, e).map(([o]) => (e[o]?.label ?? o).toLowerCase()), r = t.length === 1 ? n[0] : `${t.length} ${n[1]}`;
  return `Couldn't ${s.join(" or ")} ${r}`;
}
const tn = "Couldn't undo, try again", en = "Restoring", Bt = () => typeof navigator < "u" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent), nn = (t) => t ? `Press ${Bt() ? "Command" : "Control"} Z or the Undo button to undo.` : "Press the Undo button to undo.";
function sn(t) {
  return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLTextAreaElement ? !0 : t instanceof HTMLInputElement ? !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(t.type) : !1 : !1;
}
function rn(t) {
  const e = m(t.view);
  t.view && (e.current = t.view);
  const [n, s] = Mt(t.view !== null);
  return !n || !e.current ? null : /* @__PURE__ */ c(fn, { ...t, view: e.current, leaving: t.view === null, onGone: s });
}
class on {
  constructor(e, n, s) {
    this.duration = e, this.expire = s, this.value = new Z({ v: 1 }, ({ v: r }) => n(r));
  }
  duration;
  expire;
  value;
  active = !1;
  paused = !1;
  get running() {
    return this.active;
  }
  /** Starts from full, or springs back to full when already running. */
  start(e) {
    const n = this.active;
    if (this.active = !0, !e || !n) {
      this.value.set({ v: 1 }), this.drain();
      return;
    }
    this.value.to({ v: 1 }, K).then((s) => s && this.drain());
  }
  stop() {
    this.active = !1, this.value.stop();
  }
  setPaused(e) {
    e !== this.paused && (this.paused = e, this.active && (e ? this.value.stop() : this.drain()));
  }
  drain() {
    if (!this.active || this.paused) return;
    const e = this.value.get("v");
    this.value.to({ v: 0 }, z(e * this.duration / 1e3, ue)).then((n) => {
      !n || !this.active || (this.active = !1, this.expire());
    });
  }
}
function an() {
  const [t, e] = P(() => typeof document < "u" && document.hidden);
  return I(() => {
    const n = () => e(document.hidden);
    return document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n);
  }, []), t;
}
const cn = ["opacity", "blur", "y", "scale"], ln = { opacity: 0, blur: 4, y: 18, scale: 0.94 }, un = { opacity: 0, blur: 2, y: 12, scale: 0.96 }, Rt = { opacity: K, y: K, scale: K, blur: Et() }, vt = z(0.15, kt), dn = ["opacity", "blur", "y"], hn = ["opacity", "scale", "rotate"], pn = ["opacity", "scale", "blur"], Ot = (t, e) => Math.max(1, Math.ceil(t * e / 1e3 - 1e-6));
function fn({ view: t, leaving: e, onGone: n, run: s, counting: r, duration: o, pauseOnHover: i, reduced: a, liveId: d, kbd: f, undoRef: y, onUndo: b, onExpire: N, onEscape: D }) {
  const x = m(null), M = m(null), g = m(null), L = m(null), F = m(null), $ = m(!1), [S, v] = P(() => Ot(1, o)), U = m(S), _ = m(N);
  _.current = N;
  const w = m(null);
  w.current || (w.current = new on(
    o,
    (l) => {
      g.current?.setAttribute("stroke-dasharray", `${l} 1`);
      const k = Ot(l, o);
      k !== U.current && (U.current = k, v(k));
    },
    () => _.current()
  )), j(() => {
    const l = x.current, k = new Z({ ...T, ...a ? { opacity: 0 } : ln }, (rt) => it(l, rt, cn));
    L.current = k, k.set({}), k.to(T, a ? vt : Rt);
    const G = M.current;
    return F.current = new Z({ ...T }, (rt) => it(G, rt, ["scale"])), F.current.set({}), $.current = !0, () => {
      k.stop(), F.current?.stop(), w.current?.stop();
    };
  }, []);
  const H = m(e);
  j(() => {
    const l = L.current;
    !l || H.current === e || (H.current = e, e ? (w.current?.stop(), l.to(a ? { opacity: 0 } : un, a ? vt : z(0.15, ie)).then((k) => k && n())) : l.to(T, a ? vt : Rt));
  }, [e, a, n]), I(() => {
    const l = w.current;
    if (!r || e) {
      l.stop();
      return;
    }
    const k = l.running;
    l.start(!a), k && !a && F.current?.to({ scale: 1 }, { ...W, velocity: 0.9 });
  }, [s, r, e, a]);
  const [X, J] = P(!1), [q, Q] = P(!1), dt = an(), tt = i && (X || q) || dt;
  I(() => w.current.setPaused(tt), [tt]);
  const [V, et] = xt(t.lead, t.lead), [mt, nt] = xt(t.message.shape, t.message), [st, Y] = Mt(t.undoable && !e);
  return I(() => {
    Q(!!M.current?.contains(document.activeElement));
  }, [st, t.phase]), /* @__PURE__ */ c("div", { ref: x, className: p.toastShell, children: /* @__PURE__ */ R(
    "div",
    {
      ref: M,
      className: p.toast,
      "data-phase": t.phase,
      role: "group",
      "aria-label": "Undo",
      "aria-describedby": d,
      onPointerEnter: (l) => l.pointerType === "mouse" && J(!0),
      onPointerLeave: () => J(!1),
      onFocus: () => Q(!0),
      onBlur: (l) => !l.currentTarget.contains(l.relatedTarget) && Q(!1),
      onKeyDown: (l) => {
        l.key === "Escape" && (l.preventDefault(), D());
      },
      children: [
        /* @__PURE__ */ c("span", { className: p.lead, "aria-hidden": "true", children: V.map((l) => /* @__PURE__ */ c(
          wt,
          {
            className: p.leadFace,
            attrs: { "data-lead": l.value },
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, scale: 0.5, rotate: l.value === "done" ? -45 : 0 },
            exit: { opacity: 0, scale: 0.5 },
            keys: hn,
            reduced: a,
            onExited: () => et(l.id),
            children: l.value === "ring" ? /* @__PURE__ */ R("span", { className: p.countdown, children: [
              /* @__PURE__ */ R("svg", { viewBox: "0 0 24 24", className: p.ring, children: [
                /* @__PURE__ */ c("circle", { cx: "12", cy: "12", r: "10", className: p.ringTrack }),
                /* @__PURE__ */ c("circle", { ref: l.leaving ? void 0 : g, cx: "12", cy: "12", r: "10", className: p.ringFill, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" })
              ] }),
              /* @__PURE__ */ c("span", { className: p.seconds, children: S > 9 ? /* @__PURE__ */ c($t, { value: S, reduced: a }) : /* @__PURE__ */ c(qt, { digit: String(S), reduced: a }) })
            ] }) : l.value === "done" ? /* @__PURE__ */ c(re, {}) : l.value === "alert" ? /* @__PURE__ */ c(oe, {}) : /* @__PURE__ */ c(ae, { className: p.spin })
          },
          l.id
        )) }),
        /* @__PURE__ */ c("span", { className: p.message, children: mt.map((l) => /* @__PURE__ */ c(
          wt,
          {
            className: p.messageFace,
            appear: l.appear,
            leaving: l.leaving,
            from: { opacity: 0, blur: 2, y: 8 },
            exit: { opacity: 0, blur: 2, y: -8 },
            keys: dn,
            reduced: a,
            onExited: () => nt(l.id),
            children: "text" in l.value ? l.value.text : /* @__PURE__ */ R(Ut, { children: [
              /* @__PURE__ */ c($t, { value: l.value.count, reduced: a }),
              l.value.after
            ] })
          },
          l.id
        )) }),
        st && /* @__PURE__ */ c(mn, { buttonRef: y, appear: $.current, leaving: !t.undoable || e, reduced: a, kbd: f, onClick: b, onGone: Y })
      ]
    }
  ) });
}
function mn({ buttonRef: t, appear: e, leaving: n, reduced: s, kbd: r, onClick: o, onGone: i }) {
  const a = m(null);
  return Pt(a, { appear: e, leaving: n, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: pn, reduced: s, onExited: i }), /* @__PURE__ */ R(
    "button",
    {
      ref: (d) => {
        a.current = d, n ? t.current === d && (t.current = null) : t.current = d;
      },
      type: "button",
      className: p.undo,
      "aria-keyshortcuts": "Meta+Z Control+Z",
      tabIndex: n ? -1 : 0,
      onClick: o,
      children: [
        "Undo",
        r && /* @__PURE__ */ c("kbd", { className: p.kbd, "aria-hidden": "true", children: r })
      ]
    }
  );
}
const yn = {
  archive: { label: "Archive", done: "archived", icon: /* @__PURE__ */ c(ne, {}) },
  delete: { label: "Delete", done: "deleted", icon: /* @__PURE__ */ c(se, {}) }
}, gn = ["item", "items"], vn = 2e3, _n = 4e3, bn = 0.035, It = 0.06;
function Kt(t, e) {
  const n = new Map(t);
  for (const s of e) n.delete(s);
  return n;
}
function Dt(t, e, n) {
  const s = new Map(t.restored);
  return [...e].sort((r, o) => r.index - o.index).forEach((r, o) => s.set(r.key, { at: n, order: o })), { folded: Kt(t.folded, e.map((r) => r.key)), restored: s };
}
function xn(t, e) {
  switch (e.type) {
    case "remove": {
      const n = new Map(t.folded).set(e.entry.key, e.entry.kind), s = t.toast.phase === "restoring";
      return { ...t, folded: n, batch: [...t.batch, e.entry], toast: s ? t.toast : { phase: "pending", undoFailed: !1 }, run: s ? t.run : t.run + 1 };
    }
    case "restoring":
      return { ...t, toast: { phase: "restoring" } };
    case "restore": {
      const n = new Set(e.entries.map((i) => i.key)), s = t.batch.filter((i) => !n.has(i.key)), r = t.token + 1, o = s.length ? { phase: "pending", undoFailed: !1 } : { phase: "restored", count: e.entries.length, token: r };
      return { ...t, ...Dt(t, e.entries, e.at), batch: s, toast: o, run: s.length ? t.run + 1 : t.run, token: r };
    }
    case "undoFailed":
      return { ...t, toast: { phase: "pending", undoFailed: !0 }, run: t.run + 1 };
    case "commit":
      return { ...t, batch: [], toast: { phase: "idle" } };
    case "committed":
      return { ...t, folded: Kt(t.folded, e.keys) };
    case "commitFailed": {
      const n = t.token + 1, s = t.toast.phase === "pending" || t.toast.phase === "restoring";
      return { ...t, ...Dt(t, e.entries, e.at), toast: s ? t.toast : { phase: "error", text: e.text, token: n }, token: n };
    }
    case "hide":
      return "token" in t.toast && t.toast.token === e.token ? { ...t, toast: { phase: "idle" } } : t;
  }
}
const wn = ["opacity", "blur", "x", "scale"], Ct = { opacity: 0, blur: 2, x: 28, scale: 0.985 }, ht = (t) => parseFloat(getComputedStyle(t).height) || t.offsetHeight;
function _t(t) {
  return t ? [...t.querySelectorAll('[tabindex]:not([tabindex="-1"]), button:not([disabled]), a[href], input:not([disabled]), select, textarea')] : [];
}
function kn({ item: t, rowKey: e, folded: n, restoredAt: s, openDelay: r, appear: o, reduced: i, renderItem: a, onRemove: d, register: f }) {
  const y = m(null), b = m(null), N = m(null), D = m(null);
  j(() => {
    const g = y.current, L = b.current, F = () => {
      g.style.height = "auto";
    }, $ = new Z({ h: n || o ? 0 : ht(L) }, ({ h: v }) => {
      g.style.height = `${v}px`;
    }), S = new Z({ ...T, ...n ? Ct : o && !i ? { opacity: 0, x: 28 } : {} }, (v) => it(L, v, wn));
    return N.current = $, D.current = S, S.set({}), n ? $.set({}) : o && !i ? ($.set({}), $.to({ h: ht(L) }, K).then((v) => v && F()), S.to(T, { ...W, delay: It })) : F(), () => {
      $.stop(), S.stop();
    };
  }, []);
  const x = m({ folded: n, restoredAt: s });
  j(() => {
    if (x.current.folded === n && x.current.restoredAt === s) return;
    x.current = { folded: n, restoredAt: s };
    const g = N.current, L = D.current, F = y.current;
    if (F.style.height === "auto" && g.set({ h: ht(F) }), n) {
      if (i) {
        g.set({ h: 0 }), L.set({ opacity: 0 });
        return;
      }
      L.to(Ct, z(0.15, ce)), g.to({ h: 0 }, { ...St, delay: 0.05 });
      return;
    }
    const $ = ht(b.current), S = (U) => {
      U && (F.style.height = "auto");
    };
    if (i) {
      g.set({ h: $ }), L.set(T), S(!0);
      return;
    }
    const v = r + It;
    g.to({ h: $ }, { ...St, delay: r }).then(S), L.to(T, { opacity: { ...W, delay: v }, x: { ...W, delay: v }, scale: { ...W, delay: v }, blur: Et(v) });
  }, [n, s]);
  const M = lt((g) => d(e, g), [d, e]);
  return /* @__PURE__ */ c(
    "li",
    {
      ref: (g) => {
        y.current = g, f(e, g);
      },
      "data-key": e,
      className: p.row,
      "aria-hidden": n || void 0,
      inert: n,
      children: /* @__PURE__ */ R("div", { ref: b, className: p.rowInner, children: [
        s !== void 0 && /* @__PURE__ */ c("span", { className: p.flash, "aria-hidden": "true" }, s),
        a(t, { remove: M, removed: n, restoredAt: s })
      ] })
    }
  );
}
const En = Xt(kn);
function Mn({ show: t, appear: e, reduced: n, children: s }) {
  const [r, o] = Mt(t);
  return r ? /* @__PURE__ */ c(Tn, { leaving: !t, appear: e, reduced: n, onGone: o, children: s }) : null;
}
function Tn({ leaving: t, appear: e, reduced: n, onGone: s, children: r }) {
  const o = m(null), i = m(null);
  j(() => {
    const d = o.current, f = new Z({ ...T, ...e ? { opacity: 0, y: n ? 0 : 6 } : {} }, (y) => it(d, y, ["opacity", "y"]));
    return i.current = f, f.set({}), e && f.to(T, { ...K, delay: 0.18 }), () => f.stop();
  }, []);
  const a = m(t);
  return j(() => {
    const d = i.current;
    a.current !== t && (a.current = t, t ? d.to({ opacity: 0 }, z(0.1, kt)).then((f) => f && s()) : d.to(T, { opacity: z(0.3, le), y: K }));
  }, [t, s]), /* @__PURE__ */ c("div", { ref: o, className: p.empty, "aria-hidden": t || void 0, children: r });
}
function bt(t) {
  const e = m(t);
  return j(() => {
    e.current = t;
  }), lt((...n) => e.current(...n), []);
}
const jt = (t) => !!t && typeof t.then == "function";
function $n({
  getKey: t,
  renderItem: e,
  label: n,
  items: s,
  defaultItems: r,
  onItemsChange: o,
  actions: i = yn,
  noun: a = gn,
  duration: d = 6e3,
  onRemove: f,
  onUndo: y,
  onCommit: b,
  undoShortcut: N = !0,
  pauseOnHover: D = !0,
  empty: x,
  toastPlacement: M = "container",
  ref: g,
  className: L,
  style: F
}) {
  const [$, S] = P(r ?? []), v = s ?? $, U = m(v);
  U.current = v;
  const [_, w] = Jt(xn, void 0, () => ({ folded: /* @__PURE__ */ new Map(), batch: [], restored: /* @__PURE__ */ new Map(), toast: { phase: "idle" }, run: 0, token: 0 })), H = m(_);
  H.current = _;
  const X = fe(), J = Qt(), q = m(/* @__PURE__ */ new Map()), Q = lt((u, h) => {
    h ? q.current.set(u, h) : q.current.delete(u);
  }, []), dt = m(null), tt = m(null), V = m(null), et = m(!0);
  I(() => {
    et.current = !1;
  }, []);
  const mt = Object.keys(i), nt = bt((u, h) => {
    const E = H.current;
    if (E.folded.has(u)) return;
    const A = U.current, O = A.findIndex((gt) => t(gt) === u);
    if (O < 0) return;
    const ot = { key: u, item: A[O], index: O, kind: h && h in i ? h : mt[0] }, B = q.current.get(u), yt = document.activeElement;
    if (B && yt && B.contains(yt)) {
      const gt = Math.max(0, _t(B).indexOf(yt)), Nt = A.map(t).filter((C) => C !== u && !E.folded.has(C)), Vt = A.slice(O + 1).map(t).find((C) => Nt.includes(C)), Wt = A.slice(0, O).map(t).reverse().find((C) => Nt.includes(C)), Lt = Vt ?? Wt;
      if (Lt) {
        const C = _t(q.current.get(Lt));
        C[Math.min(gt, C.length - 1)]?.focus();
      } else
        V.current = { to: "undo" };
    }
    w({ type: "remove", entry: ot }), f?.([ot]);
  }), st = (u, h) => {
    w({ type: "restore", entries: u, at: performance.now() });
    const E = [...u].sort((A, O) => A.index - O.index)[0];
    h && E && (V.current = { to: "row", key: E.key });
  }, Y = bt(() => {
    const u = H.current;
    if (u.toast.phase !== "pending" || !u.batch.length) return;
    const h = [...u.batch], E = !!tt.current?.contains(document.activeElement), A = y?.(h);
    if (!jt(A)) {
      st(h, E);
      return;
    }
    w({ type: "restoring" }), A.then(
      () => st(h, E),
      () => w({ type: "undoFailed" })
    );
  }), l = bt(() => {
    const u = H.current;
    if (!u.batch.length || u.toast.phase === "restoring") return;
    const h = [...u.batch];
    w({ type: "commit" });
    const E = () => {
      const O = new Set(h.map((B) => B.key)), ot = U.current.filter((B) => !O.has(t(B)));
      s === void 0 && S(ot), o?.(ot), w({ type: "committed", keys: [...O] });
    }, A = b?.(h);
    if (!jt(A)) {
      E();
      return;
    }
    A.then(E, () => w({ type: "commitFailed", entries: h, text: Qe(h, i, a), at: performance.now() }));
  });
  te(g, () => ({ remove: (u, h) => nt(u, h), undo: Y, commit: l }), [nt, Y, l]), I(() => {
    if (!N) return;
    const u = (h) => {
      h.key.toLowerCase() !== "z" || !(h.metaKey || h.ctrlKey) || h.shiftKey || h.altKey || sn(h.target) || H.current.toast.phase !== "pending" || (h.preventDefault(), Y());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [N, Y]);
  const k = "token" in _.toast ? _.toast.token : null;
  I(() => {
    if (k === null) return;
    const u = setTimeout(() => w({ type: "hide", token: k }), _.toast.phase === "error" ? _n : vn);
    return () => clearTimeout(u);
  }, [k, _.toast.phase]), I(() => {
    const u = V.current;
    u && (V.current = null, u.to === "undo" ? dt.current?.focus() : _t(q.current.get(u.key))[0]?.focus());
  }), I(() => {
    const u = new Set(v.map(t)), h = [..._.folded.keys()].filter((E) => !u.has(E));
    h.length && w({ type: "committed", keys: h });
  }, [v, t, _.folded]);
  const G = Nn(_, i, a), rt = _.toast.phase === "pending" && !_.toast.undoFailed && G ? `${At(G.message)}. ${nn(N)}` : G ? At(G.message) : "", zt = N ? Bt() ? "⌘Z" : "Ctrl Z" : null, Zt = v.filter((u) => !_.folded.has(t(u))).length, Tt = /* @__PURE__ */ c("div", { ref: tt, className: p.toastLayer, "data-placement": M, children: /* @__PURE__ */ c(
    rn,
    {
      view: G,
      run: _.run,
      counting: _.toast.phase === "pending",
      duration: d,
      pauseOnHover: D,
      reduced: X,
      liveId: J,
      kbd: zt,
      undoRef: dt,
      onUndo: Y,
      onExpire: l,
      onEscape: l
    }
  ) });
  return /* @__PURE__ */ R("div", { className: L ? `${p.root} ${L}` : p.root, style: F, children: [
    /* @__PURE__ */ c("ul", { className: p.list, "aria-label": n, children: v.map((u) => {
      const h = t(u), E = _.restored.get(h);
      return /* @__PURE__ */ c(
        En,
        {
          item: u,
          rowKey: h,
          folded: _.folded.has(h),
          restoredAt: E?.at,
          openDelay: (E?.order ?? 0) * bn,
          appear: !et.current,
          reduced: X,
          renderItem: e,
          onRemove: nt,
          register: Q
        },
        h
      );
    }) }),
    x !== void 0 && /* @__PURE__ */ c(Mn, { show: Zt === 0, appear: !et.current, reduced: X, children: x }),
    /* @__PURE__ */ c("div", { id: J, className: p.srOnly, role: "status", "aria-live": "polite", "aria-atomic": "true", children: rt }),
    M === "viewport" && typeof document < "u" ? ee(Tt, document.body) : Tt
  ] });
}
function Nn(t, e, n) {
  const s = t.toast;
  switch (s.phase) {
    case "idle":
      return null;
    case "pending":
      return { phase: "pending", lead: "ring", undoable: !0, message: s.undoFailed ? { shape: "undo-failed", text: tn } : Xe(t.batch, e, n) };
    case "restoring":
      return { phase: "restoring", lead: "spinner", undoable: !1, message: { shape: "restoring", text: en } };
    case "restored":
      return { phase: "restored", lead: "done", undoable: !1, message: Je(s.count, n) };
    case "error":
      return { phase: "error", lead: "alert", undoable: !1, message: { shape: `error:${s.text}`, text: s.text } };
  }
}
function An({ title: t, leading: e, description: n, meta: s, actions: r, shortcuts: o, label: i, unread: a, className: d }) {
  const f = (y) => {
    if (!o || y.target !== y.currentTarget || y.metaKey || y.ctrlKey || y.altKey) return;
    const b = o[y.key] ?? o[y.key.toLowerCase()];
    b && (y.preventDefault(), b());
  };
  return /* @__PURE__ */ R("div", { className: d ? `${p.item} ${d}` : p.item, "data-unread": a || void 0, tabIndex: 0, "aria-label": i, onKeyDown: f, children: [
    e !== void 0 && /* @__PURE__ */ c("span", { className: p.leading, children: e }),
    /* @__PURE__ */ R("span", { className: p.body, children: [
      /* @__PURE__ */ c("span", { className: p.title, children: t }),
      n !== void 0 && /* @__PURE__ */ c("span", { className: p.description, children: n })
    ] }),
    (s !== void 0 || r !== void 0) && /* @__PURE__ */ R("span", { className: p.trailing, children: [
      s !== void 0 && /* @__PURE__ */ c("span", { className: p.meta, children: s }),
      r !== void 0 && /* @__PURE__ */ c("span", { className: p.actions, children: r })
    ] })
  ] });
}
function Rn({ label: t, icon: e, onClick: n }) {
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: p.rowAction,
      "aria-label": t,
      title: t,
      onClick: (s) => {
        s.stopPropagation(), n();
      },
      children: e
    }
  );
}
export {
  $n as UndoToast,
  An as UndoToastRow,
  Rn as UndoToastRowAction
};
