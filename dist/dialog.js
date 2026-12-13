import "./dialog.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as e, Fragment as P } from "react/jsx-runtime";
import { createContext as j, useState as B, useRef as F, useContext as I } from "react";
import * as r from "@radix-ui/react-dialog";
import { X as T } from "lucide-react";
import { Button as N, IconButton as k } from "./button.js";
import { o as M } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as R } from "./chunks/use-overlay-focus-DZP-iPs3.js";
import { u as S } from "./chunks/use-controllable-DzgEVa4i.js";
import { usePuiPortalProps as z } from "./theme.js";
/* empty css                               */
const A = "_veil_rcebn_1", E = "_panel_rcebn_1", K = "_header_rcebn_38", W = "_title_rcebn_45", X = "_description_rcebn_50", q = "_body_rcebn_55", G = "_viewport_rcebn_62", H = "_footer_rcebn_63", J = "_close_rcebn_73", t = {
  veil: A,
  panel: E,
  header: K,
  title: W,
  description: X,
  body: q,
  viewport: G,
  footer: H,
  close: J
}, w = j(!0);
function L({ modal: l = !0, ...a }) {
  return /* @__PURE__ */ e(w, { value: l, children: /* @__PURE__ */ e(r.Root, { modal: l, ...a }) });
}
const Q = r.Close, ne = r.Trigger;
function U({
  title: l,
  description: a,
  footer: d,
  children: u,
  width: m,
  style: p,
  className: h,
  closeLabel: _ = "Close",
  onOpenAutoFocus: b,
  onCloseAutoFocus: v,
  ...f
}) {
  const s = I(w), i = z(), y = R(s, b, v);
  return /* @__PURE__ */ c(r.Portal, { children: [
    /* @__PURE__ */ e(r.Overlay, { ...i, className: t.veil, "data-slot": "dialog-overlay" }),
    /* @__PURE__ */ c(
      r.Content,
      {
        ...i,
        "aria-modal": s || void 0,
        ...!a && { "aria-describedby": void 0 },
        ...f,
        "data-slot": "dialog-content",
        className: [t.panel, h].filter(Boolean).join(" "),
        style: { ...i.style, width: m, ...p },
        ...y,
        children: [
          /* @__PURE__ */ c("header", { className: t.header, "data-slot": "header", children: [
            /* @__PURE__ */ e(r.Title, { className: t.title, children: l }),
            a && /* @__PURE__ */ e(r.Description, { className: t.description, children: a })
          ] }),
          u != null && /* @__PURE__ */ e("div", { className: t.body, "data-slot": "body", children: /* @__PURE__ */ e("div", { ref: M, className: t.viewport, children: u }) }),
          d != null && /* @__PURE__ */ e("footer", { className: t.footer, "data-slot": "footer", children: d }),
          /* @__PURE__ */ e(r.Close, { asChild: !0, children: /* @__PURE__ */ e(
            k,
            {
              size: "sm",
              variant: "ghost",
              "aria-label": _,
              className: t.close,
              disabled: f["aria-busy"] === !0,
              children: /* @__PURE__ */ e(T, { size: "1.2em", "aria-hidden": !0 })
            }
          ) })
        ]
      }
    )
  ] });
}
function le({
  open: l,
  defaultOpen: a = !1,
  onOpenChange: d,
  children: u,
  title: m,
  description: p,
  tone: h,
  closeLabel: _,
  cancelLabel: b = "Cancel",
  confirmLabel: v = "Confirm",
  pending: f,
  size: s = "md",
  onConfirm: i
}) {
  const [y, C] = S(l, a, d), [x, D] = B(!1), g = F(null), n = x || !!f;
  async function O() {
    if (!n) {
      try {
        const o = i();
        o && (D(!0), await o);
      } catch {
        return;
      } finally {
        D(!1);
      }
      C(!1);
    }
  }
  return /* @__PURE__ */ c(L, { open: y, onOpenChange: (o) => {
    n || C(o);
  }, children: [
    u,
    /* @__PURE__ */ e(
      U,
      {
        title: m,
        description: p,
        closeLabel: _,
        role: "alertdialog",
        "aria-busy": n,
        onOpenAutoFocus: (o) => {
          g.current && !n && (o.preventDefault(), g.current.focus());
        },
        onInteractOutside: (o) => o.preventDefault(),
        onEscapeKeyDown: (o) => {
          n && o.preventDefault();
        },
        footer: /* @__PURE__ */ c(P, { children: [
          /* @__PURE__ */ e(Q, { asChild: !0, children: /* @__PURE__ */ e(N, { ref: g, variant: "secondary", size: s, disabled: n, children: b }) }),
          /* @__PURE__ */ e(N, { loading: n, variant: h === "danger" ? "danger" : "primary", size: s, onClick: O, children: v })
        ] })
      }
    )
  ] });
}
export {
  le as ConfirmDialog,
  L as Dialog,
  Q as DialogClose,
  U as DialogContent,
  ne as DialogTrigger
};
