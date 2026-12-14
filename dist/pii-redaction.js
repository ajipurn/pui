import "./pii-redaction.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as d, Fragment as ce } from "react/jsx-runtime";
import { c as Ve } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useId as et, useRef as S, useState as v, useEffect as oe, useImperativeHandle as tt, useLayoutEffect as nt } from "react";
import { Button as be } from "./button.js";
import { T as D } from "./chunks/text-shimmer-2YCom34d.js";
import { u as at } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Switch as st } from "./switch.js";
import { IconAlertCircle as ot, IconSquare as rt, IconSend as ct, IconRotate as it, IconTextScan2 as lt, IconUser as dt, IconAt as ut, IconPhone as pt, IconCreditCard as ht, IconShieldCheck as mt, IconCircleCheck as gt, IconRobotFace as _t } from "@tabler/icons-react";
import { S as yt } from "./chunks/swap-HkFMuNJ0.js";
const f = (o, c = 16) => (r) => /* @__PURE__ */ n(o, { size: c, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...r }), Re = f(dt, 14), ft = f(ut, 14), kt = f(pt, 14), wt = f(ht, 14), ze = f(mt), Nt = f(lt), Ie = f(gt), vt = f(ot), bt = f(ct), Se = f(it), zt = f(_t), It = (o) => /* @__PURE__ */ n(rt, { size: 12, fill: "currentColor", strokeWidth: 2, "aria-hidden": "true", ...o }), St = (o) => /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".2", strokeWidth: "1.75" }),
  /* @__PURE__ */ n("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
] }), Ct = ["name", "email", "phone", "card"], Lt = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, Mt = new RegExp("(?<![\\d])\\d(?:[ -]?\\d){12,18}(?![\\d])", "g"), $t = new RegExp("(?<![\\w+]|\\d[\\s.-])(?:\\+\\d{1,3}[\\s.-]?)?(?:\\(\\d{1,4}\\)[\\s.-]?)?\\d{2,4}(?:[\\s.-]\\d{2,4}){1,4}(?![\\s.-]?\\d|\\w)", "g"), Rt = /^\d{4}-\d{2}-\d{2}$/, xt = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu, Ce = (o) => o.replace(/\D/g, "");
function At(o) {
  let c = 0;
  for (let r = 0; r < o.length; r++) {
    let e = Number(o[o.length - 1 - r]);
    r % 2 && (e *= 2, e > 9 && (e -= 9)), c += e;
  }
  return c % 10 === 0;
}
const Tt = (o) => o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Et(o, { names: c = [] } = {}) {
  const r = [];
  for (const e of o.matchAll(Lt)) r.push({ type: "email", start: e.index, end: e.index + e[0].length });
  for (const e of o.matchAll(Mt)) {
    const i = Ce(e[0]);
    i.length >= 13 && i.length <= 19 && At(i) && r.push({ type: "card", start: e.index, end: e.index + e[0].length });
  }
  for (const e of o.matchAll($t)) {
    const i = Ce(e[0]).length;
    i >= 7 && i <= 15 && !Rt.test(e[0]) && r.push({ type: "phone", start: e.index, end: e.index + e[0].length });
  }
  for (const e of c.filter(Boolean))
    for (const i of o.matchAll(new RegExp(`(?<![\\p{L}])${Tt(e)}(?![\\p{L}])`, "gu"))) r.push({ type: "name", start: i.index, end: i.index + e.length });
  for (const e of o.matchAll(xt)) {
    const i = e.index + e[0].length - e[1].length;
    r.push({ type: "name", start: i, end: i + e[1].length });
  }
  return xe(r);
}
function xe(o) {
  const c = [...o].sort((e, i) => e.start - i.start || i.end - e.end), r = [];
  for (const e of c) e.end > e.start && (!r.length || e.start >= r[r.length - 1].end) && r.push(e);
  return r;
}
function Ot(o, c) {
  const r = { name: 0, email: 0, phone: 0, card: 0 }, e = /* @__PURE__ */ new Map(), i = [];
  let _ = "", b = 0;
  for (const u of xe(c)) {
    if (u.start < 0 || u.end > o.length) continue;
    const z = o.slice(u.start, u.end), C = `${u.type}:${z}`;
    let N = e.get(C);
    N || (N = `[${u.type.toUpperCase()}_${++r[u.type]}]`, e.set(C, N)), i.push({ ...u, value: z, token: N }), _ += o.slice(b, u.start) + N, b = u.end;
  }
  return { prompt: _ + o.slice(b), entities: i };
}
function Pt(o, c) {
  const r = new Map(c.map((e) => [e.token, e.value]));
  return o.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (e) => r.get(e) ?? e);
}
function Ae(o) {
  const c = [];
  let r = 0;
  for (const e of o.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g))
    e.index > r && c.push({ text: o.slice(r, e.index) }), c.push({ text: e[0], type: e[1].toLowerCase() }), r = e.index + e[0].length;
  return r < o.length && c.push({ text: o.slice(r) }), c;
}
const Dt = "_root_15uzi_1", Wt = "_section_15uzi_26", Ht = "_head_15uzi_32", Kt = "_swap_15uzi_42", Zt = "_swapItem_15uzi_49", Bt = "_label_15uzi_79", Ft = "_labelText_15uzi_89", Ut = "_toggle_15uzi_96", Yt = "_toggleLabel_15uzi_103", jt = "_well_15uzi_115", qt = "_field_15uzi_126", Gt = "_stack_15uzi_131", Xt = "_layer_15uzi_137", Jt = "_mark_15uzi_184", Qt = "_token_15uzi_199", Vt = "_types_15uzi_212", en = "_type_15uzi_212", tn = "_typeIcon_15uzi_230", nn = "_typeLabel_15uzi_240", an = "_typeDetail_15uzi_254", sn = "_typeToken_15uzi_267", on = "_typeMore_15uzi_275", rn = "_flow_15uzi_280", cn = "_node_15uzi_289", ln = "_avatar_15uzi_308", dn = "_nodeLabel_15uzi_338", un = "_modelName_15uzi_342", pn = "_guardIcon_15uzi_346", hn = "_nodeMark_15uzi_357", mn = "_replyMark_15uzi_358", gn = "_leg_15uzi_372", _n = "_legLine_15uzi_379", yn = "_legTrack_15uzi_393", fn = "_dot_15uzi_398", kn = "_replyMeta_15uzi_409", wn = "_replyRestored_15uzi_415", Nn = "_wellClip_15uzi_428", vn = "_replyWell_15uzi_433", bn = "_placeholder_15uzi_437", zn = "_thinking_15uzi_450", In = "_chunk_15uzi_454", Sn = "_footer_15uzi_465", Cn = "_status_15uzi_476", Ln = "_statusSwap_15uzi_483", Mn = "_statusIcon_15uzi_491", $n = "_spinner_15uzi_513", Rn = "_statusLabel_15uzi_523", xn = "_actions_15uzi_527", An = "_resetSlot_15uzi_534", Tn = "_action_15uzi_527", En = "_srOnly_15uzi_543", On = "_you_15uzi_569", t = {
  root: Dt,
  section: Wt,
  head: Ht,
  swap: Kt,
  swapItem: Zt,
  label: Bt,
  labelText: Ft,
  toggle: Ut,
  toggleLabel: Yt,
  well: jt,
  field: qt,
  stack: Gt,
  layer: Xt,
  mark: Jt,
  token: Qt,
  types: Vt,
  type: en,
  typeIcon: tn,
  typeLabel: nn,
  typeDetail: an,
  typeToken: sn,
  typeMore: on,
  flow: rn,
  node: cn,
  avatar: ln,
  nodeLabel: dn,
  modelName: un,
  guardIcon: pn,
  nodeMark: hn,
  replyMark: mn,
  leg: gn,
  legLine: _n,
  legTrack: yn,
  dot: fn,
  replyMeta: kn,
  replyRestored: wn,
  wellClip: Nn,
  replyWell: vn,
  placeholder: bn,
  thinking: zn,
  chunk: In,
  footer: Sn,
  status: Cn,
  statusSwap: Ln,
  statusIcon: Mn,
  spinner: $n,
  statusLabel: Rn,
  actions: xn,
  resetSlot: An,
  action: Tn,
  srOnly: En,
  you: On
};
function W({ swapKey: o, children: c, className: r }) {
  return /* @__PURE__ */ n(yt, { swapKey: o, className: r ? `${t.swap} ${r}` : t.swap, itemClassName: t.swapItem, order: "enter-first", children: c });
}
const re = {
  name: { label: "Name", Icon: Re },
  email: { label: "Email", Icon: ft },
  phone: { label: "Phone", Icon: kt },
  card: { label: "Card", Icon: wt }
}, w = {
  firstHit: 380,
  hitGap: 120,
  settle: 330,
  hop: 460,
  chunk: 34,
  afterStream: 270
}, Le = [3, 4, 5, 6], Pn = ["scanning", "sending", "thinking", "streaming", "restoring"], Dn = [], E = (o, c) => new Promise((r, e) => {
  if (c.aborted) return e(c.reason);
  const i = setTimeout(r, o);
  c.addEventListener("abort", () => (clearTimeout(i), e(c.reason)), { once: !0 });
});
function Wn(o) {
  const c = o.match(/\S+\s*/g) ?? [], r = [];
  for (let e = 0, i = 0; e < c.length; i++) {
    const _ = Le[i % Le.length];
    r.push(c.slice(e, e + _).join("")), e += _;
  }
  return r;
}
function Hn(o, c) {
  const r = new Map(c.map((e) => [e.token, e]));
  return Ae(o).map((e) => {
    const i = e.type ? r.get(e.text) : void 0;
    return i ? { text: i.value, type: i.type } : { text: e.text };
  });
}
const G = (o) => ({ "--t": `var(--pr-${o})` });
function Me({ text: o }) {
  return /* @__PURE__ */ n(ce, { children: Ae(o).map(
    (c, r) => c.type ? /* @__PURE__ */ n("span", { className: t.token, "data-type": c.type, style: G(c.type), children: c.text }, r) : c.text
  ) });
}
function $e({ active: o, hop: c, reduced: r }) {
  const e = S(null), i = S(null);
  return nt(() => {
    if (!c || r || !e.current || !i.current) return;
    const _ = ["none", "translateX(100%)"], b = c.dir === "fwd" ? _ : [..._].reverse(), u = { duration: w.hop, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }, z = e.current.animate(b.map((N) => ({ transform: N })), u), C = i.current.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], u);
    return () => {
      z.cancel(), C.cancel();
    };
  }, [c, r]), /* @__PURE__ */ d("span", { className: t.leg, "data-active": o || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ n("span", { className: t.legLine }),
    c ? /* @__PURE__ */ n("span", { ref: e, className: t.legTrack, style: { transform: c.dir === "fwd" ? "translateX(100%)" : "none" }, children: /* @__PURE__ */ n("span", { ref: i, className: t.dot, style: { opacity: 0 } }) }) : null
  ] });
}
function Jn({
  message: o,
  defaultMessage: c = "",
  onMessageChange: r,
  editable: e = !0,
  names: i = Dn,
  detect: _,
  onSend: b,
  model: u,
  user: z,
  showOriginal: C,
  defaultShowOriginal: N = !1,
  onShowOriginalChange: Te,
  onRedact: ie,
  onReply: le,
  onPhaseChange: de,
  ref: Ee,
  className: ue
}) {
  const H = et(), O = at(), pe = S(null), he = S(null), [Oe, Pe] = v(c), k = o ?? Oe, [a, y] = v("idle"), [g, X] = v(null), [me, R] = v(0), [ge, x] = v(null), [De, K] = v(null), [A, We] = v(null), [Z, J] = v(null), [He, Ke] = v(N), T = C ?? He, Q = Pn.includes(a), L = g?.entities ?? [], _e = u.mark ?? /* @__PURE__ */ n(zt, {}), Ze = u.name.split(" ")[0], B = S({ message: k, names: i, detect: _, onSend: b, onRedact: ie, onReply: le, entities: L, prompt: g?.prompt ?? "" });
  B.current = { message: k, names: i, detect: _, onSend: b, onRedact: ie, onReply: le, entities: L, prompt: g?.prompt ?? "" };
  const P = S(null), ye = () => {
    P.current?.abort();
    const s = new AbortController();
    return P.current = s, s.signal;
  };
  oe(() => () => P.current?.abort(), []);
  const F = (s, l) => J((p) => ({ leg: s, dir: l, n: (p?.n ?? 0) + 1 })), U = async () => {
    const s = ye(), { message: l, names: p, detect: h, onRedact: M } = B.current;
    x(null), K(null), R(0), y("scanning"), F(0, "fwd");
    try {
      const q = h ? await h(l, s) : Et(l, { names: p }), m = Ot(l, q);
      if (X(m), O) R(m.entities.length);
      else for (let $ = 0; $ < m.entities.length; $++)
        await E($ ? w.hitGap : w.firstHit, s), R($ + 1);
      await E(m.entities.length && !O ? w.settle : w.firstHit + w.settle, s), R(m.entities.length), y("redacted"), M?.(m);
    } catch {
    }
  }, V = async () => {
    const s = ye(), { onSend: l, prompt: p, entities: h, onReply: M } = B.current;
    x(null), K(null), y("sending"), F(1, "fwd");
    try {
      const q = (async () => l(p, s))();
      q.catch(() => {
      }), await E(w.hop, s), y("thinking");
      let m;
      try {
        m = await q;
      } catch (I) {
        if (s.aborted) return;
        K(I instanceof Error ? I.message : String(I)), y("error");
        return;
      }
      const $ = O ? [m] : Wn(m);
      y("streaming"), F(1, "back");
      for (let I = 0; I < $.length; I++)
        I && await E(w.chunk, s), We({ raw: m, chunks: $, shown: I + 1 });
      await E(w.afterStream, s), y("restoring"), F(0, "back"), await E(w.hop, s), y("done"), M?.({ raw: m, restored: Pt(m, h) });
    } catch {
    }
  }, Be = () => {
    P.current?.abort(), J(null), a === "scanning" ? (X(null), R(0), y("idle"), x("Scan stopped")) : (y("redacted"), x("Stopped. No reply was shown"));
  }, ee = S(!1), fe = (s) => {
    P.current?.abort(), X(null), R(0), x(null), K(null), J(null), y("idle"), ee.current = s;
  };
  oe(() => {
    a === "idle" && ee.current && (ee.current = !1, pe.current?.focus());
  }, [a]);
  const Fe = (s) => {
    C === void 0 && Ke(s), Te?.(s);
  }, Ue = (s) => {
    o === void 0 && Pe(s), r?.(s);
  };
  tt(Ee, () => ({
    scan: () => {
      B.current.message.trim() && U();
    },
    send: () => {
      g && (a === "redacted" || a === "error") && V();
    },
    reset: () => fe(!1)
  }));
  const ke = S(a);
  oe(() => {
    ke.current !== a && (ke.current = a, de?.(a));
  }, [a, de]);
  const Ye = (s) => {
    if (Ve(s, "enter")) {
      if (s.preventDefault(), !k.trim()) return;
      he.current?.focus(), U();
    }
  }, te = L.length, ne = ge ?? {
    idle: k.trim() ? "Ready to scan" : "Add a message to scan",
    scanning: "Scanning for personal data",
    redacted: te ? `${te} ${te === 1 ? "item" : "items"} redacted` : "No personal data found",
    sending: "Sending the safe prompt",
    thinking: `Waiting for ${Ze}`,
    streaming: "Receiving the reply",
    restoring: "Restoring your details",
    done: "Reply restored",
    error: De ?? "Something went wrong"
  }[a], we = a === "error" ? "danger" : a === "redacted" && !ge || a === "done" ? "success" : void 0, je = `${ne}.`, qe = Q ? /* @__PURE__ */ n(St, { className: t.spinner }) : a === "error" ? /* @__PURE__ */ n(vt, {}) : we === "success" ? /* @__PURE__ */ n(Ie, {}) : /* @__PURE__ */ n(ze, {}), Ge = a !== "idle" && a !== "scanning", Xe = (s) => {
    if (a === "idle") return { state: "idle", detail: "Not scanned" };
    const l = L.filter((h) => h.type === s);
    if ((a === "scanning" ? L.slice(0, me).filter((h) => h.type === s) : l).length) {
      const h = [...new Set(l.map((M) => M.token))];
      return { state: "found", detail: h[0], more: h.length - 1 };
    }
    return Ge ? { state: "none", detail: "None found" } : { state: "checking", detail: "Checking" };
  }, ae = a === "idle" || a === "scanning" || !g ? "Message" : T ? "Original message" : "Safe prompt", Ne = a === "streaming" || a === "restoring" || a === "done", ve = !!A && (a === "restoring" || a === "done"), Je = A ? Hn(A.raw, L) : [], se = a === "streaming" ? "placeholders" : a === "restoring" || a === "done" ? "restored" : "", Y = a === "thinking", j = Q ? { key: "stop", label: "Stop", icon: /* @__PURE__ */ n(It, {}), variant: "secondary", run: Be } : a === "redacted" ? { key: "send", label: "Send", icon: /* @__PURE__ */ n(bt, {}), variant: "primary", run: () => {
    V();
  } } : a === "done" ? { key: "again", label: "Run again", icon: /* @__PURE__ */ n(Se, {}), variant: "secondary", run: () => {
    U();
  } } : a === "error" ? { key: "retry", label: "Retry", icon: /* @__PURE__ */ n(Se, {}), variant: "secondary", run: () => {
    V();
  } } : { key: "scan", label: "Scan", icon: /* @__PURE__ */ n(Nt, {}), variant: "primary", run: () => {
    U();
  } }, Qe = a === "redacted" || a === "done" || a === "error";
  return /* @__PURE__ */ d("div", { className: ue ? `${t.root} ${ue}` : t.root, "data-phase": a, children: [
    /* @__PURE__ */ d("section", { className: t.section, "aria-label": ae, children: [
      /* @__PURE__ */ d("div", { className: t.head, children: [
        /* @__PURE__ */ n(W, { swapKey: ae, className: t.label, children: /* @__PURE__ */ n("span", { "aria-hidden": "true", children: ae }) }),
        /* @__PURE__ */ d("span", { className: t.toggle, children: [
          /* @__PURE__ */ n("label", { htmlFor: `${H}-original`, className: t.toggleLabel, "data-disabled": !g || a === "scanning" || void 0, children: "Show original" }),
          /* @__PURE__ */ n(st, { id: `${H}-original`, size: "sm", checked: T, disabled: !g || a === "scanning", onCheckedChange: Fe })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: t.well, children: /* @__PURE__ */ n("div", { className: t.stack, children: a === "idle" ? e ? /* @__PURE__ */ d(ce, { children: [
        /* @__PURE__ */ d("p", { className: t.layer, "data-on": "", "data-editing": "", "aria-hidden": "true", children: [
          k,
          "​"
        ] }),
        /* @__PURE__ */ n(
          "textarea",
          {
            ref: pe,
            className: t.field,
            spellCheck: !1,
            rows: 1,
            "aria-label": "Message to check for personal data",
            placeholder: "Paste a message with a name, email, phone number or card",
            value: k,
            onChange: (s) => {
              Ue(s.target.value), x(null);
            },
            onKeyDown: Ye
          }
        )
      ] }) : /* @__PURE__ */ n("p", { className: t.layer, "data-on": "", children: k }) : /* @__PURE__ */ d(ce, { children: [
        /* @__PURE__ */ n("p", { className: t.layer, "data-on": a === "scanning" || T || !g || void 0, "aria-hidden": a !== "scanning" && !T && !!g || void 0, children: (() => {
          const s = [];
          let l = 0;
          return L.forEach((p, h) => {
            s.push(k.slice(l, p.start));
            const M = a !== "scanning" || h < me;
            s.push(
              /* @__PURE__ */ n("mark", { className: t.mark, "data-type": p.type, "data-hit": M || void 0, "aria-label": `${re[p.type].label}, redacted as ${p.token.slice(1, -1)}`, style: G(p.type), children: p.value }, h)
            ), l = p.end;
          }), s.push(k.slice(l), "​"), s;
        })() }),
        g && a !== "scanning" ? /* @__PURE__ */ n("p", { className: t.layer, "data-on": !T || void 0, "aria-hidden": T || void 0, children: /* @__PURE__ */ n(Me, { text: g.prompt }) }) : null
      ] }) }) }),
      /* @__PURE__ */ n("ul", { className: t.types, "aria-label": "Detected entities", children: Ct.map((s) => {
        const l = Xe(s), { Icon: p } = re[s];
        return /* @__PURE__ */ d("li", { className: t.type, "data-type": s, "data-state": l.state, style: G(s), children: [
          /* @__PURE__ */ n(p, { className: t.typeIcon }),
          /* @__PURE__ */ n("span", { className: t.typeLabel, children: re[s].label }),
          /* @__PURE__ */ n(W, { swapKey: `${l.state}:${l.detail}`, className: t.typeDetail, children: l.state === "found" ? /* @__PURE__ */ d("span", { className: t.typeToken, children: [
            l.detail,
            l.more ? /* @__PURE__ */ d("span", { className: t.typeMore, children: [
              " +",
              l.more
            ] }) : null
          ] }) : l.state === "checking" ? /* @__PURE__ */ n(D, { children: "Checking" }) : /* @__PURE__ */ n("span", { children: l.detail }) })
        ] }, s);
      }) })
    ] }),
    /* @__PURE__ */ d("div", { className: t.flow, "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { className: t.node, "data-active": a === "done" || void 0, children: [
        /* @__PURE__ */ n("span", { className: t.avatar, role: "img", "aria-label": z.name, "data-fallback": z.avatar ? void 0 : "", children: z.avatar ?? /* @__PURE__ */ n(Re, {}) }),
        /* @__PURE__ */ n("span", { className: `${t.nodeLabel} ${t.you}`, children: "You" })
      ] }),
      /* @__PURE__ */ n($e, { active: a === "scanning" || a === "restoring", hop: Z?.leg === 0 ? Z : null, reduced: O }),
      /* @__PURE__ */ d("span", { className: t.node, "data-active": a === "scanning" || a === "restoring" || void 0, children: [
        /* @__PURE__ */ n(ze, { className: t.guardIcon, "data-on": g && a !== "scanning" || void 0 }),
        /* @__PURE__ */ n(D, { active: a === "scanning" || a === "restoring", className: t.nodeLabel, children: "PII guard" })
      ] }),
      /* @__PURE__ */ n($e, { active: a === "sending" || a === "streaming", hop: Z?.leg === 1 ? Z : null, reduced: O }),
      /* @__PURE__ */ d("span", { className: t.node, "data-active": Y || a === "streaming" || void 0, children: [
        /* @__PURE__ */ n("span", { className: t.nodeMark, children: _e }),
        /* @__PURE__ */ n(D, { active: Y || a === "streaming", truncate: !0, className: `${t.nodeLabel} ${t.modelName}`, children: u.name })
      ] })
    ] }),
    /* @__PURE__ */ d("section", { className: t.section, "aria-labelledby": `${H}-reply`, children: [
      /* @__PURE__ */ d("div", { className: t.head, children: [
        /* @__PURE__ */ d("span", { className: t.label, children: [
          /* @__PURE__ */ n("span", { className: t.replyMark, "aria-hidden": "true", children: _e }),
          /* @__PURE__ */ d("span", { id: `${H}-reply`, className: t.labelText, children: [
            "Reply from ",
            u.name
          ] })
        ] }),
        /* @__PURE__ */ n(W, { swapKey: se, className: t.replyMeta, children: se === "placeholders" ? /* @__PURE__ */ n("span", { children: "With placeholders" }) : se === "restored" ? /* @__PURE__ */ d("span", { className: t.replyRestored, children: [
          /* @__PURE__ */ n(Ie, { width: 14, height: 14 }),
          "Restored"
        ] }) : /* @__PURE__ */ n("span", {}) })
      ] }),
      /* @__PURE__ */ n("div", { className: t.wellClip, children: /* @__PURE__ */ n("div", { className: `${t.well} ${t.replyWell}`, children: /* @__PURE__ */ d("div", { className: t.stack, children: [
        /* @__PURE__ */ n("p", { className: `${t.layer} ${t.placeholder}`, "data-on": !Ne || void 0, "aria-hidden": Ne || void 0, children: /* @__PURE__ */ n(W, { swapKey: Y ? "thinking" : "placeholder", children: Y ? /* @__PURE__ */ n(D, { className: t.thinking, children: "Thinking" }) : /* @__PURE__ */ n("span", { children: "The reply shows here, with your details put back." }) }) }),
        A ? /* @__PURE__ */ n("p", { className: t.layer, "data-on": a === "streaming" || void 0, "aria-hidden": a !== "streaming" || void 0, children: A.chunks.slice(0, A.shown).map((s, l) => /* @__PURE__ */ n("span", { className: t.chunk, children: /* @__PURE__ */ n(Me, { text: s }) }, l)) }) : null,
        /* @__PURE__ */ n("p", { className: t.layer, "data-on": ve || void 0, "aria-hidden": !ve || void 0, children: Je.map(
          (s, l) => s.type ? /* @__PURE__ */ n("mark", { className: t.mark, "data-type": s.type, "data-hit": "", style: G(s.type), children: s.text }, l) : s.text
        ) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ d("div", { className: t.footer, children: [
      /* @__PURE__ */ n("span", { className: t.status, "data-tone": we, children: /* @__PURE__ */ d(W, { swapKey: ne, className: t.statusSwap, children: [
        /* @__PURE__ */ n("span", { className: t.statusIcon, "aria-hidden": "true", children: qe }),
        /* @__PURE__ */ n(D, { active: Q, truncate: !0, className: t.statusLabel, children: ne })
      ] }) }),
      /* @__PURE__ */ n("span", { className: t.srOnly, role: "status", "aria-live": "polite", children: je }),
      /* @__PURE__ */ d("span", { className: t.actions, children: [
        Qe ? /* @__PURE__ */ n("span", { className: t.resetSlot, children: /* @__PURE__ */ n(be, { size: "sm", variant: "ghost", className: t.action, onClick: () => fe(!0), children: "Reset" }) }) : null,
        /* @__PURE__ */ d(
          be,
          {
            ref: he,
            size: "sm",
            variant: j.variant,
            className: t.action,
            disabled: a === "idle" && !k.trim(),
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
  Jn as PiiRedaction,
  Et as detectPii,
  Ot as redactPii,
  Pt as restorePii
};
