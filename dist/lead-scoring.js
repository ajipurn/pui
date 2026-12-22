import "./lead-scoring.css";
import "./pui-foundation.css";
import { jsx as r, jsxs as l, Fragment as Se } from "react/jsx-runtime";
import { useRef as w, useLayoutEffect as O, useState as L, useId as xe, useMemo as de, useEffect as ee } from "react";
import { Button as Ie, IconButton as Te } from "./button.js";
import { S as te, T as re } from "./chunks/spring-COn8k6aB.js";
import { u as $e } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { SegmentedControl as Ce } from "./segmented-control.js";
import { Tooltip as Me } from "./tooltip.js";
import { IconRotate as Ae, IconChevronDown as Re, IconKey as Ee, IconStar as Le, IconFileText as Oe, IconCode as De, IconCalendarCheck as Fe, IconMail as Ve, IconBriefcase as je, IconUsers as ze, IconEye as Be, IconCheck as Ge, IconAlertCircle as Ke } from "@tabler/icons-react";
import { T as Ue } from "./chunks/text-shimmer-2YCom34d.js";
import { ToggleGroup as He, ToggleGroupItem as Pe } from "./toggle-group.js";
const qe = () => /* @__PURE__ */ r(Ae, { size: 16, "aria-hidden": "true" }), Xe = ({ className: n }) => /* @__PURE__ */ r(Re, { size: 16, className: n, "aria-hidden": "true" }), ue = () => /* @__PURE__ */ r(Ge, { size: 14, "aria-hidden": "true" }), Ye = () => /* @__PURE__ */ r(Ke, { size: 14, "aria-hidden": "true" }), We = {
  pricing: Be,
  team: ze,
  hiring: je,
  email: Ve,
  demo: Fe,
  stack: De,
  docs: Oe,
  repo: Le,
  security: Ee
}, Je = ({ kind: n }) => {
  const s = We[n];
  return /* @__PURE__ */ r(s, { size: 14, "aria-hidden": "true" });
};
function Qe(n) {
  return n.score !== void 0 ? Math.round(Math.min(100, Math.max(0, n.score))) : n.breakdown?.length ? Math.round(n.breakdown.reduce((s, o) => s + o.value * o.weight, 0)) : 0;
}
const se = (n) => n >= 80 ? "strong" : n >= 60 ? "good" : "low", Ze = { strong: "strong fit", good: "possible fit", low: "weak fit" }, oe = 17.5, en = (n) => n >= 1 ? 1 : 1 - 2 ** (-10 * n), nn = "_root_ai4l3_1", tn = "_head_ai4l3_32", rn = "_headText_ai4l3_42", sn = "_title_ai4l3_48", on = "_meta_ai4l3_55", an = "_metaMark_ai4l3_66", cn = "_metaText_ai4l3_71", ln = "_swap_ai4l3_78", dn = "_headActions_ai4l3_87", un = "_empty_ai4l3_96", mn = "_list_ai4l3_104", gn = "_item_ai4l3_113", pn = "_row_ai4l3_122", hn = "_chevron_ai4l3_148", _n = "_mark_ai4l3_162", fn = "_monogram_ai4l3_175", wn = "_text_ai4l3_188", yn = "_line_ai4l3_194", bn = "_name_ai4l3_201", Nn = "_role_ai4l3_209", kn = "_when_ai4l3_218", vn = "_synced_ai4l3_227", Sn = "_syncedLogo_ai4l3_235", xn = "_reason_ai4l3_248", In = "_ring_ai4l3_256", Tn = "_ringSvg_ai4l3_266", $n = "_ringTrack_ai4l3_281", Cn = "_ringArc_ai4l3_285", Mn = "_ringValue_ai4l3_302", An = "_ringSpin_ai4l3_306", Rn = "_ringSpinner_ai4l3_323", En = "_panel_ai4l3_357", Ln = "_panelInner_ai4l3_374", On = "_signals_ai4l3_381", Dn = "_chip_ai4l3_390", Fn = "_factors_ai4l3_408", Vn = "_factor_ai4l3_408", jn = "_factorLabel_ai4l3_423", zn = "_bar_ai4l3_430", Bn = "_barFill_ai4l3_438", Gn = "_factorValue_ai4l3_446", Kn = "_footer_ai4l3_451", Un = "_status_ai4l3_460", Hn = "_statusDone_ai4l3_468", Pn = "_statusError_ai4l3_469", qn = "_actions_ai4l3_489", Xn = "_srOnly_ai4l3_496", Yn = "_jobTitle_ai4l3_509", t = {
  root: nn,
  head: tn,
  headText: rn,
  title: sn,
  meta: on,
  metaMark: an,
  metaText: cn,
  swap: ln,
  headActions: dn,
  empty: un,
  list: mn,
  item: gn,
  row: pn,
  chevron: hn,
  mark: _n,
  monogram: fn,
  text: wn,
  line: yn,
  name: bn,
  role: Nn,
  when: kn,
  synced: vn,
  syncedLogo: Sn,
  reason: xn,
  ring: In,
  ringSvg: Tn,
  ringTrack: $n,
  ringArc: Cn,
  ringValue: Mn,
  ringSpin: An,
  ringSpinner: Rn,
  panel: En,
  panelInner: Ln,
  signals: On,
  chip: Dn,
  factors: Fn,
  factor: Vn,
  factorLabel: jn,
  bar: zn,
  barFill: Bn,
  factorValue: Gn,
  footer: Kn,
  status: Un,
  statusDone: Hn,
  statusError: Pn,
  actions: qn,
  srOnly: Xn,
  jobTitle: Yn
}, Wn = 640;
function Jn({ value: n, band: s, scoring: o, reduced: i }) {
  const c = w(null), N = w(null), u = w(o ? 0 : n), m = w(0);
  O(() => {
    const k = (_) => {
      u.current = _, c.current?.setAttribute("stroke-dasharray", `${+(_ / 100).toFixed(4)} 1`), N.current && (N.current.textContent = String(Math.round(_)));
    };
    cancelAnimationFrame(m.current);
    const I = o ? 0 : n, v = u.current;
    if (o || i || v === I) {
      k(I);
      return;
    }
    k(v);
    const g = Number(document.timeline?.currentTime ?? performance.now()), p = (_) => {
      const C = Math.min(1, (_ - g) / Wn);
      k(v + (I - v) * en(C)), C < 1 && (m.current = requestAnimationFrame(p));
    };
    return m.current = requestAnimationFrame(p), () => cancelAnimationFrame(m.current);
  }, [n, o, i]);
  const y = o ? 0 : n;
  return /* @__PURE__ */ l("span", { className: t.ring, "data-band": s, "data-scoring": o || void 0, "aria-hidden": "true", children: [
    /* @__PURE__ */ l("svg", { viewBox: "0 0 36 36", className: t.ringSvg, children: [
      /* @__PURE__ */ r("circle", { cx: "18", cy: "18", r: "15", className: t.ringTrack }),
      /* @__PURE__ */ r("circle", { cx: "18", cy: "18", r: "15", className: t.ringArc, pathLength: 1, strokeDashoffset: 0, strokeDasharray: `${y / 100} 1` }),
      /* @__PURE__ */ r("g", { className: t.ringSpin, children: /* @__PURE__ */ r("circle", { cx: "18", cy: "18", r: "15", className: t.ringSpinner }) })
    ] }),
    /* @__PURE__ */ r("span", { ref: N, className: t.ringValue, children: Math.round(y) })
  ] });
}
const Qn = 30, ne = (...n) => n.filter(Boolean).join(" ");
function Zn(n, s) {
  const o = `${n.name}, ${n.title} at ${n.company}`;
  return n.scoring ? `${o}, scoring` : `${o}, score ${s}, ${Ze[se(s)]}. ${n.reason}`;
}
function et({ factors: n, score: s, scoring: o, reduced: i }) {
  const c = w([]), N = w(null);
  return O(() => {
    const u = n.map((g) => o ? 0 : g.value / 100), m = (g, p) => {
      const _ = c.current[g];
      _ && (_.style.transform = `scaleX(${+p.toFixed(6)})`);
    };
    if (!N.current) {
      const g = n.map(() => new te(0, { omega: oe, eps: 5e-4 })), p = [], _ = new re((C) => {
        const T = performance.now();
        let $ = !1;
        return g.forEach((S, x) => {
          T >= p[x] && S.step(C), m(x, S.x), (!S.resting || T < p[x]) && ($ = !0);
        }), $;
      });
      N.current = { springs: g, starts: p, ticker: _ };
    }
    const { springs: y, starts: k, ticker: I } = N.current, v = performance.now();
    y.forEach((g, p) => {
      g.target = u[p] ?? 0, k[p] = v + Qn * (p + 1), i && g.snap(), m(p, g.x);
    }), i ? I.stop() : I.kick();
  }, [n, o, i]), O(() => () => N.current?.ticker.stop(), []), /* @__PURE__ */ r("ul", { className: t.factors, "aria-label": `Score breakdown, ${s} of 100`, children: n.map((u, m) => /* @__PURE__ */ l("li", { className: t.factor, children: [
    /* @__PURE__ */ r("span", { className: t.factorLabel, children: u.label }),
    /* @__PURE__ */ r("span", { className: t.bar, "aria-hidden": "true", children: /* @__PURE__ */ r(
      "span",
      {
        ref: (y) => {
          c.current[m] = y;
        },
        className: t.barFill,
        "data-band": se(u.value),
        style: { transform: "scaleX(0)" }
      }
    ) }),
    /* @__PURE__ */ r("span", { className: t.factorValue, children: o ? "" : u.value })
  ] }, u.id)) });
}
function nt({ crms: n, value: s, onChange: o }) {
  return /* @__PURE__ */ r(He, { label: "Destination", size: "sm", value: s.id, onValueChange: (i) => o(n.find((c) => c.id === i) ?? s), children: n.map((i) => /* @__PURE__ */ r(Pe, { value: i.id, label: i.name, children: i.logo ?? i.name.charAt(0) }, i.id)) });
}
function tt({ lead: n, crms: s, crm: o, onCrmChange: i, push: c, onPush: N }) {
  const u = o.name, m = c === "done" ? /* @__PURE__ */ l("span", { className: ne(t.swap, t.statusDone), children: [
    /* @__PURE__ */ r(ue, {}),
    "Contact and deal created in ",
    u
  ] }, `done-${o.id}`) : c === "error" ? /* @__PURE__ */ l("span", { className: ne(t.swap, t.statusError), children: [
    /* @__PURE__ */ r(Ye, {}),
    "Couldn’t push to ",
    u
  ] }, `error-${o.id}`) : /* @__PURE__ */ r("span", { className: t.swap, children: c === "pushing" ? `Creating contact and deal in ${u}` : "Creates a contact and an open deal" }, c === "pushing" ? `pushing-${o.id}` : "idle"), y = c === "done" ? /* @__PURE__ */ l(Se, { children: [
    /* @__PURE__ */ r(ue, {}),
    "In ",
    u
  ] }) : c === "pushing" ? "Pushing" : c === "error" ? "Retry" : `Push to ${u}`, k = c === "done" || c === "pushing";
  return /* @__PURE__ */ l("div", { className: t.footer, children: [
    /* @__PURE__ */ r("p", { className: t.status, children: m }),
    /* @__PURE__ */ l("div", { className: t.actions, children: [
      s.length > 1 && /* @__PURE__ */ r(nt, { crms: s, value: o, onChange: i }),
      /* @__PURE__ */ r(
        Ie,
        {
          variant: c === "done" ? "secondary" : "primary",
          size: "sm",
          loading: c === "pushing",
          disabled: n.scoring,
          "aria-disabled": k || void 0,
          onClick: () => {
            k || N();
          },
          children: y
        }
      )
    ] })
  ] });
}
function rt(n) {
  const { lead: s, score: o, open: i, panelId: c, onToggle: N, onRowKeyDown: u, syncedTo: m, reduced: y, itemRef: k, rowRef: I } = n, v = se(o), [g, p] = L(i);
  i && !g && p(!0);
  const _ = w(null), C = w(null), T = w(null), $ = w(null);
  return O(() => {
    const S = $.current !== null && $.current !== i;
    $.current = i;
    const x = _.current;
    if (!x || !C.current) return;
    if (!T.current) {
      const E = new te(0, { omega: oe, eps: 0.05 }), X = new re((H) => {
        E.step(H);
        const F = _.current;
        return E.resting ? (E.target === 0 ? p(!1) : F && (F.style.height = "auto"), !1) : (F && (F.style.height = `${E.x}px`), !0);
      });
      T.current = { spring: E, ticker: X };
    }
    const { spring: R, ticker: D } = T.current, j = i ? C.current.offsetHeight : 0, U = () => {
      R.snap(j), D.stop(), j === 0 ? p(!1) : x.style.height = "auto";
    };
    if (!S || y) {
      U();
      return;
    }
    R.resting && R.snap(i ? 0 : x.getBoundingClientRect().height), R.target = j, x.style.height = `${R.x}px`, D.kick();
  }, [i, y]), O(() => () => T.current?.ticker.stop(), []), /* @__PURE__ */ l("li", { ref: k, className: t.item, "data-expanded": i || void 0, children: [
    /* @__PURE__ */ l(
      "button",
      {
        ref: I,
        type: "button",
        className: t.row,
        "data-row": "",
        "aria-expanded": i,
        "aria-controls": c,
        "aria-label": Zn(s, o),
        onClick: N,
        onKeyDown: u,
        children: [
          /* @__PURE__ */ r("span", { className: t.mark, children: s.mark ?? /* @__PURE__ */ r("span", { className: t.monogram, children: s.company.trim().charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ l("span", { className: t.text, children: [
            /* @__PURE__ */ l("span", { className: t.line, children: [
              /* @__PURE__ */ r("span", { className: t.name, children: s.name }),
              /* @__PURE__ */ l("span", { className: t.role, children: [
                /* @__PURE__ */ l("span", { className: t.jobTitle, children: [
                  s.title,
                  ", "
                ] }),
                s.company
              ] }),
              /* @__PURE__ */ r("span", { className: t.when, children: m ? /* @__PURE__ */ l("span", { className: ne(t.swap, t.synced), children: [
                m.logo && /* @__PURE__ */ r("span", { className: t.syncedLogo, children: m.logo }),
                "Synced"
              ] }, "synced") : /* @__PURE__ */ r("span", { className: t.swap, children: s.received }, "received") })
            ] }),
            /* @__PURE__ */ r("span", { className: t.reason, children: /* @__PURE__ */ r("span", { className: t.swap, children: s.scoring ? /* @__PURE__ */ r(Ue, { display: "inline", pause: 0, delay: 150, reducedTone: "muted", children: "Scoring fit and intent" }) : s.reason }, s.scoring ? "scoring" : "reason") })
          ] }),
          /* @__PURE__ */ r(Jn, { value: o, band: v, scoring: !!s.scoring, reduced: y }),
          /* @__PURE__ */ r(Xe, { className: t.chevron })
        ]
      }
    ),
    g && /* @__PURE__ */ r("div", { ref: _, id: c, role: "region", "aria-label": `${s.name} score details`, className: t.panel, "data-open": i || void 0, children: /* @__PURE__ */ l("div", { ref: C, className: t.panelInner, children: [
      !!s.signals?.length && /* @__PURE__ */ r("ul", { className: t.signals, "aria-label": "Signals", children: s.signals.map((S, x) => /* @__PURE__ */ l("li", { className: t.chip, children: [
        /* @__PURE__ */ r(Je, { kind: S.kind }),
        S.label
      ] }, x)) }),
      !!s.breakdown?.length && /* @__PURE__ */ r(et, { factors: s.breakdown, score: o, scoring: !!s.scoring, reduced: y }),
      n.crm && /* @__PURE__ */ r(tt, { ...n, crm: n.crm })
    ] }) })
  ] });
}
const st = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" }
], me = (n, s) => `${n} ${s}${n === 1 ? "" : "s"}`;
function _t({
  leads: n,
  title: s = "Inbound leads",
  description: o,
  icon: i,
  sort: c,
  defaultSort: N = "score",
  onSortChange: u,
  expandedId: m,
  defaultExpandedId: y = null,
  onExpandedIdChange: k,
  crms: I = [],
  onPush: v,
  onRescore: g,
  empty: p = "No leads yet",
  className: _
}) {
  const C = xe(), T = $e(), $ = de(() => new Map(n.map((e) => [e.id, Qe(e)])), [n]), S = n.some((e) => e.scoring), [x, R] = L(N), D = c ?? x, j = (e) => {
    c === void 0 && R(e), u?.(e);
  }, U = de(
    () => D === "newest" ? n : [...n].sort((e, a) => $.get(a.id) - $.get(e.id)),
    [n, $, D]
  ), [E, X] = L(y), H = m === void 0 ? E : m, F = (e) => {
    const a = H === e ? null : e;
    m === void 0 && X(a), k?.(a);
  }, Y = v ? I : [], [ge, pe] = L(void 0), z = Y.find((e) => e.id === ge) ?? Y[0], [he, _e] = L({}), [fe, we] = L({}), [ye, B] = L(""), ae = w(null), G = w(/* @__PURE__ */ new Map()), W = w(/* @__PURE__ */ new Map()), J = w(/* @__PURE__ */ new Set());
  ee(() => () => J.current.forEach((e) => e.abort()), []);
  const ie = (e, a) => he[e.id]?.[a.id] ?? (e.pushedTo?.includes(a.id) ? "done" : void 0), Q = (e, a, d) => _e((f) => ({ ...f, [e]: { ...f[e], [a.id]: d } })), be = (e, a) => {
    if (!v) return;
    Q(e.id, a, "pushing"), B(`Pushing ${e.name} to ${a.name}`);
    const d = new AbortController();
    J.current.add(d);
    const f = () => J.current.delete(d);
    v(e, a, d.signal).then(
      () => {
        f(), !d.signal.aborted && (Q(e.id, a, "done"), we((h) => ({ ...h, [e.id]: a.id })), B(`${e.name} added to ${a.name} with an open deal.`));
      },
      () => {
        f(), !d.signal.aborted && (Q(e.id, a, "error"), B(`Couldn't push ${e.name} to ${a.name}. Retry from the row.`));
      }
    );
  }, Z = w(!1);
  ee(() => {
    !Z.current || S || (Z.current = !1, B("Leads rescored."));
  }, [S]);
  const Ne = () => {
    g && (B("Rescoring leads"), Z.current = !0, g());
  };
  ee(() => {
    const e = ae.current;
    if (!e) return;
    const a = new IntersectionObserver(([d]) => e.toggleAttribute("data-offscreen", !d?.isIntersecting));
    return a.observe(e), () => a.disconnect();
  }, []);
  const A = U.map((e) => e.id), ce = A.join("|"), P = w(null);
  if (!P.current) {
    const e = /* @__PURE__ */ new Map(), a = new re((d) => {
      let f = !1;
      for (const [h, V] of e) {
        V.step(d);
        const b = G.current.get(h);
        b && (b.style.transform = V.resting ? "" : `translateY(${V.x}px)`), V.resting || (f = !0);
      }
      return f;
    });
    P.current = { prev: A, springs: e, ticker: a };
  }
  O(() => {
    const e = P.current, a = e.prev;
    if (e.prev = A, a.join("|") === ce || T) return;
    const d = new Map(A.map((b) => [b, G.current.get(b)?.offsetHeight ?? 0])), f = (b) => {
      let K = 0;
      return new Map(b.map((M) => {
        const q = K;
        return K += d.get(M) ?? 0, [M, q];
      }));
    }, h = f(a.filter((b) => d.has(b))), V = f(A);
    for (const b of A) {
      const K = h.get(b);
      if (K === void 0) continue;
      const M = e.springs.get(b) ?? new te(0, { omega: oe, eps: 0.05 });
      e.springs.set(b, M), M.snap(K - V.get(b) + (M.resting ? 0 : M.x)), M.target = 0;
      const q = G.current.get(b);
      q && !M.resting && (q.style.transform = `translateY(${M.x}px)`);
    }
    e.ticker.kick();
  }, [ce, T]), O(() => () => P.current?.ticker.stop(), []);
  const ke = (e, a) => {
    const d = A.length - 1, f = e.key === "ArrowDown" ? Math.min(d, a + 1) : e.key === "ArrowUp" ? Math.max(0, a - 1) : e.key === "Home" ? 0 : e.key === "End" ? d : -1;
    f < 0 || (e.preventDefault(), W.current.get(A[f])?.focus());
  }, le = n.filter((e) => e.scoring).length, ve = o ?? (le ? `Scoring ${me(le, "lead")}` : me(n.length, "lead"));
  return /* @__PURE__ */ l("section", { ref: ae, className: _ ? `${t.root} ${_}` : t.root, "aria-label": s, children: [
    /* @__PURE__ */ l("header", { className: t.head, children: [
      /* @__PURE__ */ l("div", { className: t.headText, children: [
        /* @__PURE__ */ r("h3", { className: t.title, children: s }),
        /* @__PURE__ */ l("p", { className: t.meta, children: [
          i && /* @__PURE__ */ r("span", { className: t.metaMark, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ r("span", { className: t.metaText, children: /* @__PURE__ */ r("span", { className: t.swap, children: ve }) })
        ] })
      ] }),
      /* @__PURE__ */ l("div", { className: t.headActions, children: [
        /* @__PURE__ */ r(Ce, { label: "Sort leads", options: st, value: D, onValueChange: j, size: "sm" }),
        g && /* @__PURE__ */ r(Me, { content: "Rescore", children: /* @__PURE__ */ r(Te, { variant: "ghost", size: "sm", "aria-label": "Rescore leads", disabled: S, onClick: Ne, children: /* @__PURE__ */ r(qe, {}) }) })
      ] })
    ] }),
    n.length === 0 && /* @__PURE__ */ r("p", { className: t.empty, children: p }),
    /* @__PURE__ */ r("ul", { className: t.list, hidden: n.length === 0, children: U.map((e, a) => {
      const d = I.filter((h) => ie(e, h) === "done"), f = d.find((h) => h.id === fe[e.id]);
      return /* @__PURE__ */ r(
        rt,
        {
          lead: e,
          score: $.get(e.id),
          open: H === e.id,
          panelId: `${C}-${e.id}`,
          onToggle: () => F(e.id),
          onRowKeyDown: (h) => ke(h, a),
          crms: Y,
          crm: z,
          onCrmChange: (h) => pe(h.id),
          push: z && ie(e, z),
          syncedTo: f ?? d[0] ?? null,
          onPush: () => z && be(e, z),
          reduced: T,
          itemRef: (h) => {
            h ? G.current.set(e.id, h) : G.current.delete(e.id);
          },
          rowRef: (h) => {
            h ? W.current.set(e.id, h) : W.current.delete(e.id);
          }
        },
        e.id
      );
    }) }),
    /* @__PURE__ */ r("p", { className: t.srOnly, "aria-live": "polite", children: ye })
  ] });
}
export {
  _t as LeadScoring,
  Qe as leadScore
};
