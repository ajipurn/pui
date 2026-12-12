import "./lead-scoring.css";
import "./pui-foundation.css";
import { jsxs as o, jsx as e, Fragment as I } from "react/jsx-runtime";
import { useRef as y, useLayoutEffect as V, useState as O, useId as Se, useMemo as ue, useEffect as te } from "react";
import { Button as Te, IconButton as $e } from "./button.js";
import { S as ae, T as se } from "./chunks/spring-D7E6BJgv.js";
import { u as Ae } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { SegmentedControl as Ce } from "./segmented-control.js";
import { Tooltip as Ie } from "./tooltip.js";
import { T as Le } from "./chunks/text-shimmer-2YCom34d.js";
import { ToggleGroup as Re, ToggleGroupItem as Ee } from "./toggle-group.js";
function P({ size: t, className: a, children: s }) {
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
      className: a,
      "aria-hidden": "true",
      children: s
    }
  );
}
const Oe = () => /* @__PURE__ */ o(P, { size: 16, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), Ve = ({ className: t }) => /* @__PURE__ */ e(P, { size: 16, className: t, children: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }) }), me = () => /* @__PURE__ */ e(P, { size: 14, children: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }) }), De = () => /* @__PURE__ */ o(P, { size: 14, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "M12 8v4" }),
  /* @__PURE__ */ e("path", { d: "M12 16h.01" })
] }), Fe = {
  pricing: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  team: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
    /* @__PURE__ */ e("path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }),
    /* @__PURE__ */ e("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
    /* @__PURE__ */ e("circle", { cx: "9", cy: "7", r: "4" })
  ] }),
  hiring: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M12 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
    /* @__PURE__ */ e("path", { d: "M22 13a18.15 18.15 0 0 1-20 0" }),
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" })
  ] }),
  email: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  demo: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "m9 15 2 2 4-4" })
  ] }),
  stack: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "m18 16 4-4-4-4" }),
    /* @__PURE__ */ e("path", { d: "m6 8-4 4 4 4" }),
    /* @__PURE__ */ e("path", { d: "m14.5 4-5 16" })
  ] }),
  docs: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  repo: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  security: /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }),
    /* @__PURE__ */ e("circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] })
}, ze = ({ kind: t }) => /* @__PURE__ */ e(P, { size: 14, children: Fe[t] });
function je(t) {
  return t.score !== void 0 ? Math.round(Math.min(100, Math.max(0, t.score))) : t.breakdown?.length ? Math.round(t.breakdown.reduce((a, s) => a + s.value * s.weight, 0)) : 0;
}
const oe = (t) => t >= 80 ? "strong" : t >= 60 ? "good" : "low", He = { strong: "strong fit", good: "possible fit", low: "weak fit" }, ce = 17.5, Be = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t), Ge = "_root_r6ayh_1", Ke = "_head_r6ayh_40", Pe = "_headText_r6ayh_50", Ue = "_title_r6ayh_56", qe = "_meta_r6ayh_63", We = "_metaMark_r6ayh_74", Xe = "_metaText_r6ayh_79", Ye = "_swap_r6ayh_86", Je = "_headActions_r6ayh_95", Qe = "_empty_r6ayh_104", Ze = "_list_r6ayh_112", en = "_item_r6ayh_121", nn = "_row_r6ayh_130", tn = "_chevron_r6ayh_156", rn = "_mark_r6ayh_170", an = "_monogram_r6ayh_183", sn = "_text_r6ayh_196", on = "_line_r6ayh_202", cn = "_name_r6ayh_209", ln = "_role_r6ayh_217", dn = "_when_r6ayh_226", hn = "_synced_r6ayh_235", un = "_syncedLogo_r6ayh_243", mn = "_reason_r6ayh_256", pn = "_ring_r6ayh_264", gn = "_ringSvg_r6ayh_274", _n = "_ringTrack_r6ayh_289", fn = "_ringArc_r6ayh_293", yn = "_ringValue_r6ayh_310", wn = "_ringSpin_r6ayh_314", vn = "_ringSpinner_r6ayh_331", bn = "_panel_r6ayh_365", kn = "_panelInner_r6ayh_382", Nn = "_signals_r6ayh_389", xn = "_chip_r6ayh_398", Mn = "_factors_r6ayh_416", Sn = "_factor_r6ayh_416", Tn = "_factorLabel_r6ayh_431", $n = "_bar_r6ayh_438", An = "_barFill_r6ayh_446", Cn = "_factorValue_r6ayh_454", In = "_footer_r6ayh_459", Ln = "_status_r6ayh_468", Rn = "_statusDone_r6ayh_476", En = "_statusError_r6ayh_477", On = "_actions_r6ayh_497", Vn = "_srOnly_r6ayh_504", Dn = "_jobTitle_r6ayh_517", r = {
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
  monogram: an,
  text: sn,
  line: on,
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
  ringValue: yn,
  ringSpin: wn,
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
function zn({ value: t, band: a, scoring: s, reduced: i }) {
  const l = y(null), b = y(null), h = y(s ? 0 : t), u = y(0);
  V(() => {
    const k = (_) => {
      h.current = _, l.current?.setAttribute("stroke-dasharray", `${+(_ / 100).toFixed(4)} 1`), b.current && (b.current.textContent = String(Math.round(_)));
    };
    cancelAnimationFrame(u.current);
    const S = s ? 0 : t, N = h.current;
    if (s || i || N === S) {
      k(S);
      return;
    }
    k(N);
    const m = Number(document.timeline?.currentTime ?? performance.now()), p = (_) => {
      const A = Math.min(1, (_ - m) / Fn);
      k(N + (S - N) * Be(A)), A < 1 && (u.current = requestAnimationFrame(p));
    };
    return u.current = requestAnimationFrame(p), () => cancelAnimationFrame(u.current);
  }, [t, s, i]);
  const w = s ? 0 : t;
  return /* @__PURE__ */ o("span", { className: r.ring, "data-band": a, "data-scoring": s || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ o("svg", { viewBox: "0 0 36 36", className: r.ringSvg, children: [
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringTrack }),
      /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringArc, pathLength: 1, strokeDashoffset: 0, strokeDasharray: `${w / 100} 1` }),
      /* @__PURE__ */ e("g", { className: r.ringSpin, children: /* @__PURE__ */ e("circle", { cx: "18", cy: "18", r: "15", className: r.ringSpinner }) })
    ] }),
    /* @__PURE__ */ e("span", { ref: b, className: r.ringValue, children: Math.round(w) })
  ] });
}
const jn = 30, re = (...t) => t.filter(Boolean).join(" ");
function Hn(t, a) {
  const s = `${t.name}, ${t.title} at ${t.company}`;
  return t.scoring ? `${s}, scoring` : `${s}, score ${a}, ${He[oe(a)]}. ${t.reason}`;
}
function Bn({ factors: t, score: a, scoring: s, reduced: i }) {
  const l = y([]), b = y(null);
  return V(() => {
    const h = t.map((m) => s ? 0 : m.value / 100), u = (m, p) => {
      const _ = l.current[m];
      _ && (_.style.transform = `scaleX(${+p.toFixed(6)})`);
    };
    if (!b.current) {
      const m = t.map(() => new ae(0, { omega: ce, eps: 5e-4 })), p = [], _ = new se((A) => {
        const T = performance.now();
        let $ = !1;
        return m.forEach((x, M) => {
          T >= p[M] && x.step(A), u(M, x.x), (!x.resting || T < p[M]) && ($ = !0);
        }), $;
      });
      b.current = { springs: m, starts: p, ticker: _ };
    }
    const { springs: w, starts: k, ticker: S } = b.current, N = performance.now();
    w.forEach((m, p) => {
      m.target = h[p] ?? 0, k[p] = N + jn * (p + 1), i && m.snap(), u(p, m.x);
    }), i ? S.stop() : S.kick();
  }, [t, s, i]), V(() => () => b.current?.ticker.stop(), []), /* @__PURE__ */ e("ul", { className: r.factors, "aria-label": `Score breakdown, ${a} of 100`, children: t.map((h, u) => /* @__PURE__ */ o("li", { className: r.factor, children: [
    /* @__PURE__ */ e("span", { className: r.factorLabel, children: h.label }),
    /* @__PURE__ */ e("span", { className: r.bar, "aria-hidden": "true", children: /* @__PURE__ */ e(
      "span",
      {
        ref: (w) => {
          l.current[u] = w;
        },
        className: r.barFill,
        "data-band": oe(h.value),
        style: { transform: "scaleX(0)" }
      }
    ) }),
    /* @__PURE__ */ e("span", { className: r.factorValue, children: s ? "" : h.value })
  ] }, h.id)) });
}
function Gn({ crms: t, value: a, onChange: s }) {
  return /* @__PURE__ */ e(Re, { label: "Destination", size: "sm", value: a.id, onValueChange: (i) => s(t.find((l) => l.id === i) ?? a), children: t.map((i) => /* @__PURE__ */ e(Ee, { value: i.id, label: i.name, children: i.logo ?? i.name.charAt(0) }, i.id)) });
}
function Kn({ lead: t, crms: a, crm: s, onCrmChange: i, push: l, onPush: b }) {
  const h = s.name, u = l === "done" ? /* @__PURE__ */ o("span", { className: re(r.swap, r.statusDone), children: [
    /* @__PURE__ */ e(me, {}),
    "Contact and deal created in ",
    h
  ] }, `done-${s.id}`) : l === "error" ? /* @__PURE__ */ o("span", { className: re(r.swap, r.statusError), children: [
    /* @__PURE__ */ e(De, {}),
    "Couldn’t push to ",
    h
  ] }, `error-${s.id}`) : /* @__PURE__ */ e("span", { className: r.swap, children: l === "pushing" ? `Creating contact and deal in ${h}` : "Creates a contact and an open deal" }, l === "pushing" ? `pushing-${s.id}` : "idle"), w = l === "done" ? /* @__PURE__ */ o(I, { children: [
    /* @__PURE__ */ e(me, {}),
    "In ",
    h
  ] }) : l === "pushing" ? "Pushing" : l === "error" ? "Retry" : `Push to ${h}`, k = l === "done" || l === "pushing";
  return /* @__PURE__ */ o("div", { className: r.footer, children: [
    /* @__PURE__ */ e("p", { className: r.status, children: u }),
    /* @__PURE__ */ o("div", { className: r.actions, children: [
      a.length > 1 && /* @__PURE__ */ e(Gn, { crms: a, value: s, onChange: i }),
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
          children: w
        }
      )
    ] })
  ] });
}
function Pn(t) {
  const { lead: a, score: s, open: i, panelId: l, onToggle: b, onRowKeyDown: h, syncedTo: u, reduced: w, itemRef: k, rowRef: S } = t, N = oe(s), [m, p] = O(i);
  i && !m && p(!0);
  const _ = y(null), A = y(null), T = y(null), $ = y(null);
  return V(() => {
    const x = $.current !== null && $.current !== i;
    $.current = i;
    const M = _.current;
    if (!M || !A.current) return;
    if (!T.current) {
      const E = new ae(0, { omega: ce, eps: 0.05 }), Y = new se((q) => {
        E.step(q);
        const F = _.current;
        return E.resting ? (E.target === 0 ? p(!1) : F && (F.style.height = "auto"), !1) : (F && (F.style.height = `${E.x}px`), !0);
      });
      T.current = { spring: E, ticker: Y };
    }
    const { spring: R, ticker: D } = T.current, j = i ? A.current.offsetHeight : 0, U = () => {
      R.snap(j), D.stop(), j === 0 ? p(!1) : M.style.height = "auto";
    };
    if (!x || w) {
      U();
      return;
    }
    R.resting && R.snap(i ? 0 : M.getBoundingClientRect().height), R.target = j, M.style.height = `${R.x}px`, D.kick();
  }, [i, w]), V(() => () => T.current?.ticker.stop(), []), /* @__PURE__ */ o("li", { ref: k, className: r.item, "data-expanded": i || void 0, children: [
    /* @__PURE__ */ o(
      "button",
      {
        ref: S,
        type: "button",
        className: r.row,
        "data-row": "",
        "aria-expanded": i,
        "aria-controls": l,
        "aria-label": Hn(a, s),
        onClick: b,
        onKeyDown: h,
        children: [
          /* @__PURE__ */ e("span", { className: r.mark, children: a.mark ?? /* @__PURE__ */ e("span", { className: r.monogram, children: a.company.trim().charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ o("span", { className: r.text, children: [
            /* @__PURE__ */ o("span", { className: r.line, children: [
              /* @__PURE__ */ e("span", { className: r.name, children: a.name }),
              /* @__PURE__ */ o("span", { className: r.role, children: [
                /* @__PURE__ */ o("span", { className: r.jobTitle, children: [
                  a.title,
                  ", "
                ] }),
                a.company
              ] }),
              /* @__PURE__ */ e("span", { className: r.when, children: u ? /* @__PURE__ */ o("span", { className: re(r.swap, r.synced), children: [
                u.logo && /* @__PURE__ */ e("span", { className: r.syncedLogo, children: u.logo }),
                "Synced"
              ] }, "synced") : /* @__PURE__ */ e("span", { className: r.swap, children: a.received }, "received") })
            ] }),
            /* @__PURE__ */ e("span", { className: r.reason, children: /* @__PURE__ */ e("span", { className: r.swap, children: a.scoring ? /* @__PURE__ */ e(Le, { display: "inline", pause: 0, delay: 150, reducedTone: "muted", children: "Scoring fit and intent" }) : a.reason }, a.scoring ? "scoring" : "reason") })
          ] }),
          /* @__PURE__ */ e(zn, { value: s, band: N, scoring: !!a.scoring, reduced: w }),
          /* @__PURE__ */ e(Ve, { className: r.chevron })
        ]
      }
    ),
    m && /* @__PURE__ */ e("div", { ref: _, id: l, role: "region", "aria-label": `${a.name} score details`, className: r.panel, "data-open": i || void 0, children: /* @__PURE__ */ o("div", { ref: A, className: r.panelInner, children: [
      !!a.signals?.length && /* @__PURE__ */ e("ul", { className: r.signals, "aria-label": "Signals", children: a.signals.map((x, M) => /* @__PURE__ */ o("li", { className: r.chip, children: [
        /* @__PURE__ */ e(ze, { kind: x.kind }),
        x.label
      ] }, M)) }),
      !!a.breakdown?.length && /* @__PURE__ */ e(Bn, { factors: a.breakdown, score: s, scoring: !!a.scoring, reduced: w }),
      t.crm && /* @__PURE__ */ e(Kn, { ...t, crm: t.crm })
    ] }) })
  ] });
}
const Un = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" }
], pe = (t, a) => `${t} ${a}${t === 1 ? "" : "s"}`;
function rt({
  leads: t,
  title: a = "Inbound leads",
  description: s,
  icon: i,
  sort: l,
  defaultSort: b = "score",
  onSortChange: h,
  expandedId: u,
  defaultExpandedId: w = null,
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
  ), [E, Y] = O(w), q = u === void 0 ? E : u, F = (n) => {
    const c = q === n ? null : n;
    u === void 0 && Y(c), k?.(c);
  }, J = N ? S : [], [ge, _e] = O(void 0), H = J.find((n) => n.id === ge) ?? J[0], [fe, ye] = O({}), [we, ve] = O({}), [be, B] = O(""), ie = y(null), G = y(/* @__PURE__ */ new Map()), Q = y(/* @__PURE__ */ new Map()), Z = y(/* @__PURE__ */ new Set());
  te(() => () => Z.current.forEach((n) => n.abort()), []);
  const le = (n, c) => fe[n.id]?.[c.id] ?? (n.pushedTo?.includes(c.id) ? "done" : void 0), ee = (n, c, d) => ye((f) => ({ ...f, [n]: { ...f[n], [c.id]: d } })), ke = (n, c) => {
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
  }, ne = y(!1);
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
  const L = U.map((n) => n.id), de = L.join("|"), W = y(null);
  if (!W.current) {
    const n = /* @__PURE__ */ new Map(), c = new se((d) => {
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
      const C = n.springs.get(v) ?? new ae(0, { omega: ce, eps: 0.05 });
      n.springs.set(v, C), C.snap(K - z.get(v) + (C.resting ? 0 : C.x)), C.target = 0;
      const X = G.current.get(v);
      X && !C.resting && (X.style.transform = `translateY(${C.x}px)`);
    }
    n.ticker.kick();
  }, [de, T]), V(() => () => W.current?.ticker.stop(), []);
  const xe = (n, c) => {
    const d = L.length - 1, f = n.key === "ArrowDown" ? Math.min(d, c + 1) : n.key === "ArrowUp" ? Math.max(0, c - 1) : n.key === "Home" ? 0 : n.key === "End" ? d : -1;
    f < 0 || (n.preventDefault(), Q.current.get(L[f])?.focus());
  }, he = t.filter((n) => n.scoring).length, Me = s ?? (he ? `Scoring ${pe(he, "lead")}` : pe(t.length, "lead"));
  return /* @__PURE__ */ o("section", { ref: ie, className: _ ? `${r.root} ${_}` : r.root, "aria-label": a, children: [
    /* @__PURE__ */ o("header", { className: r.head, children: [
      /* @__PURE__ */ o("div", { className: r.headText, children: [
        /* @__PURE__ */ e("h3", { className: r.title, children: a }),
        /* @__PURE__ */ o("p", { className: r.meta, children: [
          i && /* @__PURE__ */ e("span", { className: r.metaMark, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e("span", { className: r.metaText, children: /* @__PURE__ */ e("span", { className: r.swap, children: Me }) })
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: r.headActions, children: [
        /* @__PURE__ */ e(Ce, { label: "Sort leads", options: Un, value: D, onValueChange: j, size: "sm" }),
        m && /* @__PURE__ */ e(Ie, { content: "Rescore", children: /* @__PURE__ */ e($e, { variant: "ghost", size: "sm", "aria-label": "Rescore leads", disabled: x, onClick: Ne, children: /* @__PURE__ */ e(Oe, {}) }) })
      ] })
    ] }),
    t.length === 0 && /* @__PURE__ */ e("p", { className: r.empty, children: p }),
    /* @__PURE__ */ e("ul", { className: r.list, hidden: t.length === 0, children: U.map((n, c) => {
      const d = S.filter((g) => le(n, g) === "done"), f = d.find((g) => g.id === we[n.id]);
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
