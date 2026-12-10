import "./dropdown-menu.css";
import { jsxs as h, jsx as r } from "react/jsx-runtime";
import { useState as w, useRef as _, useEffect as C, Fragment as S, useLayoutEffect as z } from "react";
import * as s from "@radix-ui/react-dropdown-menu";
import { useReducedMotion as y, motion as v, AnimatePresence as I } from "motion/react";
import { ChevronDown as P } from "lucide-react";
import { m as n } from "./chunks/pui-foundation-BrmobllZ.js";
const D = "_trigger_r932s_2", L = "_item_r932s_7", R = "_triggerIcon_r932s_8", j = "_label_r932s_9", B = "_labelMeasure_r932s_10", E = "_labelText_r932s_11", F = "_chevron_r932s_12", H = "_menu_r932s_16", O = "_highlight_r932s_26", k = "_icon_r932s_29", W = "_separator_r932s_30", $ = "_destructive_r932s_31", t = {
  trigger: D,
  item: L,
  triggerIcon: R,
  label: j,
  labelMeasure: B,
  labelText: E,
  chevron: F,
  menu: H,
  highlight: O,
  icon: k,
  separator: W,
  destructive: $
};
function A({ text: m }) {
  const g = y(), p = _(null), l = _(null), [f, b] = w({ width: "auto", animate: !1 });
  return z(() => {
    const a = p.current;
    if (!a) return;
    const i = new ResizeObserver(([c]) => {
      if (!c) return;
      const o = a.textContent, u = l.current !== null && l.current !== o;
      l.current = o, b({
        width: Math.ceil(
          c.borderBoxSize?.[0]?.inlineSize ?? a.offsetWidth
        ),
        animate: u
      });
    });
    return i.observe(a), () => i.disconnect();
  }, []), /* @__PURE__ */ h(
    v.span,
    {
      className: t.label,
      initial: !1,
      animate: { width: f.width },
      transition: f.animate && !g ? n.spring.morph : { duration: 0 },
      children: [
        /* @__PURE__ */ r("span", { ref: p, className: t.labelMeasure, "aria-hidden": "true", children: m }),
        /* @__PURE__ */ r(I, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ r(
          v.span,
          {
            className: t.labelText,
            initial: g ? !1 : {
              opacity: 0,
              y: "0.3em",
              filter: `blur(${n.blur.soft}px)`
            },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: g ? { opacity: 0, transition: { duration: 0 } } : {
              opacity: 0,
              y: "-0.3em",
              filter: `blur(${n.blur.subtle}px)`,
              transition: {
                duration: n.duration.fast,
                ease: [...n.ease.standard]
              }
            },
            transition: {
              duration: n.duration.standard,
              ease: [...n.ease.enter]
            },
            children: m
          },
          m
        ) })
      ]
    }
  );
}
function U({
  label: m,
  items: g,
  icon: p,
  trigger: l,
  side: f = "bottom",
  align: b = "end"
}) {
  const a = y(), [i, c] = w(null), o = _(!1), u = _(0);
  C(() => () => window.clearTimeout(u.current), []);
  function T(e) {
    const d = e.target instanceof HTMLElement ? e.target.closest('[role="menuitem"]') : null;
    if (window.clearTimeout(u.current), !d) {
      u.current = window.setTimeout(
        () => c(null),
        o.current ? 70 : 0
      );
      return;
    }
    const x = {
      top: d.offsetTop,
      height: d.offsetHeight,
      danger: d.dataset.tone === "danger"
    }, N = o.current;
    c((M) => ({ ...x, glide: N && M !== null }));
  }
  return /* @__PURE__ */ h(
    s.Root,
    {
      onOpenChange: (e) => {
        e && (window.clearTimeout(u.current), c(null));
      },
      children: [
        l ? /* @__PURE__ */ r(s.Trigger, { asChild: !0, children: l }) : /* @__PURE__ */ h(s.Trigger, { className: t.trigger, type: "button", children: [
          p && /* @__PURE__ */ r("span", { className: t.triggerIcon, "aria-hidden": "true", children: p }),
          /* @__PURE__ */ r(A, { text: m }),
          /* @__PURE__ */ r(
            P,
            {
              className: t.chevron,
              size: 15,
              strokeWidth: 1.8,
              "aria-hidden": "true"
            }
          )
        ] }),
        /* @__PURE__ */ r(s.Portal, { children: /* @__PURE__ */ h(
          s.Content,
          {
            className: t.menu,
            side: f,
            sideOffset: 6,
            align: b,
            collisionPadding: 12,
            loop: !0,
            onFocus: T,
            onPointerMoveCapture: () => {
              o.current = !0;
            },
            onKeyDownCapture: () => {
              o.current = !1;
            },
            children: [
              /* @__PURE__ */ r(
                v.span,
                {
                  className: t.highlight,
                  "data-tone": i?.danger ? "danger" : void 0,
                  "aria-hidden": "true",
                  initial: !1,
                  animate: i ? { y: i.top, height: i.height, opacity: 1 } : { opacity: 0 },
                  transition: {
                    default: i?.glide && !a ? n.spring.morph : { duration: 0 },
                    opacity: {
                      duration: a ? 0 : n.duration.instant
                    }
                  }
                }
              ),
              g.map((e, d) => /* @__PURE__ */ h(S, { children: [
                e.separatorBefore && /* @__PURE__ */ r(s.Separator, { className: t.separator }),
                /* @__PURE__ */ h(
                  s.Item,
                  {
                    className: [
                      t.item,
                      e.destructive ? t.destructive : ""
                    ].filter(Boolean).join(" "),
                    "data-tone": e.destructive ? "danger" : void 0,
                    style: { "--i": d },
                    disabled: e.disabled,
                    onSelect: e.onSelect,
                    children: [
                      e.icon && /* @__PURE__ */ r("span", { className: t.icon, "aria-hidden": "true", children: e.icon }),
                      e.label
                    ]
                  }
                )
              ] }, e.label))
            ]
          }
        ) })
      ]
    }
  );
}
export {
  U as DropdownMenu,
  U as default
};
