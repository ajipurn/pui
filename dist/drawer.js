import "./drawer.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as _ } from "react/jsx-runtime";
import { u as X } from "./chunks/use-drag-DxpD1QCo.js";
import { createContext as z, useContext as B, useRef as E, useEffect as I } from "react";
import * as s from "@radix-ui/react-dialog";
import { X as R } from "lucide-react";
import { IconButton as Y } from "./button.js";
import { usePuiPortalProps as F } from "./theme.js";
import { u as H } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as V } from "./chunks/use-controllable-DzgEVa4i.js";
/* empty css                               */
const W = "_shade_8kqk1_1", A = "_panel_8kqk1_1", G = "_header_8kqk1_47", J = "_handle_8kqk1_56", K = "_title_8kqk1_58", L = "_description_8kqk1_59", Q = "_actions_8kqk1_60", S = "_body_8kqk1_61", a = {
  shade: W,
  panel: A,
  header: G,
  handle: J,
  title: K,
  description: L,
  actions: Q,
  body: S
};
function le(t) {
  const o = E(t);
  return I(() => {
    t != null && (o.current = t);
  }, [t]), t ?? o.current;
}
const v = z({ modal: !0, close: () => {
} });
function ie({ open: t, defaultOpen: o = !1, onOpenChange: h, modal: m = !0, ...n }) {
  const [d, u] = V(t, o, h);
  return /* @__PURE__ */ e(v, { value: { modal: m, close: () => u(!1) }, children: /* @__PURE__ */ e(s.Root, { ...n, open: d, modal: m, onOpenChange: u }) });
}
const de = s.Trigger, U = s.Close;
function ce({
  title: t,
  description: o,
  actions: h,
  children: m,
  side: n = "right",
  container: d,
  width: u,
  closeLabel: w = "Close",
  className: C,
  style: D,
  onOpenAutoFocus: P,
  onCloseAutoFocus: q,
  ...x
}) {
  const { modal: y, close: N } = B(v), T = H(y, P, q), p = F(), f = n === "left" || n === "right", k = n === "right" || n === "bottom" ? 1 : -1, j = X();
  function M(l) {
    if (!l.isPrimary || l.button !== 0) return;
    const r = l.currentTarget.closest('[data-slot="drawer"]');
    if (!r) return;
    const O = f ? l.clientX : l.clientY, b = (i, c) => k * ((f ? i : c) - O);
    r.style.removeProperty("--_drag"), r.dataset.dragging = "", j(l, {
      onMove: ({ x: i, y: c }) => {
        const g = k * Math.max(0, b(i, c));
        r.style.setProperty("--_drag", g + "px");
      },
      onEnd: (i, c) => {
        delete r.dataset.dragging;
        const g = (f ? r.offsetWidth : r.offsetHeight) / 3;
        !c && b(i.clientX, i.clientY) >= g ? N() : r.style.removeProperty("--_drag");
      }
    });
  }
  return /* @__PURE__ */ _(s.Portal, { container: d, children: [
    /* @__PURE__ */ e(s.Overlay, { ...p, "data-contained": !!d || void 0, className: a.shade, "data-slot": "drawer-overlay" }),
    /* @__PURE__ */ _(
      s.Content,
      {
        ...p,
        ...T,
        "aria-modal": y || void 0,
        ...!o && { "aria-describedby": void 0 },
        ...x,
        className: [a.panel, C].filter(Boolean).join(" "),
        "data-slot": "drawer",
        "data-side": n,
        "data-contained": !!d || void 0,
        style: { ...p.style, width: f ? u : void 0, ...D },
        children: [
          /* @__PURE__ */ _("header", { className: a.header, children: [
            /* @__PURE__ */ _("div", { "data-slot": "drag-handle", className: a.handle, onPointerDown: M, children: [
              /* @__PURE__ */ e(s.Title, { className: a.title, children: t }),
              o && /* @__PURE__ */ e(s.Description, { className: a.description, children: o })
            ] }),
            h && /* @__PURE__ */ e("div", { "data-slot": "actions", className: a.actions, children: h }),
            /* @__PURE__ */ e(U, { asChild: !0, children: /* @__PURE__ */ e(Y, { variant: "ghost", size: "sm", "aria-label": w, children: /* @__PURE__ */ e(R, { size: "1.2em", "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ e("div", { "data-slot": "body", className: a.body, children: m })
        ]
      }
    )
  ] });
}
export {
  ie as Drawer,
  U as DrawerClose,
  ce as DrawerContent,
  de as DrawerTrigger,
  ie as default,
  le as useDrawerItem
};
