import "./team-members.css";
import "./pui-foundation.css";
import { jsxs as f, jsx as t, Fragment as he } from "react/jsx-runtime";
/* empty css                               */
import { useRef as w, useLayoutEffect as O, useState as B, useEffect as Oe, useReducer as He, useId as je } from "react";
import { Button as te, IconButton as qe } from "./button.js";
import { A as fe } from "./chunks/animated-counter-BHkXhAFd.js";
import { u as Pe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SearchField as Ge } from "./search-field.js";
import { inputHints as Ye, isComposing as Ue } from "@ui-sdk/core";
import { Select as Se } from "./select.js";
import { T as Ve, a as We } from "./chunks/swap-HkFMuNJ0.js";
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
), Xe = ({ size: e = 16 }) => /* @__PURE__ */ t(le, { size: e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), Ke = ({ size: e }) => /* @__PURE__ */ f(le, { size: e, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Qe = () => /* @__PURE__ */ f(le, { size: 16, stroke: 1.75, children: [
  /* @__PURE__ */ t("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
  /* @__PURE__ */ t("circle", { cx: "9", cy: "7", r: "4" }),
  /* @__PURE__ */ t("line", { x1: "22", x2: "16", y1: "11", y2: "11" })
] }), Je = () => /* @__PURE__ */ f(le, { size: 14, stroke: 1.75, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ze = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, we = (e) => Ze.test(e);
function Te(e) {
  return e.split("@")[0].split(/[\s._+-]+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join("");
}
const pe = (e, n) => e.find((r) => r.value === n)?.label ?? n, Me = (e, n) => e instanceof Error && e.message ? e.message : n, $e = (e, n, r) => `${e} ${e === 1 ? n : r}`, be = (e) => `${/^[aeiou]/i.test(e) ? "an" : "a"} ${e.toLowerCase()}`, C = {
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
function ge(e) {
  const n = 7.5 / e, r = [], u = 48;
  for (let c = 0; c <= u; c++) {
    const p = n * c / u, v = c === u ? 1 : 1 - (1 + e * p) * Math.exp(-e * p);
    r.push(v.toFixed(4));
  }
  return { easing: `linear(${r.join(", ")})`, duration: Math.round(n * 1e3) };
}
const K = ge(17), Ie = ge(16), xe = ge(11);
function et(e) {
  const n = w(e);
  return n.current = e, n;
}
function Le(e, n = 6, r = "ease") {
  const u = { opacity: 0, filter: "blur(4px)" }, c = { opacity: 1, filter: "blur(0px)" };
  if (r === "ease") {
    e.animate([{ ...u, transform: `translateY(${n}px)` }, { ...c, transform: "none" }], { duration: 150, easing: z });
    return;
  }
  e.animate([u, c], { duration: 130, easing: z }), e.animate([{ transform: `translateY(${n}px)` }, { transform: "none" }], Ie);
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
const tt = "_block_g146e_2", nt = "_srOnly_g146e_21", st = "_header_g146e_34", at = "_heading_g146e_44", rt = "_seats_g146e_62", it = "_seatText_g146e_69", ot = "_number_g146e_77", ct = "_seatTrack_g146e_84", lt = "_seatFill_g146e_92", dt = "_invite_g146e_101", ut = "_inviteLabel_g146e_107", ft = "_inviteRow_g146e_116", mt = "_field_g146e_123", ht = "_fieldInner_g146e_157", pt = "_draft_g146e_168", gt = "_chip_g146e_191", vt = "_chipText_g146e_208", _t = "_chipRemove_g146e_215", yt = "_ghost_g146e_261", wt = "_inviteActions_g146e_267", $t = "_inviteRole_g146e_274", bt = "_messageSlot_g146e_278", xt = "_messageInner_g146e_282", kt = "_message_g146e_278", Nt = "_lists_g146e_316", Rt = "_sectionHead_g146e_320", Ct = "_list_g146e_316", St = "_sectionTitle_g146e_334", Tt = "_count_g146e_344", Mt = "_search_g146e_352", It = "_row_g146e_364", Lt = "_emptyRow_g146e_365", At = "_rowInner_g146e_410", Et = "_rowBody_g146e_418", Bt = "_view_g146e_423", Ft = "_role_g146e_432", zt = "_identity_g146e_436", Dt = "_name_g146e_442", Ot = "_you_g146e_451", Ht = "_detail_g146e_457", jt = "_activeInline_g146e_467", qt = "_active_g146e_467", Pt = "_owner_g146e_477", Gt = "_spacer_g146e_482", Yt = "_confirm_g146e_486", Ut = "_confirmActions_g146e_494", Vt = "_pendingAvatar_g146e_499", Wt = "_pendingBody_g146e_512", Xt = "_inviteEmail_g146e_522", Kt = "_pendingActions_g146e_535", Qt = "_empty_g146e_365", Jt = "_emptyLine_g146e_551", Zt = "_footer_g146e_560", en = "_status_g146e_570", tn = "_swap_g146e_575", nn = "_swapText_g146e_582", s = {
  block: tt,
  srOnly: nt,
  header: st,
  heading: at,
  seats: rt,
  seatText: it,
  number: ot,
  seatTrack: ct,
  seatFill: lt,
  invite: dt,
  inviteLabel: ut,
  inviteRow: ft,
  field: mt,
  fieldInner: ht,
  draft: pt,
  chip: gt,
  chipText: vt,
  chipRemove: _t,
  ghost: yt,
  inviteActions: wt,
  inviteRole: $t,
  messageSlot: bt,
  messageInner: xt,
  message: kt,
  lists: Nt,
  sectionHead: Rt,
  list: Ct,
  sectionTitle: St,
  count: Tt,
  search: Mt,
  row: It,
  emptyRow: Lt,
  rowInner: At,
  rowBody: Et,
  view: Bt,
  role: Ft,
  identity: zt,
  name: Dt,
  you: Ot,
  detail: Ht,
  activeInline: jt,
  active: qt,
  owner: Pt,
  spacer: Gt,
  confirm: Yt,
  confirmActions: Ut,
  pendingAvatar: Vt,
  pendingBody: Wt,
  inviteEmail: Xt,
  pendingActions: Kt,
  empty: Qt,
  emptyLine: Jt,
  footer: Zt,
  status: en,
  swap: tn,
  swapText: nn
};
function Ee(e, n, r, u = {}) {
  We(e, n, r, {
    enter: (c) => Le(c, u.rise, u.settle),
    exit: (c) => Ae(c, u.fall, u.blurOut),
    ghostClassName: s.ghost
  });
}
function Be({ text: e, reduced: n, className: r, fadeBlur: u }) {
  return /* @__PURE__ */ t(
    Ve,
    {
      text: e,
      reduced: n,
      className: r ? `${s.swap} ${r}` : s.swap,
      textClassName: s.swapText,
      "aria-hidden": !0,
      enter: (c) => Le(c, 5.4),
      exit: (c) => Ae(c, -4.2, u),
      ghostClassName: s.ghost
    }
  );
}
function ke(e, n, r) {
  const u = et(r);
  O(() => {
    const c = e.current, p = n.current;
    if (!c || !p) return;
    let v = p.offsetHeight, g = null;
    const m = new ResizeObserver(() => {
      const N = p.offsetHeight;
      if (Math.abs(N - v) < 0.5) return;
      const x = g ? c.getBoundingClientRect().height : v;
      g?.cancel(), g = null, v = N, !u.current && (g = c.animate([{ height: `${x}px` }, { height: `${N}px` }], K), g.onfinish = () => g = null);
    });
    return m.observe(p), () => m.disconnect();
  }, [e, n, u]);
}
function sn({ id: e, members: n, invites: r, seats: u, seatsLeft: c, roles: p, defaultRole: v, hint: g, reduced: m, onStatus: N, onInvite: x, onInvited: S }) {
  const [l, k] = B([]), [d, i] = B(""), [R, T] = B(null), [A, H] = B(v), [I, ne] = B(!1), j = w(null), ie = w(null), Q = w(null), se = w(null), q = w(null), Y = w(/* @__PURE__ */ new Map()), ae = w(!1), J = l.length - c, F = c <= 0 ? l.length ? C.fullWithChips(u) : C.full(u) : J > 0 ? C.overSeats(c, J) : null, P = R ? "error" : F ? "warning" : "hint", U = R ?? F ?? g, oe = l.length + (we(d.trim().toLowerCase()) ? 1 : 0), Z = I || J > 0 || l.length === 0 && !d.trim();
  ke(ie, Q, m), ke(se, q, m), Ee(q, `${P}:${U}`, m), an(Q, l, Y, ae, m);
  const M = (o, $) => {
    const b = o.trim().toLowerCase();
    if (!b) return { skip: !0 };
    if (!we(b)) return { error: C.incomplete(o.trim()), keep: !0 };
    const L = n.find((D) => D.email.toLowerCase() === b);
    return L ? { error: C.alreadyMember(L.name), keep: !1 } : r.some((D) => D.email.toLowerCase() === b) ? { error: C.alreadyInvited(b), keep: !1 } : $.includes(b) ? { skip: !0 } : { email: b };
  }, E = (o = d) => {
    const $ = M(o, l);
    if ("error" in $)
      return T($.error), $.keep || i(""), null;
    if (i(""), T(null), "skip" in $) return l;
    const b = [...l, $.email];
    return k(b), b;
  }, V = (o) => {
    k(($) => $.filter((b) => b !== o)), T(null), N(C.chipRemoved(o));
  }, W = async () => {
    if (I) return;
    const o = d.trim() ? E() : l;
    if (!o || o.length === 0 || o.length > c) return;
    ne(!0);
    try {
      await x(o, A);
    } catch (b) {
      ne(!1), T(Me(b, C.inviteFailed));
      return;
    }
    const $ = /* @__PURE__ */ new Map();
    for (const b of o) {
      const L = Y.current.get(b);
      L?.isConnected && $.set(b, L.getBoundingClientRect());
    }
    ae.current = !0, k([]), ne(!1), S(o, A, $), j.current?.focus({ preventScroll: !0 });
  }, de = (o) => {
    if (Ue(o)) return;
    if (I) {
      o.key === "Enter" && o.preventDefault();
      return;
    }
    const $ = d.trim() !== "";
    o.key === "," || o.key === ";" || o.key === " " && $ ? (o.preventDefault(), $ && E()) : o.key === "Enter" ? (o.preventDefault(), $ ? E() : l.length && W()) : o.key === "Backspace" && d === "" && l.length && (o.preventDefault(), V(l[l.length - 1]));
  }, ue = (o) => {
    const $ = o.clipboardData.getData("text");
    if (!/[\s,;]/.test($.trim())) return;
    o.preventDefault();
    const b = [...l], L = [];
    let D = null;
    for (const ce of `${d} ${$}`.split(/[\s,;]+/)) {
      const X = M(ce, b);
      "email" in X ? b.push(X.email) : "error" in X && (D ??= X.error, X.keep && L.push(ce));
    }
    k(b), i(L.join(" ")), T(D);
  };
  return /* @__PURE__ */ f(
    "form",
    {
      className: s.invite,
      noValidate: !0,
      onSubmit: (o) => {
        o.preventDefault(), W();
      },
      children: [
        /* @__PURE__ */ t("label", { className: s.inviteLabel, htmlFor: `${e}-invite`, children: "Invite people" }),
        /* @__PURE__ */ f("div", { className: s.inviteRow, children: [
          /* @__PURE__ */ t(
            "div",
            {
              ref: ie,
              className: s.field,
              "data-invalid": R ? "" : void 0,
              onMouseDown: (o) => {
                o.target === j.current || o.target.closest("button") || (o.preventDefault(), j.current?.focus());
              },
              children: /* @__PURE__ */ f("div", { ref: Q, className: s.fieldInner, children: [
                l.map((o) => /* @__PURE__ */ f(
                  "span",
                  {
                    "data-chip": o,
                    className: s.chip,
                    ref: ($) => {
                      $ && Y.current.set(o, $);
                    },
                    children: [
                      /* @__PURE__ */ t("span", { className: s.chipText, children: o }),
                      /* @__PURE__ */ t(
                        "button",
                        {
                          type: "button",
                          className: s.chipRemove,
                          "aria-label": `Remove ${o}`,
                          disabled: I,
                          onClick: () => {
                            V(o), j.current?.focus();
                          },
                          children: /* @__PURE__ */ t(Ke, { size: 12 })
                        }
                      )
                    ]
                  },
                  o
                )),
                /* @__PURE__ */ t(
                  "input",
                  {
                    ref: j,
                    id: `${e}-invite`,
                    "data-draft": "",
                    className: s.draft,
                    type: "text",
                    ...Ye("email", { enter: "done" }),
                    autoComplete: "off",
                    autoCapitalize: "off",
                    spellCheck: !1,
                    placeholder: l.length ? "" : "name@example.com",
                    "aria-describedby": `${e}-message`,
                    "aria-invalid": R ? !0 : void 0,
                    readOnly: I,
                    value: d,
                    onChange: (o) => {
                      i(o.target.value), T(null);
                    },
                    onKeyDown: de,
                    onPaste: ue,
                    onBlur: () => {
                      "email" in M(d, l) && E();
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f("div", { className: s.inviteActions, children: [
            /* @__PURE__ */ t(
              Se,
              {
                rootClassName: s.inviteRole,
                label: "Invite as",
                hideLabel: !0,
                size: "sm",
                value: A,
                onValueChange: H,
                disabled: I,
                options: p.map((o) => ({ value: o.value, label: o.label, description: o.description }))
              }
            ),
            /* @__PURE__ */ t(te, { variant: "primary", size: "sm", type: "submit", loading: I, disabled: Z && !I, children: C.sendLabel(oe) })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { ref: se, className: s.messageSlot, children: /* @__PURE__ */ t("div", { ref: q, id: `${e}-message`, className: s.messageInner, "aria-live": "polite", children: /* @__PURE__ */ f("p", { "data-swap": "", className: s.message, "data-tone": P, children: [
          P !== "hint" && /* @__PURE__ */ t(Je, {}),
          /* @__PURE__ */ t("span", { children: U })
        ] }, `${P}:${U}`) }) })
      ]
    }
  );
}
function an(e, n, r, u, c) {
  const p = w({ keys: n, at: /* @__PURE__ */ new Map() });
  O(() => {
    const v = e.current;
    if (!v) return;
    const g = /* @__PURE__ */ new Map();
    for (const d of n) {
      const i = r.current.get(d);
      i && g.set(d, i);
    }
    const m = v.querySelector("[data-draft]");
    m && g.set("", m);
    const N = new Map([...g].map(([d, i]) => [d, { left: i.offsetLeft, top: i.offsetTop }])), x = p.current;
    p.current = { keys: n, at: N };
    const S = u.current;
    u.current = !1;
    const l = x.keys.filter((d) => !n.includes(d)), k = l.map((d) => [d, r.current.get(d)]);
    for (const d of l) r.current.delete(d);
    if (!(c || x.keys === n)) {
      for (const [d, i] of g) {
        const R = x.at.get(d), T = N.get(d);
        if (!R) {
          i.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: z }
          ), i.animate([{ transform: "scale(0.9)" }, { transform: "none" }], K);
          continue;
        }
        const A = R.left - T.left, H = R.top - T.top;
        (Math.abs(A) > 0.5 || Math.abs(H) > 0.5) && i.animate([{ transform: `translate(${A}px, ${H}px)` }, { transform: "none" }], K);
      }
      if (!S)
        for (const [d, i] of k) {
          const R = x.at.get(d);
          !i || !R || i.isConnected || (i.classList.add(s.ghost), i.setAttribute("aria-hidden", "true"), i.inert = !0, Object.assign(i.style, { left: `${R.left}px`, top: `${R.top}px` }), v.appendChild(i), i.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: z, fill: "forwards" }
          ).onfinish = () => i.remove());
        }
    }
  }, [n, e, r, u, c]);
}
function Ne(e, n) {
  const r = w([]), u = w(/* @__PURE__ */ new Set()), [, c] = He((m) => m + 1, 0), p = e.map((m) => ({ key: n(m), item: m, leaving: !1 })), v = new Set(p.map((m) => m.key));
  for (const m of v) u.current.delete(m);
  return r.current.forEach((m, N) => {
    if (v.has(m.key) || u.current.has(m.key)) return;
    let x = -1;
    for (let S = N - 1; S >= 0 && x < 0; S--) x = p.findIndex((l) => l.key === r.current[S].key);
    p.splice(x + 1, 0, { ...m, leaving: !0 }), v.add(m.key);
  }), O(() => {
    r.current = p;
  }), [p, (m) => {
    u.current.add(m), c();
  }];
}
function rn() {
  const e = w(!1);
  return Oe(() => {
    e.current = !0;
  }, []), e;
}
function ve({ leaving: e, appear: n, reduced: r, onGone: u, children: c, ...p }) {
  const v = w(null), g = w([]), m = w(u);
  m.current = u;
  const N = () => {
    for (const l of g.current) l.cancel();
    g.current = [];
  };
  O(() => {
    const l = v.current;
    if (!l || !n || r) return;
    const k = l.offsetHeight;
    return g.current = [
      l.animate([{ height: "0px" }, { height: `${k}px` }], Ie),
      l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: z })
    ], N;
  }, []);
  const x = w(!1);
  O(() => {
    const l = v.current;
    if (!l || e === x.current) return;
    if (x.current = e, e && r) {
      m.current();
      return;
    }
    const k = l.getBoundingClientRect().height, d = getComputedStyle(l).opacity;
    if (N(), !e) {
      const R = l.offsetHeight;
      g.current = [
        l.animate([{ height: `${k}px` }, { height: `${R}px` }], K),
        l.animate([{ opacity: d }, { opacity: 1 }], { duration: 160, easing: z })
      ];
      return;
    }
    const i = l.animate([{ height: `${k}px` }, { height: "0px" }], { ...K, fill: "forwards" });
    g.current = [i, l.animate([{ opacity: d }, { opacity: 0 }], { duration: 130, easing: z, fill: "forwards" })], i.onfinish = () => m.current();
  }, [e, r]);
  const S = w(r);
  return S.current = r, O(() => {
    const l = v.current, k = l?.firstElementChild;
    if (!l || !k) return;
    let d = k.getBoundingClientRect().height, i = null;
    const R = new ResizeObserver(() => {
      const T = k.getBoundingClientRect().height;
      if (Math.abs(T - d) < 0.5) return;
      const A = i?.playState === "running" ? l.getBoundingClientRect().height : d;
      d = T, i?.cancel(), i = null;
      const H = x.current || g.current.some((I) => I.playState === "running");
      S.current || H || (i = l.animate([{ height: `${A}px` }, { height: `${T}px` }], K));
    });
    return R.observe(k), () => R.disconnect();
  }, []), /* @__PURE__ */ t("li", { ref: v, inert: e || void 0, "aria-hidden": e || void 0, ...p, children: c });
}
const on = "_avatar_i6d4a_1", cn = "_md_i6d4a_13", ln = "_status_i6d4a_32", dn = "_online_i6d4a_44", un = "_initials_i6d4a_48", re = {
  avatar: on,
  md: cn,
  status: ln,
  online: dn,
  initials: un
};
function fn({ name: e, photo: n, online: r }) {
  return /* @__PURE__ */ f("span", { className: `${re.avatar} ${re.md}`, role: "img", "aria-label": r ? `${e}, online` : e, children: [
    n ? /* @__PURE__ */ t("img", { alt: "", loading: "lazy", decoding: "async", src: n }) : /* @__PURE__ */ t("span", { className: re.initials, "aria-hidden": "true", children: Te(e) }),
    r && /* @__PURE__ */ t("i", { className: `${re.status} ${re.online}`, "aria-hidden": "true" })
  ] });
}
const mn = { settle: "spring" }, hn = 2;
function pn({ member: e, role: n, roles: r, workspace: u, confirming: c, removing: p, onRoleChange: v, onAskRemove: g, onCancel: m, onConfirm: N, ...x }) {
  const S = w(null), l = w(null), k = w(null), d = w(c);
  return Ee(S, c ? "confirm" : "view", x.reduced, mn), O(() => {
    if (d.current === c) return;
    if (d.current = c, c) {
      l.current?.focus({ preventScroll: !0 });
      return;
    }
    const i = document.activeElement;
    (!i || i === document.body || S.current?.contains(i)) && k.current?.focus({ preventScroll: !0 });
  }, [c]), /* @__PURE__ */ t(
    ve,
    {
      ...x,
      className: s.row,
      "data-confirming": c || void 0,
      onKeyDown: (i) => {
        i.key === "Escape" && c && (i.preventDefault(), m());
      },
      children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ f("div", { className: s.rowInner, children: [
        /* @__PURE__ */ t(fn, { name: e.name, photo: e.photo, online: e.online }),
        /* @__PURE__ */ t("div", { ref: S, className: s.rowBody, children: c ? /* @__PURE__ */ f("div", { "data-swap": "", className: s.confirm, children: [
          /* @__PURE__ */ f("div", { className: s.identity, children: [
            /* @__PURE__ */ f("span", { className: s.name, children: [
              "Remove ",
              e.name,
              "?"
            ] }),
            /* @__PURE__ */ f("span", { className: s.detail, children: [
              "They lose access to ",
              u,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ f("div", { className: s.confirmActions, children: [
            /* @__PURE__ */ t(te, { ref: l, variant: "secondary", size: "sm", disabled: p, onClick: m, children: "Cancel" }),
            /* @__PURE__ */ t(te, { variant: "danger", size: "sm", loading: p, onClick: N, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ f("div", { "data-swap": "", className: s.view, children: [
          /* @__PURE__ */ f("div", { className: s.identity, children: [
            /* @__PURE__ */ f("span", { className: s.name, children: [
              e.name,
              e.you && /* @__PURE__ */ t("span", { className: s.you, children: "You" })
            ] }),
            /* @__PURE__ */ t("span", { className: s.detail, children: e.email }),
            /* @__PURE__ */ t("span", { className: `${s.detail} ${s.activeInline}`, children: e.active })
          ] }),
          /* @__PURE__ */ t("span", { className: s.active, children: e.active }),
          e.owner ? /* @__PURE__ */ f(he, { children: [
            /* @__PURE__ */ t("span", { className: s.owner, children: "Owner" }),
            /* @__PURE__ */ t("span", { className: s.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ f(he, { children: [
            /* @__PURE__ */ t(
              Se,
              {
                rootClassName: s.role,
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
                ref: k,
                variant: "ghost",
                size: "sm",
                "aria-label": `Remove ${e.name}`,
                "data-remove": e.id,
                onClick: g,
                children: /* @__PURE__ */ t(Qe, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function gn(e, n) {
  const r = e.querySelector(`.${s.inviteEmail}`);
  if (!r) return;
  const u = r.getBoundingClientRect();
  e.dataset.flying = "", r.animate(
    [{ transform: `translate(${n.from.left - u.left}px, ${n.from.top + 3 - u.top}px)` }, { transform: "none" }],
    xe
  ), r.animate(
    [
      { backgroundColor: "var(--pui-wash)", boxShadow: "inset 0 0 0 1px var(--pui-line)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: z, fill: "backwards" }
  );
  const c = n.order * 80, p = (v, g, m, N) => e.querySelector(v)?.animate([g, { opacity: 1, transform: "none" }], { duration: N, delay: m + c, easing: z, fill: "backwards" });
  p(`.${s.pendingAvatar}`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), p(`.${s.identity} > .${s.detail}`, { opacity: 0, transform: "none" }, 250, 220), p(`.${s.pendingActions}`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete e.dataset.flying, xe.duration + c);
}
function vn({ invite: e, roles: n, resend: r, revoking: u, onResend: c, onRevoke: p, ...v }) {
  const g = pe(n, e.role);
  return /* @__PURE__ */ t(ve, { ...v, className: s.row, "data-invite": e.email, children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ f("div", { className: s.rowInner, children: [
    /* @__PURE__ */ t("span", { className: s.pendingAvatar, "aria-hidden": "true", children: Te(e.email) }),
    /* @__PURE__ */ f("div", { className: s.pendingBody, children: [
      /* @__PURE__ */ f("div", { className: s.identity, children: [
        /* @__PURE__ */ t("span", { className: s.inviteEmail, children: e.email }),
        /* @__PURE__ */ f("span", { className: s.detail, children: [
          /* @__PURE__ */ f("span", { className: s.srOnly, children: [
            g,
            ", ",
            e.sent
          ] }),
          /* @__PURE__ */ t(Be, { text: `${g} · ${e.sent}`, reduced: v.reduced, fadeBlur: hn })
        ] })
      ] }),
      /* @__PURE__ */ f("div", { className: s.pendingActions, children: [
        /* @__PURE__ */ t(
          te,
          {
            variant: "ghost",
            size: "sm",
            loading: r === "busy",
            "aria-label": r === "sent" ? `Sent, invite to ${e.email} resent` : `Resend invite to ${e.email}`,
            "data-resend": e.id,
            onClick: c,
            children: r === "sent" ? /* @__PURE__ */ f(he, { children: [
              /* @__PURE__ */ t(Xe, { size: 15 }),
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
const _n = 1800, G = "empty", Ce = (e, n) => new Set([...e].filter((r) => r !== n)), me = (e, n) => Object.fromEntries(Object.entries(e).filter(([r]) => r !== n));
function Tn({
  workspace: e,
  seats: n,
  roles: r,
  members: u,
  invites: c,
  onInvite: p,
  onRoleChange: v,
  onRemove: g,
  onResend: m,
  onRevoke: N,
  defaultInviteRole: x = r[0]?.value ?? "",
  inviteHint: S = "Separate addresses with commas or press Enter",
  idleStatus: l = "Changes apply right away",
  className: k
}) {
  const d = je(), i = Pe(), R = rn(), [T, A] = B(null), [H, I] = B(/* @__PURE__ */ new Set()), [ne, j] = B(/* @__PURE__ */ new Set()), [ie, Q] = B({}), [se, q] = B({}), [Y, ae] = B(""), [J, F] = B(l), P = w(/* @__PURE__ */ new Map()), U = w(null), oe = w(null), Z = w(null), M = u.length + c.length, E = Y.trim().toLowerCase(), V = u.filter((a) => !E || a.name.toLowerCase().includes(E) || a.email.toLowerCase().includes(E)), W = c.filter((a) => !E || a.email.toLowerCase().includes(E)), [de, ue] = Ne(
    V.length ? V : E ? [G] : [],
    (a) => a === G ? G : a.id
  ), [o, $] = Ne(
    W.length ? W : [G],
    (a) => a === G ? G : a.id
  ), b = w(M);
  O(() => {
    const a = b.current;
    b.current = M, !(a === M || i) && oe.current?.animate([{ transform: `scaleX(${Math.min(1, a / n)})` }, { transform: `scaleX(${Math.min(1, M / n)})` }], K);
  }, [M, n, i]), O(() => {
    for (const [h, y] of P.current) {
      const _ = Z.current?.querySelector(`li[data-invite="${CSS.escape(h)}"]`);
      _ && (i || gn(_, y), P.current.delete(h));
    }
    const a = U.current;
    U.current = null, a && Z.current?.querySelector(a)?.focus({ preventScroll: !0 });
  });
  const L = async (a, h) => {
    try {
      return await a(), !0;
    } catch (y) {
      return F(Me(y, h)), !1;
    }
  }, D = (a, h, y) => {
    const _ = a.indexOf(h), ee = a[_ + 1] ?? a[_ - 1];
    U.current = ee ? `[${y}="${CSS.escape(ee.id)}"]` : "input[data-draft]";
  }, ce = (a, h, y) => {
    a.forEach((_, ee) => {
      const ye = y.get(_);
      ye && P.current.set(_, { from: ye, order: ee });
    }), F(C.invited(a, pe(r, h)));
  }, X = async (a, h) => {
    I((_) => new Set(_).add(a.id));
    const y = await L(() => g(a), C.removeFailed(a.name));
    I((_) => Ce(_, a.id)), y && (D(
      h.filter((_) => !_.owner),
      a,
      "data-remove"
    ), A(null), F(C.memberRemoved(a.name, e)));
  }, Fe = async (a, h) => {
    Q((_) => ({ ..._, [a.id]: h }));
    const y = await L(() => v(a, h), C.roleFailed(a.name));
    Q((_) => me(_, a.id)), y && F(C.roleChanged(a.name, pe(r, h)));
  }, ze = async (a) => {
    if (se[a.id]) return;
    if (q((y) => ({ ...y, [a.id]: "busy" })), !await L(() => m(a), C.resendFailed(a.email))) {
      q((y) => me(y, a.id));
      return;
    }
    q((y) => ({ ...y, [a.id]: "sent" })), F(C.resent(a.email)), window.setTimeout(() => q((y) => me(y, a.id)), _n);
  }, De = async (a, h) => {
    j((_) => new Set(_).add(a.id));
    const y = await L(() => N(a), C.revokeFailed(a.email));
    j((_) => Ce(_, a.id)), y && (D(h, a, "data-revoke"), F(C.revoked(a.email)));
  }, _e = R.current;
  return /* @__PURE__ */ f("section", { ref: Z, className: [s.block, k].filter(Boolean).join(" "), "aria-labelledby": `${d}-title`, children: [
    /* @__PURE__ */ f("header", { className: s.header, children: [
      /* @__PURE__ */ f("div", { className: s.heading, children: [
        /* @__PURE__ */ t("h2", { id: `${d}-title`, children: "Members" }),
        /* @__PURE__ */ f("p", { children: [
          "Manage who can work in the ",
          e,
          " workspace."
        ] })
      ] }),
      /* @__PURE__ */ f("div", { className: s.seats, children: [
        /* @__PURE__ */ f("p", { className: s.seatText, children: [
          /* @__PURE__ */ t("span", { className: s.number, children: /* @__PURE__ */ t(fe, { value: String(M), reduced: i }) }),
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
            "aria-valuenow": M,
            "aria-valuetext": `${M} of ${n} seats used`,
            children: /* @__PURE__ */ t("span", { ref: oe, className: s.seatFill, style: { transform: `scaleX(${Math.min(1, M / n)})` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t(
      sn,
      {
        id: d,
        members: u,
        invites: c,
        seats: n,
        seatsLeft: n - M,
        roles: r,
        defaultRole: x,
        hint: S,
        reduced: i,
        onStatus: F,
        onInvite: p,
        onInvited: ce
      }
    ),
    /* @__PURE__ */ f("div", { className: s.lists, children: [
      /* @__PURE__ */ f("div", { className: s.sectionHead, children: [
        /* @__PURE__ */ f("h3", { id: `${d}-members`, className: s.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ t("span", { className: s.count, children: /* @__PURE__ */ t(fe, { value: String(V.length), reduced: i }) })
        ] }),
        /* @__PURE__ */ t("div", { className: s.search, children: /* @__PURE__ */ t(Ge, { label: "Search people", hideLabel: !0, size: "sm", placeholder: "Search by name or email", value: Y, onValueChange: ae }) })
      ] }),
      /* @__PURE__ */ t("ul", { className: s.list, "aria-labelledby": `${d}-members`, children: de.map(({ key: a, item: h, leaving: y }) => {
        const _ = { leaving: y, appear: _e, reduced: i, onGone: () => ue(a) };
        return h === G ? /* @__PURE__ */ t(Re, { ..._, children: /* @__PURE__ */ f("div", { className: s.empty, children: [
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
          pn,
          {
            ..._,
            member: h,
            role: ie[h.id] ?? h.role,
            roles: r,
            workspace: e,
            confirming: T === h.id && !y,
            removing: H.has(h.id),
            onRoleChange: (ee) => Fe(h, ee),
            onAskRemove: () => A(h.id),
            onCancel: () => A(null),
            onConfirm: () => X(h, V)
          },
          a
        );
      }) }),
      /* @__PURE__ */ t("div", { className: s.sectionHead, children: /* @__PURE__ */ f("h3", { id: `${d}-pending`, className: s.sectionTitle, children: [
        "Pending invites",
        " ",
        /* @__PURE__ */ t("span", { className: s.count, children: /* @__PURE__ */ t(fe, { value: String(W.length), reduced: i }) })
      ] }) }),
      /* @__PURE__ */ t("ul", { className: s.list, "aria-labelledby": `${d}-pending`, children: o.map(({ key: a, item: h, leaving: y }) => {
        const _ = { leaving: y, appear: _e, reduced: i, onGone: () => $(a) };
        return h === G ? /* @__PURE__ */ t(Re, { ..._, children: /* @__PURE__ */ t("p", { className: s.emptyLine, children: E ? "No invites match your search" : "No pending invites" }) }, a) : /* @__PURE__ */ t(
          vn,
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
    /* @__PURE__ */ f("footer", { className: s.footer, children: [
      /* @__PURE__ */ t("p", { className: s.srOnly, role: "status", "aria-live": "polite", children: J }),
      /* @__PURE__ */ t("span", { className: s.status, children: /* @__PURE__ */ t(Be, { text: J, reduced: i }) })
    ] })
  ] });
}
export {
  Tn as TeamMembers
};
