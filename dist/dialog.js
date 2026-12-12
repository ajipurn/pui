import "./dialog.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as e, Fragment as O } from "react/jsx-runtime";
import { createContext as P, useState as j, useRef as B, useContext as F } from "react";
import * as t from "@radix-ui/react-dialog";
import { X as I } from "lucide-react";
import { Button as w, IconButton as T } from "./button.js";
import { u as k } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as z } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as M } from "./theme.js";
/* empty css                               */
const R = "_veil_18iw4_1", A = "_panel_18iw4_1", E = "_header_18iw4_38", K = "_title_18iw4_45", S = "_description_18iw4_50", W = "_body_18iw4_54", X = "_footer_18iw4_60", q = "_close_18iw4_70", a = {
  veil: R,
  panel: A,
  header: E,
  title: K,
  description: S,
  body: W,
  footer: X,
  close: q
}, D = P(!0);
function G({ modal: i = !0, ...r }) {
  return /* @__PURE__ */ e(D, { value: i, children: /* @__PURE__ */ e(t.Root, { modal: i, ...r }) });
}
const H = t.Close, oe = t.Trigger;
function J({
  title: i,
  description: r,
  footer: c,
  children: d,
  width: p,
  style: h,
  className: _,
  closeLabel: g = "Close",
  onOpenAutoFocus: y,
  onCloseAutoFocus: v,
  ...u
}) {
  const f = F(D), l = M(), m = k(f, y, v);
  return /* @__PURE__ */ s(t.Portal, { children: [
    /* @__PURE__ */ e(t.Overlay, { ...l, className: a.veil, "data-slot": "dialog-overlay" }),
    /* @__PURE__ */ s(
      t.Content,
      {
        ...l,
        "aria-modal": f || void 0,
        ...!r && { "aria-describedby": void 0 },
        ...u,
        "data-slot": "dialog-content",
        className: [a.panel, _].filter(Boolean).join(" "),
        style: { ...l.style, width: p, ...h },
        ...m,
        children: [
          /* @__PURE__ */ s("header", { className: a.header, "data-slot": "header", children: [
            /* @__PURE__ */ e(t.Title, { className: a.title, children: i }),
            r && /* @__PURE__ */ e(t.Description, { className: a.description, children: r })
          ] }),
          d != null && /* @__PURE__ */ e("div", { className: a.body, "data-slot": "body", children: d }),
          c != null && /* @__PURE__ */ e("footer", { className: a.footer, "data-slot": "footer", children: c }),
          /* @__PURE__ */ e(t.Close, { asChild: !0, children: /* @__PURE__ */ e(
            T,
            {
              size: "sm",
              variant: "ghost",
              "aria-label": g,
              className: a.close,
              disabled: u["aria-busy"] === !0,
              children: /* @__PURE__ */ e(I, { size: "1.2em", "aria-hidden": !0 })
            }
          ) })
        ]
      }
    )
  ] });
}
function te({
  open: i,
  defaultOpen: r = !1,
  onOpenChange: c,
  children: d,
  title: p,
  description: h,
  tone: _,
  closeLabel: g,
  cancelLabel: y = "Cancel",
  confirmLabel: v = "Confirm",
  pending: u,
  onConfirm: f
}) {
  const [l, m] = z(i, r, c), [N, b] = j(!1), C = B(null), n = N || !!u;
  async function x() {
    if (!n) {
      try {
        const o = f();
        o && (b(!0), await o);
      } catch {
        return;
      } finally {
        b(!1);
      }
      m(!1);
    }
  }
  return /* @__PURE__ */ s(G, { open: l, onOpenChange: (o) => {
    n || m(o);
  }, children: [
    d,
    /* @__PURE__ */ e(
      J,
      {
        title: p,
        description: h,
        closeLabel: g,
        role: "alertdialog",
        "aria-busy": n,
        onOpenAutoFocus: (o) => {
          C.current && !n && (o.preventDefault(), C.current.focus());
        },
        onInteractOutside: (o) => o.preventDefault(),
        onEscapeKeyDown: (o) => {
          n && o.preventDefault();
        },
        footer: /* @__PURE__ */ s(O, { children: [
          /* @__PURE__ */ e(H, { asChild: !0, children: /* @__PURE__ */ e(w, { ref: C, variant: "secondary", disabled: n, children: y }) }),
          /* @__PURE__ */ e(w, { loading: n, variant: _ === "danger" ? "danger" : "primary", onClick: x, children: v })
        ] })
      }
    )
  ] });
}
export {
  te as ConfirmDialog,
  G as Dialog,
  H as DialogClose,
  J as DialogContent,
  oe as DialogTrigger
};
