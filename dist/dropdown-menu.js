import "./dropdown-menu.css";
import "./pui-foundation.css";
import { jsxs as m, jsx as e, Fragment as z } from "react/jsx-runtime";
import { useId as M, useRef as v, useState as k, useEffect as E, useLayoutEffect as B, Fragment as C } from "react";
import * as h from "@radix-ui/react-dropdown-menu";
import { useReducedMotion as y, motion as S, AnimatePresence as O } from "motion/react";
import { ChevronDown as D, Check as H, ChevronRight as W } from "lucide-react";
/* empty css                               */
import { m as f } from "./chunks/motion-tokens-CDoU2NWO.js";
const j = "_trigger_rlb2d_2", A = "_item_rlb2d_7", G = "_triggerIcon_rlb2d_8", U = "_label_rlb2d_9", V = "_labelMeasure_rlb2d_10", q = "_labelText_rlb2d_11", K = "_chevron_rlb2d_12", J = "_menu_rlb2d_17", Q = "_highlight_rlb2d_27", X = "_icon_rlb2d_30", Y = "_current_rlb2d_32", Z = "_separator_rlb2d_33", ee = "_destructive_rlb2d_34", te = "_indicator_rlb2d_50", re = "_accessory_rlb2d_52", ne = "_subChevron_rlb2d_53", ie = "_groupLabel_rlb2d_58", ae = "_text_rlb2d_59", oe = "_textLabel_rlb2d_60", ce = "_description_rlb2d_61", o = {
  trigger: j,
  item: A,
  triggerIcon: G,
  label: U,
  labelMeasure: V,
  labelText: q,
  chevron: K,
  menu: J,
  highlight: Q,
  icon: X,
  current: Y,
  separator: Z,
  destructive: ee,
  indicator: te,
  accessory: re,
  subChevron: ne,
  groupLabel: ie,
  text: ae,
  textLabel: oe,
  description: ce
};
function se({ text: t }) {
  const n = y(), i = v(null), a = v(null), [l, r] = k({ width: "auto", animate: !1 });
  return B(() => {
    const c = i.current;
    if (!c) return;
    const u = new ResizeObserver(([b]) => {
      if (!b) return;
      const d = c.textContent, s = a.current !== null && a.current !== d;
      a.current = d, r({
        width: Math.ceil(
          b.borderBoxSize?.[0]?.inlineSize ?? c.offsetWidth
        ),
        animate: s
      });
    });
    return u.observe(c), () => u.disconnect();
  }, []), /* @__PURE__ */ m(
    S.span,
    {
      className: o.label,
      initial: !1,
      animate: { width: l.width },
      transition: l.animate && !n ? f.spring.morph : { duration: 0 },
      children: [
        /* @__PURE__ */ e("span", { ref: i, className: o.labelMeasure, "aria-hidden": "true", children: t }),
        /* @__PURE__ */ e(O, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ e(
          S.span,
          {
            className: o.labelText,
            initial: n ? !1 : {
              opacity: 0,
              y: "0.3em",
              filter: `blur(${f.blur.soft}px)`
            },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: n ? { opacity: 0, transition: { duration: 0 } } : {
              opacity: 0,
              y: "-0.3em",
              filter: `blur(${f.blur.subtle}px)`,
              transition: {
                duration: f.duration.fast,
                ease: [...f.ease.standard]
              }
            },
            transition: {
              duration: f.duration.standard,
              ease: [...f.ease.enter]
            },
            children: t
          },
          t
        ) })
      ]
    }
  );
}
function $(t) {
  const [n, i] = k(null), a = v(0);
  E(() => () => window.clearTimeout(a.current), []);
  function l(c) {
    if (c.target instanceof Node && !c.currentTarget.contains(c.target))
      return;
    const u = c.target instanceof HTMLElement ? c.target.closest('[role^="menuitem"]') : null;
    if (window.clearTimeout(a.current), !u) {
      a.current = window.setTimeout(
        () => i(null),
        t.current ? 70 : 0
      );
      return;
    }
    const b = {
      top: u.offsetTop,
      height: u.offsetHeight,
      danger: u.dataset.tone === "danger"
    }, d = t.current;
    i((s) => ({ ...b, glide: d && s !== null }));
  }
  function r() {
    window.clearTimeout(a.current), i(null);
  }
  return { highlight: n, onFocus: l, reset: r };
}
function F({
  highlight: t,
  reduced: n
}) {
  return /* @__PURE__ */ e(
    S.span,
    {
      className: o.highlight,
      "data-tone": t?.danger ? "danger" : void 0,
      "aria-hidden": "true",
      initial: !1,
      animate: t ? { y: t.top, height: t.height, opacity: 1 } : { opacity: 0 },
      transition: {
        default: t?.glide && !n ? f.spring.morph : { duration: 0 },
        opacity: {
          duration: n ? 0 : f.duration.instant
        }
      }
    }
  );
}
const L = /* @__PURE__ */ e(
  H,
  {
    className: o.current,
    size: 16,
    strokeWidth: 1.75,
    "aria-hidden": "true"
  }
);
function w({
  id: t,
  icon: n,
  label: i,
  description: a,
  accessory: l,
  end: r
}) {
  return /* @__PURE__ */ m(z, { children: [
    n && /* @__PURE__ */ e("span", { className: o.icon, "aria-hidden": "true", children: n }),
    a != null ? /* @__PURE__ */ m("span", { className: o.text, children: [
      /* @__PURE__ */ e("span", { id: `${t}-label`, className: o.textLabel, children: i }),
      /* @__PURE__ */ e("span", { id: `${t}-description`, className: o.description, children: a })
    ] }) : i,
    l != null && /* @__PURE__ */ e("span", { className: o.accessory, children: l }),
    r
  ] });
}
function x(t, n, i) {
  const a = i.description != null;
  return {
    className: o.item,
    style: { "--i": n },
    disabled: i.disabled,
    textValue: i.label,
    "data-described": a || void 0,
    "aria-labelledby": a ? `${t}-label` : void 0,
    "aria-describedby": a ? `${t}-description` : void 0
  };
}
function P({
  entries: t,
  context: n,
  prefix: i
}) {
  let a = 0;
  const l = () => a++;
  return t.map((r, c) => {
    const u = `${i}-${c}`, b = r.separatorBefore && /* @__PURE__ */ e(h.Separator, { className: o.separator });
    if (r.type === "label")
      return /* @__PURE__ */ m(C, { children: [
        b,
        /* @__PURE__ */ e(
          h.Label,
          {
            className: o.groupLabel,
            "data-described": r.description != null || void 0,
            children: /* @__PURE__ */ e(
              w,
              {
                id: u,
                icon: r.icon,
                label: r.label,
                description: r.description
              }
            )
          }
        )
      ] }, c);
    if (r.type === "checkbox")
      return /* @__PURE__ */ m(C, { children: [
        b,
        /* @__PURE__ */ e(
          h.CheckboxItem,
          {
            ...x(u, l(), r),
            checked: r.checked,
            onCheckedChange: r.onCheckedChange,
            onSelect: (s) => s.preventDefault(),
            children: /* @__PURE__ */ e(
              w,
              {
                id: u,
                icon: r.icon,
                label: r.label,
                description: r.description,
                accessory: r.accessory,
                end: /* @__PURE__ */ e(h.ItemIndicator, { className: o.indicator, children: L })
              }
            )
          }
        )
      ] }, c);
    if (r.type === "radio") {
      const s = r;
      return /* @__PURE__ */ m(C, { children: [
        b,
        /* @__PURE__ */ m(
          h.RadioGroup,
          {
            value: s.value,
            "aria-label": s.label,
            children: [
              s.label && /* @__PURE__ */ e(
                h.Label,
                {
                  className: o.groupLabel,
                  "aria-hidden": "true",
                  children: s.label
                }
              ),
              s.options.map((p, g) => {
                const _ = `${u}-${g}`;
                return /* @__PURE__ */ e(
                  h.RadioItem,
                  {
                    value: p.value,
                    ...x(_, l(), p),
                    onSelect: () => {
                      n.selected.current = p.value === s.value ? null : () => s.onValueChange(p.value);
                    },
                    children: /* @__PURE__ */ e(
                      w,
                      {
                        id: _,
                        icon: p.icon,
                        label: p.label,
                        description: p.description,
                        accessory: p.accessory,
                        end: /* @__PURE__ */ e(
                          h.ItemIndicator,
                          {
                            className: o.indicator,
                            children: L
                          }
                        )
                      }
                    )
                  },
                  p.value
                );
              })
            ]
          }
        )
      ] }, c);
    }
    if (r.type === "submenu")
      return /* @__PURE__ */ m(C, { children: [
        b,
        /* @__PURE__ */ e(de, { entry: r, id: u, index: l(), context: n })
      ] }, c);
    const d = r;
    return /* @__PURE__ */ m(C, { children: [
      b,
      /* @__PURE__ */ e(
        h.Item,
        {
          ...x(u, l(), d),
          className: [o.item, d.destructive ? o.destructive : ""].filter(Boolean).join(" "),
          "data-tone": d.destructive ? "danger" : void 0,
          "aria-current": d.current || void 0,
          onSelect: () => {
            n.selected.current = d.onSelect ?? null;
          },
          children: /* @__PURE__ */ e(
            w,
            {
              id: u,
              icon: d.icon,
              label: d.label,
              description: d.description,
              accessory: d.accessory,
              end: d.current && L
            }
          )
        }
      )
    ] }, c);
  });
}
const le = 192, T = 12;
function de({
  entry: t,
  id: n,
  index: i,
  context: a
}) {
  const l = v(null), [r, c] = k(null);
  function u(b) {
    const d = l.current;
    if (!b || !d) return;
    const s = d.getBoundingClientRect(), p = document.documentElement.clientWidth, g = (_) => _ - 4 >= le;
    c(
      g(p - T - s.right) || g(s.left - T) ? null : { side: T - s.right, align: s.height - 1 }
    );
  }
  return /* @__PURE__ */ m(h.Sub, { onOpenChange: u, children: [
    /* @__PURE__ */ e(h.SubTrigger, { ref: l, ...x(n, i, t), children: /* @__PURE__ */ e(
      w,
      {
        id: n,
        icon: t.icon,
        label: t.label,
        description: t.description,
        accessory: t.accessory,
        end: /* @__PURE__ */ e(
          W,
          {
            className: o.subChevron,
            size: 15,
            strokeWidth: 1.8,
            "aria-hidden": "true"
          }
        )
      }
    ) }),
    /* @__PURE__ */ e(h.Portal, { children: /* @__PURE__ */ e(ue, { entries: t.items, context: a, overlap: r }) })
  ] });
}
function ue({
  entries: t,
  context: n,
  overlap: i
}) {
  const a = M(), l = $(n.pointer);
  return /* @__PURE__ */ m(
    h.SubContent,
    {
      className: o.menu,
      sideOffset: i ? i.side : 4,
      alignOffset: i ? i.align : -5,
      collisionPadding: T,
      "data-overlap": i ? "" : void 0,
      loop: !0,
      onFocus: l.onFocus,
      children: [
        /* @__PURE__ */ e(F, { highlight: l.highlight, reduced: n.reduced }),
        /* @__PURE__ */ e(P, { entries: t, context: n, prefix: a })
      ]
    }
  );
}
function _e({
  label: t,
  items: n,
  icon: i,
  trigger: a,
  side: l = "bottom",
  align: r = "end",
  modal: c = !0,
  open: u,
  defaultOpen: b,
  onOpenChange: d
}) {
  const s = y(), p = M(), g = v(!1), _ = $(g), I = v(null), R = { selected: I, pointer: g, reduced: s };
  return /* @__PURE__ */ m(
    h.Root,
    {
      modal: c,
      open: u,
      defaultOpen: b,
      onOpenChange: (N) => {
        N && _.reset(), d?.(N);
      },
      children: [
        a ? /* @__PURE__ */ e(h.Trigger, { asChild: !0, children: a }) : /* @__PURE__ */ m(h.Trigger, { className: o.trigger, type: "button", children: [
          i && /* @__PURE__ */ e("span", { className: o.triggerIcon, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e(se, { text: t }),
          /* @__PURE__ */ e(
            D,
            {
              className: o.chevron,
              size: 15,
              strokeWidth: 1.8,
              "aria-hidden": "true"
            }
          )
        ] }),
        /* @__PURE__ */ e(h.Portal, { children: /* @__PURE__ */ m(
          h.Content,
          {
            className: o.menu,
            side: l,
            sideOffset: 6,
            align: r,
            collisionPadding: 12,
            loop: !0,
            onFocus: _.onFocus,
            onCloseAutoFocus: () => {
              const N = I.current;
              I.current = null, N && queueMicrotask(N);
            },
            onPointerMoveCapture: () => {
              g.current = !0;
            },
            onKeyDownCapture: () => {
              g.current = !1;
            },
            children: [
              /* @__PURE__ */ e(F, { highlight: _.highlight, reduced: s }),
              /* @__PURE__ */ e(P, { entries: n, context: R, prefix: p })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  _e as DropdownMenu,
  _e as default
};
