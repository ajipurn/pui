import "./combobox.css";
import { jsxs as C, jsx as n, Fragment as Ne } from "react/jsx-runtime";
import { useReducedMotion as Ee, animate as se, AnimatePresence as ae, motion as R } from "motion/react";
import { Search as Me, X as Ce, ChevronDown as Re, Check as Ae } from "lucide-react";
import { forwardRef as $e, useId as Oe, useRef as T, useState as b, useImperativeHandle as Se, useEffect as F, useMemo as B, useLayoutEffect as ce } from "react";
import { m as o } from "./chunks/pui-foundation-BrmobllZ.js";
const Le = "_field_km6zj_3", Pe = "_control_km6zj_5", Ve = "_disabled_km6zj_6", We = "_open_km6zj_8", Be = "_searchIcon_km6zj_10", Fe = "_chevron_km6zj_14", Ue = "_clear_km6zj_16", qe = "_hint_km6zj_19", Ke = "_popover_km6zj_20", Qe = "_autoHeight_km6zj_21", Ge = "_listbox_km6zj_22", Xe = "_option_km6zj_24", Je = "_check_km6zj_28", Ye = "_empty_km6zj_29", Ze = "_custom_km6zj_39", et = "_visuallyHidden_km6zj_41", tt = "_error_km6zj_43", i = {
  field: Le,
  control: Pe,
  disabled: Ve,
  open: We,
  searchIcon: Be,
  chevron: Fe,
  clear: Ue,
  hint: qe,
  popover: Ke,
  autoHeight: Qe,
  listbox: Ge,
  option: Xe,
  check: Je,
  empty: Ye,
  custom: Ze,
  visuallyHidden: et,
  error: tt
}, le = 6, ot = 36, nt = 300;
function rt({
  children: U,
  reduceMotion: D
}) {
  const d = T(null), [A, $] = b("auto");
  return F(() => {
    const v = d.current;
    if (!v) return;
    const y = new ResizeObserver(() => $(v.offsetHeight));
    return y.observe(v), () => y.disconnect();
  }, []), /* @__PURE__ */ n(
    R.div,
    {
      className: i.autoHeight,
      initial: !1,
      animate: { height: A },
      transition: D ? { duration: 0 } : o.spring.smooth,
      children: /* @__PURE__ */ n("div", { ref: d, children: U })
    }
  );
}
const de = $e(
  function({
    label: D,
    options: d,
    value: A,
    defaultValue: $ = "",
    onValueChange: v,
    description: y,
    placeholder: ue = "Search or select…",
    emptyMessage: fe = "No matches found",
    id: he,
    className: pe,
    disabled: H,
    onFocus: me,
    hideLabel: be,
    error: N,
    size: ve = "md",
    renderOption: q,
    onClick: ye,
    onKeyDown: _e,
    ...O
  }, ge) {
    const ke = Oe(), _ = he ?? ke, K = `${_}-listbox`, Q = y ? `${_}-description` : void 0, G = N ? `${_}-error` : void 0, S = (e) => `${_}-option-${e.value}`, L = T(null), I = T(null), E = T(null), l = Ee(), [xe, X] = b($), [s, g] = b(!1), [k, x] = b(""), [u, M] = b(-1), [J, P] = b(0), [f, we] = b(ot), [Y, ze] = b(nt), h = A ?? xe, V = d.find(
      (e) => e.value === h
    );
    Se(
      ge,
      () => I.current
    );
    const Z = T(h);
    F(() => {
      if (Z.current === h) return;
      Z.current = h;
      const e = I.current;
      if (!e || l || h && s) return;
      const t = h ? se(
        e,
        {
          opacity: [0, 1],
          y: ["0.35em", "0em"],
          filter: [`blur(${o.blur.soft}px)`, "blur(0px)"]
        },
        {
          duration: o.duration.standard,
          ease: [...o.ease.enter]
        }
      ) : se(
        e,
        { opacity: [0, 1] },
        {
          duration: o.duration.fast,
          ease: [...o.ease.enter]
        }
      );
      return () => t.complete();
    }, [h, l, s]);
    const ee = B(
      () => d.map(
        (e) => [e.label, ...e.keywords ?? []].join(`
`).toLocaleLowerCase()
      ),
      [d]
    ), m = B(() => {
      const e = k.trim().toLocaleLowerCase();
      return e ? d.filter(
        (t, r) => ee[r].includes(e)
      ) : d;
    }, [d, ee, k]), a = B(
      () => m.reduce((e, t, r) => (t.disabled || e.push(r), e), []),
      [m]
    ), w = m.length, z = Math.max(0, Math.floor(J / f) - le), j = Math.min(
      w,
      Math.ceil((J + Y) / f) + le
    ), te = z > 0 || j < w;
    ce(() => {
      const e = E.current;
      if (!s || !e) return;
      ze(e.clientHeight);
      const t = e.querySelector('[role="option"]');
      t?.offsetHeight && we(t.offsetHeight);
    }), ce(() => {
      const e = E.current;
      if (!s || !e) return;
      const t = k ? -1 : d.findIndex((r) => r.value === h);
      e.scrollTop = t > 0 ? t * f - (e.clientHeight - f) / 2 : 0, P(e.scrollTop);
    }, [s, k, f]);
    const oe = (e) => {
      M(e);
      const t = E.current, r = m[e];
      if (!t || !r) return;
      const c = document.getElementById(S(r)), p = c ? c.offsetTop : e * f, ie = p + (c ? c.offsetHeight : f);
      p < t.scrollTop ? t.scrollTop = p : ie > t.scrollTop + t.clientHeight && (t.scrollTop = ie - t.clientHeight), P(t.scrollTop);
    };
    F(() => {
      const e = (t) => {
        L.current && !L.current.contains(t.target) && (g(!1), x(""));
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, []);
    const ne = (e) => {
      e.disabled || (X(e.value), v?.(e.value), x(""), g(!1), I.current?.focus());
    }, He = (e) => {
      e.preventDefault(), X(""), v?.(""), x(""), g(!0), I.current?.focus();
    }, W = () => {
      H || (g(!0), x(""), M(-1));
    }, Ie = (e) => {
      if (!H) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (e.preventDefault(), !s) {
            W();
            return;
          }
          if (!a.length) return;
          const t = a.indexOf(u), r = k ? -1 : a.indexOf(
            m.findIndex(
              (p) => p.value === h
            )
          ), c = t >= 0 ? e.key === "ArrowDown" ? (t + 1) % a.length : (t - 1 + a.length) % a.length : r >= 0 ? r : e.key === "ArrowDown" ? 0 : a.length - 1;
          oe(a[c]);
          return;
        }
        if ((e.key === "PageDown" || e.key === "PageUp") && s && a.length) {
          e.preventDefault();
          const t = Math.max(1, Math.floor(Y / f) - 1);
          let r;
          if (e.key === "PageDown") {
            const c = u + t;
            r = a.find((p) => p >= c) ?? a[a.length - 1];
          } else {
            const c = u - t;
            r = a[0];
            for (const p of a) {
              if (p > c) break;
              r = p;
            }
          }
          oe(r);
          return;
        }
        if (e.key === "Enter" && s && u >= 0) {
          e.preventDefault();
          const t = m[u];
          t && ne(t);
          return;
        }
        if (e.key === "Escape" && s) {
          e.preventDefault(), g(!1), x("");
          return;
        }
      }
    }, je = s ? k : V?.label ?? "", re = u >= z && u < j ? m[u] : void 0, Te = [O["aria-describedby"], Q, G].filter(Boolean).join(" ") || void 0, De = (e, t) => {
      const r = e.value === h;
      return /* @__PURE__ */ C(
        "div",
        {
          id: S(e),
          className: i.option,
          "data-active": t === u ? "true" : void 0,
          "data-disabled": e.disabled ? "true" : void 0,
          role: "option",
          "aria-selected": r,
          "aria-disabled": e.disabled || void 0,
          "aria-setsize": te ? w : void 0,
          "aria-posinset": te ? t + 1 : void 0,
          onMouseDown: (c) => c.preventDefault(),
          onMouseEnter: () => !e.disabled && M(t),
          onClick: () => ne(e),
          children: [
            q ? /* @__PURE__ */ n("div", { className: i.custom, children: q(e, {
              active: t === u,
              selected: r
            }) }) : /* @__PURE__ */ n("span", { children: e.label }),
            r && /* @__PURE__ */ n(
              Ae,
              {
                className: i.check,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ]
        },
        e.value
      );
    };
    return /* @__PURE__ */ C("div", { ref: L, className: i.field, "data-size": ve, children: [
      /* @__PURE__ */ n(
        "label",
        {
          htmlFor: _,
          className: be ? i.visuallyHidden : void 0,
          children: D
        }
      ),
      /* @__PURE__ */ C(
        "div",
        {
          className: [
            i.control,
            s ? i.open : "",
            H ? i.disabled : "",
            pe ?? ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ n(
              Me,
              {
                className: i.searchIcon,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ n(
              "input",
              {
                ...O,
                ref: I,
                id: _,
                type: "text",
                role: "combobox",
                value: je,
                placeholder: V?.label ?? ue,
                disabled: H,
                "aria-describedby": Te,
                "aria-invalid": N ? !0 : O["aria-invalid"],
                "aria-expanded": s,
                "aria-controls": s ? K : void 0,
                "aria-autocomplete": "list",
                "aria-activedescendant": s && re ? S(re) : void 0,
                onFocus: (e) => {
                  me?.(e), W();
                },
                onClick: (e) => {
                  ye?.(e), W();
                },
                onChange: (e) => {
                  x(e.target.value), g(!0), M(-1);
                },
                onKeyDown: (e) => {
                  _e?.(e), Ie(e);
                }
              }
            ),
            /* @__PURE__ */ n(ae, { initial: !1, children: V && !H && /* @__PURE__ */ n(
              R.button,
              {
                type: "button",
                className: i.clear,
                "aria-label": "Clear selection",
                onMouseDown: (e) => e.preventDefault(),
                onClick: He,
                initial: l ? { opacity: 0 } : {
                  opacity: 0,
                  scale: 0.7,
                  filter: `blur(${o.blur.subtle}px)`
                },
                animate: {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: l ? { duration: o.duration.instant } : {
                    ...o.spring.snappy,
                    opacity: { duration: o.duration.fast }
                  }
                },
                exit: {
                  opacity: 0,
                  ...l ? {} : {
                    scale: 0.7,
                    filter: `blur(${o.blur.subtle}px)`
                  },
                  transition: {
                    duration: o.duration.instant,
                    ease: [...o.ease.standard]
                  }
                },
                whileTap: {
                  scale: l ? 1 : 0.96,
                  transition: {
                    duration: o.duration.instant,
                    ease: [...o.ease.standard]
                  }
                },
                children: /* @__PURE__ */ n(Ce, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
              }
            ) }),
            /* @__PURE__ */ n(
              Re,
              {
                className: i.chevron,
                size: 16,
                strokeWidth: 1.75,
                "aria-hidden": "true"
              }
            )
          ]
        }
      ),
      y && /* @__PURE__ */ n("span", { id: Q, className: i.hint, children: y }),
      N && /* @__PURE__ */ n("span", { id: G, className: i.error, role: "alert", children: N }),
      /* @__PURE__ */ n(ae, { initial: !1, children: s && /* @__PURE__ */ n(
        R.div,
        {
          className: i.popover,
          initial: l ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: l ? { duration: o.duration.instant } : {
              ...o.spring.snappy,
              opacity: {
                duration: o.duration.fast,
                ease: [...o.ease.enter]
              }
            }
          },
          exit: {
            opacity: 0,
            ...l ? {} : { y: -4, scale: 0.98 },
            transition: {
              duration: o.duration.instant,
              ease: [...o.ease.standard]
            }
          },
          role: "presentation",
          children: /* @__PURE__ */ n(rt, { reduceMotion: l, children: /* @__PURE__ */ n(
            "div",
            {
              ref: E,
              id: K,
              className: i.listbox,
              role: "listbox",
              "aria-label": `${D} options`,
              onScroll: (e) => P(e.currentTarget.scrollTop),
              children: w ? /* @__PURE__ */ C(Ne, { children: [
                z > 0 && /* @__PURE__ */ n(
                  "div",
                  {
                    "aria-hidden": "true",
                    style: { height: z * f }
                  }
                ),
                m.slice(z, j).map(
                  (e, t) => De(e, z + t)
                ),
                j < w && /* @__PURE__ */ n(
                  "div",
                  {
                    "aria-hidden": "true",
                    style: { height: (w - j) * f }
                  }
                )
              ] }) : /* @__PURE__ */ n(
                R.div,
                {
                  className: i.empty,
                  role: "status",
                  initial: l ? !1 : {
                    opacity: 0,
                    y: 4,
                    filter: `blur(${o.blur.soft}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  transition: {
                    duration: o.duration.standard,
                    ease: [...o.ease.enter]
                  },
                  children: fe
                }
              )
            }
          ) })
        }
      ) })
    ] });
  }
);
de.displayName = "Combobox";
const dt = de;
export {
  dt as Combobox
};
