import "./team-members.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as u, Fragment as me } from "react/jsx-runtime";
/* empty css                               */
import { useRef as k, useLayoutEffect as D, useState as M, useEffect as Ge, useReducer as Ue, useId as We } from "react";
import { Button as U, IconButton as Ye } from "./button.js";
import { A as he } from "./chunks/animated-counter-BHkXhAFd.js";
import { u as Xe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SearchField as Ve } from "./search-field.js";
import { inputHints as Ke, isComposing as Qe } from "@ui-sdk/core";
import { Select as Te } from "./select.js";
import { IconX as Je, IconAlertCircle as Ze, IconUserMinus as et, IconCheck as tt } from "@tabler/icons-react";
import { T as nt, a as at } from "./chunks/swap-HkFMuNJ0.js";
const st = ({ size: e = 16 }) => /* @__PURE__ */ a(tt, { size: e, "aria-hidden": "true" }), ot = ({ size: e }) => /* @__PURE__ */ a(Je, { size: e, "aria-hidden": "true" }), it = () => /* @__PURE__ */ a(et, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }), rt = () => /* @__PURE__ */ a(Ze, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" }), lt = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/, ct = (e) => lt.test(e);
function Ie(e) {
  return e.split("@")[0].split(/[\s._+-]+/).filter(Boolean).slice(0, 2).map((t) => t[0].toUpperCase()).join("");
}
const ge = (e, t) => e.find((o) => o.value === t)?.label ?? t, Ae = (e, t) => e instanceof Error && e.message ? e.message : t, ue = (e, t, o) => `${e} ${e === 1 ? t : o}`, _e = (e) => `${/^[aeiou]/i.test(e) ? "an" : "a"} ${e.toLowerCase()}`, ye = (e) => `All ${e} seats are taken`, dt = {
  invite: {
    key: "email",
    read: (e) => e.trim().toLowerCase(),
    complete: ct,
    split: /[\s,;]+/,
    lands: "data-invite",
    keyboard: "email",
    label: "Invite people",
    roleLabel: "Invite as",
    placeholder: "name@example.com",
    hint: "Separate addresses with commas or press Enter",
    search: "Search by name or email",
    submit: (e) => e > 1 ? `Send ${e} invites` : "Send invite",
    done: (e, t) => e.length === 1 ? `Invited ${e[0]} as ${_e(t)}` : `Invited ${e.length} people as ${t.toLowerCase()}s`,
    failed: "The invites could not be sent. Try again",
    chipRemoved: (e) => `Removed ${e} from the invite`,
    fullWithChips: (e) => `${ye(e)}. Remove someone or revoke an invite first`,
    overSeats: (e, t) => `${ue(e, "seat", "seats")} left. Remove ${ue(t, "address", "addresses")} to send`
  },
  add: {
    key: "name",
    read: (e) => e.trim().replace(/\s+/g, " "),
    complete: () => !0,
    split: /[,;\t\n]+/,
    lands: "data-member",
    keyboard: "name",
    label: "Add members",
    roleLabel: "Add as",
    placeholder: "Full name",
    hint: "Separate names with commas or press Enter",
    search: "Search by name",
    submit: (e) => e > 1 ? `Add ${e} members` : "Add",
    done: (e, t) => e.length === 1 ? `Added ${e[0]} as ${_e(t)}` : `Added ${e.length} people as ${t.toLowerCase()}s`,
    failed: "The members could not be added. Try again",
    chipRemoved: (e) => `Removed ${e} from the list`,
    fullWithChips: (e) => `${ye(e)}. Remove someone first`,
    overSeats: (e, t) => `${ue(e, "seat", "seats")} left. Remove ${ue(t, "name", "names")} to add`
  }
}, T = {
  incomplete: (e) => `“${e}” is not a complete email address`,
  alreadyMember: (e) => `${e} is already a member`,
  alreadyInvited: (e) => `${e} already has a pending invite`,
  full: ye,
  memberRemoved: (e, t) => `${e} was removed from ${t}`,
  removeFailed: (e) => `${e} could not be removed. Try again`,
  roleChanged: (e, t) => `${e} is now ${_e(t)}`,
  roleFailed: (e) => `The role for ${e} could not be changed. Try again`,
  actionFailed: (e, t) => `${e} for ${t} did not go through. Try again`,
  resent: (e) => `Invite resent to ${e}`,
  resendFailed: (e) => `The invite to ${e} could not be resent. Try again`,
  revoked: (e) => `Invite to ${e} revoked`,
  revokeFailed: (e) => `The invite to ${e} could not be revoked. Try again`,
  noMembers: (e) => `No members match “${e}”`
}, B = "cubic-bezier(0.22, 1, 0.36, 1)";
function we(e) {
  const t = 7.5 / e, o = [], d = 48;
  for (let i = 0; i <= d; i++) {
    const y = t * i / d, w = i === d ? 1 : 1 - (1 + e * y) * Math.exp(-e * y);
    o.push(w.toFixed(4));
  }
  return { easing: `linear(${o.join(", ")})`, duration: Math.round(t * 1e3) };
}
const V = we(17), Me = we(16), xe = we(11);
function ft(e) {
  const t = k(e);
  return t.current = e, t;
}
function Le(e, t = 6, o = "ease") {
  const d = { opacity: 0, filter: "blur(4px)" }, i = { opacity: 1, filter: "blur(0px)" };
  if (o === "ease") {
    e.animate([{ ...d, transform: `translateY(${t}px)` }, { ...i, transform: "none" }], { duration: 150, easing: B });
    return;
  }
  e.animate([d, i], { duration: 130, easing: B }), e.animate([{ transform: `translateY(${t}px)` }, { transform: "none" }], Me);
}
function Ee(e, t = -4, o = 4) {
  return e.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${o}px)`, transform: `translateY(${t}px)` }
    ],
    { duration: 120, easing: B, fill: "forwards" }
  ).finished;
}
const ut = "_block_t8lqf_2", mt = "_srOnly_t8lqf_21", ht = "_header_t8lqf_34", pt = "_heading_t8lqf_44", vt = "_seats_t8lqf_62", gt = "_seatText_t8lqf_69", _t = "_number_t8lqf_77", yt = "_seatTrack_t8lqf_84", wt = "_seatFill_t8lqf_92", bt = "_invite_t8lqf_101", $t = "_inviteLabel_t8lqf_107", kt = "_inviteRow_t8lqf_116", Nt = "_field_t8lqf_123", Rt = "_fieldInner_t8lqf_157", xt = "_draft_t8lqf_168", St = "_chip_t8lqf_191", qt = "_chipText_t8lqf_208", Ct = "_chipRemove_t8lqf_215", Tt = "_ghost_t8lqf_261", It = "_inviteActions_t8lqf_267", At = "_inviteRole_t8lqf_274", Mt = "_messageSlot_t8lqf_278", Lt = "_messageInner_t8lqf_282", Et = "_message_t8lqf_278", Ft = "_lists_t8lqf_316", Bt = "_sectionHead_t8lqf_320", zt = "_list_t8lqf_316", Dt = "_sectionTitle_t8lqf_334", Ot = "_count_t8lqf_344", Ht = "_search_t8lqf_352", jt = "_row_t8lqf_364", Pt = "_emptyRow_t8lqf_365", Gt = "_rowInner_t8lqf_410", Ut = "_rowBody_t8lqf_418", Wt = "_view_t8lqf_423", Yt = "_role_t8lqf_432", Xt = "_identity_t8lqf_436", Vt = "_name_t8lqf_443", Kt = "_you_t8lqf_457", Qt = "_detail_t8lqf_463", Jt = "_activeInline_t8lqf_473", Zt = "_active_t8lqf_473", en = "_owner_t8lqf_483", tn = "_spacer_t8lqf_488", nn = "_placeholder_t8lqf_497", an = "_confirm_t8lqf_501", sn = "_confirmActions_t8lqf_509", on = "_pendingAvatar_t8lqf_514", rn = "_pendingBody_t8lqf_527", ln = "_inviteEmail_t8lqf_442", cn = "_pendingActions_t8lqf_550", dn = "_empty_t8lqf_365", fn = "_emptyLine_t8lqf_566", un = "_footer_t8lqf_575", mn = "_status_t8lqf_585", hn = "_swap_t8lqf_590", pn = "_swapText_t8lqf_597", n = {
  block: ut,
  srOnly: mt,
  header: ht,
  heading: pt,
  seats: vt,
  seatText: gt,
  number: _t,
  seatTrack: yt,
  seatFill: wt,
  invite: bt,
  inviteLabel: $t,
  inviteRow: kt,
  field: Nt,
  fieldInner: Rt,
  draft: xt,
  chip: St,
  chipText: qt,
  chipRemove: Ct,
  ghost: Tt,
  inviteActions: It,
  inviteRole: At,
  messageSlot: Mt,
  messageInner: Lt,
  message: Et,
  lists: Ft,
  sectionHead: Bt,
  list: zt,
  sectionTitle: Dt,
  count: Ot,
  search: Ht,
  row: jt,
  emptyRow: Pt,
  rowInner: Gt,
  rowBody: Ut,
  view: Wt,
  role: Yt,
  identity: Xt,
  name: Vt,
  you: Kt,
  detail: Qt,
  activeInline: Jt,
  active: Zt,
  owner: en,
  spacer: tn,
  placeholder: nn,
  confirm: an,
  confirmActions: sn,
  pendingAvatar: on,
  pendingBody: rn,
  inviteEmail: ln,
  pendingActions: cn,
  empty: dn,
  emptyLine: fn,
  footer: un,
  status: mn,
  swap: hn,
  swapText: pn
};
function Fe(e, t, o, d = {}) {
  at(e, t, o, {
    enter: (i) => Le(i, d.rise, d.settle),
    exit: (i) => Ee(i, d.fall, d.blurOut),
    ghostClassName: n.ghost
  });
}
function Be({ text: e, reduced: t, className: o, fadeBlur: d }) {
  return /* @__PURE__ */ a(
    nt,
    {
      text: e,
      reduced: t,
      className: o ? `${n.swap} ${o}` : n.swap,
      textClassName: n.swapText,
      "aria-hidden": !0,
      enter: (i) => Le(i, 5.4),
      exit: (i) => Ee(i, -4.2, d),
      ghostClassName: n.ghost
    }
  );
}
function Se(e, t, o) {
  const d = ft(o);
  D(() => {
    const i = e.current, y = t.current;
    if (!i || !y) return;
    let w = y.offsetHeight, _ = null;
    const m = new ResizeObserver(() => {
      const N = y.offsetHeight;
      if (Math.abs(N - w) < 0.5) return;
      const v = _ ? i.getBoundingClientRect().height : w;
      _?.cancel(), _ = null, w = N, !d.current && (_ = i.animate([{ height: `${v}px` }, { height: `${N}px` }], V), _.onfinish = () => _ = null);
    });
    return m.observe(y), () => m.disconnect();
  }, [e, t, d]);
}
function vn({ id: e, rules: t, members: o, invites: d, seats: i, roles: y, defaultRole: w, hint: _, reduced: m, onStatus: N, onSend: v, onSent: S }) {
  const [l, x] = M([]), [f, h] = M(""), [b, g] = M(null), [E, O] = M(w), [C, ne] = M(!1), H = k(null), ce = k(null), K = k(null), de = k(null), Q = k(null), ae = k(/* @__PURE__ */ new Map()), se = k(!1), J = i ? l.length - i.left : 0, W = i ? i.left <= 0 ? l.length ? t.fullWithChips(i.total) : T.full(i.total) : J > 0 ? t.overSeats(i.left, J) : null : null, j = b ? "error" : W ? "warning" : "hint", Z = b ?? W ?? _, oe = t.read(f), z = l.length + (oe && t.complete(oe) ? 1 : 0), ie = C || J > 0 || l.length === 0 && !f.trim();
  Se(ce, K, m), Se(de, Q, m), Fe(Q, `${j}:${Z}`, m), gn(K, l, ae, se, m);
  const ee = (r, $) => {
    const q = t.read(r);
    if (!q) return { skip: !0 };
    if (!t.complete(q)) return { error: T.incomplete(r.trim()), keep: !0 };
    const L = (A) => A?.toLowerCase() === q.toLowerCase(), X = o.find((A) => L(A[t.key]));
    return X ? { error: T.alreadyMember(X.name), keep: !1 } : d.some((A) => L(A.email)) ? { error: T.alreadyInvited(q), keep: !1 } : $.some(L) ? { skip: !0 } : { entry: q };
  }, P = (r) => {
    const $ = [...l], q = [];
    let L = null;
    for (const X of r.split(t.split)) {
      const A = ee(X, $);
      "entry" in A ? $.push(A.entry) : "error" in A && (L ??= A.error, A.keep && q.push(X));
    }
    return $.length !== l.length && x($), h(q.join(" ")), g(L), L ? null : $;
  }, Y = (r) => {
    x(($) => $.filter((q) => q !== r)), g(null), N(t.chipRemoved(r));
  }, I = async () => {
    if (C) return;
    const r = f.trim() ? P(f) : l;
    if (!r || r.length === 0 || i && r.length > i.left) return;
    ne(!0);
    try {
      await v(r, E);
    } catch (q) {
      ne(!1), g(Ae(q, t.failed));
      return;
    }
    const $ = /* @__PURE__ */ new Map();
    for (const q of r) {
      const L = ae.current.get(q);
      L?.isConnected && $.set(q, L.getBoundingClientRect());
    }
    se.current = !0, x([]), ne(!1), S(r, E, $), H.current?.focus({ preventScroll: !0 });
  }, te = (r) => {
    if (Qe(r)) return;
    if (C) {
      r.key === "Enter" && r.preventDefault();
      return;
    }
    const $ = f.trim() !== "";
    (r.key === "," || r.key === ";" || r.key === " " && $) && t.split.test(r.key) ? (r.preventDefault(), $ && P(f)) : r.key === "Enter" ? (r.preventDefault(), $ ? P(f) : l.length && I()) : r.key === "Backspace" && f === "" && l.length && (r.preventDefault(), Y(l[l.length - 1]));
  }, fe = (r) => {
    const $ = r.clipboardData.getData("text");
    t.split.test($.trim()) && (r.preventDefault(), P(`${f} ${$}`));
  };
  return /* @__PURE__ */ u(
    "form",
    {
      className: n.invite,
      noValidate: !0,
      onSubmit: (r) => {
        r.preventDefault(), I();
      },
      children: [
        /* @__PURE__ */ a("label", { className: n.inviteLabel, htmlFor: `${e}-invite`, children: t.label }),
        /* @__PURE__ */ u("div", { className: n.inviteRow, children: [
          /* @__PURE__ */ a(
            "div",
            {
              ref: ce,
              className: n.field,
              "data-invalid": b ? "" : void 0,
              onMouseDown: (r) => {
                r.target === H.current || r.target.closest("button") || (r.preventDefault(), H.current?.focus());
              },
              children: /* @__PURE__ */ u("div", { ref: K, className: n.fieldInner, children: [
                l.map((r) => /* @__PURE__ */ u(
                  "span",
                  {
                    "data-chip": r,
                    className: n.chip,
                    ref: ($) => {
                      $ && ae.current.set(r, $);
                    },
                    children: [
                      /* @__PURE__ */ a("span", { className: n.chipText, children: r }),
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: n.chipRemove,
                          "aria-label": `Remove ${r}`,
                          disabled: C,
                          onClick: () => {
                            Y(r), H.current?.focus();
                          },
                          children: /* @__PURE__ */ a(ot, { size: 12 })
                        }
                      )
                    ]
                  },
                  r
                )),
                /* @__PURE__ */ a(
                  "input",
                  {
                    ref: H,
                    id: `${e}-invite`,
                    "data-draft": "",
                    className: n.draft,
                    type: "text",
                    ...Ke(t.keyboard, { enter: "done" }),
                    autoComplete: "off",
                    spellCheck: !1,
                    placeholder: l.length ? "" : t.placeholder,
                    "aria-describedby": `${e}-message`,
                    "aria-invalid": b ? !0 : void 0,
                    readOnly: C,
                    value: f,
                    onChange: (r) => {
                      h(r.target.value), g(null);
                    },
                    onKeyDown: te,
                    onPaste: fe,
                    onBlur: () => {
                      "entry" in ee(f, l) && P(f);
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ u("div", { className: n.inviteActions, children: [
            /* @__PURE__ */ a(
              Te,
              {
                rootClassName: n.inviteRole,
                label: t.roleLabel,
                hideLabel: !0,
                size: "sm",
                value: E,
                onValueChange: O,
                disabled: C,
                options: y.map((r) => ({ value: r.value, label: r.label, description: r.description }))
              }
            ),
            /* @__PURE__ */ a(U, { variant: "primary", size: "sm", type: "submit", loading: C, disabled: ie && !C, children: t.submit(z) })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { ref: de, className: n.messageSlot, children: /* @__PURE__ */ a("div", { ref: Q, id: `${e}-message`, className: n.messageInner, "aria-live": "polite", children: /* @__PURE__ */ u("p", { "data-swap": "", className: n.message, "data-tone": j, children: [
          j !== "hint" && /* @__PURE__ */ a(rt, {}),
          /* @__PURE__ */ a("span", { children: Z })
        ] }, `${j}:${Z}`) }) })
      ]
    }
  );
}
function gn(e, t, o, d, i) {
  const y = k({ keys: t, at: /* @__PURE__ */ new Map() });
  D(() => {
    const w = e.current;
    if (!w) return;
    const _ = /* @__PURE__ */ new Map();
    for (const f of t) {
      const h = o.current.get(f);
      h && _.set(f, h);
    }
    const m = w.querySelector("[data-draft]");
    m && _.set("", m);
    const N = new Map([..._].map(([f, h]) => [f, { left: h.offsetLeft, top: h.offsetTop }])), v = y.current;
    y.current = { keys: t, at: N };
    const S = d.current;
    d.current = !1;
    const l = v.keys.filter((f) => !t.includes(f)), x = l.map((f) => [f, o.current.get(f)]);
    for (const f of l) o.current.delete(f);
    if (!(i || v.keys === t)) {
      for (const [f, h] of _) {
        const b = v.at.get(f), g = N.get(f);
        if (!b) {
          h.animate(
            [
              { opacity: 0, filter: "blur(4px)" },
              { opacity: 1, filter: "blur(0px)" }
            ],
            { duration: 150, easing: B }
          ), h.animate([{ transform: "scale(0.9)" }, { transform: "none" }], V);
          continue;
        }
        const E = b.left - g.left, O = b.top - g.top;
        (Math.abs(E) > 0.5 || Math.abs(O) > 0.5) && h.animate([{ transform: `translate(${E}px, ${O}px)` }, { transform: "none" }], V);
      }
      if (!S)
        for (const [f, h] of x) {
          const b = v.at.get(f);
          !h || !b || h.isConnected || (h.classList.add(n.ghost), h.setAttribute("aria-hidden", "true"), h.inert = !0, Object.assign(h.style, { left: `${b.left}px`, top: `${b.top}px` }), w.appendChild(h), h.animate(
            [
              { opacity: 1, filter: "blur(0px)", transform: "none" },
              { opacity: 0, filter: "blur(4px)", transform: "scale(0.9)" }
            ],
            { duration: 130, easing: B, fill: "forwards" }
          ).onfinish = () => h.remove());
        }
    }
  }, [t, e, o, d, i]);
}
function qe(e, t) {
  const o = k([]), d = k(/* @__PURE__ */ new Set()), [, i] = Ue((m) => m + 1, 0), y = e.map((m) => ({ key: t(m), item: m, leaving: !1 })), w = new Set(y.map((m) => m.key));
  for (const m of w) d.current.delete(m);
  return o.current.forEach((m, N) => {
    if (w.has(m.key) || d.current.has(m.key)) return;
    let v = -1;
    for (let S = N - 1; S >= 0 && v < 0; S--) v = y.findIndex((l) => l.key === o.current[S].key);
    y.splice(v + 1, 0, { ...m, leaving: !0 }), w.add(m.key);
  }), D(() => {
    o.current = y;
  }), [y, (m) => {
    d.current.add(m), i();
  }];
}
function _n() {
  const e = k(!1);
  return Ge(() => {
    e.current = !0;
  }, []), e;
}
function be({ leaving: e, appear: t, reduced: o, onGone: d, children: i, ...y }) {
  const w = k(null), _ = k([]), m = k(d);
  m.current = d;
  const N = () => {
    for (const l of _.current) l.cancel();
    _.current = [];
  };
  D(() => {
    const l = w.current;
    if (!l || !t || o) return;
    const x = l.offsetHeight;
    return _.current = [
      l.animate([{ height: "0px" }, { height: `${x}px` }], Me),
      l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: B })
    ], N;
  }, []);
  const v = k(!1);
  D(() => {
    const l = w.current;
    if (!l || e === v.current) return;
    if (v.current = e, e && o) {
      m.current();
      return;
    }
    const x = l.getBoundingClientRect().height, f = getComputedStyle(l).opacity;
    if (N(), !e) {
      const b = l.offsetHeight;
      _.current = [
        l.animate([{ height: `${x}px` }, { height: `${b}px` }], V),
        l.animate([{ opacity: f }, { opacity: 1 }], { duration: 160, easing: B })
      ];
      return;
    }
    const h = l.animate([{ height: `${x}px` }, { height: "0px" }], { ...V, fill: "forwards" });
    _.current = [h, l.animate([{ opacity: f }, { opacity: 0 }], { duration: 130, easing: B, fill: "forwards" })], h.onfinish = () => m.current();
  }, [e, o]);
  const S = k(o);
  return S.current = o, D(() => {
    const l = w.current, x = l?.firstElementChild;
    if (!l || !x) return;
    let f = x.getBoundingClientRect().height, h = null;
    const b = new ResizeObserver(() => {
      const g = x.getBoundingClientRect().height;
      if (Math.abs(g - f) < 0.5) return;
      const E = h?.playState === "running" ? l.getBoundingClientRect().height : f;
      f = g, h?.cancel(), h = null;
      const O = v.current || _.current.some((C) => C.playState === "running");
      S.current || O || (h = l.animate([{ height: `${E}px` }, { height: `${g}px` }], V));
    });
    return b.observe(x), () => b.disconnect();
  }, []), /* @__PURE__ */ a("li", { ref: w, inert: e || void 0, "aria-hidden": e || void 0, ...y, children: i });
}
const yn = "_avatar_i6d4a_1", wn = "_md_i6d4a_13", bn = "_status_i6d4a_32", $n = "_online_i6d4a_44", kn = "_initials_i6d4a_48", le = {
  avatar: yn,
  md: wn,
  status: bn,
  online: $n,
  initials: kn
};
function Nn({ name: e, photo: t, online: o }) {
  return /* @__PURE__ */ u("span", { className: `${le.avatar} ${le.md}`, role: "img", "aria-label": o ? `${e}, online` : e, children: [
    t ? /* @__PURE__ */ a("img", { alt: "", loading: "lazy", decoding: "async", src: t }) : /* @__PURE__ */ a("span", { className: le.initials, "aria-hidden": "true", children: Ie(e) }),
    o && /* @__PURE__ */ a("i", { className: `${le.status} ${le.online}`, "aria-hidden": "true" })
  ] });
}
const Rn = { settle: "spring" }, xn = 2;
function Sn({ member: e, role: t, roles: o, workspace: d, confirming: i, removing: y, onRoleChange: w, onAskRemove: _, onCancel: m, onConfirm: N, action: v, ...S }) {
  const l = k(null), x = k(null), f = k(null), h = k(i);
  Fe(l, i ? "confirm" : "view", S.reduced, Rn);
  const b = e.detail ?? e.email;
  return D(() => {
    if (h.current === i) return;
    if (h.current = i, i) {
      x.current?.focus({ preventScroll: !0 });
      return;
    }
    const g = document.activeElement;
    (!g || g === document.body || l.current?.contains(g)) && f.current?.focus({ preventScroll: !0 });
  }, [i]), /* @__PURE__ */ a(
    be,
    {
      ...S,
      className: n.row,
      "data-member": e.name,
      "data-confirming": i || void 0,
      onKeyDown: (g) => {
        g.key === "Escape" && i && (g.preventDefault(), m());
      },
      children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ u("div", { className: n.rowInner, children: [
        /* @__PURE__ */ a(Nn, { name: e.name, photo: e.photo, online: e.online }),
        /* @__PURE__ */ a("div", { ref: l, className: n.rowBody, children: i ? /* @__PURE__ */ u("div", { "data-swap": "", className: n.confirm, children: [
          /* @__PURE__ */ u("div", { className: n.identity, children: [
            /* @__PURE__ */ u("span", { className: n.name, children: [
              "Remove ",
              e.name,
              "?"
            ] }),
            /* @__PURE__ */ u("span", { className: n.detail, children: [
              "They lose access to ",
              d,
              " right away"
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: n.confirmActions, children: [
            /* @__PURE__ */ a(U, { ref: x, variant: "secondary", size: "sm", disabled: y, onClick: m, children: "Cancel" }),
            /* @__PURE__ */ a(U, { variant: "danger", size: "sm", loading: y, onClick: N, children: "Remove" })
          ] })
        ] }, "confirm") : /* @__PURE__ */ u("div", { "data-swap": "", className: n.view, "data-action": v ? "" : void 0, children: [
          /* @__PURE__ */ u("div", { className: n.identity, children: [
            /* @__PURE__ */ u("span", { className: n.name, "data-flight": "", children: [
              e.name,
              e.you && /* @__PURE__ */ a("span", { className: n.you, children: "You" })
            ] }),
            b && /* @__PURE__ */ a("span", { className: n.detail, children: b }),
            /* @__PURE__ */ a("span", { className: `${n.detail} ${n.activeInline}`, children: e.active })
          ] }),
          /* @__PURE__ */ a("span", { className: n.active, children: e.active }),
          e.owner ? /* @__PURE__ */ u(me, { children: [
            /* @__PURE__ */ a("span", { className: n.owner, children: "Owner" }),
            v && /* @__PURE__ */ a(U, { variant: "ghost", size: "sm", className: n.placeholder, tabIndex: -1, "aria-hidden": "true", children: v.label }),
            /* @__PURE__ */ a("span", { className: n.spacer, "aria-hidden": "true" })
          ] }) : /* @__PURE__ */ u(me, { children: [
            /* @__PURE__ */ a(
              Te,
              {
                rootClassName: n.role,
                label: `Role for ${e.name}`,
                hideLabel: !0,
                size: "sm",
                variant: "quiet",
                value: t,
                onValueChange: w,
                options: o.map((g) => ({ value: g.value, label: g.label, description: g.description }))
              }
            ),
            v && /* @__PURE__ */ a(
              U,
              {
                variant: "ghost",
                size: "sm",
                loading: v.busy,
                "aria-label": `${v.label}, ${e.name}`,
                "data-action": e.id,
                onClick: v.onRun,
                children: v.label
              }
            ),
            /* @__PURE__ */ a(
              Ye,
              {
                ref: f,
                variant: "ghost",
                size: "sm",
                "aria-label": `Remove ${e.name}`,
                "data-remove": e.id,
                onClick: _,
                children: /* @__PURE__ */ a(it, {})
              }
            )
          ] })
        ] }, "view") })
      ] }) })
    }
  );
}
function qn(e, t) {
  const o = e.querySelector("[data-flight]");
  if (!o) return;
  const d = o.getBoundingClientRect();
  e.dataset.flying = "", o.animate(
    [{ transform: `translate(${t.from.left - d.left}px, ${t.from.top + 3 - d.top}px)` }, { transform: "none" }],
    xe
  ), o.animate(
    [
      { backgroundColor: "var(--pui-wash)", boxShadow: "inset 0 0 0 1px var(--pui-line)" },
      { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1px transparent" }
    ],
    { duration: 400, delay: 250, easing: B, fill: "backwards" }
  );
  const i = t.order * 80, y = (w, _, m, N) => {
    for (const v of e.querySelectorAll(w))
      v.animate([_, { opacity: 1, transform: "none" }], { duration: N, delay: m + i, easing: B, fill: "backwards" });
  };
  y(`.${n.rowInner} > :first-child`, { opacity: 0, transform: "scale(0.7)" }, 200, 320), y(`.${n.identity} > .${n.detail}`, { opacity: 0, transform: "none" }, 250, 220), y(`.${n.pendingActions}, .${n.view} > :not(.${n.identity})`, { opacity: 0, transform: "translateY(4px)" }, 245, 220), window.setTimeout(() => delete e.dataset.flying, xe.duration + i);
}
function Cn({ invite: e, roles: t, resend: o, revoking: d, onResend: i, onRevoke: y, ...w }) {
  const _ = ge(t, e.role);
  return /* @__PURE__ */ a(be, { ...w, className: n.row, "data-invite": e.email, children: /* @__PURE__ */ a("div", { children: /* @__PURE__ */ u("div", { className: n.rowInner, children: [
    /* @__PURE__ */ a("span", { className: n.pendingAvatar, "aria-hidden": "true", children: Ie(e.email) }),
    /* @__PURE__ */ u("div", { className: n.pendingBody, children: [
      /* @__PURE__ */ u("div", { className: n.identity, children: [
        /* @__PURE__ */ a("span", { className: n.inviteEmail, "data-flight": "", children: e.email }),
        /* @__PURE__ */ u("span", { className: n.detail, children: [
          /* @__PURE__ */ u("span", { className: n.srOnly, children: [
            _,
            ", ",
            e.sent
          ] }),
          /* @__PURE__ */ a(Be, { text: `${_} · ${e.sent}`, reduced: w.reduced, fadeBlur: xn })
        ] })
      ] }),
      /* @__PURE__ */ u("div", { className: n.pendingActions, children: [
        /* @__PURE__ */ a(
          U,
          {
            variant: "ghost",
            size: "sm",
            loading: o === "busy",
            "aria-label": o === "sent" ? `Sent, invite to ${e.email} resent` : `Resend invite to ${e.email}`,
            "data-resend": e.id,
            onClick: i,
            children: o === "sent" ? /* @__PURE__ */ u(me, { children: [
              /* @__PURE__ */ a(st, { size: 15 }),
              " Sent"
            ] }) : "Resend"
          }
        ),
        /* @__PURE__ */ a(
          U,
          {
            variant: "ghost",
            size: "sm",
            loading: d,
            "aria-label": `Revoke invite to ${e.email}`,
            "data-revoke": e.id,
            onClick: y,
            children: "Revoke"
          }
        )
      ] })
    ] })
  ] }) }) });
}
function Ce({ children: e, ...t }) {
  return /* @__PURE__ */ a(be, { ...t, className: n.emptyRow, children: /* @__PURE__ */ a("div", { children: e }) });
}
const Tn = 1800, G = "empty", pe = (e, t) => new Set([...e].filter((o) => o !== t)), ve = (e, t) => Object.fromEntries(Object.entries(e).filter(([o]) => o !== t));
function jn(e) {
  const { workspace: t, seats: o, roles: d, members: i, onRoleChange: y, onRemove: w, memberAction: _, className: m } = e, N = e, v = N.mode === "add" ? null : N, S = dt[N.mode ?? "invite"], { defaultInviteRole: l = d[0]?.value ?? "", inviteHint: x = S.hint, idleStatus: f = "Changes apply right away" } = e, h = v?.invites ?? [], b = We(), g = Xe(), E = _n(), [O, C] = M(null), [ne, H] = M(/* @__PURE__ */ new Set()), [ce, K] = M(/* @__PURE__ */ new Set()), [de, Q] = M(/* @__PURE__ */ new Set()), [ae, se] = M({}), [J, W] = M({}), [j, Z] = M(""), [oe, z] = M(f), ie = k(/* @__PURE__ */ new Map()), ee = k(null), P = k(null), Y = k(null), I = i.length + h.length, te = j.trim().toLowerCase(), fe = (...s) => !te || s.some((c) => c?.toLowerCase().includes(te)), r = i.filter((s) => fe(s.name, s.email)), $ = h.filter((s) => fe(s.email)), [q, L] = qe(
    r.length ? r : te ? [G] : [],
    (s) => s === G ? G : s.id
  ), [X, A] = qe(
    v ? $.length ? $ : [G] : [],
    (s) => s === G ? G : s.id
  ), $e = k(I);
  D(() => {
    const s = $e.current;
    $e.current = I, !(s === I || g || o === void 0) && P.current?.animate([{ transform: `scaleX(${Math.min(1, s / o)})` }, { transform: `scaleX(${Math.min(1, I / o)})` }], V);
  }, [I, o, g]), D(() => {
    for (const [c, R] of ie.current) {
      const p = Y.current?.querySelector(`li[${S.lands}="${CSS.escape(c)}"]`);
      p && (g || qn(p, R), ie.current.delete(c));
    }
    const s = ee.current;
    ee.current = null, s && Y.current?.querySelector(s)?.focus({ preventScroll: !0 });
  });
  const re = async (s, c) => {
    try {
      return await s(), !0;
    } catch (R) {
      return z(Ae(R, c)), !1;
    }
  }, ke = (s, c, R) => {
    const p = s.indexOf(c), F = s[p + 1] ?? s[p - 1];
    ee.current = F ? `[${R}="${CSS.escape(F.id)}"]` : "input[data-draft]";
  }, ze = (s, c, R) => {
    s.forEach((p, F) => {
      const Re = R.get(p);
      Re && ie.current.set(p, { from: Re, order: F });
    }), z(S.done(s, ge(d, c)));
  }, De = async (s, c) => {
    H((p) => new Set(p).add(s.id));
    const R = await re(() => w(s), T.removeFailed(s.name));
    H((p) => pe(p, s.id)), R && (ke(
      c.filter((p) => !p.owner),
      s,
      "data-remove"
    ), C(null), z(T.memberRemoved(s.name, t)));
  }, Oe = async (s, c) => {
    se((p) => ({ ...p, [s.id]: c }));
    const R = await re(() => y(s, c), T.roleFailed(s.name));
    se((p) => ve(p, s.id)), R && z(T.roleChanged(s.name, ge(d, c)));
  }, He = async (s, c) => {
    Q((R) => new Set(R).add(c.id)), await re(() => s.onAction(c), T.actionFailed(s.label, c.name)), Q((R) => pe(R, c.id));
  }, je = async (s, c) => {
    if (J[s.id]) return;
    if (W((p) => ({ ...p, [s.id]: "busy" })), !await re(() => c(s), T.resendFailed(s.email))) {
      W((p) => ve(p, s.id));
      return;
    }
    W((p) => ({ ...p, [s.id]: "sent" })), z(T.resent(s.email)), window.setTimeout(() => W((p) => ve(p, s.id)), Tn);
  }, Pe = async (s, c, R) => {
    K((F) => new Set(F).add(s.id));
    const p = await re(() => R(s), T.revokeFailed(s.email));
    K((F) => pe(F, s.id)), p && (ke(c, s, "data-revoke"), z(T.revoked(s.email)));
  }, Ne = E.current;
  return /* @__PURE__ */ u("section", { ref: Y, className: [n.block, m].filter(Boolean).join(" "), "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ u("header", { className: n.header, children: [
      /* @__PURE__ */ u("div", { className: n.heading, children: [
        /* @__PURE__ */ a("h2", { id: `${b}-title`, children: "Members" }),
        /* @__PURE__ */ u("p", { children: [
          "Manage who can work in the ",
          t,
          " workspace."
        ] })
      ] }),
      o !== void 0 && /* @__PURE__ */ u("div", { className: n.seats, children: [
        /* @__PURE__ */ u("p", { className: n.seatText, children: [
          /* @__PURE__ */ a("span", { className: n.number, children: /* @__PURE__ */ a(he, { value: String(I), reduced: g }) }),
          " ",
          "of ",
          o,
          " seats"
        ] }),
        /* @__PURE__ */ a(
          "div",
          {
            className: n.seatTrack,
            role: "meter",
            "aria-label": "Seats used",
            "aria-valuemin": 0,
            "aria-valuemax": o,
            "aria-valuenow": I,
            "aria-valuetext": `${I} of ${o} seats used`,
            children: /* @__PURE__ */ a("span", { ref: P, className: n.seatFill, style: { transform: `scaleX(${Math.min(1, I / o)})` } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a(
      vn,
      {
        id: b,
        rules: S,
        members: i,
        invites: h,
        seats: o === void 0 ? void 0 : { total: o, left: o - I },
        roles: d,
        defaultRole: l,
        hint: x,
        reduced: g,
        onStatus: z,
        onSend: N.mode === "add" ? N.onAdd : N.onInvite,
        onSent: ze
      }
    ),
    /* @__PURE__ */ u("div", { className: n.lists, children: [
      /* @__PURE__ */ u("div", { className: n.sectionHead, children: [
        /* @__PURE__ */ u("h3", { id: `${b}-members`, className: n.sectionTitle, children: [
          "Members",
          " ",
          /* @__PURE__ */ a("span", { className: n.count, children: /* @__PURE__ */ a(he, { value: String(r.length), reduced: g }) })
        ] }),
        /* @__PURE__ */ a("div", { className: n.search, children: /* @__PURE__ */ a(Ve, { label: "Search people", hideLabel: !0, size: "sm", placeholder: S.search, value: j, onValueChange: Z }) })
      ] }),
      /* @__PURE__ */ a("ul", { className: n.list, "aria-labelledby": `${b}-members`, children: q.map(({ key: s, item: c, leaving: R }) => {
        const p = { leaving: R, appear: Ne, reduced: g, onGone: () => L(s) };
        return c === G ? /* @__PURE__ */ a(Ce, { ...p, children: /* @__PURE__ */ u("div", { className: n.empty, children: [
          /* @__PURE__ */ a("p", { children: T.noMembers(j.trim()) }),
          /* @__PURE__ */ a(
            U,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => {
                Z(""), Y.current?.querySelector('input[type="search"]')?.focus();
              },
              children: "Clear search"
            }
          )
        ] }) }, s) : /* @__PURE__ */ a(
          Sn,
          {
            ...p,
            member: c,
            role: ae[c.id] ?? c.role,
            roles: d,
            workspace: t,
            confirming: O === c.id && !R,
            removing: ne.has(c.id),
            onRoleChange: (F) => Oe(c, F),
            onAskRemove: () => C(c.id),
            onCancel: () => C(null),
            onConfirm: () => De(c, r),
            action: _ && {
              label: _.label,
              busy: de.has(c.id),
              onRun: () => He(_, c)
            }
          },
          s
        );
      }) }),
      v && /* @__PURE__ */ u(me, { children: [
        /* @__PURE__ */ a("div", { className: n.sectionHead, children: /* @__PURE__ */ u("h3", { id: `${b}-pending`, className: n.sectionTitle, children: [
          "Pending invites",
          " ",
          /* @__PURE__ */ a("span", { className: n.count, children: /* @__PURE__ */ a(he, { value: String($.length), reduced: g }) })
        ] }) }),
        /* @__PURE__ */ a("ul", { className: n.list, "aria-labelledby": `${b}-pending`, children: X.map(({ key: s, item: c, leaving: R }) => {
          const p = { leaving: R, appear: Ne, reduced: g, onGone: () => A(s) };
          return c === G ? /* @__PURE__ */ a(Ce, { ...p, children: /* @__PURE__ */ a("p", { className: n.emptyLine, children: te ? "No invites match your search" : "No pending invites" }) }, s) : /* @__PURE__ */ a(
            Cn,
            {
              ...p,
              invite: c,
              roles: d,
              resend: J[c.id],
              revoking: ce.has(c.id),
              onResend: () => je(c, v.onResend),
              onRevoke: () => Pe(c, $, v.onRevoke)
            },
            s
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ u("footer", { className: n.footer, children: [
      /* @__PURE__ */ a("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: oe }),
      /* @__PURE__ */ a("span", { className: n.status, children: /* @__PURE__ */ a(Be, { text: oe, reduced: g }) })
    ] })
  ] });
}
export {
  jn as TeamMembers
};
