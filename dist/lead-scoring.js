import "./lead-scoring.css";
import "./pui-foundation.css";
import { jsxs as a, jsx as e, Fragment as I } from "react/jsx-runtime";
import { useRef as w, useLayoutEffect as V, useState as O, useId as Se, useMemo as ue, useEffect as te } from "react";
import { Button as Te, IconButton as $e } from "./button.js";
import { S as se, T as oe } from "./chunks/spring-D7E6BJgv.js";
import { u as Ae } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
import { SegmentedControl as Ce } from "./segmented-control.js";
import { Tooltip as Ie } from "./tooltip.js";
import { T as Le } from "./chunks/text-shimmer-BLfAKInS.js";
import { ToggleGroup as Re, ToggleGroupItem as Ee } from "./toggle-group.js";
function P({ size: t, className: s, children: o }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: s,
      "aria-hidden": "true",
      children: o
    }
  );
}
const Oe = () => /* @__PURE__ */ a(P, { size: 16, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), Ve = ({ className: t }) => /* @__PURE__ */ e(P, { size: 16, className: t, children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }), me = () => /* @__PURE__ */ e(P, { size: 14, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), De = () => /* @__PURE__ */ a(P, { size: 14, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "M12 8v4" }),
  /* @__PURE__ */ e("path", { d: "M12 16h.01" })
] }), Fe = {
  pricing: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  team: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
    /* @__PURE__ */ e("path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }),
    /* @__PURE__ */ e("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
    /* @__PURE__ */ e("circle", { cx: "9", cy: "7", r: "4" })
  ] }),
  hiring: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M12 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M22 13a18.15 18.15 0 0 1-20 0" }),
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" })
  ] }),
  email: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  demo: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "m9 15 2 2 4-4" })
  ] }),
  stack: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "m18 16 4-4-4-4" }),
    /* @__PURE__ */ e("path", { d: "m6 8-4 4 4 4" }),
    /* @__PURE__ */ e("path", { d: "m14.5 4-5 16" })
  ] }),
  docs: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  repo: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  security: /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }),
    /* @__PURE__ */ e("circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] })
}, ze = ({ kind: t }) => /* @__PURE__ */ e(P, { size: 14, children: Fe[t] });
function je(t) {
  return t.score !== void 0 ? Math.round(Math.min(100, Math.max(0, t.score))) : t.breakdown?.length ? Math.round(t.breakdown.reduce((s, o) => s + o.value * o.weight, 0)) : 0;
}
const ae = (t) => t >= 80 ? "strong" : t >= 60 ? "good" : "low", He = { strong: "strong fit", good: "possible fit", low: "weak fit" }, ce = 17.5, Be = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t), Ge = "_root_1lt29_1", Ke = "_head_1lt29_52", Pe = "_headText_1lt29_60", Ue = "_title_1lt29_66", qe = "_meta_1lt29_75", We = "_metaMark_1lt29_84", Xe = "_metaText_1lt29_89", Ye = "_swap_1lt29_96", Je = "_headActions_1lt29_105", Qe = "_empty_1lt29_114", Ze = "_list_1lt29_122", en = "_item_1lt29_131", nn = "_row_1lt29_140", tn = "_chevron_1lt29_165", rn = "_mark_1lt29_179", sn = "_monogram_1lt29_190", on = "_text_1lt29_203", an = "_line_1lt29_209", cn = "_name_1lt29_216", ln = "_role_1lt29_224", dn = "_when_1lt29_233", hn = "_synced_1lt29_242", un = "_syncedLogo_1lt29_250", mn = "_reason_1lt29_263", pn = "_ring_1lt29_271", gn = "_ringSvg_1lt29_279", _n = "_ringTrack_1lt29_294", fn = "_ringArc_1lt29_298", wn = "_ringValue_1lt29_315", yn = "_ringSpin_1lt29_319", vn = "_ringSpinner_1lt29_336", bn = "_panel_1lt29_370", kn = "_panelInner_1lt29_387", Nn = "_signals_1lt29_393", xn = "_chip_1lt29_402", Mn = "_factors_1lt29_420", Sn = "_factor_1lt29_420", Tn = "_factorLabel_1lt29_435", $n = "_bar_1lt29_442", An = "_barFill_1lt29_450", Cn = "_factorValue_1lt29_458", In = "_footer_1lt29_463", Ln = "_status_1lt29_472", Rn = "_statusDone_1lt29_480", En = "_statusError_1lt29_481", On = "_actions_1lt29_501", Vn = "_srOnly_1lt29_508", Dn = "_jobTitle_1lt29_521", r = {
  root: Ge,
  head: Ke,
  headText: Pe,
  title: Ue,
  meta: qe,
  metaMark: We,
  metaText: Xe,
  swap: Ye,
  headActions: Je,
  empty: Qe,
  list: Ze,
  item: en,
  row: nn,
  chevron: tn,
  mark: rn,
  monogram: sn,
  text: on,
  line: an,
  name: cn,
  role: ln,
  when: dn,
  synced: hn,
  syncedLogo: un,
  reason: mn,
  ring: pn,
  ringSvg: gn,
  ringTrack: _n,
  ringArc: fn,
  ringValue: wn,
  ringSpin: yn,
  ringSpinner: vn,
  panel: bn,
  panelInner: kn,
  signals: Nn,
  chip: xn,
  factors: Mn,
  factor: Sn,
  factorLabel: Tn,
  bar: $n,
  barFill: An,
  factorValue: Cn,
  footer: In,
  status: Ln,
  statusDone: Rn,
  statusError: En,
  actions: On,
  srOnly: Vn,
  jobTitle: Dn
}, Fn = 640;
function zn({ value: t, band: s, scoring: o, reduced: i }) {
  const l = w(null), b = w(null), h = w(o ? 0 : t), u = w(0);
  V(() => {
    const k = (_) => {
      h.current = _, l.current?.setAttribute("stroke-dasharray", `${+(_ / 100).toFixed(4)} 1`), b.current && (b.current.textContent = String(Math.round(_)));
    };
    cancelAnimationFrame(u.current);
    const S = o ? 0 : t, N = h.current;
    if (o || i || N === S) {
      k(S);
      return;
    }
    k(N);
    const m = Number(document.timeline?.currentTime ?? performance.now()), p = (_) => {
      const A = Math.min(1, (_ - m) / Fn);
      k(N + (S - N) * Be(A)), A < 1 && (u.current = requestAnimationFrame(p));
    };
    return u.current = requestAnimationFrame(p), () => cancelAnimationFrame(u.current);
  }, [t, o, i]);
  const y = o ? 0 : t;
  return /* @__PURE__ */ a("span", { className: r.ring, "data-band": s, "data-scoring": o || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ a("svg", { viewBox: "0 0 36 36", className: r.ringSvg, children: [
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringTrack }),
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringArc, pathLength: 1, strokeDashoffset: 0, strokeDasharray: `${y / 100} 1` }),
      /* @__PURE__ */ e("g", { className: r.ringSpin, children: /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringSpinner }) })
    ] }),
    /* @__PURE__ */ e("span", { ref: b, className: r.ringValue, children: Math.round(y) })
  ] });
}
const jn = 30, re = (...t) => t.filter(Boolean).join(" ");
function Hn(t, s) {
  const o = `${t.name}, ${t.title} at ${t.company}`;
  return t.scoring ? `${o}, scoring` : `${o}, score ${s}, ${He[ae(s)]}. ${t.reason}`;
}
function Bn({ factors: t, score: s, scoring: o, reduced: i }) {
  const l = w([]), b = w(null);
  return V(() => {
    const h = t.map((m) => o ? 0 : m.value / 100), u = (m, p) => {
      const _ = l.current[m];
      _ && (_.style.transform = `scaleX(${+p.toFixed(6)})`);
    };
    if (!b.current) {
      const m = t.map(() => new se(0, { omega: ce, eps: 5e-4 })), p = [], _ = new oe((A) => {
        const T = performance.now();
        let $ = !1;
        return m.forEach((x, M) => {
          T >= p[M] && x.step(A), u(M, x.x), (!x.resting || T < p[M]) && ($ = !0);
        }), $;
      });
      b.current = { springs: m, starts: p, ticker: _ };
    }
    const { springs: y, starts: k, ticker: S } = b.current, N = performance.now();
    y.forEach((m, p) => {
      m.target = h[p] ?? 0, k[p] = N + jn * (p + 1), i && m.snap(), u(p, m.x);
    }), i ? S.stop() : S.kick();
  }, [t, o, i]), V(() => () => b.current?.ticker.stop(), []), /* @__PURE__ */ e("ul", { className: r.factors, "aria-label": `Score breakdown, ${s} of 100`, children: t.map((h, u) => /* @__PURE__ */ a("li", { className: r.factor, children: [
    /* @__PURE__ */ e("span", { className: r.factorLabel, children: h.label }),
    /* @__PURE__ */ e("span", { className: r.bar, "aria-hidden": "true", children: /* @__PURE__ */ e(
      "span",
      {
        ref: (y) => {
          l.current[u] = y;
        },
        className: r.barFill,
        "data-band": ae(h.value),
        style: { transform: "scaleX(0)" }
      }
    ) }),
    /* @__PURE__ */ e("span", { className: r.factorValue, children: o ? "" : h.value })
  ] }, h.id)) });
}
function Gn({ crms: t, value: s, onChange: o }) {
  return /* @__PURE__ */ e(Re, { label: "Destination", size: "sm", value: s.id, onValueChange: (i) => o(t.find((l) => l.id === i) ?? s), children: t.map((i) => /* @__PURE__ */ e(Ee, { value: i.id, label: i.name, children: i.logo ?? i.name.charAt(0) }, i.id)) });
}
function Kn({ lead: t, crms: s, crm: o, onCrmChange: i, push: l, onPush: b }) {
  const h = o.name, u = l === "done" ? /* @__PURE__ */ a("span", { className: re(r.swap, r.statusDone), children: [
    /* @__PURE__ */ e(me, {}),
    "Contact and deal created in ",
    h
  ] }, `done-${o.id}`) : l === "error" ? /* @__PURE__ */ a("span", { className: re(r.swap, r.statusError), children: [
    /* @__PURE__ */ e(De, {}),
    "Couldn’t push to ",
    h
  ] }, `error-${o.id}`) : /* @__PURE__ */ e("span", { className: r.swap, children: l === "pushing" ? `Creating contact and deal in ${h}` : "Creates a contact and an open deal" }, l === "pushing" ? `pushing-${o.id}` : "idle"), y = l === "done" ? /* @__PURE__ */ a(I, { children: [
    /* @__PURE__ */ e(me, {}),
    "In ",
    h
  ] }) : l === "pushing" ? "Pushing" : l === "error" ? "Retry" : `Push to ${h}`, k = l === "done" || l === "pushing";
  return /* @__PURE__ */ a("div", { className: r.footer, children: [
    /* @__PURE__ */ e("p", { className: r.status, children: u }),
    /* @__PURE__ */ a("div", { className: r.actions, children: [
      s.length > 1 && /* @__PURE__ */ e(Gn, { crms: s, value: o, onChange: i }),
      /* @__PURE__ */ e(
        Te,
        {
          variant: l === "done" ? "secondary" : "primary",
          size: "sm",
          loading: l === "pushing",
          disabled: t.scoring,
          "aria-disabled": k || void 0,
          onClick: () => {
            k || b();
          },
          children: y
        }
      )
    ] })
  ] });
}
function Pn(t) {
  const { lead: s, score: o, open: i, panelId: l, onToggle: b, onRowKeyDown: h, syncedTo: u, reduced: y, itemRef: k, rowRef: S } = t, N = ae(o), [m, p] = O(i);
  i && !m && p(!0);
  const _ = w(null), A = w(null), T = w(null), $ = w(null);
  return V(() => {
    const x = $.current !== null && $.current !== i;
    $.current = i;
    const M = _.current;
    if (!M || !A.current) return;
    if (!T.current) {
      const E = new se(0, { omega: ce, eps: 0.05 }), Y = new oe((q) => {
        E.step(q);
        const F = _.current;
        return E.resting ? (E.target === 0 ? p(!1) : F && (F.style.height = "auto"), !1) : (F && (F.style.height = `${E.x}px`), !0);
      });
      T.current = { spring: E, ticker: Y };
    }
    const { spring: R, ticker: D } = T.current, j = i ? A.current.offsetHeight : 0, U = () => {
      R.snap(j), D.stop(), j === 0 ? p(!1) : M.style.height = "auto";
    };
    if (!x || y) {
      U();
      return;
    }
    R.resting && R.snap(i ? 0 : M.getBoundingClientRect().height), R.target = j, M.style.height = `${R.x}px`, D.kick();
  }, [i, y]), V(() => () => T.current?.ticker.stop(), []), /* @__PURE__ */ a("li", { ref: k, className: r.item, "data-expanded": i || void 0, children: [
    /* @__PURE__ */ a(
      "button",
      {
        ref: S,
        type: "button",
        className: r.row,
        "data-row": "",
        "aria-expanded": i,
        "aria-controls": l,
        "aria-label": Hn(s, o),
        onClick: b,
        onKeyDown: h,
        children: [
          /* @__PURE__ */ e("span", { className: r.mark, children: s.mark ?? /* @__PURE__ */ e("span", { className: r.monogram, children: s.company.trim().charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ a("span", { className: r.text, children: [
            /* @__PURE__ */ a("span", { className: r.line, children: [
              /* @__PURE__ */ e("span", { className: r.name, children: s.name }),
              /* @__PURE__ */ a("span", { className: r.role, children: [
                /* @__PURE__ */ a("span", { className: r.jobTitle, children: [
                  s.title,
                  ", "
                ] }),
                s.company
              ] }),
              /* @__PURE__ */ e("span", { className: r.when, children: u ? /* @__PURE__ */ a("span", { className: re(r.swap, r.synced), children: [
                u.logo && /* @__PURE__ */ e("span", { className: r.syncedLogo, children: u.logo }),
                "Synced"
              ] }, "synced") : /* @__PURE__ */ e("span", { className: r.swap, children: s.received }, "received") })
            ] }),
            /* @__PURE__ */ e("span", { className: r.reason, children: /* @__PURE__ */ e("span", { className: r.swap, children: s.scoring ? /* @__PURE__ */ e(Le, { display: "inline", pause: 0, delay: 150, reducedTone: "muted", children: "Scoring fit and intent" }) : s.reason }, s.scoring ? "scoring" : "reason") })
          ] }),
          /* @__PURE__ */ e(zn, { value: o, band: N, scoring: !!s.scoring, reduced: y }),
          /* @__PURE__ */ e(Ve, { className: r.chevron })
        ]
      }
    ),
    m && /* @__PURE__ */ e("div", { ref: _, id: l, role: "region", "aria-label": `${s.name} score details`, className: r.panel, "data-open": i || void 0, children: /* @__PURE__ */ a("div", { ref: A, className: r.panelInner, children: [
      !!s.signals?.length && /* @__PURE__ */ e("ul", { className: r.signals, "aria-label": "Signals", children: s.signals.map((x, M) => /* @__PURE__ */ a("li", { className: r.chip, children: [
        /* @__PURE__ */ e(ze, { kind: x.kind }),
        x.label
      ] }, M)) }),
      !!s.breakdown?.length && /* @__PURE__ */ e(Bn, { factors: s.breakdown, score: o, scoring: !!s.scoring, reduced: y }),
      t.crm && /* @__PURE__ */ e(Kn, { ...t, crm: t.crm })
    ] }) })
  ] });
}
const Un = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" }
], pe = (t, s) => `${t} ${s}${t === 1 ? "" : "s"}`;
function rt({
  leads: t,
  title: s = "Inbound leads",
  description: o,
  icon: i,
  sort: l,
  defaultSort: b = "score",
  onSortChange: h,
  expandedId: u,
  defaultExpandedId: y = null,
  onExpandedIdChange: k,
  crms: S = [],
  onPush: N,
  onRescore: m,
  empty: p = "No leads yet",
  className: _
}) {
  const A = Se(), T = Ae(), $ = ue(() => new Map(t.map((n) => [n.id, je(n)])), [t]), x = t.some((n) => n.scoring), [M, R] = O(b), D = l ?? M, j = (n) => {
    l === void 0 && R(n), h?.(n);
  }, U = ue(
    () => D === "newest" ? t : [...t].sort((n, c) => $.get(c.id) - $.get(n.id)),
    [t, $, D]
  ), [E, Y] = O(y), q = u === void 0 ? E : u, F = (n) => {
    const c = q === n ? null : n;
    u === void 0 && Y(c), k?.(c);
  }, J = N ? S : [], [ge, _e] = O(void 0), H = J.find((n) => n.id === ge) ?? J[0], [fe, we] = O({}), [ye, ve] = O({}), [be, B] = O(""), ie = w(null), G = w(/* @__PURE__ */ new Map()), Q = w(/* @__PURE__ */ new Map()), Z = w(/* @__PURE__ */ new Set());
  te(() => () => Z.current.forEach((n) => n.abort()), []);
  const le = (n, c) => fe[n.id]?.[c.id] ?? (n.pushedTo?.includes(c.id) ? "done" : void 0), ee = (n, c, d) => we((f) => ({ ...f, [n]: { ...f[n], [c.id]: d } })), ke = (n, c) => {
    if (!N) return;
    ee(n.id, c, "pushing"), B(`Pushing ${n.name} to ${c.name}`);
    const d = new AbortController();
    Z.current.add(d);
    const f = () => Z.current.delete(d);
    N(n, c, d.signal).then(
      () => {
        f(), !d.signal.aborted && (ee(n.id, c, "done"), ve((g) => ({ ...g, [n.id]: c.id })), B(`${n.name} added to ${c.name} with an open deal.`));
      },
      () => {
        f(), !d.signal.aborted && (ee(n.id, c, "error"), B(`Couldn't push ${n.name} to ${c.name}. Retry from the row.`));
      }
    );
  }, ne = w(!1);
  te(() => {
    !ne.current || x || (ne.current = !1, B("Leads rescored."));
  }, [x]);
  const Ne = () => {
    m && (B("Rescoring leads"), ne.current = !0, m());
  };
  te(() => {
    const n = ie.current;
    if (!n) return;
    const c = new IntersectionObserver(([d]) => n.toggleAttribute("data-offscreen", !d?.isIntersecting));
    return c.observe(n), () => c.disconnect();
  }, []);
  const L = U.map((n) => n.id), de = L.join("|"), W = w(null);
  if (!W.current) {
    const n = /* @__PURE__ */ new Map(), c = new oe((d) => {
      let f = !1;
      for (const [g, z] of n) {
        z.step(d);
        const v = G.current.get(g);
        v && (v.style.transform = z.resting ? "" : `translateY(${z.x}px)`), z.resting || (f = !0);
      }
      return f;
    });
    W.current = { prev: L, springs: n, ticker: c };
  }
  V(() => {
    const n = W.current, c = n.prev;
    if (n.prev = L, c.join("|") === de || T) return;
    const d = new Map(L.map((v) => [v, G.current.get(v)?.offsetHeight ?? 0])), f = (v) => {
      let K = 0;
      return new Map(v.map((C) => {
        const X = K;
        return K += d.get(C) ?? 0, [C, X];
      }));
    }, g = f(c.filter((v) => d.has(v))), z = f(L);
    for (const v of L) {
      const K = g.get(v);
      if (K === void 0) continue;
      const C = n.springs.get(v) ?? new se(0, { omega: ce, eps: 0.05 });
      n.springs.set(v, C), C.snap(K - z.get(v) + (C.resting ? 0 : C.x)), C.target = 0;
      const X = G.current.get(v);
      X && !C.resting && (X.style.transform = `translateY(${C.x}px)`);
    }
    n.ticker.kick();
  }, [de, T]), V(() => () => W.current?.ticker.stop(), []);
  const xe = (n, c) => {
    const d = L.length - 1, f = n.key === "ArrowDown" ? Math.min(d, c + 1) : n.key === "ArrowUp" ? Math.max(0, c - 1) : n.key === "Home" ? 0 : n.key === "End" ? d : -1;
    f < 0 || (n.preventDefault(), Q.current.get(L[f])?.focus());
  }, he = t.filter((n) => n.scoring).length, Me = o ?? (he ? `Scoring ${pe(he, "lead")}` : pe(t.length, "lead"));
  return /* @__PURE__ */ a("section", { ref: ie, className: _ ? `${r.root} ${_}` : r.root, "aria-label": s, children: [
    /* @__PURE__ */ a("header", { className: r.head, children: [
      /* @__PURE__ */ a("div", { className: r.headText, children: [
        /* @__PURE__ */ e("h3", { className: r.title, children: s }),
        /* @__PURE__ */ a("p", { className: r.meta, children: [
          i && /* @__PURE__ */ e("span", { className: r.metaMark, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e("span", { className: r.metaText, children: /* @__PURE__ */ e("span", { className: r.swap, children: Me }) })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: r.headActions, children: [
        /* @__PURE__ */ e(Ce, { label: "Sort leads", options: Un, value: D, onValueChange: j, size: "sm" }),
        m && /* @__PURE__ */ e(Ie, { content: "Rescore", children: /* @__PURE__ */ e($e, { variant: "ghost", size: "sm", "aria-label": "Rescore leads", disabled: x, onClick: Ne, children: /* @__PURE__ */ e(Oe, {}) }) })
      ] })
    ] }),
    t.length === 0 && /* @__PURE__ */ e("p", { className: r.empty, children: p }),
    /* @__PURE__ */ e("ul", { className: r.list, hidden: t.length === 0, children: U.map((n, c) => {
      const d = S.filter((g) => le(n, g) === "done"), f = d.find((g) => g.id === ye[n.id]);
      return /* @__PURE__ */ e(
        Pn,
        {
          lead: n,
          score: $.get(n.id),
          open: q === n.id,
          panelId: `${A}-${n.id}`,
          onToggle: () => F(n.id),
          onRowKeyDown: (g) => xe(g, c),
          crms: J,
          crm: H,
          onCrmChange: (g) => _e(g.id),
          push: H && le(n, H),
          syncedTo: f ?? d[0] ?? null,
          onPush: () => H && ke(n, H),
          reduced: T,
          itemRef: (g) => {
            g ? G.current.set(n.id, g) : G.current.delete(n.id);
          },
          rowRef: (g) => {
            g ? Q.current.set(n.id, g) : Q.current.delete(n.id);
          }
        },
        n.id
      );
    }) }),
    /* @__PURE__ */ e("p", { className: r.srOnly, "aria-live": "polite", children: be })
  ] });
}
export {
  rt as LeadScoring,
  je as leadScore
};
