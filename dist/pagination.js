import "./pagination.css";
import "./pui-foundation.css";
import { jsx as c, jsxs as y, Fragment as U } from "react/jsx-runtime";
import { useState as V, useRef as L, useLayoutEffect as T, useEffect as W, createElement as C } from "react";
import { motion as R } from "motion/react";
import { m as w } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { u as Z } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconChevronLeft as J, IconChevronRight as Q } from "@tabler/icons-react";
import { Button as q, IconButton as Y } from "./button.js";
import { Select as z } from "./select.js";
import { u as ee } from "./chunks/scroll-strip-BJ5EdCBD.js";
/* empty css                               */
import { c as N } from "./chunks/control.module-Dnxrmv0v.js";
const re = "_nav_1crn9_1", te = "_meta_1crn9_1", ae = "_pager_1crn9_1", ne = "_numbers_1crn9_1", oe = "_range_1crn9_14", ie = "_sizer_1crn9_23", ce = "_size_1crn9_23", se = "_gap_1crn9_48", pe = "_page_1crn9_1", le = "_field_1crn9_50", ue = "_marker_1crn9_68", n = {
  nav: re,
  meta: te,
  pager: ae,
  numbers: ne,
  range: oe,
  sizer: ie,
  size: ce,
  gap: se,
  page: pe,
  field: le,
  marker: ue
}, me = R.create(q), fe = [10, 25, 50, 100];
function de(o, a) {
  const s = a <= 7 ? Array.from({ length: a }, (p, f) => f + 1) : o <= 4 ? [1, 2, 3, 4, 5, a] : o >= a - 3 ? [1, a - 4, a - 3, a - 2, a - 1, a] : [1, o - 1, o, o + 1, a];
  return s.flatMap((p, f) => f > 0 && p - s[f - 1] > 1 ? [{ gap: s[f - 1] === 1 ? "start" : "end" }, { page: p }] : [{ page: p }]);
}
const E = (o) => o.toLocaleString("en-US");
function we({
  page: o,
  pageCount: a,
  onPageChange: s,
  total: p,
  label: f = "Pagination",
  size: g = "sm",
  disabled: h,
  className: A,
  messages: l,
  pageSize: u,
  pageSizes: G = fe,
  onPageSizeChange: b
}) {
  const B = Z(), d = Number.isFinite(a) ? Math.max(0, Math.floor(a)) : 0, _ = ee(d > 0), i = Number.isFinite(o) ? Math.max(1, Math.min(d, Math.floor(o))) : 1, M = (e) => Math.max(1, Math.min(d, e)), [O, x] = V(), $ = L(void 0);
  T(() => {
    const e = $.current;
    $.current = void 0, e && _.current?.querySelector(e === "page" ? "[aria-current]" : `[data-gap="${e}"]`)?.focus();
  });
  const F = L(null), j = (e) => {
    const r = F.current, t = _.current?.querySelector("[aria-current]");
    if (!r || !t) return;
    const v = r.getBoundingClientRect();
    r.getAnimations().forEach((X) => X.cancel()), Object.assign(r.style, {
      width: t.offsetWidth + "px",
      height: t.offsetHeight + "px",
      translate: `${t.offsetLeft}px ${t.offsetTop}px`
    });
    const k = r.getBoundingClientRect();
    !e || B || !v.width || !r.animate || v.left === k.left && v.width === k.width || r.animate([
      { transform: `translateX(${v.left - k.left}px) scaleX(${v.width / k.width})` },
      { transform: "none" }
    ], { duration: 1e3 * w.spring.morph.visualDuration, easing: `cubic-bezier(${w.ease.enter})` });
  };
  T(() => j(!0)), W(() => {
    const e = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => j(!1));
    return _.current && e?.observe(_.current), () => e?.disconnect();
  }, [d > 0]);
  const S = (e, r, t) => /* @__PURE__ */ c(
    Y,
    {
      variant: "ghost",
      size: g,
      "aria-label": r,
      disabled: h || M(i + e) === i,
      onClick: () => s(M(i + e)),
      children: /* @__PURE__ */ c(t, { size: "var(--_pui-icon)", "aria-hidden": "true" })
    }
  );
  function P(e, r) {
    if (e.key !== "Enter" && e.key !== "Escape") return;
    e.preventDefault(), e.stopPropagation();
    const t = e.key === "Enter" ? Number.parseInt(e.currentTarget.value, 10) : NaN;
    $.current = Number.isFinite(t) ? "page" : r, x(void 0), Number.isFinite(t) && M(t) !== i && s(M(t));
  }
  const H = (e) => {
    if (!u || !b || e === u) return;
    const r = (i - 1) * u;
    b(e), s(Math.floor(r / e) + 1);
  }, K = l?.perPage ?? ((e) => e + " per page"), D = l?.range ?? ((e, r, t) => `${E(e)}–${E(r)} of ${E(t)}`), m = p !== void 0 && Number.isFinite(p) ? Math.max(0, Math.floor(p)) : void 0, I = { layout: B ? !1 : "position", transition: w.spring.morph };
  return /* @__PURE__ */ c("nav", { className: [n.nav, A].filter(Boolean).join(" "), "aria-label": f, "data-slot": "pagination", children: d > 0 && /* @__PURE__ */ y(U, { children: [
    u !== void 0 && (m !== void 0 || b) && /* @__PURE__ */ y("div", { className: n.meta, children: [
      m !== void 0 && // The widest range reserves the width, so the pager beside it never shifts between pages.
      /* @__PURE__ */ y("span", { className: n.range, children: [
        /* @__PURE__ */ c("span", { "aria-hidden": !0, className: n.sizer, children: D(m, m, m) }),
        /* @__PURE__ */ c("span", { "aria-live": "polite", children: D(Math.min(m, (i - 1) * u + 1), Math.min(m, i * u), m) })
      ] }),
      b && /* @__PURE__ */ c(
        z,
        {
          variant: "quiet",
          size: g,
          label: l?.pageSize ?? "Rows per page",
          hideLabel: !0,
          disabled: h,
          rootClassName: n.size,
          value: String(u),
          onValueChange: (e) => H(Number(e)),
          options: [.../* @__PURE__ */ new Set([...G, u])].sort((e, r) => e - r).map((e) => ({ value: String(e), label: K(e) }))
        }
      )
    ] }),
    /* @__PURE__ */ y("div", { className: n.pager, children: [
      S(-1, l?.previous ?? "Previous page", J),
      /* @__PURE__ */ y(R.div, { layoutScroll: !0, className: n.numbers, ref: _, children: [
        /* @__PURE__ */ c("span", { ref: F, "aria-hidden": !0, className: `${n.marker} ${N[g]}` }),
        de(i, d).map((e, r) => "gap" in e ? /* @__PURE__ */ C(R.span, { ...I, layoutDependency: r, key: e.gap, className: n.gap }, O === e.gap ? /* @__PURE__ */ c(
          "input",
          {
            autoFocus: !0,
            type: "text",
            inputMode: "numeric",
            enterKeyHint: "go",
            autoComplete: "off",
            "aria-label": l?.goTo ?? "Go to page",
            disabled: h,
            className: [N.control, N.input, N.focus, N[g], n.field].join(" "),
            style: { width: `calc(${String(d).length + 1}ch + 2 * var(--_pui-inset))` },
            onKeyDown: (t) => P(t, e.gap),
            onBlur: () => x(void 0)
          }
        ) : /* @__PURE__ */ c(
          q,
          {
            variant: "ghost",
            size: g,
            className: n.page,
            "data-gap": e.gap,
            disabled: h,
            "aria-label": l?.goTo ?? "Go to page",
            onClick: () => x(e.gap),
            children: "…"
          }
        )) : /* @__PURE__ */ C(
          me,
          {
            ...I,
            layoutDependency: r,
            variant: "ghost",
            size: g,
            key: e.page,
            "aria-current": e.page === i ? "page" : void 0,
            className: n.page,
            disabled: h,
            "aria-label": l?.page?.(e.page) ?? "Page " + e.page,
            onClick: () => {
              e.page !== i && s(e.page);
            }
          },
          e.page
        ))
      ] }),
      S(1, l?.next ?? "Next page", Q)
    ] })
  ] }) });
}
export {
  we as Pagination
};
