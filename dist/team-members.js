import "./team-members.css";
import { jsxs as m, jsx as t, Fragment as he } from "react/jsx-runtime";
import { useRef as g, useLayoutEffect as O, useState as B, useEffect as Oe, useReducer as He, useId as je } from "react";
import { Button as te, IconButton as qe } from "./button.js";
import { A as me } from "./chunks/animated-counter-DY0HqEAo.js";
import { u as Pe } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SearchField as Ge } from "./search-field.js";
import { Select as Se } from "./select.js";
import { T as Ye, a as Ue } from "./chunks/swap-BqmEHyVP.js";
const le = ({ size: e, stroke: n = 2, children: r }) => /* @__PURE__ */ t(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: n,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: r
  }
), Ve = ({ size: e = 16 }) => /* @__PURE__ */ t(le, { size: e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), We = ({ size: e }) => /* @__PURE__ */ m(le, { size: e, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Ke = () => /* @__PURE__ */ m(le, { size: 16, stroke: 1.75, children: [
  /* @__PURE__ */ t("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ t("circle", { cx: "9", cy: "7", r: "4" }),
  /* @__PURE__ */ t("line", { x1: "22", x2: "16", y1: "11", y2: "11" })
] }), Qe = () => /* @__PURE__ */ m(le, { size: 14, stroke: 1.75, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Xe = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, ge = (e) => Xe.test(e);
function Te(e) {
  return e.split("@")[0].split(/[\s._+-]+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
const pe = (e, n) => e.find((r) => r.value === n)?.label ?? n, Ie = (e, n) => e instanceof Error && e.message ? e.message : n, $e = (e, n, r) => `${e} ${e === 1 ? n : r}`, be = (e) => `${/^[aeiou]/i.test(e) ? "an" : "a"} ${e.toLowerCase()}`, C = {
  incomplete: (e) => `“${e}” is not a complete email address`,
  alreadyMember: (e) => `${e} is already a member`,
  alreadyInvited: (e) => `${e} already has a pending invite`,
  full: (e) => `All ${e} seats are taken`,
  fullWithChips: (e) => `All ${e} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (e, n) => `${$e(e, "seat", "seats")} left. Remove ${$e(n, "address", "addresses")} to send`,
  sendLabel: (e) => e > 1 ? `Send ${e} invites` : "Send invite",
  invited: (e, n) => e.length === 1 ? `Invited ${e[0]} as ${be(n)}` : `Invited ${e.length} people as ${n.toLowerCase()}s`,
  inviteFailed: "The invites could not be sent. Try again",
  chipRemoved: (e) => `Removed ${e} from the invite`,
  memberRemoved: (e, n) => `${e} was removed from ${n}`,
  removeFailed: (e) => `${e} could not be removed. Try again`,
  roleChanged: (e, n) => `${e} is now ${be(n)}`,
  roleFailed: (e) => `The role for ${e} could not be changed. Try again`,
  resent: (e) => `Invite resent to ${e}`,
  resendFailed: (e) => `The invite to ${e} could not be resent. Try again`,
  revoked: (e) => `Invite to ${e} revoked`,
  revokeFailed: (e) => `The invite to ${e} could not be revoked. Try again`,
  noMembers: (e) => `No members match “${e}”`
}, z = "cubic-bezier(0.22, 1, 0.36, 1)";
function ye(e) {
  const n = 7.5 / e, r = [], u = 48;
  for (let o = 0; o <= u; o++) {
    const p = n * o / u, v = o === u ? 1 : 1 - (1 + e * p) * Math.exp(-e * p);
    r.push(v.toFixed(4));
  }
  return { easing: `linear(${r.join(", ")})`, duration: Math.round(n * 1e3) };
}
const Q = ye(17), Me = ye(16), ke = ye(11);
function Je(e) {
  const n = g(e);
  return n.current = e, n;
}
function Le(e, n = 6, r = "ease") {
  const u = { opacity: 0, filter: "blur(4px)" }, o = { opacity: 1, filter: "blur(0px)" };
  if (r === "ease") {
    e.animate([{ ...u, transform: `translateY(${n}px)` }, { ...o, transform: "none" }], { duration: 150, easing: z });
    return;
  }
  e.animate([u, o], { duration: 130, easing: z }), e.animate([{ transform: `translateY(${n}px)` }, { transform: "none" }], Me);
}
function Ae(e, n = -4, r = 4) {
  return e.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${r}px)`, transform: `translateY(${n}px)` }
    ],
    { duration: 120, easing: z, fill: "forwards" }
  ).finished;
}
const Ze = "_tokens_17wmy_2", et = "_block_17wmy_40", tt = "_srOnly_17wmy_60", nt = "_header_17wmy_73", st = "_heading_17wmy_81", at = "_seats_17wmy_98", rt = "_seatText_17wmy_105", it = "_number_17wmy_112", ot = "_seatTrack_17wmy_118", ct = "_seatFill_17wmy_126", lt = "_invite_17wmy_137", dt = "_inviteLabel_17wmy_143", ut = "_inviteRow_17wmy_150", mt = "_field_17wmy_156", ft = "_fieldInner_17wmy_180", ht = "_draft_17wmy_190", pt = "_chip_17wmy_213", yt = "_chipText_17wmy_227", vt = "_chipRemove_17wmy_234", _t = "_ghost_17wmy_275", wt = "_inviteActions_17wmy_281", gt = "_inviteRole_17wmy_288", $t = "_messageSlot_17wmy_292", bt = "_messageInner_17wmy_296", kt = "_message_17wmy_292", xt = "_lists_17wmy_329", Nt = "_sectionHead_17wmy_334", Rt = "_list_17wmy_329", Ct = "_sectionTitle_17wmy_347", St = "_count_17wmy_359", Tt = "_search_17wmy_366", It = "_row_17wmy_378", Mt = "_emptyRow_17wmy_379", Lt = "_rowInner_17wmy_423", At = "_rowBody_17wmy_431", Et = "_view_17wmy_436", Bt = "_identity_17wmy_444", Ft = "_name_17wmy_450", zt = "_you_17wmy_458", Dt = "_detail_17wmy_464", Ot = "_activeInline_17wmy_472", Ht = "_active_17wmy_472", jt = "_owner_17wmy_481", qt = "_spacer_17wmy_487", Pt = "_confirm_17wmy_491", Gt = "_confirmActions_17wmy_499", Yt = "_pendingAvatar_17wmy_504", Ut = "_pendingBody_17wmy_515", Vt = "_inviteEmail_17wmy_524", Wt = "_pendingActions_17wmy_536", Kt = "_empty_17wmy_379", Qt = "_emptyLine_17wmy_552", Xt = "_footer_17wmy_561", Jt = "_status_17wmy_571", Zt = "_swap_17wmy_576", en = "_swapText_17wmy_583", s = {
  tokens: Ze,
  block: et,
  srOnly: tt,
  header: nt,
  heading: st,
  seats: at,
  seatText: rt,
  number: it,
  seatTrack: ot,
  seatFill: ct,
  invite: lt,
  inviteLabel: dt,
  inviteRow: ut,
  field: mt,
  fieldInner: ft,
  draft: ht,
  chip: pt,
  chipText: yt,
  chipRemove: vt,
  ghost: _t,
  inviteActions: wt,
  inviteRole: gt,
  messageSlot: $t,
  messageInner: bt,
  message: kt,
  lists: xt,
  sectionHead: Nt,
  list: Rt,
  sectionTitle: Ct,
  count: St,
  search: Tt,
  row: It,
  emptyRow: Mt,
  rowInner: Lt,
  rowBody: At,
  view: Et,
  identity: Bt,
  name: Ft,
  you: zt,
  detail: Dt,
  activeInline: Ot,
  active: Ht,
  owner: jt,
  spacer: qt,
  confirm: Pt,
  confirmActions: Gt,
  pendingAvatar: Yt,
  pendingBody: Ut,
  inviteEmail: Vt,
  pendingActions: Wt,
  empty: Kt,
  emptyLine: Qt,
  footer: Xt,
  status: Jt,
  swap: Zt,
  swapText: en
};
function Ee(e, n, r, u = {}) {
  Ue(e, n, r, {
    enter: (o) => Le(o, u.rise, u.settle),
    exit: (o) => Ae(o, u.fall, u.blurOut),
    ghostClassName: s.ghost
  });
}
function Be({ text: e, reduced: n, className: r, fadeBlur: u }) {
  return /* @__PURE__ */ t(
    Ye,
    {
      text: e,
      reduced: n,
      className: r ? `${s.swap} ${r}` : s.swap,
      textClassName: s.swapText,
      "aria-hidden": !0,
      enter: (o) => Le(o, 5.4),
      exit: (o) => Ae(o, -4.2, u),
      ghostClassName: s.ghost
    }
  );
}
function xe(e, n, r) {
  const u = Je(r);
  O(() => {
    const o = e.current, p = n.current;
    if (!o || !p) return;
    let v = p.offsetHeight, y = null;
    const f = new ResizeObserver(() => {
      const N = p.offsetHeight;
      if (Math.abs(N - v) < 0.5) return;
      const k = y ? o.getBoundingClientRect().height : v;
      y?.cancel(), y = null, v = N, !u.current && (y = o.animate([{ height: `${k}px` }, { height: `${N}px` }], Q), y.onfinish = () => y = null);
    });
    return f.observe(p), () => f.disconnect();
  }, [e, n, u]);
}
function tn({ id: e, members: n, invites: r, seats: u, seatsLeft: o, roles: p, defaultRole: v, hint: y, reduced: f, onStatus: N, onInvite: k, onInvited: S }) {
  const [l, x] = B([]), [d, i] = B(""), [R, T] = B(null), [A, H] = B(v), [M, ne] = B(!1), j = g(null), ie = g(null), X = g(null), se = g(null), q = g(null), Y = g(/* @__PURE__ */ new Map()), ae = g(!1), J = l.length - o, F = o <= 0 ? l.length ? C.fullWithChips(u) : C.full(u) : J > 0 ? C.overSeats(o, J) : null, P = R ? "error" : F ? "warning" : "hint", U = R ?? F ?? y, oe = l.length + (ge(d.trim().toLowerCase()) ? 1 : 0), Z = M || J > 0 || l.length === 0 && !d.trim();
  xe(ie, X, f), xe(se, q, f), Ee(q, `${P}:${U}`, f), nn(X, l, Y, ae, f);
  const I = (c, $) => {
    const b = c.trim().toLowerCase();
    if (!b) return { skip: !0 };
    if (!ge(b)) return { error: C.incomplete(c.trim()), keep: !0 };
    const L = n.find((D) => D.email.toLowerCase() === b);
    return L ? { error: C.alreadyMember(L.name), keep: !1 } : r.some((D) => D.email.toLowerCase() === b) ? { error: C.alreadyInvited(b), keep: !1 } : $.includes(b) ? { skip: !0 } : { email: b };
  }, E = (c = d) => {
    const $ = I(c, l);
    if ("error" in $)
      return T($.error), $.keep || i(""), null;
    if (i(""), T(null), "skip" in $) return l;
    const b = [...l, $.email];
    return x(b), b;
  }, V = (c) => {
    x(($) => $.filter((b) => b !== c)), T(null), N(C.chipRemoved(c));
  }, W = async () => {
    if (M) return;
    const c = d.trim() ? E() : l;
    if (!c || c.length === 0 || c.length > o) return;
    ne(!0);
    try {
      await k(c, A);
    } catch (b) {
      ne(!1), T(Ie(b, C.inviteFailed));
      return;
    }
    const $ = /* @__PURE__ */ new Map();
    for (const b of c) {
      const L = Y.current.get(b);
      L?.isConnected && $.set(b, L.getBoundingClientRect());
    }
    ae.current = !0, x([]), ne(!1), S(c, A, $), j.current?.focus({ preventScroll: !0 });
  }, de = (c) => {
    if (M) {
      c.key === "Enter" && c.preventDefault();
      return;
    }
    const $ = d.trim() !== "";
    c.key === "," || c.key === ";" || c.key === " " && $ ? (c.preventDefault(), $ && E()) : c.key === "Enter" ? (c.preventDefault(), $ ? E() : l.length && W()) : c.key === "Backspace" && d === "" && l.length && (c.preventDefault(), V(l[l.length - 1]));
  }, ue = (c) => {
    const $ = c.clipboardData.getData("text");
    if (!/[\s,;]/.test($.trim())) return;
    c.preventDefault();
    const b = [...l], L = [];
    let D = null;
    for (const ce of `${d} ${$}`.split(/[\s,;]+/)) {
      const K = I(ce, b);
      "email" in K ? b.push(K.email) : "error" in K && (D ??= K.error, K.keep && L.push(ce));
    }
    x(b), i(L.join(" ")), T(D);
  };
  return /* @__PURE__ */ m(
    "form",
    {
      className: s.invite,
      noValidate: !0,
      onSubmit: (c) => {
        c.preventDefault(), W();
      },
      children: [
        /* @__PURE__ */ t("label", { className: s.inviteLabel, htmlFor: `${e}-invite`, children: "Invite people" }),
        /* @__PURE__ */ m("div", { className: s.inviteRow, children: [
          /* @__PURE__ */ t(
            "div",
            {
              ref: ie,
              className: s.field,
              "data-invalid": R ? "" : void 0,
              onMouseDown: (c) => {
                c.target === j.current || c.target.closest("button") || (c.preventDefault(), j.current?.focus());
              },
              children: /* @__PURE__ */ m("div", { ref: X, className: s.fieldInner, children: [
                l.map((c) => /* @__PURE__ */ m(
                  "span",
                  {
                    "data-chip": c,
                    className: s.chip,
                    ref: ($) => {
                      $ && Y.current.set(c, $);
                    },
                    children: [
                      /* @__PURE__ */ t("span", { className: s.chipText, children: c }),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          className: s.chipRemove,
                          "aria-label": `Remove ${c}`,
                          disabled: M,
                          onClick: () => {
                            V(c), j.current?.focus();
                          },
                          children: /* @__PURE__ */ t(We, { size: 12 })
                        }
                      )
                    ]
                  },
                  c
                )),
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: j,
                    id: `${e}-invite`,
                    "data-draft": "",
                    className: s.draft,
                    type: "text",
                    inputMode: "email",
                    autoComplete: "off",
                    autoCapitalize: "off",
                    spellCheck: !1,
                    placeholder: l.length ? "" : "name@example.com",
                    "aria-describedby": `${e}-message`,
                    "aria-invalid": R ? !0 : void 0,
                    readOnly: M,
                    value: d,
                    onChange: (c) => {
                      i(c.target.value), T(null);
                    },
                    onKeyDown: de,
                    onPaste: ue,
                    onBlur: () => {
                      "email" in I(d, l) && E();
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ m("div", { className: s.inviteActions, children: [
            /* @__PURE__ */ t(
              Se,
              {
                rootClassName: s.inviteRole,
                label: "Invite as",
                hideLabel: !0,
                size: "sm",
                value: A,
                onValueChange: H,
                disabled: M,
                options: p.map((c) => ({ value: c.value, label: c.label, description: c.description }))
              }
            ),
            /* @__PURE__ */ t(te, { variant: "primary", size: "sm", type: "submit", loading: M, disabled: Z && !M, children: C.sendLabel(oe) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: se, className: s.messageSlot, children: /* @__PURE__ */ t("div", { ref: q, id: `${e}-message`, className: s.messageInner, "aria-live": "polite", children: /* @__PURE__ */ m("p", { "data-swap": "", className: s.message, "data-tone": P, children: [
          P !== "hint" && /* @__PURE__ */ t(Qe, {}),
          /* @__PURE__ */ t("span", { children: U })
        ] }, `${P}:${U}`) }) })
      ]
    }
  );
}
function nn(e, n, r, u, o) {
  const p = g({ keys: n, at: /* @__PURE__ */ new Map() });
  O(() => {
    const v = e.current;
    if (!v) return;
    const y = /* @__PURE__ */ new Map();
    for (const d of n) {
      const i = r.current.get(d);
      i && y.set(d, i);
    }
    const f = v.querySelector("[data-draft]");
    f && y.set("", f);
    const N = new Map([...y].map(([d, i]) => [d, { left: i.offsetLeft, top: i.offsetTop }])), k = p.current;
    p.current = { keys: n, at: N };
    const S = u.current;
    u.current = !1;
    const l = k.keys.filter((d) => !n.includes(d)), x = l.map((d) => [d, r.current.get(d)]);
    for (const d of l) r.current.delete(d);
    if (!(o || k.keys === n)) {
      for (const [d, i] of y) {
        const R = k.at.get(d), T = N.get(d);
        if (!R) {
          i.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: z }
          ), i.animate([{ transform: "scale(0.9)" }, { transform: "none" }], Q);
          continue;
        }
        const A = R.left - T.left, H = R.top - T.top;
        (Math.abs(A) > 0.5 || Math.abs(H) > 0.5) && i.animate([{ transform: `translate(${A}px, ${H}px)` }, { transform: "none" }], Q);
      }
      if (!S)
        for (const [d, i] of x) {
          const R = k.at.get(d);
          !i || !R || i.isConnected || (i.classList.add(s.ghost), i.setAttribute("aria-hidden", "true"), i.inert = !0, Object.assign(i.style, { left: `${R.left}px`, top: `${R.top}px` }), v.appendChild(i), i.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: z, fill: "forwards" }
          ).onfinish = () => i.remove());
        }
    }
  }, [n, e, r, u, o]);
}
function Ne(e, n) {
  const r = g([]), u = g(/* @__PURE__ */ new Set()), [, o] = He((f) => f + 1, 0), p = e.map((f) => ({ key: n(f), item: f, leaving: !1 })), v = new Set(p.map((f) => f.key));
  for (const f of v) u.current.delete(f);
  return r.current.forEach((f, N) => {
    if (v.has(f.key) || u.current.has(f.key)) return;
    let k = -1;
    for (let S = N - 1; S >= 0 && k < 0; S--) k = p.findIndex((l) => l.key === r.current[S].key);
    p.splice(k + 1, 0, { ...f, leaving: !0 }), v.add(f.key);
  }), O(() => {
    r.current = p;
  }), [p, (f) => {
    u.current.add(f), o();
  }];
}
function sn() {
  const e = g(!1);
  return Oe(() => {
    e.current = !0;
  }, []), e;
}
function ve({ leaving: e, appear: n, reduced: r, onGone: u, children: o, ...p }) {
  const v = g(null), y = g([]), f = g(u);
  f.current = u;
  const N = () => {
    for (const l of y.current) l.cancel();
    y.current = [];
  };
  O(() => {
    const l = v.current;
    if (!l || !n || r) return;
    const x = l.offsetHeight;
    return y.current = [
      l.animate([{ height: "0px" }, { height: `${x}px` }], Me),
      l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: z })
    ], N;
  }, []);
  const k = g(!1);
  O(() => {
    const l = v.current;
    if (!l || e === k.current) return;
    if (k.current = e, e && r) {
      f.current();
      return;
    }
    const x = l.getBoundingClientRect().height, d = getComputedStyle(l).opacity;
    if (N(), !e) {
      const R = l.offsetHeight;
      y.current = [
        l.animate([{ height: `${x}px` }, { height: `${R}px` }], Q),
        l.animate([{ opacity: d }, { opacity: 1 }], { duration: 160, easing: z })
      ];
      return;
    }
    const i = l.animate([{ height: `${x}px` }, { height: "0px" }], { ...Q, fill: "forwards" });
    y.current = [i, l.animate([{ opacity: d }, { opacity: 0 }], { duration: 130, easing: z, fill: "forwards" })], i.onfinish = () => f.current();
  }, [e, r]);
  const S = g(r);
  return S.current = r, O(() => {
    const l = v.current, x = l?.firstElementChild;
    if (!l || !x) return;
    let d = x.getBoundingClientRect().height, i = null;
    const R = new ResizeObserver(() => {
      const T = x.getBoundingClientRect().height;
      if (Math.abs(T - d) < 0.5) return;
      const A = i?.playState === "running" ? l.getBoundingClientRect().height : d;
      d = T, i?.cancel(), i = null;
      const H = k.current || y.current.some((M) => M.playState === "running");
      S.current || H || (i = l.animate([{ height: `${A}px` }, { height: `${T}px` }], Q));
    });
    return R.observe(x), () => R.disconnect();
  }, []), /* @__PURE__ */ t("li", { ref: v, inert: e || void 0, "aria-hidden": e || void 0, ...p, children: o });
}
const an = "_avatar_1f9ls_1", rn = "_md_1f9ls_12", on = "_status_1f9ls_30", cn = "_online_1f9ls_42", ln = "_initials_1f9ls_46", re = {
  avatar: an,
  md: rn,
  status: on,
  online: cn,
  initials: ln
};
function dn({ name: e, photo: n, online: r }) {
  return /* @__PURE__ */ m("span", { className: `${re.avatar} ${re.md}`, role: "img", "aria-label": r ? `${e}, online` : e, children: [
    n ? /* @__PURE__ */ t("img", { alt: "", loading: "lazy", decoding: "async", src: n }) : /* @__PURE__ */ t("span", { className: re.initials, "aria-hidden": "true", children: Te(e) }),
    r && /* @__PURE__ */ t("i", { className: `${re.status} ${re.online}`, "aria-hidden": "true" })
  ] });
}
const un = { settle: "spring" }, mn = 2;
function fn({ member: e, role: n, roles: r, workspace: u, confirming: o, removing: p, onRoleChange: v, onAskRemove: y, onCancel: f, onConfirm: N, ...k }) {
  const S = g(null), l = g(null), x = g(null), d = g(o);
  return Ee(S, o ? "confirm" : "view", k.reduced, un), O(() => {
    if (d.current === o) return;
    if (d.current = o, o) {
      l.current?.focus({ preventScroll: !0 });
      return;
    }
    const i = document.activeElement;
    (!i || i === document.body || S.current?.contains(i)) && x.current?.focus({ preventScroll: !0 });
  }, [o]), /* @__PURE__ */ t(
    ve,
    {
      ...k,
      className: s.row,
      "data-confirming": o || void 0,
      onKeyDown: (i) => {
        i.key === "Escape" && o && (i.preventDefault(), f());
      },
      children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ m("div", { className: s.rowInner, children: [
        /* @__PURE__ */ t(dn, { name: e.name, photo: e.photo, online: e.online }),
        /* @__PURE__ */ t("div", { ref: S, className: s.rowBody, children: o ? /* @__PURE__ */ m("div", { "data-swap": "", className: s.confirm, children: [
          /* @__PURE__ */ m("div", { className: s.identity, children: [
            /* @__PURE__ */ m("span", { className: s.name, children: [
              "Remove ",
              e.name,
              "?"
            ] }),
            /* @__PURE__ */ m("span", { className: s.detail, children: [
              "They lose access to ",
              u,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ m("div", { className: s.confirmActions, children: [
            /* @__PURE__ */ t(te, { ref: l, variant: "secondary", size: "sm", disabled: p, onClick: f, children: "Cancel" }),
            /* @__PURE__ */ t(te, { variant: "danger", size: "sm", loading: p, onClick: N, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ m("div", { "data-swap": "", className: s.view, children: [
          /* @__PURE__ */ m("div", { className: s.identity, children: [
            /* @__PURE__ */ m("span", { className: s.name, children: [
              e.name,
              e.you && /* @__PURE__ */ t("span", { className: s.you, children: "You" })
            ] }),
            /* @__PURE__ */ t("span", { className: s.detail, children: e.email }),
            /* @__PURE__ */ t("span", { className: `${s.detail} ${s.activeInline}`, children: e.active })
          ] }),
          /* @__PURE__ */ t("span", { className: s.active, children: e.active }),
          e.owner ? /* @__PURE__ */ m(he, { children: [
            /* @__PURE__ */ t("span", { className: s.owner, children: "Owner" }),
            /* @__PURE__ */ t("span", { className: s.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ m(he, { children: [
            /* @__PURE__ */ t(
              Se,
              {
                label: `Role for ${e.name}`,
                hideLabel: !0,
                size: "sm",
                variant: "quiet",
                value: n,
                onValueChange: v,
                options: r.map((i) => ({ value: i.value, label: i.label, description: i.description }))
              }
            ),
            /* @__PURE__ */ t(
              qe,
              {
                ref: x,
                variant: "ghost",
                size: "sm",
                "aria-label": `Remove ${e.name}`,
                "data-remove": e.id,
                onClick: y,
                children: /* @__PURE__ */ t(Ke, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function hn(e, n) {
  const r = e.querySelector(`.${s.inviteEmail}`);
  if (!r) return;
  const u = r.getBoundingClientRect();
  e.dataset.flying = "", r.animate(
    [{ transform: `translate(${n.from.left - u.left}px, ${n.from.top + 3 - u.top}px)` }, { transform: "none" }],
    ke
  ), r.animate(
    [
      { backgroundColor: "var(--tm-fill)", boxShadow: "inset 0 0 0 1px var(--tm-border)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: z, fill: "backwards" }
  );
  const o = n.order * 80, p = (v, y, f, N) => e.querySelector(v)?.animate([y, { opacity: 1, transform: "none" }], { duration: N, delay: f + o, easing: z, fill: "backwards" });
  p(`.${s.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), p(`.${s.identity} > .${s.detail}`, { opacity: 0, transform: "none" }, 250, 220), p(`.${s.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete e.dataset.flying, ke.duration + o);
}
function pn({ invite: e, roles: n, resend: r, revoking: u, onResend: o, onRevoke: p, ...v }) {
  const y = pe(n, e.role);
  return /* @__PURE__ */ t(ve, { ...v, className: s.row, "data-invite": e.email, children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ m("div", { className: s.rowInner, children: [
    /* @__PURE__ */ t("span", { className: s.pendingAvatar, "aria-hidden": "true", children: Te(e.email) }),
    /* @__PURE__ */ m("div", { className: s.pendingBody, children: [
      /* @__PURE__ */ m("div", { className: s.identity, children: [
        /* @__PURE__ */ t("span", { className: s.inviteEmail, children: e.email }),
        /* @__PURE__ */ m("span", { className: s.detail, children: [
          /* @__PURE__ */ m("span", { className: s.srOnly, children: [
            y,
            ", ",
            e.sent
          ] }),
          /* @__PURE__ */ t(Be, { text: `${y} · ${e.sent}`, reduced: v.reduced, fadeBlur: mn })
        ] })
      ] }),
      /* @__PURE__ */ m("div", { className: s.pendingActions, children: [
        /* @__PURE__ */ t(
          te,
          {
            variant: "ghost",
            size: "sm",
            loading: r === "busy",
            "aria-label": r === "sent" ? `Sent, invite to ${e.email} resent` : `Resend invite to ${e.email}`,
            "data-resend": e.id,
            onClick: o,
            children: r === "sent" ? /* @__PURE__ */ m(he, { children: [
              /* @__PURE__ */ t(Ve, { size: 15 }),
              " Sent"
            ] }) : "Resend"
          }
        ),
        /* @__PURE__ */ t(
          te,
          {
            variant: "ghost",
            size: "sm",
            loading: u,
            "aria-label": `Revoke invite to ${e.email}`,
            "data-revoke": e.id,
            onClick: p,
            children: "Revoke"
          }
        )
      ] })
    ] })
  ] }) }) });
}
function Re({ children: e, ...n }) {
  return /* @__PURE__ */ t(ve, { ...n, className: s.emptyRow, children: /* @__PURE__ */ t("div", { children: e }) });
}
const yn = 1800, G = "empty", Ce = (e, n) => new Set([...e].filter((r) => r !== n)), fe = (e, n) => Object.fromEntries(Object.entries(e).filter(([r]) => r !== n));
function Nn({
  workspace: e,
  seats: n,
  roles: r,
  members: u,
  invites: o,
  onInvite: p,
  onRoleChange: v,
  onRemove: y,
  onResend: f,
  onRevoke: N,
  defaultInviteRole: k = r[0]?.value ?? "",
  inviteHint: S = "Separate addresses with commas or press Enter",
  idleStatus: l = "Changes apply right away",
  className: x
}) {
  const d = je(), i = Pe(), R = sn(), [T, A] = B(null), [H, M] = B(/* @__PURE__ */ new Set()), [ne, j] = B(/* @__PURE__ */ new Set()), [ie, X] = B({}), [se, q] = B({}), [Y, ae] = B(""), [J, F] = B(l), P = g(/* @__PURE__ */ new Map()), U = g(null), oe = g(null), Z = g(null), I = u.length + o.length, E = Y.trim().toLowerCase(), V = u.filter((a) => !E || a.name.toLowerCase().includes(E) || a.email.toLowerCase().includes(E)), W = o.filter((a) => !E || a.email.toLowerCase().includes(E)), [de, ue] = Ne(
    V.length ? V : E ? [G] : [],
    (a) => a === G ? G : a.id
  ), [c, $] = Ne(
    W.length ? W : [G],
    (a) => a === G ? G : a.id
  ), b = g(I);
  O(() => {
    const a = b.current;
    b.current = I, !(a === I || i) && oe.current?.animate([{ width: `${a / n * 100}%` }, { width: `${I / n * 100}%` }], Q);
  }, [I, n, i]), O(() => {
    for (const [h, w] of P.current) {
      const _ = Z.current?.querySelector(`li[data-invite="${CSS.escape(h)}"]`);
      _ && (i || hn(_, w), P.current.delete(h));
    }
    const a = U.current;
    U.current = null, a && Z.current?.querySelector(a)?.focus({ preventScroll: !0 });
  });
  const L = async (a, h) => {
    try {
      return await a(), !0;
    } catch (w) {
      return F(Ie(w, h)), !1;
    }
  }, D = (a, h, w) => {
    const _ = a.indexOf(h), ee = a[_ + 1] ?? a[_ - 1];
    U.current = ee ? `[${w}="${CSS.escape(ee.id)}"]` : "input[data-draft]";
  }, ce = (a, h, w) => {
    a.forEach((_, ee) => {
      const we = w.get(_);
      we && P.current.set(_, { from: we, order: ee });
    }), F(C.invited(a, pe(r, h)));
  }, K = async (a, h) => {
    M((_) => new Set(_).add(a.id));
    const w = await L(() => y(a), C.removeFailed(a.name));
    M((_) => Ce(_, a.id)), w && (D(
      h.filter((_) => !_.owner),
      a,
      "data-remove"
    ), A(null), F(C.memberRemoved(a.name, e)));
  }, Fe = async (a, h) => {
    X((_) => ({ ..._, [a.id]: h }));
    const w = await L(() => v(a, h), C.roleFailed(a.name));
    X((_) => fe(_, a.id)), w && F(C.roleChanged(a.name, pe(r, h)));
  }, ze = async (a) => {
    if (se[a.id]) return;
    if (q((w) => ({ ...w, [a.id]: "busy" })), !await L(() => f(a), C.resendFailed(a.email))) {
      q((w) => fe(w, a.id));
      return;
    }
    q((w) => ({ ...w, [a.id]: "sent" })), F(C.resent(a.email)), window.setTimeout(() => q((w) => fe(w, a.id)), yn);
  }, De = async (a, h) => {
    j((_) => new Set(_).add(a.id));
    const w = await L(() => N(a), C.revokeFailed(a.email));
    j((_) => Ce(_, a.id)), w && (D(h, a, "data-revoke"), F(C.revoked(a.email)));
  }, _e = R.current;
  return /* @__PURE__ */ m("section", { ref: Z, className: [s.tokens, s.block, x].filter(Boolean).join(" "), "aria-labelledby": `${d}-title`, children: [
    /* @__PURE__ */ m("header", { className: s.header, children: [
      /* @__PURE__ */ m("div", { className: s.heading, children: [
        /* @__PURE__ */ t("h2", { id: `${d}-title`, children: "Members" }),
        /* @__PURE__ */ m("p", { children: [
          "Manage who can work in the ",
          e,
          " workspace."
        ] })
      ] }),
      /* @__PURE__ */ m("div", { className: s.seats, children: [
        /* @__PURE__ */ m("p", { className: s.seatText, children: [
          /* @__PURE__ */ t("span", { className: s.number, children: /* @__PURE__ */ t(me, { value: String(I), reduced: i }) }),
          " ",
          "of ",
          n,
          " seats"
        ] }),
        /* @__PURE__ */ t(
          "div",
          {
            className: s.seatTrack,
            role: "meter",
            "aria-label": "Seats used",
            "aria-valuemin": 0,
            "aria-valuemax": n,
            "aria-valuenow": I,
            "aria-valuetext": `${I} of ${n} seats used`,
            children: /* @__PURE__ */ t("span", { ref: oe, className: s.seatFill, style: { width: `${Math.min(1, I / n) * 100}%` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t(
      tn,
      {
        id: d,
        members: u,
        invites: o,
        seats: n,
        seatsLeft: n - I,
        roles: r,
        defaultRole: k,
        hint: S,
        reduced: i,
        onStatus: F,
        onInvite: p,
        onInvited: ce
      }
    ),
    /* @__PURE__ */ m("div", { className: s.lists, children: [
      /* @__PURE__ */ m("div", { className: s.sectionHead, children: [
        /* @__PURE__ */ m("h3", { id: `${d}-members`, className: s.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ t("span", { className: s.count, children: /* @__PURE__ */ t(me, { value: String(V.length), reduced: i }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.search, children: /* @__PURE__ */ t(Ge, { label: "Search people", hideLabel: !0, size: "sm", placeholder: "Search by name or email", value: Y, onValueChange: ae }) })
      ] }),
      /* @__PURE__ */ t("ul", { className: s.list, "aria-labelledby": `${d}-members`, children: de.map(({ key: a, item: h, leaving: w }) => {
        const _ = { leaving: w, appear: _e, reduced: i, onGone: () => ue(a) };
        return h === G ? /* @__PURE__ */ t(Re, { ..._, children: /* @__PURE__ */ m("div", { className: s.empty, children: [
          /* @__PURE__ */ t("p", { children: C.noMembers(Y.trim()) }),
          /* @__PURE__ */ t(
            te,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => {
                ae(""), Z.current?.querySelector('input[type="search"]')?.focus();
              },
              children: "Clear search"
            }
          )
        ] }) }, a) : /* @__PURE__ */ t(
          fn,
          {
            ..._,
            member: h,
            role: ie[h.id] ?? h.role,
            roles: r,
            workspace: e,
            confirming: T === h.id && !w,
            removing: H.has(h.id),
            onRoleChange: (ee) => Fe(h, ee),
            onAskRemove: () => A(h.id),
            onCancel: () => A(null),
            onConfirm: () => K(h, V)
          },
          a
        );
      }) }),
      /* @__PURE__ */ t("div", { className: s.sectionHead, children: /* @__PURE__ */ m("h3", { id: `${d}-pending`, className: s.sectionTitle, children: [
        "Pending invites",
        " ",
        /* @__PURE__ */ t("span", { className: s.count, children: /* @__PURE__ */ t(me, { value: String(W.length), reduced: i }) })
      ] }) }),
      /* @__PURE__ */ t("ul", { className: s.list, "aria-labelledby": `${d}-pending`, children: c.map(({ key: a, item: h, leaving: w }) => {
        const _ = { leaving: w, appear: _e, reduced: i, onGone: () => $(a) };
        return h === G ? /* @__PURE__ */ t(Re, { ..._, children: /* @__PURE__ */ t("p", { className: s.emptyLine, children: E ? "No invites match your search" : "No pending invites" }) }, a) : /* @__PURE__ */ t(
          pn,
          {
            ..._,
            invite: h,
            roles: r,
            resend: se[h.id],
            revoking: ne.has(h.id),
            onResend: () => ze(h),
            onRevoke: () => De(h, W)
          },
          a
        );
      }) })
    ] }),
    /* @__PURE__ */ m("footer", { className: s.footer, children: [
      /* @__PURE__ */ t("p", { className: s.srOnly, role: "status", "aria-live": "polite", children: J }),
      /* @__PURE__ */ t("span", { className: s.status, children: /* @__PURE__ */ t(Be, { text: J, reduced: i }) })
    ] })
  ] });
}
export {
  Nn as TeamMembers
};
