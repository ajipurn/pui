import "./pii-redaction.css";
import { jsxs as c, jsx as e, Fragment as oe } from "react/jsx-runtime";
import { useId as Qe, useRef as I, useState as N, useEffect as le, useImperativeHandle as et, useLayoutEffect as tt } from "react";
import { Button as be } from "./button.js";
import { T as D } from "./chunks/text-shimmer-BLfAKInS.js";
import { u as nt } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { Switch as at } from "./switch.js";
import { S as st } from "./chunks/swap-BqmEHyVP.js";
const g = ({ size: t = 16, children: o, ...r }) => /* @__PURE__ */ e("svg", { xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...r, children: o }), Re = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "8", r: "5" }),
  /* @__PURE__ */ e("path", { d: "M20 21a8 8 0 0 0-16 0" })
] }), lt = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ e("path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" })
] }), rt = (t) => /* @__PURE__ */ e(g, { size: 14, ...t, children: /* @__PURE__ */ e("path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" }) }), ot = (t) => /* @__PURE__ */ c(g, { size: 14, ...t, children: [
  /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
  /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
  /* @__PURE__ */ e("path", { d: "M6 14h2" })
] }), Me = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
  /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
] }), ct = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }),
  /* @__PURE__ */ e("path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }),
  /* @__PURE__ */ e("path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }),
  /* @__PURE__ */ e("path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }),
  /* @__PURE__ */ e("path", { d: "M7 8h8" }),
  /* @__PURE__ */ e("path", { d: "M7 12h10" }),
  /* @__PURE__ */ e("path", { d: "M7 16h6" })
] }), it = (t) => /* @__PURE__ */ e(g, { size: 12, fill: "currentColor", strokeWidth: "2", ...t, children: /* @__PURE__ */ e("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), xe = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), dt = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ht = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }),
  /* @__PURE__ */ e("path", { d: "M6 12h16" })
] }), Ie = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), pt = (t) => /* @__PURE__ */ c("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), ut = (t) => /* @__PURE__ */ c(g, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M12 8V4H8" }),
  /* @__PURE__ */ e("rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }),
  /* @__PURE__ */ e("path", { d: "M2 14h2" }),
  /* @__PURE__ */ e("path", { d: "M20 14h2" }),
  /* @__PURE__ */ e("path", { d: "M15 13v2" }),
  /* @__PURE__ */ e("path", { d: "M9 13v2" })
] }), mt = ["name", "email", "phone", "card"], yt = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, gt = new RegExp("(?<![\\d])\\d(?:[ -]?\\d){12,18}(?![\\d])", "g"), _t = new RegExp("(?<![\\w+]|\\d[\\s.-])(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{1,4}\\)[\\s.-]?)?\\d{2,4}(?:[\\s.-]\\d{2,4}){1,4}(?![\\s.-]?\\d|\\w)", "g"), ft = /^\d{4}-\d{2}-\d{2}$/, kt = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu, Se = (t) => t.replace(/\D/g, "");
function vt(t) {
  let o = 0;
  for (let r = 0; r < t.length; r++) {
    let n = Number(t[t.length - 1 - r]);
    r % 2 && (n *= 2, n > 9 && (n -= 9)), o += n;
  }
  return o % 10 === 0;
}
const wt = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Nt(t, { names: o = [] } = {}) {
  const r = [];
  for (const n of t.matchAll(yt)) r.push({ type: "email", start: n.index, end: n.index + n[0].length });
  for (const n of t.matchAll(gt)) {
    const i = Se(n[0]);
    i.length >= 13 && i.length <= 19 && vt(i) && r.push({ type: "card", start: n.index, end: n.index + n[0].length });
  }
  for (const n of t.matchAll(_t)) {
    const i = Se(n[0]).length;
    i >= 7 && i <= 15 && !ft.test(n[0]) && r.push({ type: "phone", start: n.index, end: n.index + n[0].length });
  }
  for (const n of o.filter(Boolean))
    for (const i of t.matchAll(new RegExp(`(?<![\\p{L}])${wt(n)}(?![\\p{L}])`, "gu"))) r.push({ type: "name", start: i.index, end: i.index + n.length });
  for (const n of t.matchAll(kt)) {
    const i = n.index + n[0].length - n[1].length;
    r.push({ type: "name", start: i, end: i + n[1].length });
  }
  return Ae(r);
}
function Ae(t) {
  const o = [...t].sort((n, i) => n.start - i.start || i.end - n.end), r = [];
  for (const n of o) n.end > n.start && (!r.length || n.start >= r[r.length - 1].end) && r.push(n);
  return r;
}
function bt(t, o) {
  const r = { name: 0, email: 0, phone: 0, card: 0 }, n = /* @__PURE__ */ new Map(), i = [];
  let _ = "", b = 0;
  for (const h of Ae(o)) {
    if (h.start < 0 || h.end > t.length) continue;
    const M = t.slice(h.start, h.end), S = `${h.type}:${M}`;
    let w = n.get(S);
    w || (w = `[${h.type.toUpperCase()}_${++r[h.type]}]`, n.set(S, w)), i.push({ ...h, value: M, token: w }), _ += t.slice(b, h.start) + w, b = h.end;
  }
  return { prompt: _ + t.slice(b), entities: i };
}
function Mt(t, o) {
  const r = new Map(o.map((n) => [n.token, n.value]));
  return t.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (n) => r.get(n) ?? n);
}
function Te(t) {
  const o = [];
  let r = 0;
  for (const n of t.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g))
    n.index > r && o.push({ text: t.slice(r, n.index) }), o.push({ text: n[0], type: n[1].toLowerCase() }), r = n.index + n[0].length;
  return r < t.length && o.push({ text: t.slice(r) }), o;
}
const xt = "_root_1d3ly_1", It = "_section_1d3ly_46", St = "_head_1d3ly_52", Lt = "_swap_1d3ly_62", $t = "_swapItem_1d3ly_69", Ct = "_label_1d3ly_99", Rt = "_labelText_1d3ly_109", At = "_toggle_1d3ly_116", Tt = "_toggleLabel_1d3ly_123", Et = "_well_1d3ly_135", Ot = "_field_1d3ly_146", Pt = "_stack_1d3ly_151", zt = "_layer_1d3ly_157", Dt = "_mark_1d3ly_205", Ht = "_token_1d3ly_220", Wt = "_types_1d3ly_232", Kt = "_type_1d3ly_232", Bt = "_typeIcon_1d3ly_250", Zt = "_typeLabel_1d3ly_260", Ft = "_typeDetail_1d3ly_274", Ut = "_typeToken_1d3ly_287", Yt = "_typeMore_1d3ly_295", jt = "_flow_1d3ly_300", Vt = "_node_1d3ly_309", Gt = "_avatar_1d3ly_328", Xt = "_nodeLabel_1d3ly_358", qt = "_modelName_1d3ly_362", Jt = "_guardIcon_1d3ly_366", Qt = "_nodeMark_1d3ly_377", en = "_replyMark_1d3ly_378", tn = "_leg_1d3ly_392", nn = "_legLine_1d3ly_399", an = "_legTrack_1d3ly_413", sn = "_dot_1d3ly_418", ln = "_replyMeta_1d3ly_429", rn = "_replyRestored_1d3ly_435", on = "_wellClip_1d3ly_448", cn = "_replyWell_1d3ly_453", dn = "_placeholder_1d3ly_457", hn = "_thinking_1d3ly_470", pn = "_chunk_1d3ly_474", un = "_footer_1d3ly_485", mn = "_status_1d3ly_496", yn = "_statusSwap_1d3ly_503", gn = "_statusIcon_1d3ly_511", _n = "_spinner_1d3ly_533", fn = "_statusLabel_1d3ly_543", kn = "_actions_1d3ly_547", vn = "_resetSlot_1d3ly_554", wn = "_action_1d3ly_547", Nn = "_srOnly_1d3ly_563", bn = "_you_1d3ly_589", a = {
  root: xt,
  section: It,
  head: St,
  swap: Lt,
  swapItem: $t,
  label: Ct,
  labelText: Rt,
  toggle: At,
  toggleLabel: Tt,
  well: Et,
  field: Ot,
  stack: Pt,
  layer: zt,
  mark: Dt,
  token: Ht,
  types: Wt,
  type: Kt,
  typeIcon: Bt,
  typeLabel: Zt,
  typeDetail: Ft,
  typeToken: Ut,
  typeMore: Yt,
  flow: jt,
  node: Vt,
  avatar: Gt,
  nodeLabel: Xt,
  modelName: qt,
  guardIcon: Jt,
  nodeMark: Qt,
  replyMark: en,
  leg: tn,
  legLine: nn,
  legTrack: an,
  dot: sn,
  replyMeta: ln,
  replyRestored: rn,
  wellClip: on,
  replyWell: cn,
  placeholder: dn,
  thinking: hn,
  chunk: pn,
  footer: un,
  status: mn,
  statusSwap: yn,
  statusIcon: gn,
  spinner: _n,
  statusLabel: fn,
  actions: kn,
  resetSlot: vn,
  action: wn,
  srOnly: Nn,
  you: bn
};
function H({ swapKey: t, children: o, className: r }) {
  return /* @__PURE__ */ e(st, { swapKey: t, className: r ? `${a.swap} ${r}` : a.swap, itemClassName: a.swapItem, order: "enter-first", children: o });
}
const re = {
  name: { label: "Name", Icon: Re },
  email: { label: "Email", Icon: lt },
  phone: { label: "Phone", Icon: rt },
  card: { label: "Card", Icon: ot }
}, v = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  chunk: 34,
  afterStream: 270
}, Le = [3, 4, 5, 6], Mn = ["scanning", "sending", "thinking", "streaming", "restoring"], xn = [], O = (t, o) => new Promise((r, n) => {
  if (o.aborted) return n(o.reason);
  const i = setTimeout(r, t);
  o.addEventListener("abort", () => (clearTimeout(i), n(o.reason)), { once: !0 });
});
function In(t) {
  const o = t.match(/\S+\s*/g) ?? [], r = [];
  for (let n = 0, i = 0; n < o.length; i++) {
    const _ = Le[i % Le.length];
    r.push(o.slice(n, n + _).join("")), n += _;
  }
  return r;
}
function Sn(t, o) {
  const r = new Map(o.map((n) => [n.token, n]));
  return Te(t).map((n) => {
    const i = n.type ? r.get(n.text) : void 0;
    return i ? { text: i.value, type: i.type } : { text: n.text };
  });
}
const G = (t) => ({ "--t": `var(--pr-${t})` });
function $e({ text: t }) {
  return /* @__PURE__ */ e(oe, { children: Te(t).map(
    (o, r) => o.type ? /* @__PURE__ */ e("span", { className: a.token, "data-type": o.type, style: G(o.type), children: o.text }, r) : o.text
  ) });
}
function Ce({ active: t, hop: o, reduced: r }) {
  const n = I(null), i = I(null);
  return tt(() => {
    if (!o || r || !n.current || !i.current) return;
    const _ = ["none", "translateX(100%)"], b = o.dir === "fwd" ? _ : [..._].reverse(), h = { duration: v.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }, M = n.current.animate(b.map((w) => ({ transform: w })), h), S = i.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], h);
    return () => {
      M.cancel(), S.cancel();
    };
  }, [o, r]), /* @__PURE__ */ c("span", { className: a.leg, "data-active": t || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ e("span", { className: a.legLine }),
    o ? /* @__PURE__ */ e("span", { ref: n, className: a.legTrack, style: { transform: o.dir === "fwd" ? "translateX(100%)" : "none" }, children: /* @__PURE__ */ e("span", { ref: i, className: a.dot, style: { opacity: 0 } }) }) : null
  ] });
}
function On({
  message: t,
  defaultMessage: o = "",
  onMessageChange: r,
  editable: n = !0,
  names: i = xn,
  detect: _,
  onSend: b,
  model: h,
  user: M,
  showOriginal: S,
  defaultShowOriginal: w = !1,
  onShowOriginalChange: Ee,
  onRedact: ce,
  onReply: ie,
  onPhaseChange: de,
  ref: Oe,
  className: he
}) {
  const W = Qe(), P = nt(), pe = I(null), ue = I(null), [Pe, ze] = N(o), k = t ?? Pe, [s, f] = N("idle"), [y, X] = N(null), [me, R] = N(0), [ye, A] = N(null), [De, K] = N(null), [T, He] = N(null), [B, q] = N(null), [We, Ke] = N(w), E = S ?? We, J = Mn.includes(s), L = y?.entities ?? [], ge = h.mark ?? /* @__PURE__ */ e(ut, {}), Be = h.name.split(" ")[0], Z = I({ message: k, names: i, detect: _, onSend: b, onRedact: ce, onReply: ie, entities: L, prompt: y?.prompt ?? "" });
  Z.current = { message: k, names: i, detect: _, onSend: b, onRedact: ce, onReply: ie, entities: L, prompt: y?.prompt ?? "" };
  const z = I(null), _e = () => {
    z.current?.abort();
    const l = new AbortController();
    return z.current = l, l.signal;
  };
  le(() => () => z.current?.abort(), []);
  const F = (l, d) => q((p) => ({ leg: l, dir: d, n: (p?.n ?? 0) + 1 })), U = async () => {
    const l = _e(), { message: d, names: p, detect: u, onRedact: $ } = Z.current;
    A(null), K(null), R(0), f("scanning"), F(0, "fwd");
    try {
      const V = u ? await u(d, l) : Nt(d, { names: p }), m = bt(d, V);
      if (X(m), P) R(m.entities.length);
      else for (let C = 0; C < m.entities.length; C++)
        await O(C ? v.hitGap : v.firstHit, l), R(C + 1);
      await O(m.entities.length && !P ? v.settle : v.firstHit + v.settle, l), R(m.entities.length), f("redacted"), $?.(m);
    } catch {
    }
  }, Q = async () => {
    const l = _e(), { onSend: d, prompt: p, entities: u, onReply: $ } = Z.current;
    A(null), K(null), f("sending"), F(1, "fwd");
    try {
      const V = (async () => d(p, l))();
      V.catch(() => {
      }), await O(v.hop, l), f("thinking");
      let m;
      try {
        m = await V;
      } catch (x) {
        if (l.aborted) return;
        K(x instanceof Error ? x.message : String(x)), f("error");
        return;
      }
      const C = P ? [m] : In(m);
      f("streaming"), F(1, "back");
      for (let x = 0; x < C.length; x++)
        x && await O(v.chunk, l), He({ raw: m, chunks: C, shown: x + 1 });
      await O(v.afterStream, l), f("restoring"), F(0, "back"), await O(v.hop, l), f("done"), $?.({ raw: m, restored: Mt(m, u) });
    } catch {
    }
  }, Ze = () => {
    z.current?.abort(), q(null), s === "scanning" ? (X(null), R(0), f("idle"), A("Scan stopped")) : (f("redacted"), A("Stopped. No reply was shown"));
  }, ee = I(!1), fe = (l) => {
    z.current?.abort(), X(null), R(0), A(null), K(null), q(null), f("idle"), ee.current = l;
  };
  le(() => {
    s === "idle" && ee.current && (ee.current = !1, pe.current?.focus());
  }, [s]);
  const Fe = (l) => {
    S === void 0 && Ke(l), Ee?.(l);
  }, Ue = (l) => {
    t === void 0 && ze(l), r?.(l);
  };
  et(Oe, () => ({
    scan: () => {
      Z.current.message.trim() && U();
    },
    send: () => {
      y && (s === "redacted" || s === "error") && Q();
    },
    reset: () => fe(!1)
  }));
  const ke = I(s);
  le(() => {
    ke.current !== s && (ke.current = s, de?.(s));
  }, [s, de]);
  const Ye = (l) => {
    if (l.key === "Enter" && (l.metaKey || l.ctrlKey)) {
      if (l.preventDefault(), !k.trim()) return;
      ue.current?.focus(), U();
    }
  }, te = L.length, ne = ye ?? {
    idle: k.trim() ? "Ready to scan" : "Add a message to scan",
    scanning: "Scanning for personal data",
    redacted: te ? `${te} ${te === 1 ? "item" : "items"} redacted` : "No personal data found",
    sending: "Sending the safe prompt",
    thinking: `Waiting for ${Be}`,
    streaming: "Receiving the reply",
    restoring: "Restoring your details",
    done: "Reply restored",
    error: De ?? "Something went wrong"
  }[s], ve = s === "error" ? "danger" : s === "redacted" && !ye || s === "done" ? "success" : void 0, je = `${ne}.`, Ve = J ? /* @__PURE__ */ e(pt, { className: a.spinner }) : s === "error" ? /* @__PURE__ */ e(dt, {}) : ve === "success" ? /* @__PURE__ */ e(xe, {}) : /* @__PURE__ */ e(Me, {}), Ge = s !== "idle" && s !== "scanning", Xe = (l) => {
    if (s === "idle") return { state: "idle", detail: "Not scanned" };
    const d = L.filter((u) => u.type === l);
    if ((s === "scanning" ? L.slice(0, me).filter((u) => u.type === l) : d).length) {
      const u = [...new Set(d.map(($) => $.token))];
      return { state: "found", detail: u[0], more: u.length - 1 };
    }
    return Ge ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  }, ae = s === "idle" || s === "scanning" || !y ? "Message" : E ? "Original message" : "Safe prompt", we = s === "streaming" || s === "restoring" || s === "done", Ne = !!T && (s === "restoring" || s === "done"), qe = T ? Sn(T.raw, L) : [], se = s === "streaming" ? "placeholders" : s === "restoring" || s === "done" ? "restored" : "", Y = s === "thinking", j = J ? { key: "stop", label: "Stop", icon: /* @__PURE__ */ e(it, {}), variant: "secondary", run: Ze } : s === "redacted" ? { key: "send", label: "Send", icon: /* @__PURE__ */ e(ht, {}), variant: "primary", run: () => {
    Q();
  } } : s === "done" ? { key: "again", label: "Run again", icon: /* @__PURE__ */ e(Ie, {}), variant: "secondary", run: () => {
    U();
  } } : s === "error" ? { key: "retry", label: "Retry", icon: /* @__PURE__ */ e(Ie, {}), variant: "secondary", run: () => {
    Q();
  } } : { key: "scan", label: "Scan", icon: /* @__PURE__ */ e(ct, {}), variant: "primary", run: () => {
    U();
  } }, Je = s === "redacted" || s === "done" || s === "error";
  return /* @__PURE__ */ c("div", { className: he ? `${a.root} ${he}` : a.root, "data-phase": s, children: [
    /* @__PURE__ */ c("section", { className: a.section, "aria-label": ae, children: [
      /* @__PURE__ */ c("div", { className: a.head, children: [
        /* @__PURE__ */ e(H, { swapKey: ae, className: a.label, children: /* @__PURE__ */ e("span", { "aria-hidden": "true", children: ae }) }),
        /* @__PURE__ */ c("span", { className: a.toggle, children: [
          /* @__PURE__ */ e("label", { htmlFor: `${W}-original`, className: a.toggleLabel, "data-disabled": !y || s === "scanning" || void 0, children: "Show original" }),
          /* @__PURE__ */ e(at, { id: `${W}-original`, size: "sm", checked: E, disabled: !y || s === "scanning", onCheckedChange: Fe })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: a.well, children: /* @__PURE__ */ e("div", { className: a.stack, children: s === "idle" ? n ? /* @__PURE__ */ c(oe, { children: [
        /* @__PURE__ */ c("p", { className: a.layer, "data-on": "", "data-editing": "", "aria-hidden": "true", children: [
          k,
          "​"
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: pe,
            className: a.field,
            spellCheck: !1,
            rows: 1,
            "aria-label": "Message to check for personal data",
            placeholder: "Paste a message with a name, email, phone number or card",
            value: k,
            onChange: (l) => {
              Ue(l.target.value), A(null);
            },
            onKeyDown: Ye
          }
        )
      ] }) : /* @__PURE__ */ e("p", { className: a.layer, "data-on": "", children: k }) : /* @__PURE__ */ c(oe, { children: [
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": s === "scanning" || E || !y || void 0, "aria-hidden": s !== "scanning" && !E && !!y || void 0, children: (() => {
          const l = [];
          let d = 0;
          return L.forEach((p, u) => {
            l.push(k.slice(d, p.start));
            const $ = s !== "scanning" || u < me;
            l.push(
              /* @__PURE__ */ e("mark", { className: a.mark, "data-type": p.type, "data-hit": $ || void 0, "aria-label": `${re[p.type].label}, redacted as ${p.token.slice(1, -1)}`, style: G(p.type), children: p.value }, u)
            ), d = p.end;
          }), l.push(k.slice(d), "​"), l;
        })() }),
        y && s !== "scanning" ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": !E || void 0, "aria-hidden": E || void 0, children: /* @__PURE__ */ e($e, { text: y.prompt }) }) : null
      ] }) }) }),
      /* @__PURE__ */ e("ul", { className: a.types, "aria-label": "Detected entities", children: mt.map((l) => {
        const d = Xe(l), { Icon: p } = re[l];
        return /* @__PURE__ */ c("li", { className: a.type, "data-type": l, "data-state": d.state, style: G(l), children: [
          /* @__PURE__ */ e(p, { className: a.typeIcon }),
          /* @__PURE__ */ e("span", { className: a.typeLabel, children: re[l].label }),
          /* @__PURE__ */ e(H, { swapKey: `${d.state}:${d.detail}`, className: a.typeDetail, children: d.state === "found" ? /* @__PURE__ */ c("span", { className: a.typeToken, children: [
            d.detail,
            d.more ? /* @__PURE__ */ c("span", { className: a.typeMore, children: [
              " +",
              d.more
            ] }) : null
          ] }) : d.state === "checking" ? /* @__PURE__ */ e(D, { children: "Checking" }) : /* @__PURE__ */ e("span", { children: d.detail }) })
        ] }, l);
      }) })
    ] }),
    /* @__PURE__ */ c("div", { className: a.flow, "aria-hidden": "true", children: [
      /* @__PURE__ */ c("span", { className: a.node, "data-active": s === "done" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.avatar, role: "img", "aria-label": M.name, "data-fallback": M.avatar ? void 0 : "", children: M.avatar ?? /* @__PURE__ */ e(Re, {}) }),
        /* @__PURE__ */ e("span", { className: `${a.nodeLabel} ${a.you}`, children: "You" })
      ] }),
      /* @__PURE__ */ e(Ce, { active: s === "scanning" || s === "restoring", hop: B?.leg === 0 ? B : null, reduced: P }),
      /* @__PURE__ */ c("span", { className: a.node, "data-active": s === "scanning" || s === "restoring" || void 0, children: [
        /* @__PURE__ */ e(Me, { className: a.guardIcon, "data-on": y && s !== "scanning" || void 0 }),
        /* @__PURE__ */ e(D, { active: s === "scanning" || s === "restoring", className: a.nodeLabel, children: "PII guard" })
      ] }),
      /* @__PURE__ */ e(Ce, { active: s === "sending" || s === "streaming", hop: B?.leg === 1 ? B : null, reduced: P }),
      /* @__PURE__ */ c("span", { className: a.node, "data-active": Y || s === "streaming" || void 0, children: [
        /* @__PURE__ */ e("span", { className: a.nodeMark, children: ge }),
        /* @__PURE__ */ e(D, { active: Y || s === "streaming", truncate: !0, className: `${a.nodeLabel} ${a.modelName}`, children: h.name })
      ] })
    ] }),
    /* @__PURE__ */ c("section", { className: a.section, "aria-labelledby": `${W}-reply`, children: [
      /* @__PURE__ */ c("div", { className: a.head, children: [
        /* @__PURE__ */ c("span", { className: a.label, children: [
          /* @__PURE__ */ e("span", { className: a.replyMark, "aria-hidden": "true", children: ge }),
          /* @__PURE__ */ c("span", { id: `${W}-reply`, className: a.labelText, children: [
            "Reply from ",
            h.name
          ] })
        ] }),
        /* @__PURE__ */ e(H, { swapKey: se, className: a.replyMeta, children: se === "placeholders" ? /* @__PURE__ */ e("span", { children: "With placeholders" }) : se === "restored" ? /* @__PURE__ */ c("span", { className: a.replyRestored, children: [
          /* @__PURE__ */ e(xe, { width: 14, height: 14 }),
          "Restored"
        ] }) : /* @__PURE__ */ e("span", {}) })
      ] }),
      /* @__PURE__ */ e("div", { className: a.wellClip, children: /* @__PURE__ */ e("div", { className: `${a.well} ${a.replyWell}`, children: /* @__PURE__ */ c("div", { className: a.stack, children: [
        /* @__PURE__ */ e("p", { className: `${a.layer} ${a.placeholder}`, "data-on": !we || void 0, "aria-hidden": we || void 0, children: /* @__PURE__ */ e(H, { swapKey: Y ? "thinking" : "placeholder", children: Y ? /* @__PURE__ */ e(D, { className: a.thinking, children: "Thinking" }) : /* @__PURE__ */ e("span", { children: "The reply shows here, with your details put back." }) }) }),
        T ? /* @__PURE__ */ e("p", { className: a.layer, "data-on": s === "streaming" || void 0, "aria-hidden": s !== "streaming" || void 0, children: T.chunks.slice(0, T.shown).map((l, d) => /* @__PURE__ */ e("span", { className: a.chunk, children: /* @__PURE__ */ e($e, { text: l }) }, d)) }) : null,
        /* @__PURE__ */ e("p", { className: a.layer, "data-on": Ne || void 0, "aria-hidden": !Ne || void 0, children: qe.map(
          (l, d) => l.type ? /* @__PURE__ */ e("mark", { className: a.mark, "data-type": l.type, "data-hit": "", style: G(l.type), children: l.text }, d) : l.text
        ) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ c("div", { className: a.footer, children: [
      /* @__PURE__ */ e("span", { className: a.status, "data-tone": ve, children: /* @__PURE__ */ c(H, { swapKey: ne, className: a.statusSwap, children: [
        /* @__PURE__ */ e("span", { className: a.statusIcon, "aria-hidden": "true", children: Ve }),
        /* @__PURE__ */ e(D, { active: J, truncate: !0, className: a.statusLabel, children: ne })
      ] }) }),
      /* @__PURE__ */ e("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: je }),
      /* @__PURE__ */ c("span", { className: a.actions, children: [
        Je ? /* @__PURE__ */ e("span", { className: a.resetSlot, children: /* @__PURE__ */ e(be, { size: "sm", variant: "ghost", className: a.action, onClick: () => fe(!0), children: "Reset" }) }) : null,
        /* @__PURE__ */ c(
          be,
          {
            ref: ue,
            size: "sm",
            variant: j.variant,
            className: a.action,
            disabled: s === "idle" && !k.trim(),
            onClick: j.run,
            children: [
              j.icon,
              j.label
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  On as PiiRedaction,
  Nt as detectPii,
  bt as redactPii,
  Mt as restorePii
};
