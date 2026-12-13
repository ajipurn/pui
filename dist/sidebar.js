import "./sidebar.css";
import "./pui-foundation.css";
/* empty css                               */
import { jsxs as a, jsx as e, Fragment as O } from "react/jsx-runtime";
import { useRef as D, useMemo as zt, useState as I, useLayoutEffect as U, useEffect as Se, useId as Oe, useCallback as je } from "react";
import { S as qe, T as Ve } from "./chunks/spring-D7E6BJgv.js";
import { u as xe } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as We } from "./chunks/use-reduced-motion-D6botKIT.js";
import { Tooltip as ie } from "./tooltip.js";
import { S as Lt, a as jt } from "./chunks/swap-HkFMuNJ0.js";
import { isComposing as De, matchesShortcut as At, inputHints as ft } from "@ui-sdk/core";
import { u as gt } from "./chunks/use-drag-DxpD1QCo.js";
import { Button as Me } from "./button.js";
import { DropdownMenu as Je } from "./dropdown-menu.js";
import { A as Fe } from "./chunks/animated-counter-BHkXhAFd.js";
import { SearchField as vt } from "./search-field.js";
import { TextMorph as bt } from "./text-morph.js";
import { c as Ot } from "./chunks/keyboard-CWo-RCLL.js";
import { usePuiPortalProps as Dt } from "./theme.js";
import { createPortal as It } from "react-dom";
import { Badge as Et } from "./badge.js";
const Ht = "_avatar_1h7k5_1", Ft = "_img_1h7k5_11", Pt = "_initials_1h7k5_23", Bt = "_status_1h7k5_32", Rt = "_md_1h7k5_45", qt = "_online_1h7k5_51", Vt = "_away_1h7k5_55", Te = {
  avatar: Ht,
  img: Ft,
  initials: Pt,
  status: Bt,
  md: Rt,
  online: qt,
  away: Vt
}, Wt = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => [...n][0].toUpperCase()).join("");
function Ce({ person: t, size: n = 28, presence: s, label: i, className: d }) {
  const { name: c, avatar: p } = t, k = i ?? (s === "online" ? `${c}, online` : s === "away" ? `${c}, offline` : c);
  return /* @__PURE__ */ a(
    "span",
    {
      className: `${Te.avatar}${n >= 32 ? ` ${Te.md}` : ""}${d ? ` ${d}` : ""}`,
      style: { width: n, height: n },
      role: "img",
      "aria-label": k,
      children: [
        p ? /* @__PURE__ */ e("img", { className: Te.img, src: p, alt: "", draggable: !1 }) : /* @__PURE__ */ e("span", { className: Te.initials, "aria-hidden": "true", children: Wt(c) }),
        s && /* @__PURE__ */ e("i", { className: `${Te.status} ${Te[s]}`, "aria-hidden": "true" })
      ]
    }
  );
}
const Kt = {
  house: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }),
    /* @__PURE__ */ e("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
  ] }),
  inbox: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ e("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] }),
  folder: /* @__PURE__ */ e("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }),
  "chevron-right": /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  route: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "3" }),
    /* @__PURE__ */ e("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" })
  ] }),
  "flask-conical": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }),
    /* @__PURE__ */ e("path", { d: "M6.453 15h11.094" }),
    /* @__PURE__ */ e("path", { d: "M8.5 2h7" })
  ] }),
  "file-text": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  "message-square-text": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
    /* @__PURE__ */ e("path", { d: "M7 11h10" }),
    /* @__PURE__ */ e("path", { d: "M7 15h6" }),
    /* @__PURE__ */ e("path", { d: "M7 7h8" })
  ] }),
  settings: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  frame: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "6", y2: "6" }),
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "18", y2: "18" }),
    /* @__PURE__ */ e("line", { x1: "6", x2: "6", y1: "2", y2: "22" }),
    /* @__PURE__ */ e("line", { x1: "18", x2: "18", y1: "2", y2: "22" })
  ] }),
  map: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }),
    /* @__PURE__ */ e("path", { d: "M15 5.764v15" }),
    /* @__PURE__ */ e("path", { d: "M9 3.236v15" })
  ] }),
  "layout-grid": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" })
  ] }),
  "chevrons-up-down": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  plus: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  "square-pen": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    /* @__PURE__ */ e("path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" })
  ] }),
  star: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  "clock-3": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 6v6h4" })
  ] }),
  send: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }),
    /* @__PURE__ */ e("path", { d: "m21.854 2.147-10.94 10.939" })
  ] }),
  archive: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
    /* @__PURE__ */ e("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
    /* @__PURE__ */ e("path", { d: "M10 12h4" })
  ] }),
  tag: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }),
    /* @__PURE__ */ e("circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] }),
  ellipsis: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "19", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "5", cy: "12", r: "1" })
  ] }),
  "folder-input": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" }),
    /* @__PURE__ */ e("path", { d: "M2 13h10" }),
    /* @__PURE__ */ e("path", { d: "m9 16 3-3-3-3" })
  ] }),
  mail: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  "shield-alert": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "M12 8v4" }),
    /* @__PURE__ */ e("path", { d: "M12 16h.01" })
  ] }),
  trash: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M10 11v6" }),
    /* @__PURE__ */ e("path", { d: "M14 11v6" }),
    /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
    /* @__PURE__ */ e("path", { d: "M3 6h18" }),
    /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ] }),
  "undo-2": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" }),
    /* @__PURE__ */ e("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
  ] }),
  "chevron-down": /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  "chevron-left": /* @__PURE__ */ e("path", { d: "m15 18-6-6 6-6" }),
  menu: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  rocket: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }),
    /* @__PURE__ */ e("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" }),
    /* @__PURE__ */ e("path", { d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" })
  ] }),
  boxes: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5-4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "m7 16.5 5-3" }),
    /* @__PURE__ */ e("path", { d: "M7 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5-5-3" }),
    /* @__PURE__ */ e("path", { d: "m17 16.5 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M17 16.5v5.17" }),
    /* @__PURE__ */ e("path", { d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" }),
    /* @__PURE__ */ e("path", { d: "M12 8 7.26 5.15" }),
    /* @__PURE__ */ e("path", { d: "m12 8 4.74-2.85" }),
    /* @__PURE__ */ e("path", { d: "M12 13.5V8" })
  ] }),
  "credit-card": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
    /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
    /* @__PURE__ */ e("path", { d: "M6 14h2" })
  ] }),
  webhook: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }),
    /* @__PURE__ */ e("path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }),
    /* @__PURE__ */ e("path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" })
  ] }),
  code: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "m16 18 6-6-6-6" }),
    /* @__PURE__ */ e("path", { d: "m8 6-6 6 6 6" })
  ] }),
  "table-of-contents": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M16 5H3" }),
    /* @__PURE__ */ e("path", { d: "M16 12H3" }),
    /* @__PURE__ */ e("path", { d: "M16 19H3" }),
    /* @__PURE__ */ e("path", { d: "M21 5h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 19h.01" })
  ] }),
  copy: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  "file-code-corner": /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  info: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ e("path", { d: "M12 8h.01" })
  ] }),
  x: /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] })
};
function V({ name: t, size: n = 16, strokeWidth: s = 1.75, className: i }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: i,
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: s,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: Kt[t]
    }
  );
}
function Ae({ folded: t, className: n }) {
  return /* @__PURE__ */ a("svg", { className: n, width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("rect", { x: "2.75", y: "3.75", width: "14.5", height: "12.5", rx: "3.5" }),
    /* @__PURE__ */ e(
      "path",
      {
        d: "M8.25 4.25v11.5",
        style: {
          transform: t ? "translateX(-2.5px)" : "none",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
          transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
        }
      }
    )
  ] });
}
const Gt = "_swap_1inct_1", Yt = "_ghost_1inct_11", Ze = {
  swap: Gt,
  ghost: Yt
}, Be = "cubic-bezier(0.22, 1, 0.36, 1)", yt = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" }
], Nt = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" }
];
function Ut(t, n = 35) {
  if (!t) return;
  t.querySelectorAll("[data-swap-item]").forEach((i, d) => {
    const c = Number(i.dataset.swapItem) || 0;
    i.animate(yt, { duration: 320, delay: (c || d) * n, easing: Be, fill: "backwards" });
  });
}
function Ke({ swapKey: t, reduced: n, className: s, children: i }) {
  return /* @__PURE__ */ e(
    Lt,
    {
      as: "div",
      swapKey: t,
      reduced: n,
      className: s ? `${Ze.swap} ${s}` : Ze.swap,
      order: "enter-first",
      onEnter: (d) => Ut(d),
      onExit: (d) => {
        d.animate(Nt, { duration: 260, easing: Be, fill: "forwards" });
      },
      children: i
    }
  );
}
function ge({ text: t, reduced: n, className: s }) {
  const i = D(null), d = zt(() => ({ get current() {
    return i.current?.parentElement ?? null;
  } }), []);
  return jt(d, t, n, {
    enter: (c) => c.animate(yt, { duration: 320, easing: Be, fill: "backwards" }),
    exit: (c) => c.animate(Nt, { duration: 240, easing: Be, fill: "forwards" }).finished,
    ghostClassName: Ze.ghost
  }), /* @__PURE__ */ e("span", { ref: i, "data-swap": "", className: s, children: t }, t);
}
const Xt = "_fold_1i860_2", Zt = {
  fold: Xt
};
function et({ open: t, reduced: n, id: s, onClosed: i, children: d }) {
  const c = D(null), [p, k] = I(t);
  !t && p && k(!1);
  const l = D(i);
  l.current = i;
  const h = () => t ? k(!0) : l.current?.();
  U(() => {
    const N = c.current;
    N && (n || !parseFloat(getComputedStyle(N).transitionDuration)) && h();
  }, [t, n]);
  const x = (N) => {
    N.target === N.currentTarget && N.propertyName === "grid-template-rows" && h();
  };
  return /* @__PURE__ */ e("div", { ref: c, id: s, className: Zt.fold, "data-open": t || void 0, "data-shown": p || void 0, inert: !t || void 0, onTransitionEnd: x, children: d });
}
function Qt(t) {
  const n = t;
  return !n || !n.closest ? !1 : n.isContentEditable || n.closest("input, textarea, select") ? !0 : !!n.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}
function Ge(t, n, s = !0) {
  const i = D(n);
  i.current = n, Se(() => {
    if (!s) return;
    const d = (c) => {
      if (c.defaultPrevented || De(c) || !At(c, "[") || Qt(c.target)) return;
      const p = [...document.querySelectorAll("[data-fold-shortcut]")];
      (p.find((l) => l.contains(document.activeElement)) ?? p[0]) === t.current && (c.preventDefault(), i.current());
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [t, s]);
}
const Ye = 17.5, Jt = "_shell_10eja_1", en = "_srOnly_10eja_42", tn = "_slot_10eja_56", nn = "_sidebar_10eja_62", an = "_brand_10eja_80", rn = "_profile_10eja_81", on = "_sheetHead_10eja_82", sn = "_mark_10eja_97", cn = "_stack_10eja_121", ln = "_nav_10eja_146", dn = "_list_10eja_156 _list_1ba00_96", un = "_footerList_10eja_160", hn = "_heading_10eja_166", pn = "_headingText_10eja_173 _groupLabel_1ba00_103", mn = "_divider_10eja_184", _n = "_item_10eja_196 _row_1ba00_3", fn = "_highlight_10eja_200 _current_1ba00_51", gn = "_icon_10eja_204 _icon_1ba00_61", vn = "_label_10eja_208 _label_1ba00_81", bn = "_count_10eja_215 _count_1ba00_88", yn = "_dot_10eja_221", Nn = "_chevron_10eja_238", wn = "_children_10eja_255", kn = "_nested_10eja_281", $n = "_main_10eja_316", xn = "_topbar_10eja_326", Sn = "_iconButton_10eja_336", Tn = "_menuButton_10eja_356", Mn = "_crumbs_10eja_360", Cn = "_crumbRoot_10eja_372", zn = "_crumbParent_10eja_373", Ln = "_crumbCurrent_10eja_374", jn = "_crumbSwap_10eja_406", An = "_team_10eja_417", On = "_group_10eja_422", Dn = "_lift_10eja_428", In = "_groupAvatar_10eja_435", En = "_overflow_10eja_441", Hn = "_tip_10eja_456", Fn = "_content_10eja_494", Pn = "_railToggle_10eja_508", Bn = "_scrim_10eja_520", Rn = "_sheet_10eja_82", qn = "_close_10eja_552", C = {
  shell: Jt,
  srOnly: en,
  slot: tn,
  sidebar: nn,
  brand: an,
  profile: rn,
  sheetHead: on,
  mark: sn,
  stack: cn,
  nav: ln,
  list: dn,
  footerList: un,
  heading: hn,
  headingText: pn,
  divider: mn,
  item: _n,
  highlight: fn,
  icon: gn,
  label: vn,
  count: bn,
  dot: yn,
  chevron: Nn,
  children: wn,
  nested: kn,
  main: $n,
  topbar: xn,
  iconButton: Sn,
  menuButton: Tn,
  crumbs: Mn,
  crumbRoot: Cn,
  crumbParent: zn,
  crumbCurrent: Ln,
  crumbSwap: jn,
  team: An,
  group: On,
  lift: Dn,
  groupAvatar: In,
  overflow: En,
  tip: Hn,
  content: Fn,
  railToggle: Pn,
  scrim: Bn,
  sheet: Rn,
  close: qn
}, Ee = 240, Vn = 64, nt = 760, at = 480, wt = (t) => "items" in t;
function Wn(t, n, s) {
  for (const d of t)
    for (const c of d.entries)
      if (wt(c)) {
        const p = c.items.find((k) => k.id === s);
        if (p) return { item: p, parent: c.label };
      } else if (c.id === s) return { item: c, parent: d.heading ?? null };
  const i = n.find((d) => d.id === s);
  return i ? { item: i, parent: null } : null;
}
function pi({
  brand: t,
  user: n,
  sections: s,
  footer: i = [],
  activeId: d,
  defaultActiveId: c,
  onActiveIdChange: p,
  people: k = [],
  morePeople: l = 0,
  children: h,
  className: x
}) {
  const N = We(), S = Oe(), [M, z] = xe(d, c), [$, g] = I(!1), [_, j] = I(!1), [q, w] = I({}), [o, T] = I(!1), [F, A] = I(""), E = D(null), X = D(null), re = D(null), W = D(null), J = D(null), ee = Wn(s, i, M), he = $ && !_, Q = D(null);
  if (!Q.current) {
    const L = new qe(Ee, { omega: Ye, eps: 0.05 }), P = new Ve((K) => (L.step(K), ce(L.x), !L.resting));
    Q.current = { spring: L, ticker: P };
  }
  function ce(L) {
    const P = `${Math.round(L * 1e3) / 1e3}px`;
    X.current && (X.current.style.width = P), re.current && (re.current.style.width = P);
  }
  U(() => {
    const { spring: L, ticker: P } = Q.current;
    if (L.target = $ ? Vn : Ee, N || !E.current?.dataset.ready) {
      P.stop(), L.snap(), ce(L.x);
      return;
    }
    P.kick();
  }, [$, N]), U(() => () => Q.current?.ticker.stop(), []), U(() => {
    const L = E.current;
    if (!L) return;
    let P = L.offsetWidth >= nt;
    g(!P), j(L.offsetWidth < at);
    const K = new ResizeObserver(() => {
      const me = L.offsetWidth, G = me >= nt;
      G !== P && g(!G), P = G, j(me < at);
    });
    return K.observe(L), requestAnimationFrame(() => L.dataset.ready = "1"), () => K.disconnect();
  }, []), Se(() => {
    _ || T(!1);
  }, [_]);
  const H = je((L) => {
    g(L), A(L ? "Sidebar collapsed" : "Sidebar expanded");
  }, []), ne = je(() => {
    _ ? T((L) => !L) : H(!$);
  }, [_, $, H]);
  Ge(E, ne, !(_ && o));
  const se = (L) => {
    const P = E.current?.querySelector(`[data-highlight="${o ? "sheet" : "side"}"]`);
    J.current = P?.getBoundingClientRect() ?? null, z(L.id), p?.(L.id, L), A(`${L.label} opened`), o && T(!1);
  };
  U(() => {
    const L = J.current;
    J.current = null;
    const P = E.current?.querySelector('[data-highlight="side"]');
    if (!L || !P || N || he) return;
    const K = P.getBoundingClientRect();
    K.width && P.animate(
      [
        { transform: `translate(${L.left - K.left}px, ${L.top - K.top}px)`, width: `${L.width}px`, height: `${L.height}px` },
        { transform: "none", width: `${K.width}px`, height: `${K.height}px` }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [M, N, he]);
  const le = (L) => /* @__PURE__ */ e(
    Kn,
    {
      where: L,
      ids: S,
      label: t.name,
      sections: s,
      footer: i,
      activeId: M,
      rail: L === "side" && he,
      shut: q,
      reduced: N,
      onOpen: se,
      onToggleGroup: (P) => w((K) => ({ ...K, [P]: !K[P] }))
    }
  );
  return /* @__PURE__ */ a(
    "section",
    {
      ref: E,
      "data-fold-shortcut": "",
      className: `${C.shell}${x ? ` ${x}` : ""}`,
      "aria-label": t.name,
      "data-rail": he || void 0,
      "data-narrow": _ || void 0,
      children: [
        /* @__PURE__ */ e("div", { ref: X, className: C.slot, style: { width: Ee }, children: /* @__PURE__ */ a("div", { ref: re, className: C.sidebar, id: `${S}-sidebar`, style: { width: Ee }, children: [
          /* @__PURE__ */ e(kt, { brand: t }),
          le("side"),
          /* @__PURE__ */ e($t, { user: n })
        ] }) }),
        /* @__PURE__ */ a("div", { className: C.main, children: [
          /* @__PURE__ */ a("header", { className: C.topbar, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${C.iconButton} ${C.railToggle}`,
                "aria-label": $ ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !$,
                "aria-controls": `${S}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: () => H(!$),
                children: /* @__PURE__ */ e(Ae, { folded: $ })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                ref: W,
                type: "button",
                className: `${C.iconButton} ${C.menuButton}`,
                "aria-label": "Open navigation",
                "aria-haspopup": "dialog",
                "aria-expanded": o,
                "aria-keyshortcuts": "[",
                onClick: () => T(!0),
                children: /* @__PURE__ */ e(Ae, { folded: !1 })
              }
            ),
            /* @__PURE__ */ e(Yn, { root: t.name, parent: ee?.parent ?? null, title: ee?.item.label ?? "", reduced: N }),
            (k.length > 0 || l > 0) && /* @__PURE__ */ e("div", { className: C.team, children: /* @__PURE__ */ e(Un, { people: k, extra: l, reduced: N }) })
          ] }),
          /* @__PURE__ */ e("div", { className: C.content, children: h })
        ] }),
        /* @__PURE__ */ e("p", { className: C.srOnly, role: "status", "aria-live": "polite", children: F }),
        _ && /* @__PURE__ */ e(Xn, { open: o, reduced: N, returnFocus: W, onClose: () => T(!1), ids: S, brand: t, user: n, children: le("sheet") })
      ]
    }
  );
}
function kt({ brand: t, onClose: n }) {
  return /* @__PURE__ */ a("div", { className: n ? C.sheetHead : C.brand, children: [
    /* @__PURE__ */ e("span", { className: C.mark, "data-logo": "", "aria-hidden": "true", children: t.logo ?? [...t.name][0] }),
    /* @__PURE__ */ a("span", { className: C.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.description && /* @__PURE__ */ e("span", { children: t.description })
    ] }),
    n && /* @__PURE__ */ e("button", { type: "button", className: `${C.iconButton} ${C.close}`, "aria-label": "Close navigation", onClick: n, children: /* @__PURE__ */ e(V, { name: "x", size: 18 }) })
  ] });
}
function $t({ user: t }) {
  return /* @__PURE__ */ a("div", { className: C.profile, children: [
    /* @__PURE__ */ e(Ce, { person: t, presence: "online" }),
    /* @__PURE__ */ a("span", { className: C.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.detail && /* @__PURE__ */ e("span", { children: t.detail })
    ] })
  ] });
}
function Kn({ where: t, ids: n, label: s, sections: i, footer: d, activeId: c, rail: p, shut: k, reduced: l, onOpen: h, onToggleGroup: x }) {
  const N = `${n}-${t}`, S = (M) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
    Qe,
    {
      label: M.label,
      icon: M.icon,
      count: M.count,
      current: c === M.id,
      rail: p,
      where: t,
      onClick: () => h(M)
    }
  ) }, M.id);
  return /* @__PURE__ */ a("nav", { className: C.nav, "aria-label": s, children: [
    i.map((M) => /* @__PURE__ */ a(
      "div",
      {
        role: M.heading ? "group" : void 0,
        "aria-labelledby": M.heading ? `${N}-${M.id}` : void 0,
        children: [
          M.heading && /* @__PURE__ */ a("div", { className: C.heading, children: [
            /* @__PURE__ */ e("span", { className: C.headingText, id: `${N}-${M.id}`, children: M.heading }),
            /* @__PURE__ */ e("span", { className: C.divider, "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ e("ul", { className: C.list, role: "list", children: M.entries.map(
            (z) => wt(z) ? /* @__PURE__ */ e(
              Gn,
              {
                group: z,
                listId: `${N}-${z.id}-list`,
                activeId: c,
                open: !k[z.id] && !p,
                rail: p,
                where: t,
                reduced: l,
                onOpen: h,
                onToggle: () => x(z.id)
              },
              z.id
            ) : S(z)
          ) })
        ]
      },
      M.id
    )),
    d.length > 0 && /* @__PURE__ */ e("ul", { className: `${C.list} ${C.footerList}`, role: "list", children: d.map(S) })
  ] });
}
function Gn({ group: t, listId: n, activeId: s, open: i, rail: d, where: c, reduced: p, onOpen: k, onToggle: l }) {
  const h = t.items.some((x) => x.id === s);
  return /* @__PURE__ */ a("li", { children: [
    /* @__PURE__ */ e(
      Qe,
      {
        label: t.label,
        icon: t.icon,
        rail: d,
        where: c,
        lit: h && !i,
        expanded: i,
        controls: n,
        onClick: l
      }
    ),
    /* @__PURE__ */ e(et, { open: i, reduced: p, children: /* @__PURE__ */ e("ul", { className: C.children, id: n, role: "list", children: t.items.map((x) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Qe, { label: x.label, nested: !0, current: s === x.id, rail: d, where: c, onClick: () => k(x) }) }, x.id)) }) })
  ] });
}
function Qe({ label: t, icon: n, count: s, current: i, lit: d, nested: c, rail: p, where: k, expanded: l, controls: h, onClick: x }) {
  const N = i || d;
  return /* @__PURE__ */ e(ie, { content: t, disabled: !p, side: "right", children: /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: c ? `${C.item} ${C.nested}` : C.item,
      "aria-current": i ? "page" : void 0,
      "data-current": d || void 0,
      "aria-expanded": l,
      "aria-controls": h,
      onClick: x,
      children: [
        N && /* @__PURE__ */ e("span", { className: C.highlight, "data-highlight": k }),
        n && /* @__PURE__ */ e("span", { className: C.icon, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ a("span", { className: C.label, children: [
          t,
          s !== void 0 && /* @__PURE__ */ a("span", { className: C.srOnly, children: [
            ", ",
            s,
            " unread"
          ] })
        ] }),
        s !== void 0 && /* @__PURE__ */ a(O, { children: [
          /* @__PURE__ */ e("span", { className: C.count, "aria-hidden": "true", children: s }),
          /* @__PURE__ */ e("span", { className: C.dot, "aria-hidden": "true" })
        ] }),
        l !== void 0 && /* @__PURE__ */ e("span", { className: C.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e(V, { name: "chevron-right", size: 14 }) })
      ]
    }
  ) });
}
function Yn({ root: t, parent: n, title: s, reduced: i }) {
  const d = D(null), [c, p] = I(n);
  n && n !== c && p(n);
  const k = D(n), l = D(0), h = D(null);
  return U(() => {
    const x = d.current, N = k.current;
    if (k.current = n, N !== n)
      if (h.current?.cancel(), h.current = null, n) {
        if (x && !i) {
          const S = x.offsetWidth;
          h.current = x.animate([{ width: `${N ? l.current : 0}px`, opacity: N ? 1 : 0 }, { width: `${S}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else if (!x || i) p(null);
      else {
        const S = x.animate([{ width: `${l.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
        S.onfinish = () => {
          k.current || p(null);
        }, h.current = S;
      }
    n && x && (l.current = x.scrollWidth);
  }, [n, i]), /* @__PURE__ */ e("nav", { className: C.crumbs, "aria-label": "Breadcrumb", children: /* @__PURE__ */ a("ol", { children: [
    /* @__PURE__ */ e("li", { className: C.crumbRoot, children: t }),
    c && /* @__PURE__ */ e("li", { ref: d, className: C.crumbParent, "aria-hidden": n ? void 0 : !0, children: /* @__PURE__ */ e("span", { className: C.crumbSwap, children: /* @__PURE__ */ e(ge, { text: c, reduced: i }) }) }),
    /* @__PURE__ */ e("li", { className: C.crumbCurrent, "aria-current": "page", children: /* @__PURE__ */ e("span", { className: C.crumbSwap, children: /* @__PURE__ */ e(ge, { text: s, reduced: i }) }) })
  ] }) });
}
function Un({ people: t, extra: n, reduced: s }) {
  const i = D(!1);
  Se(() => {
    i.current = !0;
  }, []);
  const d = (c) => {
    !c || c.dataset.shown || (c.dataset.shown = "1", !(!i.current || s) && c.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ));
  };
  return /* @__PURE__ */ a("div", { className: C.group, role: "group", "aria-label": "People on this page", children: [
    t.map((c) => /* @__PURE__ */ a("span", { className: C.lift, ref: d, children: [
      /* @__PURE__ */ e(Ce, { person: c, className: C.groupAvatar }),
      /* @__PURE__ */ e("span", { className: C.tip, "aria-hidden": "true", children: c.name })
    ] }, c.name)),
    n > 0 && /* @__PURE__ */ e("span", { ref: d, className: `${C.lift} ${C.overflow}`, role: "img", "aria-label": `${n} more people on this page`, children: /* @__PURE__ */ a("span", { "aria-hidden": "true", children: [
      "+",
      n
    ] }) }, `more-${n}`)
  ] });
}
function Xn({ open: t, reduced: n, ids: s, brand: i, user: d, returnFocus: c, onClose: p, children: k }) {
  const l = D(null), [h, x] = I(t);
  t && !h && x(!0);
  const N = D(null);
  if (U(() => {
    const $ = l.current;
    if (!$) return;
    if (t) {
      n || $.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), ($.querySelector('[aria-current="page"]') ?? $).focus();
      return;
    }
    const g = () => {
      x(!1), c.current?.focus();
    };
    if (n) return g();
    const _ = getComputedStyle($).transform, j = $.animate([{ transform: _ === "none" ? "none" : _ }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    j.onfinish = g;
  }, [t, h, n, c]), Se(() => {
    if (!t) return;
    const $ = (g) => {
      if (g.key === "Escape" && (g.preventDefault(), p()), g.key === "Tab" && l.current) {
        const _ = [...l.current.querySelectorAll("button:not([disabled])")].filter((w) => w.offsetParent), j = _[0], q = _[_.length - 1];
        g.shiftKey && document.activeElement === j ? (g.preventDefault(), q?.focus()) : !g.shiftKey && document.activeElement === q && (g.preventDefault(), j?.focus());
      }
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  }, [t, p]), !h) return null;
  const S = ($) => {
    $.button !== 0 || $.target.closest("button") || (N.current = { x: $.clientX, dx: 0, t: performance.now() }, $.currentTarget.setPointerCapture($.pointerId));
  }, M = ($) => {
    const g = N.current;
    g && (g.dx = Math.min(0, $.clientX - g.x), $.currentTarget.style.transform = g.dx ? `translateX(${g.dx}px)` : "none");
  }, z = ($) => {
    const g = N.current;
    if (N.current = null, !g) return;
    const _ = -g.dx / Math.max(1, performance.now() - g.t);
    if (-g.dx > $.currentTarget.offsetWidth / 3 || _ > 0.6) p();
    else {
      const j = $.currentTarget;
      j.animate([{ transform: j.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), j.style.transform = "none";
    }
  };
  return /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ e("div", { className: C.scrim, "aria-hidden": "true", "data-open": t || void 0, onClick: p }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: l,
        className: C.sheet,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${s}-sheet-title`,
        tabIndex: -1,
        onPointerDown: S,
        onPointerMove: M,
        onPointerUp: z,
        onPointerCancel: z,
        children: [
          /* @__PURE__ */ e("h2", { className: C.srOnly, id: `${s}-sheet-title`, children: "Navigation" }),
          /* @__PURE__ */ e(kt, { brand: i, onClose: p }),
          k,
          /* @__PURE__ */ e($t, { user: d })
        ]
      }
    )
  ] });
}
const Zn = "_sidebar_17h6e_1", Qn = "_srOnly_17h6e_55", Jn = "_switcherText_17h6e_68", ea = "_searchClip_17h6e_69", ta = "_sectionText_17h6e_70 _groupLabel_1ba00_103", na = "_name_17h6e_71 _label_1ba00_81", aa = "_trail_17h6e_72", ra = "_composerField_17h6e_73", oa = "_composerNote_17h6e_74", sa = "_storage_17h6e_75", ia = "_userText_17h6e_76", ca = "_userHint_17h6e_77", la = "_chevron_17h6e_78", da = "_header_17h6e_94", ua = "_switcher_17h6e_68", ha = "_markSwap_17h6e_124", pa = "_mark_17h6e_124", ma = "_markFace_17h6e_137", _a = "_markSmall_17h6e_160", fa = "_workspaceName_17h6e_170", ga = "_workspaceMeta_17h6e_176", va = "_searchRow_17h6e_195", ba = "_toggle_17h6e_204", ya = "_scroll_17h6e_227", Na = "_stack_17h6e_236", wa = "_panel_17h6e_237", ka = "_section_17h6e_70", $a = "_footer_17h6e_240", xa = "_sectionTitle_17h6e_255", Sa = "_divider_17h6e_270", Ta = "_list_17h6e_294 _list_1ba00_96", Ma = "_item_17h6e_299", Ca = "_row_17h6e_309 _row_1ba00_3", za = "_highlight_17h6e_320 _current_1ba00_51", La = "_lead_17h6e_324 _icon_1ba00_61", ja = "_match_17h6e_340", Aa = "_unread_17h6e_351", Oa = "_railDot_17h6e_361", Da = "_dot_17h6e_386", Ia = "_composerWrap_17h6e_426", Ea = "_composer_17h6e_73", Ha = "_plus_17h6e_461", Fa = "_composerLabel_17h6e_476", Pa = "_composerInput_17h6e_482", Ba = "_composerTrigger_17h6e_506", Ra = "_empty_17h6e_520", qa = "_showAll_17h6e_535", Va = "_storageFold_17h6e_549", Wa = "_storageHead_17h6e_567", Ka = "_storageLabel_17h6e_574", Ga = "_percent_17h6e_586", Ya = "_track_17h6e_593", Ua = "_fill_17h6e_601", Xa = "_storageDetail_17h6e_616", Za = "_user_17h6e_76", Qa = "_userName_17h6e_647", Ja = "_userStatus_17h6e_655", y = {
  sidebar: Zn,
  srOnly: Qn,
  switcherText: Jn,
  searchClip: ea,
  sectionText: ta,
  name: na,
  trail: aa,
  composerField: ra,
  composerNote: oa,
  storage: sa,
  userText: ia,
  userHint: ca,
  chevron: la,
  header: da,
  switcher: ua,
  markSwap: ha,
  mark: pa,
  markFace: ma,
  markSmall: _a,
  workspaceName: fa,
  workspaceMeta: ga,
  searchRow: va,
  toggle: ba,
  scroll: ya,
  stack: Na,
  panel: wa,
  section: ka,
  footer: $a,
  sectionTitle: xa,
  divider: Sa,
  list: Ta,
  item: Ma,
  row: Ca,
  highlight: za,
  lead: La,
  match: ja,
  unread: Aa,
  railDot: Oa,
  dot: Da,
  composerWrap: Ia,
  composer: Ea,
  plus: Ha,
  composerLabel: Fa,
  composerInput: Pa,
  composerTrigger: Ba,
  empty: Ra,
  showAll: qa,
  storageFold: Va,
  storageHead: Wa,
  storageLabel: Ka,
  percent: Ga,
  track: Ya,
  fill: Ua,
  storageDetail: Xa,
  user: Za,
  userName: Qa,
  userStatus: Ja
}, rt = 32, ot = "cubic-bezier(0.22, 1, 0.36, 1)", st = ["blue", "green", "violet", "amber", "coral", "slate"], er = 0.9, He = (t, n) => t.toLowerCase().includes(n.toLowerCase());
function mi({
  workspaces: t,
  user: n,
  workspaceId: s,
  defaultWorkspaceId: i,
  onWorkspaceIdChange: d,
  activeId: c,
  defaultActiveId: p,
  onActiveIdChange: k,
  presence: l,
  defaultPresence: h = "active",
  onPresenceChange: x,
  onFavoritesReorder: N,
  onProjectCreate: S,
  className: M,
  defaultCollapsed: z = !1,
  onCollapsedChange: $
}) {
  const g = We(), _ = Oe(), [j, q] = xe(s, i ?? t[0]?.id), [w, o] = xe(c, p), [T, F] = xe(l, h), [A, E] = I(z), [X, re] = I(""), [W, J] = I(""), [ee, he] = I(!1), Q = D(null), ce = D(null), H = t.find((v) => v.id === j) ?? t[0], ne = T === "away", se = X.trim() !== "", le = D(null);
  if (!le.current) {
    const v = new qe(z ? 0 : 1, { omega: Ye, eps: 5e-4 }), Z = new Ve((Y) => (v.step(Y), Q.current?.style.setProperty("--open", String(Math.round(v.x * 1e4) / 1e4)), !v.resting));
    le.current = { spring: v, ticker: Z };
  }
  U(() => {
    const { spring: v, ticker: Z } = le.current;
    if (v.target = A ? 0 : 1, g || !Q.current?.dataset.ready) {
      Z.stop(), v.snap(), Q.current?.style.setProperty("--open", String(v.x)), Q.current && (Q.current.dataset.ready = "1");
      return;
    }
    Z.kick();
  }, [A, g]), U(() => () => le.current?.ticker.stop(), []);
  const L = je(() => {
    const v = !A;
    E(v), J(v ? "Sidebar collapsed" : "Sidebar expanded"), $?.(v);
  }, [A, $]);
  U(() => {
    const v = ce.current;
    if (!v || v.workspaceId !== H.id) return;
    const Z = H.projects.find((Y) => !v.known.has(Y.id));
    Z && (ce.current = null, Q.current?.querySelector(`[data-row-id="${CSS.escape(Z.id)}"]`)?.focus(), J(`Created ${Z.name}`));
  }), Ge(Q, L);
  const P = (v) => {
    o(v.id), k?.(v.id, v, H);
  }, K = (v) => {
    v.id !== H.id && (q(v.id), d?.(v.id, v), re(""), ce.current = null, J(`Switched to ${v.name}`));
  }, me = (v) => {
    F(v), x?.(v), J(`Status set to ${v}`);
  }, G = se ? H.favorites.filter((v) => He(v.name, X)) : H.favorites, de = se ? H.projects.filter((v) => He(v.name, X)) : H.projects, ve = G.length + de.length, R = !!N && !se, be = !!S && !se, _e = (v) => {
    if (re(v), v.trim()) {
      const Z = H.favorites.filter((Y) => He(Y.name, v)).length + H.projects.filter((Y) => He(Y.name, v)).length;
      J(Z ? `${Z} result${Z === 1 ? "" : "s"}` : `No results for ${v.trim()}`);
    } else X && J("Showing all favorites and projects");
  }, ye = (v, Z) => {
    const Y = [...H.favorites], [ke] = Y.splice(v, 1);
    Y.splice(Z, 0, ke), N?.(H.id, Y), J(`${ke.name} moved to position ${Z + 1} of ${Y.length}`);
  }, oe = H.storage, we = oe && oe.total > 0 ? Math.min(1, Math.max(0, oe.used / oe.total)) : 0, fe = Math.round(we * 100), Ne = we >= er;
  return /* @__PURE__ */ a(
    "nav",
    {
      ref: Q,
      "data-fold-shortcut": "",
      id: `${_}-sidebar`,
      className: `${y.sidebar}${M ? ` ${M}` : ""}`,
      "aria-label": "Workspace",
      "data-rail": A || void 0,
      children: [
        /* @__PURE__ */ a("div", { className: y.header, "aria-hidden": ee || void 0, children: [
          /* @__PURE__ */ e(rr, { workspaces: t, workspace: H, rail: A, reduced: g, onSelect: K, onOpenChange: he }),
          /* @__PURE__ */ a("div", { className: y.searchRow, children: [
            /* @__PURE__ */ e("div", { className: y.searchClip, "data-rail-hidden": "", inert: A || void 0, children: /* @__PURE__ */ e(
              vt,
              {
                id: `${_}-search`,
                label: "Search favorites and projects",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search",
                ...ft("search"),
                value: X,
                onValueChange: _e,
                onKeyDown: (v) => {
                  De(v) || v.key === "Escape" && X && (v.preventDefault(), _e(""));
                }
              }
            ) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: y.toggle,
                "aria-label": A ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !A,
                "aria-controls": `${_}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: L,
                children: /* @__PURE__ */ e(Ae, { folded: A })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: y.scroll, "aria-hidden": ee || void 0, children: /* @__PURE__ */ e(Ke, { swapKey: H.id, reduced: g, className: y.stack, children: /* @__PURE__ */ e("div", { className: y.panel, "data-swap-item": "0", children: se && ve === 0 ? /* @__PURE__ */ a("div", { className: y.empty, children: [
          /* @__PURE__ */ a("p", { children: [
            "Nothing matches “",
            X.trim(),
            "”"
          ] }),
          /* @__PURE__ */ a("span", { children: [
            "Search looks at favorites and projects in ",
            H.name,
            "."
          ] }),
          /* @__PURE__ */ e(Me, { variant: "secondary", size: "sm", className: y.showAll, onClick: () => _e(""), children: "Show all projects" })
        ] }) : /* @__PURE__ */ a(O, { children: [
          G.length > 0 && /* @__PURE__ */ a(it, { id: `${_}-${H.id}-favorites`, title: "Favorites", children: [
            R && /* @__PURE__ */ e("p", { className: y.srOnly, id: `${_}-hint`, children: "Drag, or press Alt with the up and down arrows, to reorder." }),
            /* @__PURE__ */ e(
              nr,
              {
                items: G,
                current: w,
                hint: `${_}-hint`,
                query: X,
                rail: A,
                reorderable: R,
                reduced: g,
                onOpen: P,
                onMove: ye
              },
              H.id
            )
          ] }),
          (de.length > 0 || be) && /* @__PURE__ */ a(it, { id: `${_}-${H.id}-projects`, title: "Projects", children: [
            /* @__PURE__ */ e("ul", { className: y.list, children: de.map((v) => /* @__PURE__ */ e("li", { className: y.item, children: /* @__PURE__ */ e(
              xt,
              {
                id: v.id,
                name: v.name,
                query: X,
                rail: A,
                current: w === v.id,
                unread: v.unread,
                lead: /* @__PURE__ */ e("span", { className: y.dot, "data-tone": v.tone }),
                onClick: () => P(v)
              }
            ) }, v.id)) }),
            be && /* @__PURE__ */ e(
              ar,
              {
                id: `${_}-${H.id}-composer`,
                tone: st[H.projects.length % st.length],
                taken: H.projects.map((v) => v.name),
                rail: A,
                reduced: g,
                onCreate: (v, Z) => {
                  ce.current = { workspaceId: H.id, known: new Set(H.projects.map((Y) => Y.id)) }, S?.({ workspaceId: H.id, name: v, tone: Z });
                }
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ a("div", { className: y.footer, "aria-hidden": ee || void 0, children: [
          oe && /* @__PURE__ */ e("div", { className: y.storageFold, "data-rail-hidden": "", inert: A || void 0, children: /* @__PURE__ */ a("div", { className: y.storage, children: [
            /* @__PURE__ */ a("div", { className: y.storageHead, children: [
              /* @__PURE__ */ e("span", { className: y.storageLabel, "data-full": Ne || void 0, children: /* @__PURE__ */ e(ge, { text: Ne ? "Storage almost full" : "Storage", reduced: g }) }),
              /* @__PURE__ */ e("span", { className: y.percent, children: /* @__PURE__ */ e(Fe, { value: `${fe}%`, reduced: g }) })
            ] }),
            /* @__PURE__ */ e(
              "div",
              {
                className: y.track,
                role: "meter",
                "aria-label": "Storage used",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": fe,
                "aria-valuetext": `${fe}%, ${oe.used} of ${oe.total} GB`,
                children: /* @__PURE__ */ e("span", { className: y.fill, "data-full": Ne || void 0, style: { transform: `scaleX(${we})` } })
              }
            ),
            /* @__PURE__ */ e("span", { className: y.storageDetail, children: /* @__PURE__ */ e(ge, { text: `${oe.used} GB of ${oe.total} GB`, reduced: g }) })
          ] }) }),
          /* @__PURE__ */ e(ie, { content: `${n.name}, ${ne ? "away" : "active"}`, disabled: !A, side: "right", children: /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: y.user,
              "aria-label": ne ? `${n.name}, away. Set status to active` : `${n.name}, active. Set status to away`,
              onClick: () => me(ne ? "active" : "away"),
              children: [
                /* @__PURE__ */ e(Ce, { person: n, size: 36, presence: ne ? "away" : "online" }),
                /* @__PURE__ */ a("span", { className: y.userText, children: [
                  /* @__PURE__ */ e("span", { className: y.userName, children: n.name }),
                  /* @__PURE__ */ e("span", { className: y.userStatus, children: /* @__PURE__ */ e(bt, { children: ne ? "Away" : "Active" }) })
                ] }),
                /* @__PURE__ */ e("span", { className: y.userHint, children: /* @__PURE__ */ e(ge, { text: ne ? "Set active" : "Set away", reduced: g }) })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ e("p", { className: y.srOnly, role: "status", "aria-live": "polite", children: W })
      ]
    }
  );
}
function it({ id: t, title: n, children: s }) {
  return /* @__PURE__ */ a("section", { className: y.section, "aria-labelledby": t, children: [
    /* @__PURE__ */ a("h2", { className: y.sectionTitle, id: t, children: [
      /* @__PURE__ */ e("span", { className: y.sectionText, children: n }),
      /* @__PURE__ */ e("span", { className: y.divider, "aria-hidden": "true" })
    ] }),
    s
  ] });
}
function tr({ text: t, query: n }) {
  const s = n.trim(), i = s ? t.toLowerCase().indexOf(s.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(O, { children: t }) : /* @__PURE__ */ a(O, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: y.match, children: t.slice(i, i + s.length) }),
    t.slice(i + s.length)
  ] });
}
function xt({ id: t, name: n, query: s, rail: i, current: d, unread: c, lead: p, describedBy: k, onClick: l, onKeyDown: h }) {
  return /* @__PURE__ */ e(ie, { content: n, disabled: !i, side: "right", children: /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: y.row,
      "data-row-id": t,
      "aria-current": d ? "page" : void 0,
      "aria-describedby": k,
      onClick: l,
      onKeyDown: h,
      children: [
        d && /* @__PURE__ */ e("span", { className: y.highlight, "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: y.lead, children: p }),
        /* @__PURE__ */ e("span", { className: y.name, "data-unread": c || void 0, children: /* @__PURE__ */ e(tr, { text: n, query: s }) }),
        /* @__PURE__ */ e("span", { className: y.trail, children: c && /* @__PURE__ */ e("span", { className: y.unread, children: /* @__PURE__ */ e("span", { className: y.srOnly, children: ", new activity" }) }) }),
        /* @__PURE__ */ e("span", { className: y.railDot, "aria-hidden": "true", "data-on": c || void 0 })
      ]
    }
  ) });
}
function nr({ items: t, current: n, hint: s, query: i, rail: d, reorderable: c, reduced: p, onOpen: k, onMove: l }) {
  const h = D(null), x = D(/* @__PURE__ */ new Map()), N = D(null), S = D(null), [M, z] = I(null);
  U(() => {
    const w = h.current;
    if (!w) return;
    for (const T of w.querySelectorAll(":scope > li")) {
      const F = T.dataset.id, A = x.current.get(F), E = T.offsetTop;
      x.current.set(F, E), !(A === void 0 || A === E || p || F === N.current?.id) && T.animate([{ transform: `translateY(${A - E}px)` }, { transform: "none" }], { duration: 300, easing: ot });
    }
    const o = N.current;
    o?.moved && (o.el.style.transform = `translateY(${o.startY + o.pointer - o.el.offsetTop}px)`), S.current && (w.querySelector(`li[data-id="${CSS.escape(S.current)}"] button`)?.focus(), S.current = null);
  });
  const $ = gt(), g = (w, o, T) => {
    !c || w.button !== 0 || !w.isPrimary || (N.current = { id: o, origin: w.clientY, pointer: 0, startY: w.currentTarget.offsetTop, index: T, moved: !1, el: w.currentTarget }, $(w, {
      threshold: 4,
      onMove: ({ y: F }) => _(F),
      onEnd: (F, A) => {
        A && N.current && N.current.index !== T && l(N.current.index, T), j();
      }
    }));
  }, _ = (w) => {
    const o = N.current;
    if (!o) return;
    const T = w - o.origin;
    if (!o.moved && Math.abs(T) < 4) return;
    o.moved || (o.moved = !0, z(o.id));
    const F = (t.length - 1) * rt;
    o.pointer = Math.max(-o.startY - 6, Math.min(F - o.startY + 6, T));
    const A = Math.max(0, Math.min(t.length - 1, Math.round((o.startY + o.pointer) / rt)));
    A !== o.index ? (l(o.index, A), o.index = A) : o.el.style.transform = `translateY(${o.startY + o.pointer - o.el.offsetTop}px)`;
  }, j = () => {
    const w = N.current;
    if (N.current = null, !w?.moved) return;
    z(null);
    const o = w.el.style.transform || "none";
    w.el.style.transform = "", p || w.el.animate([{ transform: o }, { transform: "none" }], { duration: 280, easing: ot });
  }, q = (w, o, T) => {
    if (!c || !w.altKey || w.key !== "ArrowUp" && w.key !== "ArrowDown") return;
    w.preventDefault();
    const F = o + (w.key === "ArrowUp" ? -1 : 1);
    F < 0 || F >= t.length || (S.current = T, l(o, F));
  };
  return /* @__PURE__ */ e("ul", { ref: h, className: y.list, style: { overflowAnchor: "none" }, children: t.map((w, o) => /* @__PURE__ */ e(
    "li",
    {
      "data-id": w.id,
      className: y.item,
      "data-dragging": M === w.id || void 0,
      onPointerDown: (T) => g(T, w.id, o),
      children: /* @__PURE__ */ e(
        xt,
        {
          name: w.name,
          query: i,
          rail: d,
          current: n === w.id,
          describedBy: c ? s : void 0,
          lead: w.icon,
          onClick: () => k(w),
          onKeyDown: (T) => q(T, o, w.id)
        }
      )
    },
    w.id
  )) });
}
function ar({ id: t, tone: n, taken: s, rail: i, reduced: d, onCreate: c }) {
  const [p, k] = I(!1), [l, h] = I(""), [x, N] = I(""), S = D(null), M = D(null), z = D(!1);
  U(() => {
    p ? S.current?.focus() : z.current && M.current?.focus(), z.current = !1;
  }, [p]);
  const $ = (_) => {
    z.current = _, k(!1), h(""), N("");
  }, g = (_) => {
    _?.preventDefault();
    const j = l.trim();
    if (!j) return $(!0);
    if (s.some((q) => q.toLowerCase() === j.toLowerCase())) {
      N(`There is already a project named ${j}`);
      return;
    }
    $(!1), c(j, n);
  };
  return /* @__PURE__ */ e("div", { className: y.composerWrap, children: /* @__PURE__ */ a("form", { className: y.composer, "data-state": p ? "open" : "idle", onSubmit: g, children: [
    /* @__PURE__ */ e("span", { className: y.lead, "aria-hidden": "true", children: p ? /* @__PURE__ */ e("span", { className: y.dot, "data-tone": n, "data-hollow": "" }) : /* @__PURE__ */ e("span", { className: y.plus, children: /* @__PURE__ */ e(V, { name: "plus", size: 15 }) }) }),
    /* @__PURE__ */ e("span", { className: y.composerField, children: p ? /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        className: y.composerInput,
        maxLength: 32,
        placeholder: "Project name",
        "aria-label": "Project name",
        "aria-describedby": `${t}-help`,
        "aria-invalid": x ? !0 : void 0,
        autoComplete: "off",
        enterKeyHint: "done",
        value: l,
        onChange: (_) => {
          h(_.target.value), N("");
        },
        onKeyDown: (_) => {
          De(_) || _.key === "Escape" && (_.preventDefault(), $(!0));
        },
        onBlur: () => {
          l.trim() && !x ? g() : l.trim() || $(!1);
        }
      }
    ) : /* @__PURE__ */ e("span", { className: y.composerLabel, "aria-hidden": "true", children: "New project" }) }),
    /* @__PURE__ */ e("span", { className: y.composerNote, "aria-hidden": "true", children: x ? "Name taken" : "" }),
    !p && /* @__PURE__ */ e(ie, { content: "New project", disabled: !i, side: "right", children: /* @__PURE__ */ e(
      "button",
      {
        ref: M,
        type: "button",
        className: y.composerTrigger,
        onClick: () => {
          d || S.current?.focus(), k(!0);
        },
        children: "New project"
      }
    ) }),
    /* @__PURE__ */ e("span", { className: y.srOnly, id: `${t}-help`, children: "Press Enter to create the project or Escape to cancel." }),
    /* @__PURE__ */ e("span", { className: y.srOnly, id: `${t}-error`, role: "alert", children: x })
  ] }) });
}
function ct({ logo: t, small: n }) {
  return /* @__PURE__ */ e("span", { className: `${y.mark}${n ? ` ${y.markSmall}` : ""}`, "aria-hidden": "true", children: "image" in t ? /* @__PURE__ */ e("span", { className: y.markFace, "data-photo": "", children: /* @__PURE__ */ e("img", { src: t.image, alt: "", draggable: !1 }) }) : /* @__PURE__ */ e("span", { className: y.markFace, "data-logo": "", style: { background: t.color }, children: t.icon }) });
}
function rr({ workspaces: t, workspace: n, rail: s, reduced: i, onSelect: d, onOpenChange: c }) {
  const [p, k] = I(!1);
  return /* @__PURE__ */ e(
    Je,
    {
      open: p,
      onOpenChange: (l) => {
        k(l), c(l);
      },
      align: "start",
      trigger: /* @__PURE__ */ e(ie, { content: n.name, disabled: !s || p, side: "right", children: /* @__PURE__ */ a("button", { type: "button", className: y.switcher, "aria-label": `${n.name}, ${n.plan} plan. Switch workspace`, children: [
        /* @__PURE__ */ e(Ke, { swapKey: n.id, reduced: i, className: y.markSwap, children: /* @__PURE__ */ e("span", { "data-swap-item": "0", children: /* @__PURE__ */ e(ct, { logo: n.logo }) }) }),
        /* @__PURE__ */ a("span", { className: y.switcherText, children: [
          /* @__PURE__ */ e("span", { className: y.workspaceName, children: /* @__PURE__ */ e(bt, { children: n.name }) }),
          /* @__PURE__ */ e("span", { className: y.workspaceMeta, children: /* @__PURE__ */ e(ge, { text: `${n.plan} · ${n.members}`, reduced: i }) })
        ] }),
        /* @__PURE__ */ e(V, { name: "chevrons-up-down", className: y.chevron })
      ] }) }),
      items: [
        {
          type: "radio",
          label: "Switch workspace",
          value: n.id,
          onValueChange: (l) => d(t.find((h) => h.id === l)),
          options: t.map((l) => ({
            value: l.id,
            label: l.name,
            description: `${l.plan} plan · ${l.members}`,
            icon: /* @__PURE__ */ e(ct, { logo: l.logo, small: !0 })
          }))
        }
      ]
    }
  );
}
const or = "_root_v5kg3_1", sr = "_ghost_v5kg3_16", ir = "_srOnly_v5kg3_48", cr = "_shell_v5kg3_65", lr = "_sidebar_v5kg3_78", dr = "_composeText_v5kg3_103", ur = "_navLabel_v5kg3_104 _label_1ba00_81", hr = "_navTrail_v5kg3_105", pr = "_sectionTitle_v5kg3_106", mr = "_chevron_v5kg3_107", _r = "_accountText_v5kg3_108", fr = "_composeSlot_v5kg3_122", gr = "_compose_v5kg3_103", vr = "_composeInner_v5kg3_148", br = "_nav_v5kg3_104", yr = "_navList_v5kg3_167 _list_1ba00_96", Nr = "_navItem_v5kg3_171 _row_1ba00_3", wr = "_navActive_v5kg3_182 _current_1ba00_51", kr = "_navIcon_v5kg3_186 _icon_1ba00_61", $r = "_navCount_v5kg3_199 _count_1ba00_88", xr = "_navDot_v5kg3_210", Sr = "_navDotFace_v5kg3_225", Tr = "_swatch_v5kg3_240", Mr = "_section_v5kg3_106", Cr = "_sectionRule_v5kg3_278", zr = "_sectionToggle_v5kg3_288 _groupLabel_1ba00_103", Lr = "_sectionIcon_v5kg3_308", jr = "_account_v5kg3_108", Ar = "_pane_v5kg3_365", Or = "_paneHeader_v5kg3_373", Dr = "_paneTitle_v5kg3_384", Ir = "_paneToggle_v5kg3_391", Er = "_title_v5kg3_414", Hr = "_titleText_v5kg3_422", Fr = "_summary_v5kg3_427", Pr = "_num_v5kg3_433", Br = "_unreadClause_v5kg3_437", Rr = "_viewport_v5kg3_443", qr = "_list_v5kg3_450", Vr = "_row_v5kg3_454", Wr = "_rowMain_v5kg3_470", Kr = "_dot_v5kg3_485", Gr = "_rowText_v5kg3_496", Yr = "_rowTop_v5kg3_502", Ur = "_sender_v5kg3_510", Xr = "_subject_v5kg3_516", Zr = "_rowLabels_v5kg3_520", Qr = "_meta_v5kg3_531", Jr = "_starMark_v5kg3_547", eo = "_line_v5kg3_556", to = "_preview_v5kg3_563", no = "_actions_v5kg3_568", ao = "_action_v5kg3_568", ro = "_empty_v5kg3_647", oo = "_statusBar_v5kg3_663", so = "_statusText_v5kg3_674", io = "_undo_v5kg3_688", co = "_composer_v5kg3_694", lo = "_composerForm_v5kg3_708", uo = "_composerHeader_v5kg3_713", ho = "_field_v5kg3_727", po = "_body_v5kg3_748", mo = "_composerFooter_v5kg3_776", f = {
  root: or,
  ghost: sr,
  srOnly: ir,
  shell: cr,
  sidebar: lr,
  composeText: dr,
  navLabel: ur,
  navTrail: hr,
  sectionTitle: pr,
  chevron: mr,
  accountText: _r,
  composeSlot: fr,
  compose: gr,
  composeInner: vr,
  nav: br,
  navList: yr,
  navItem: Nr,
  navActive: wr,
  navIcon: kr,
  navCount: $r,
  navDot: xr,
  navDotFace: Sr,
  swatch: Tr,
  section: Mr,
  sectionRule: Cr,
  sectionToggle: zr,
  sectionIcon: Lr,
  account: jr,
  pane: Ar,
  paneHeader: Or,
  paneTitle: Dr,
  paneToggle: Ir,
  title: Er,
  titleText: Hr,
  summary: Fr,
  num: Pr,
  unreadClause: Br,
  viewport: Rr,
  list: qr,
  row: Vr,
  rowMain: Wr,
  dot: Kr,
  rowText: Gr,
  rowTop: Yr,
  sender: Ur,
  subject: Xr,
  rowLabels: Zr,
  meta: Qr,
  starMark: Jr,
  line: eo,
  preview: to,
  actions: no,
  action: ao,
  empty: ro,
  statusBar: oo,
  statusText: so,
  undo: io,
  composer: co,
  composerForm: lo,
  composerHeader: uo,
  field: ho,
  body: po,
  composerFooter: mo
}, Re = "cubic-bezier(0.22, 1, 0.36, 1)", lt = "Drag a message onto a folder, or use Move to", dt = 720, _o = { trash: { title: "Trash is empty" } }, St = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null }
], Tt = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null }
], Mt = (t, n) => t.some((s) => s.id === n);
function ut(t, n, s) {
  const i = n.folder !== "drafts" && n.folder !== "spam" && n.folder !== "trash";
  return t === "starred" ? i && !!n.starred : t === "all" ? i : Mt(s, t) ? i && n.labelId === t : n.folder === t;
}
const Ue = (t, n) => St.find((s) => s.id === t)?.name ?? Tt.find((s) => s.id === t)?.name ?? n.find((s) => s.id === t)?.name ?? t, fo = (t, n) => Object.fromEntries(Object.keys(n).map((s) => [s, t[s]])), pe = (t) => `“${t.subject}”`, Pe = ["archive", "spam", "trash"], go = (t, n) => `${t} ${n}${t === 1 ? "" : "s"}`;
function _i({
  messages: t,
  labels: n,
  user: s,
  activeId: i,
  defaultActiveId: d = "inbox",
  onActiveIdChange: c,
  onMessageChange: p,
  onSend: k,
  onSaveDraft: l,
  emptyStates: h = _o,
  className: x,
  defaultCollapsed: N = !1,
  onCollapsedChange: S
}) {
  const M = Dt(), z = We(), $ = Oe(), [g, _] = xe(i, d), [j, q] = I(N), [w, o] = I(!1), [T, F] = I(!0), [A, E] = I(!1), [X, re] = I(lt), [W, J] = I(null), [ee, he] = I(!1), [Q, ce] = I(!1), [H, ne] = I(null), [se, le] = I(null), L = D(null), P = D(null), K = D(null), me = D(!1), G = j || w;
  U(() => {
    if (K.current) {
      const r = L.current?.querySelector(`[data-message="${K.current}"]`);
      r && (r.focus(), K.current = null);
    }
    me.current && L.current?.querySelector("[data-compose]")?.focus(), me.current = !1;
  });
  const de = D(null);
  if (!de.current) {
    const r = new qe(N ? 0 : 1, { omega: Ye, eps: 5e-4 }), b = new Ve((B) => (r.step(B), P.current?.style.setProperty(
      "--open",
      String(Math.round(r.x * 1e4) / 1e4)
    ), !r.resting));
    de.current = { spring: r, ticker: b };
  }
  U(() => {
    const { spring: r, ticker: b } = de.current;
    if (r.target = G ? 0 : 1, z || !L.current?.dataset.ready) {
      b.stop(), r.snap(), P.current?.style.setProperty("--open", String(r.x));
      return;
    }
    b.kick();
  }, [G, z]), U(() => () => de.current?.ticker.stop(), []), U(() => {
    const r = L.current;
    if (!r) return;
    o(r.offsetWidth < dt);
    const b = new ResizeObserver(() => o(r.offsetWidth < dt));
    return b.observe(r), requestAnimationFrame(() => r.dataset.ready = "1"), () => b.disconnect();
  }, []);
  const ve = je(() => {
    if (w) return;
    const r = !j;
    q(r), re(r ? "Sidebar collapsed" : "Sidebar expanded"), S?.(r);
  }, [j, w, S]);
  Ge(L, ve);
  const R = (r, b) => {
    re(r), J(b ?? null);
  }, be = (r, b, B, te = !1) => {
    p?.(r, b), R(B, te ? { id: r.id, old: fo(r, b) } : void 0);
  }, _e = (r) => be(r, { starred: !r.starred }, r.starred ? `Removed the star from ${pe(r)}` : `Starred ${pe(r)}`), ye = (r, b) => {
    r.folder !== b && (le((B) => ({ view: b, n: (B?.n ?? 0) + 1 })), be(
      r,
      { folder: b },
      b === "archive" ? `Archived ${pe(r)}` : `Moved ${pe(r)} to ${Ue(b, n)}`,
      !0
    ));
  }, oe = (r, b) => {
    le((B) => ({ view: b, n: (B?.n ?? 0) + 1 })), be(r, { labelId: b }, `Labeled ${pe(r)} ${Ue(b, n)}`);
  }, we = (r) => ye(r, Pe.includes(r.folder) ? "inbox" : "archive"), fe = (r, b) => {
    b === "starred" ? r.starred || _e(r) : Mt(n, b) ? oe(r, b) : b !== "all" && ye(r, b);
  }, Ne = (r) => {
    r.unread && be(r, { unread: !1 }, `Marked ${pe(r)} as read`, !0);
  }, v = () => {
    const r = W && t.find((b) => b.id === W.id);
    !W || !r || (p?.(r, W.old), R(`Restored ${pe(r)}`), K.current = r.id);
  }, Z = (r) => {
    _(r), c?.(r), K.current = null, R(lt);
  }, Y = t.filter((r) => ut(g, r, n)), ke = Y.filter((r) => r.unread).length, ze = (r, b) => {
    if (!b) return null;
    const B = t.filter((te) => ut(r, te, n));
    return b === "unread" ? B.filter((te) => te.unread).length : B.length;
  }, Ie = gt(), Le = (r, b) => {
    if (r.pointerType !== "mouse" || r.button !== 0 || !r.isPrimary) return;
    let B = null, te = !1;
    Ie(r, {
      threshold: 6,
      onMove: ({ x: ae, y: ue }) => {
        te = !0, B = document.elementFromPoint(ae, ue)?.closest("[data-drop]")?.dataset.drop ?? null, ne({ id: b.id, x: ae, y: ue, over: B });
      },
      onEnd: (ae, ue) => {
        te && (ne(null), ue ? R("Drag cancelled") : B && fe(b, B));
      }
    });
  }, $e = (r, b, B, te) => {
    const ae = ze(r, te);
    return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(ie, { content: b, disabled: !G, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: f.navItem,
        "aria-current": g === r ? "page" : void 0,
        "data-drop": r,
        "data-over": H?.over === r || void 0,
        onClick: () => Z(r),
        children: [
          g === r && /* @__PURE__ */ e("span", { className: f.navActive }),
          /* @__PURE__ */ e(
            "span",
            {
              className: f.navIcon,
              "aria-hidden": "true",
              ref: (ue) => {
                ue && se?.view === r && !z && !ue.dataset.pulsed && (ue.dataset.pulsed = "1", ue.animate(
                  [
                    { transform: "scale(1)" },
                    { transform: "scale(1.35)" },
                    { transform: "scale(1)" }
                  ],
                  { duration: 420, easing: Re }
                ));
              },
              children: "icon" in B ? /* @__PURE__ */ e(V, { name: B.icon }) : /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": B.tone })
            },
            se?.view === r ? se.n : 0
          ),
          /* @__PURE__ */ e("span", { className: f.navLabel, children: b }),
          /* @__PURE__ */ e("span", { className: f.navTrail, children: ae ? /* @__PURE__ */ e(
            "span",
            {
              className: f.navCount,
              "data-strong": r === "inbox" && ae > 0 || void 0,
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(Fe, { value: String(ae), reduced: z })
            }
          ) : null }),
          te === "unread" && r === "inbox" && /* @__PURE__ */ e(
            "span",
            {
              className: f.navDot,
              "aria-hidden": "true",
              "data-on": (ae ?? 0) > 0 || void 0,
              children: /* @__PURE__ */ e("span", { className: f.navDotFace })
            }
          ),
          ae ? /* @__PURE__ */ a("span", { className: f.srOnly, children: [
            ", ",
            te === "unread" ? `${ae} unread` : go(ae, "message")
          ] }) : null
        ]
      }
    ) }) }, r);
  }, u = H && t.find((r) => r.id === H.id);
  return /* @__PURE__ */ a("div", { ref: L, "data-fold-shortcut": "", className: x ? `${f.root} ${x}` : f.root, "data-dragging": H ? "" : void 0, children: [
    /* @__PURE__ */ a("section", { className: f.shell, "aria-label": "Mail", children: [
      /* @__PURE__ */ a(
        "div",
        {
          ref: P,
          className: f.sidebar,
          id: `${$}-sidebar`,
          "data-rail": G || void 0,
          "aria-hidden": Q || void 0,
          children: [
            /* @__PURE__ */ e("div", { className: f.composeSlot, children: /* @__PURE__ */ e(ie, { content: "Compose", disabled: !G || ee, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.compose,
                "aria-haspopup": "dialog",
                "data-compose": "",
                style: { visibility: ee ? "hidden" : void 0 },
                onClick: () => he(!0),
                children: /* @__PURE__ */ a("span", { className: f.composeInner, children: [
                  /* @__PURE__ */ e(V, { name: "square-pen" }),
                  /* @__PURE__ */ e("span", { className: f.composeText, children: "Compose" })
                ] })
              }
            ) }) }),
            /* @__PURE__ */ a("nav", { className: f.nav, "aria-label": "Mailboxes", children: [
              /* @__PURE__ */ e("ul", { className: f.navList, children: St.map((r) => $e(r.id, r.name, r, r.count)) }),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${$}-labels`,
                  title: "Labels",
                  icon: "tag",
                  open: T,
                  rail: G,
                  reduced: z,
                  onToggle: () => F((r) => !r),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: n.map((r) => $e(r.id, r.name, r, "all")) })
                }
              ),
              /* @__PURE__ */ e(
                ht,
                {
                  id: `${$}-more`,
                  title: "More",
                  icon: "ellipsis",
                  open: A,
                  rail: G,
                  reduced: z,
                  onToggle: () => E((r) => !r),
                  children: /* @__PURE__ */ e("ul", { className: f.navList, children: Tt.map((r) => $e(r.id, r.name, r, r.count)) })
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: f.account, children: [
              /* @__PURE__ */ e(Ce, { person: s, presence: "online" }),
              /* @__PURE__ */ a("span", { className: f.accountText, children: [
                /* @__PURE__ */ e("span", { children: s.name }),
                s.detail && /* @__PURE__ */ e("span", { children: s.detail })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ a("div", { className: f.pane, children: [
        /* @__PURE__ */ a("header", { className: f.paneHeader, "aria-hidden": Q || void 0, children: [
          /* @__PURE__ */ a("div", { className: f.paneTitle, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.paneToggle,
                "aria-label": G ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !G,
                "aria-controls": `${$}-sidebar`,
                "aria-keyshortcuts": "[",
                disabled: w || void 0,
                onClick: ve,
                children: /* @__PURE__ */ e(Ae, { folded: G })
              }
            ),
            /* @__PURE__ */ e("h2", { className: f.title, id: `${$}-title`, tabIndex: -1, children: /* @__PURE__ */ e(
              ge,
              {
                text: Ue(g, n),
                reduced: z,
                className: f.titleText
              }
            ) })
          ] }),
          /* @__PURE__ */ a("p", { className: f.summary, children: [
            /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
              Fe,
              {
                value: String(Y.length),
                reduced: z
              }
            ) }),
            " ",
            Y.length === 1 ? "message" : "messages",
            ke > 0 && /* @__PURE__ */ e("span", { className: f.unreadClause, children: /* @__PURE__ */ a("span", { children: [
              ",",
              " ",
              /* @__PURE__ */ e("span", { className: f.num, children: /* @__PURE__ */ e(
                Fe,
                {
                  value: String(ke),
                  reduced: z
                }
              ) }),
              " ",
              "unread"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: f.viewport, "aria-hidden": Q || void 0, children: /* @__PURE__ */ e(Ke, { swapKey: g, reduced: z, children: /* @__PURE__ */ e("div", { className: f.page, "data-swap-item": "0", children: Y.length === 0 && h[g] ? /* @__PURE__ */ a("div", { className: f.empty, children: [
          /* @__PURE__ */ e("p", { children: h[g].title }),
          h[g].body && /* @__PURE__ */ e("span", { children: h[g].body })
        ] }) : /* @__PURE__ */ e(
          vo,
          {
            messages: Y,
            labels: n,
            labelledBy: `${$}-title`,
            draggingId: H?.id,
            reduced: z,
            onRead: Ne,
            onStar: _e,
            onQuick: we,
            onMove: ye,
            onLabel: oe,
            onDragStart: Le,
            onMenuChange: ce
          }
        ) }) }) }),
        /* @__PURE__ */ a("div", { className: f.statusBar, children: [
          /* @__PURE__ */ e("p", { className: f.statusText, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: X, reduced: z }) }),
          /* @__PURE__ */ e("p", { className: f.srOnly, role: "status", "aria-live": "polite", children: X }),
          W && /* @__PURE__ */ a(
            Me,
            {
              variant: "ghost",
              size: "sm",
              className: f.undo,
              "aria-hidden": Q || void 0,
              onClick: v,
              children: [
                /* @__PURE__ */ e(V, { name: "undo-2" }),
                "Undo"
              ]
            }
          )
        ] })
      ] }),
      ee && /* @__PURE__ */ e(
        No,
        {
          reduced: z,
          onClose: (r) => {
            he(!1), me.current = !0, r.kind === "sent" && (k?.(r.draft), R(`Sent ${r.draft.subject ? `“${r.draft.subject}”` : "your message"}`)), r.kind === "draft" && (l?.(r.draft), R("Draft saved")), r.kind === "discarded" && R("Draft discarded");
          }
        }
      )
    ] }),
    H && u && It(
      /* @__PURE__ */ a(
        "div",
        {
          ...M,
          className: f.ghost,
          style: {
            ...M.style,
            transform: `translate(${H.x + 12}px, ${H.y + 10}px)`,
            colorScheme: L.current ? getComputedStyle(L.current).colorScheme : void 0
          },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e(V, { name: "mail" }),
            /* @__PURE__ */ e("span", { children: u.subject })
          ]
        }
      ),
      document.body
    )
  ] });
}
function ht({
  id: t,
  title: n,
  icon: s,
  open: i,
  rail: d,
  reduced: c,
  onToggle: p,
  children: k
}) {
  const [l, h] = I(i);
  return i && !l && h(!0), /* @__PURE__ */ a("div", { className: f.section, children: [
    /* @__PURE__ */ e("span", { className: f.sectionRule, "aria-hidden": "true" }),
    /* @__PURE__ */ e(ie, { content: n, disabled: !d, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: f.sectionToggle,
        "aria-expanded": i,
        "aria-controls": t,
        onClick: p,
        children: [
          /* @__PURE__ */ e(V, { name: s, className: f.sectionIcon }),
          /* @__PURE__ */ e("span", { className: f.sectionTitle, children: n }),
          /* @__PURE__ */ e(V, { name: "chevron-right", size: 14, className: f.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(et, { id: t, open: i, reduced: c, onClosed: () => h(!1), children: /* @__PURE__ */ e("div", { children: l && k }) })
  ] });
}
function vo({
  messages: t,
  labels: n,
  labelledBy: s,
  draggingId: i,
  reduced: d,
  onRead: c,
  onStar: p,
  onQuick: k,
  onMove: l,
  onLabel: h,
  onDragStart: x,
  onMenuChange: N
}) {
  const [S, M] = I([]), z = D(t), $ = D(null), g = D(null), _ = (o, T) => o.some((F) => F.id === T);
  U(() => {
    const o = z.current;
    z.current = t;
    const T = o.filter((A) => !_(t, A.id));
    (T.length || S.some((A) => _(t, A.m.id))) && M((A) => [
      ...A.filter((E) => !_(t, E.m.id)),
      ...d ? [] : T.map((E) => ({ m: E, at: o.indexOf(E) }))
    ]);
    const F = g.current;
    F && !_(t, F.from) && (g.current = null, F.to && $.current?.querySelector(`[data-message="${F.to}"]`)?.focus());
  }, [t, S, d]);
  const j = [...t];
  for (const { m: o, at: T } of S)
    _(j, o.id) || j.splice(Math.min(T, j.length), 0, o);
  const q = (o, T) => {
    g.current = { from: o.id, to: (t[T + 1] ?? t[T - 1])?.id ?? null }, k(o);
  }, w = (o, T, F) => {
    const A = o.key.toLowerCase();
    o.metaKey || o.ctrlKey || o.altKey || (A === "s" ? (o.preventDefault(), p(T)) : A === "e" && (o.preventDefault(), q(T, F)));
  };
  return /* @__PURE__ */ e("ul", { ref: $, className: f.list, "aria-labelledby": s, children: j.map((o) => {
    const T = !_(t, o.id), F = t.findIndex((E) => E.id === o.id), A = n.find((E) => E.id === o.labelId);
    return /* @__PURE__ */ a(
      "li",
      {
        className: f.row,
        "data-unread": o.unread || void 0,
        "data-dragging": i === o.id || void 0,
        inert: T || void 0,
        "aria-hidden": T || void 0,
        ref: (E) => {
          if (E) {
            if (!T) {
              E.dataset.leaving && (delete E.dataset.leaving, E.getAnimations().forEach((X) => X.cancel()));
              return;
            }
            E.dataset.leaving || (E.dataset.leaving = "1", E.animate(
              [
                { height: `${E.offsetHeight}px`, opacity: 1 },
                { height: "0px", opacity: 0 }
              ],
              { duration: 320, easing: Re, fill: "forwards" }
            ).onfinish = () => M((X) => X.filter((re) => re.m.id !== o.id)));
          }
        },
        children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: f.rowMain,
              "data-message": o.id,
              "aria-keyshortcuts": "E S",
              onClick: () => c(o),
              onKeyDown: (E) => w(E, o, F),
              onPointerDown: (E) => x(E, o),
              children: [
                o.unread && /* @__PURE__ */ e("span", { className: f.dot }),
                /* @__PURE__ */ e(Ce, { person: o.from, size: 36 }),
                /* @__PURE__ */ a("span", { className: f.rowText, children: [
                  /* @__PURE__ */ a("span", { className: f.rowTop, children: [
                    /* @__PURE__ */ e("span", { className: f.sender, children: o.folder === "sent" ? `To ${o.from.name}` : o.from.name }),
                    /* @__PURE__ */ e("span", { className: f.rowLabels, "aria-hidden": "true", children: A && /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": A.tone }) }),
                    /* @__PURE__ */ a("span", { className: f.meta, children: [
                      o.starred && /* @__PURE__ */ e("span", { className: f.starMark, "aria-hidden": "true", children: /* @__PURE__ */ e(V, { name: "star", size: 12 }) }),
                      /* @__PURE__ */ e("time", { children: o.time })
                    ] })
                  ] }),
                  /* @__PURE__ */ a("span", { className: f.line, children: [
                    /* @__PURE__ */ e("span", { className: f.subject, children: o.subject }),
                    /* @__PURE__ */ e("span", { className: f.preview, children: o.preview })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: f.srOnly, children: [o.unread && "unread", o.starred && "starred", A && `labeled ${A.name}`].filter(Boolean).map((E) => `, ${E}`).join("") })
              ]
            }
          ),
          /* @__PURE__ */ a("div", { className: f.actions, children: [
            /* @__PURE__ */ e(ie, { content: o.starred ? "Unstar" : "Star", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": `Star ${pe(o)}`,
                "aria-pressed": !!o.starred,
                onClick: () => p(o),
                children: /* @__PURE__ */ e(V, { name: "star" })
              }
            ) }),
            /* @__PURE__ */ e(ie, { content: Pe.includes(o.folder) ? "Move to Inbox" : "Archive", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.action,
                "aria-label": Pe.includes(o.folder) ? `Move to Inbox: ${pe(o)}` : `Archive: ${pe(o)}`,
                onClick: () => q(o, F),
                children: /* @__PURE__ */ e(
                  V,
                  {
                    name: Pe.includes(o.folder) ? "inbox" : "archive"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ e(
              yo,
              {
                message: o,
                labels: n,
                onMove: l,
                onLabel: h,
                onStar: p,
                onOpenChange: N
              }
            )
          ] })
        ]
      },
      o.id
    );
  }) });
}
const bo = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" }
];
function yo({ message: t, labels: n, onMove: s, onLabel: i, onStar: d, onOpenChange: c }) {
  const [p, k] = I(!1);
  Se(() => (c(p), () => {
    p && c(!1);
  }), [p, c]);
  const l = [
    { type: "label", label: "Move to" },
    ...bo.filter((h) => h.id !== "inbox" || t.folder !== "inbox").map((h) => ({
      label: h.name,
      icon: /* @__PURE__ */ e(V, { name: h.icon }),
      disabled: h.id === "starred" ? !!t.starred : t.folder === h.id,
      onSelect: () => h.id === "starred" ? d(t) : s(t, h.id)
    }))
  ];
  return n.length > 0 && l.push(
    { type: "label", label: "Label as", separatorBefore: !0 },
    ...n.map((h) => ({
      label: h.name,
      icon: /* @__PURE__ */ e("i", { className: f.swatch, "data-tone": h.tone }),
      disabled: t.labelId === h.id,
      onSelect: () => i(t, h.id)
    }))
  ), /* @__PURE__ */ e(
    Je,
    {
      open: p,
      onOpenChange: k,
      trigger: /* @__PURE__ */ e(ie, { content: "Move to", disabled: p, side: "top", children: /* @__PURE__ */ e("button", { type: "button", className: f.action, "aria-label": `Move ${pe(t)}`, children: /* @__PURE__ */ e(V, { name: "folder-input" }) }) }),
      items: l
    }
  );
}
function No({
  reduced: t,
  onClose: n
}) {
  const s = Oe(), i = D(null), d = D(null), [c, p] = I({ to: "", subject: "", body: "" });
  U(() => {
    const l = i.current;
    d.current?.focus();
    const h = l?.parentElement?.querySelector("[data-compose]")?.getBoundingClientRect();
    if (!l || !h || t) return;
    const x = l.getBoundingClientRect();
    l.animate(
      [
        {
          transform: `translate(${h.left - x.left}px, ${h.top - x.top}px) scale(${h.width / x.width}, ${h.height / x.height})`,
          borderRadius: "10px",
          opacity: 0.4
        },
        { transform: "none", borderRadius: "16px", opacity: 1 }
      ],
      { duration: 380, easing: Re }
    );
  }, [t]);
  const k = (l) => {
    const h = { to: c.to.trim(), subject: c.subject.trim(), body: c.body.trim() }, x = !h.to && !h.subject && !h.body, N = l === "discarded" || l === "closed" ? { kind: l } : l === "draft" && x ? { kind: "closed" } : { kind: l, draft: h }, S = i.current, M = () => n(N);
    if (!S || t) return M();
    S.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 160, easing: Re, fill: "forwards" }
    ).onfinish = M;
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      className: f.composer,
      role: "dialog",
      "aria-labelledby": `${s}-title`,
      onKeyDown: (l) => {
        De(l) || (l.key === "Escape" && (l.preventDefault(), l.stopPropagation(), k("draft")), Ot(l, "enter") && (l.preventDefault(), k("sent")));
      },
      children: /* @__PURE__ */ a(
        "form",
        {
          className: f.composerForm,
          noValidate: !0,
          onSubmit: (l) => {
            l.preventDefault(), k("sent");
          },
          children: [
            /* @__PURE__ */ a("header", { className: f.composerHeader, children: [
              /* @__PURE__ */ e("h3", { id: `${s}-title`, children: "New message" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: f.action,
                  "aria-label": "Save draft and close",
                  onClick: () => k("draft"),
                  children: /* @__PURE__ */ e(V, { name: "x" })
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${s}-to`, children: "To" }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: d,
                  id: `${s}-to`,
                  autoComplete: "off",
                  placeholder: "Name or email",
                  value: c.to,
                  onChange: (l) => p((h) => ({ ...h, to: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: f.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${s}-subject`, children: "Subject" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${s}-subject`,
                  autoComplete: "off",
                  value: c.subject,
                  onChange: (l) => p((h) => ({ ...h, subject: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                className: f.body,
                "aria-label": "Message",
                placeholder: "Write a message",
                rows: 6,
                value: c.body,
                onChange: (l) => p((h) => ({ ...h, body: l.target.value }))
              }
            ),
            /* @__PURE__ */ a("footer", { className: f.composerFooter, children: [
              /* @__PURE__ */ a(Me, { type: "submit", variant: "primary", size: "sm", children: [
                /* @__PURE__ */ e(V, { name: "send", size: 15 }),
                "Send"
              ] }),
              /* @__PURE__ */ e(Me, { type: "button", variant: "ghost", size: "sm", onClick: () => k("discarded"), children: "Discard" })
            ] })
          ]
        }
      )
    }
  );
}
const wo = "_docs_1nza1_1", ko = "_srOnly_1nza1_50", $o = "_frame_1nza1_62", xo = "_sidebar_1nza1_73", So = "_wordmark_1nza1_94", To = "_brandActions_1nza1_95", Mo = "_searchClip_1nza1_96", Co = "_groupLabel_1nza1_97 _label_1ba00_81", zo = "_chevron_1nza1_98", Lo = "_activeDot_1nza1_99", jo = "_pages_1nza1_100", Ao = "_brandFold_1nza1_116", Oo = "_brand_1nza1_95", Do = "_versionTrigger_1nza1_158", Io = "_versionLabel_1nza1_181", Eo = "_versionChevron_1nza1_186", Ho = "_navPanel_1nza1_191", Fo = "_navInner_1nza1_198", Po = "_searchRow_1nza1_207", Bo = "_railToggle_1nza1_217", Ro = "_nav_1nza1_191", qo = "_groupInner_1nza1_246", Vo = "_groupButton_1nza1_250 _row_1ba00_3", Wo = "_groupHighlight_1nza1_254 _current_1ba00_51", Ko = "_pageHighlight_1nza1_255 _current_1ba00_51", Go = "_groupIcon_1nza1_259 _icon_1ba00_61", Yo = "_page_1nza1_100 _row_1ba00_3", Uo = "_pageText_1nza1_314", Xo = "_pageTitle_1nza1_320", Zo = "_pageSection_1nza1_321", Qo = "_mark_1nza1_334", Jo = "_empty_1nza1_340", es = "_emptyAction_1nza1_356", ts = "_main_1nza1_363", ns = "_outline_1nza1_371", as = "_outlineToggle_1nza1_379", rs = "_outlineTitle_1nza1_383 _groupLabel_1ba00_103", os = "_outlineBody_1nza1_388", ss = "_indicator_1nza1_402", is = "_outlineList_1nza1_412", cs = "_scroller_1nza1_428", ls = "_article_1nza1_438", ds = "_lede_1nza1_451", us = "_byline_1nza1_459", hs = "_bylineText_1nza1_468", ps = "_section_1nza1_489", ms = "_inlineCode_1nza1_510", _s = "_note_1nza1_519", fs = "_steps_1nza1_542", gs = "_code_1nza1_565", vs = "_codeBlock_1nza1_569", bs = "_codeHeader_1nza1_578", ys = "_codeFile_1nza1_589", Ns = "_filename_1nza1_604", ws = "_language_1nza1_612", ks = "_pre_1nza1_626", $s = "_punctuation_1nza1_637", xs = "_number_1nza1_641", Ss = "_keyword_1nza1_645", Ts = "_string_1nza1_649", Ms = "_comment_1nza1_657", Cs = "_copy_1nza1_661", zs = "_copyPlain_1nza1_686", Ls = "_copyGlyph_1nza1_693", js = "_copyWord_1nza1_700", As = "_pager_1nza1_704", Os = "_pagerLink_1nza1_713", Ds = "_pagerNext_1nza1_741", Is = "_versionNote_1nza1_770", Es = "_moved_1nza1_791", Hs = "_togglePrefix_1nza1_841", Fs = "_currentSection_1nza1_845", Ps = "_toggleChevron_1nza1_854", Bs = "_outlinePanel_1nza1_858", m = {
  docs: wo,
  srOnly: ko,
  frame: $o,
  sidebar: xo,
  wordmark: So,
  brandActions: To,
  searchClip: Mo,
  groupLabel: Co,
  chevron: zo,
  activeDot: Lo,
  pages: jo,
  brandFold: Ao,
  brand: Oo,
  versionTrigger: Do,
  versionLabel: Io,
  versionChevron: Eo,
  navPanel: Ho,
  navInner: Fo,
  searchRow: Po,
  railToggle: Bo,
  nav: Ro,
  groupInner: qo,
  groupButton: Vo,
  groupHighlight: Wo,
  pageHighlight: Ko,
  groupIcon: Go,
  page: Yo,
  pageText: Uo,
  pageTitle: Xo,
  pageSection: Zo,
  mark: Qo,
  empty: Jo,
  emptyAction: es,
  main: ts,
  outline: ns,
  outlineToggle: as,
  outlineTitle: rs,
  outlineBody: os,
  indicator: ss,
  outlineList: is,
  scroller: cs,
  article: ls,
  lede: ds,
  byline: us,
  bylineText: hs,
  section: ps,
  inlineCode: ms,
  note: _s,
  steps: fs,
  code: gs,
  codeBlock: vs,
  codeHeader: bs,
  codeFile: ys,
  filename: Ns,
  language: ws,
  pre: ks,
  punctuation: $s,
  number: xs,
  keyword: Ss,
  string: Ts,
  function: "_function_1nza1_653",
  comment: Ms,
  copy: Cs,
  copyPlain: zs,
  copyGlyph: Ls,
  copyWord: js,
  pager: As,
  pagerLink: Os,
  pagerNext: Ds,
  versionNote: Is,
  moved: Es,
  togglePrefix: Hs,
  currentSection: Fs,
  toggleChevron: Ps,
  outlinePanel: Bs
}, Rs = "cubic-bezier(0.22, 1, 0.36, 1)", pt = 880;
function mt(t, n) {
  const s = n.trim().toLowerCase();
  return s ? t.flatMap(
    (i) => i.pages.flatMap((d) => {
      const c = d.title.toLowerCase().includes(s) || i.title.toLowerCase().includes(s), p = c ? void 0 : d.sections.find((k) => k.title.toLowerCase().includes(s))?.title;
      return c || p ? [{ page: d.id, title: d.title, section: p }] : [];
    })
  ) : [];
}
function fi({
  brand: t,
  label: n = "Documentation",
  groups: s,
  versions: i,
  version: d,
  defaultVersion: c,
  onVersionChange: p,
  latestNote: k,
  activeId: l,
  defaultActiveId: h,
  onActiveIdChange: x,
  pageUrl: N,
  searchHint: S = "Check the spelling, or try a broader word.",
  defaultCollapsed: M = !1,
  onCollapsedChange: z,
  className: $
}) {
  const g = We(), _ = Oe(), j = s.flatMap((u) => u.pages), q = (u) => s.find((r) => r.pages.some((b) => b.id === u)), w = i?.[0], [o, T] = xe(l, h ?? j[0].id), [F, A] = xe(d, c ?? w), E = (u) => F === w || !u.isNew, [X, re] = I(
    () => Object.fromEntries(s.filter((u) => u.defaultOpen || u.pages.some((r) => r.id === o)).map((u) => [u.id, !0]))
  ), [W, J] = I(M), [ee, he] = I(""), [Q, ce] = I({}), [H, ne] = I(null), [se, le] = I(""), [L, P] = I(""), [K, me] = I(null), G = D(null), de = D(null), ve = D(null), R = j.find((u) => u.id === o), be = K?.page === o ? K.section : R.sections[0].id, _e = mt(s, ee), ye = ee.trim() !== "", [oe, we] = I(o);
  oe !== o && (we(o), re((u) => ({ ...u, [q(o).id]: !0 }))), U(() => {
    ve.current?.scrollTo({ top: 0 });
  }, [o]);
  const fe = D(null);
  if (!fe.current) {
    const u = new qe(M ? 0 : 1, { omega: Ye, eps: 5e-4 }), r = new Ve((b) => (u.step(b), de.current?.style.setProperty("--open", String(Math.round(u.x * 1e4) / 1e4)), !u.resting));
    fe.current = { spring: u, ticker: r };
  }
  U(() => {
    const { spring: u, ticker: r } = fe.current;
    if (u.target = W ? 0 : 1, g || !G.current?.dataset.ready) {
      r.stop(), u.snap(), de.current?.style.setProperty("--open", String(u.x));
      return;
    }
    r.kick();
  }, [W, g]), U(() => () => fe.current?.ticker.stop(), []), U(() => {
    const u = G.current;
    if (!u) return;
    let r = u.offsetWidth >= pt;
    r || J(!0);
    const b = new ResizeObserver(() => {
      const B = u.offsetWidth >= pt;
      B !== r && J(!B), r = B;
    });
    return b.observe(u), requestAnimationFrame(() => u.dataset.ready = "1"), () => b.disconnect();
  }, []);
  const Ne = je(() => {
    const u = !W;
    J(u), P(u ? "Sidebar collapsed" : "Sidebar expanded"), z?.(u);
  }, [W, z]);
  Ge(G, Ne);
  const v = (u) => {
    const r = j.find((b) => b.id === u);
    ne(null), T(u), P(r.title), x?.(u, r);
  }, Z = (u) => {
    A(u), p?.(u);
    const r = (te) => u === w || !te.isNew;
    if (r(R))
      return ne(null), P(`Showing ${u}`);
    const b = q(o).pages.find(r) ?? j.find(r);
    v(b.id);
    const B = `${R.title} isn't part of ${u}, so you're on ${b.title}.`;
    ne({ page: b.id, text: B }), P(`Showing ${u}. ${B}`);
  }, Y = (u) => {
    he(u), ce({});
    const r = mt(s, u).length;
    le(u.trim() ? r ? `${r} ${r === 1 ? "page matches" : "pages match"} ${u.trim()}` : `No pages match ${u.trim()}` : "");
  };
  Se(() => {
    const u = ve.current;
    if (!u) return;
    let r = 0;
    const b = () => {
      r = 0;
      const te = u.getBoundingClientRect().top + 80;
      let ae = R.sections[0].id;
      for (const ue of R.sections) {
        const tt = u.querySelector(`[data-section="${ue.id}"]`);
        tt && tt.getBoundingClientRect().top <= te && (ae = ue.id);
      }
      u.scrollTop + u.clientHeight >= u.scrollHeight - 2 && (ae = R.sections[R.sections.length - 1].id), me({ page: R.id, section: ae });
    }, B = () => {
      r || (r = requestAnimationFrame(b));
    };
    return u.addEventListener("scroll", B, { passive: !0 }), () => {
      u.removeEventListener("scroll", B), cancelAnimationFrame(r);
    };
  }, [R]);
  const ke = (u) => {
    const r = ve.current, b = r?.querySelector(`[data-section="${u}"]`);
    !r || !b || (r.scrollTo({ top: b.offsetTop - 36, behavior: g ? "auto" : "smooth" }), b.querySelector("h3")?.focus({ preventScroll: !0 }));
  }, ze = j.filter(E), Ie = ze.findIndex((u) => u.id === o), Le = ze[Ie - 1], $e = ze[Ie + 1];
  return /* @__PURE__ */ a("section", { ref: G, "data-fold-shortcut": "", className: $ ? `${m.docs} ${$}` : m.docs, "aria-label": n, children: [
    /* @__PURE__ */ a("div", { className: m.frame, children: [
      /* @__PURE__ */ a("div", { ref: de, className: m.sidebar, "data-rail": W || void 0, children: [
        /* @__PURE__ */ e("div", { className: m.brandFold, children: /* @__PURE__ */ a("div", { className: m.brand, "data-rail-hidden": "", inert: W || void 0, children: [
          /* @__PURE__ */ a("span", { className: m.wordmark, children: [
            t.name,
            t.suffix && /* @__PURE__ */ a(O, { children: [
              " ",
              /* @__PURE__ */ e("span", { children: t.suffix })
            ] })
          ] }),
          i && F && /* @__PURE__ */ e("div", { className: m.brandActions, children: /* @__PURE__ */ e(Gs, { versions: i, version: F, reduced: g, onSelect: Z }) })
        ] }) }),
        /* @__PURE__ */ e("div", { className: m.navPanel, children: /* @__PURE__ */ a("div", { className: m.navInner, children: [
          /* @__PURE__ */ a("div", { className: m.searchRow, children: [
            /* @__PURE__ */ e("div", { className: m.searchClip, "data-rail-hidden": "", inert: W || void 0, children: /* @__PURE__ */ e(
              vt,
              {
                id: `${_}-search`,
                label: "Search docs",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search docs",
                "aria-controls": `${_}-tree`,
                ...ft("search"),
                value: ee,
                onValueChange: Y,
                onKeyDown: (u) => {
                  De(u) || (u.key === "Enter" ? (u.preventDefault(), _e[0] && v(_e[0].page)) : u.key === "Escape" && ee ? (u.preventDefault(), Y("")) : u.key === "ArrowDown" && (u.preventDefault(), G.current?.querySelector("[data-nav-item]")?.focus()));
                }
              }
            ) }),
            /* @__PURE__ */ e(ie, { content: W ? "Expand sidebar" : "Collapse sidebar", disabled: !W, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: m.railToggle,
                "aria-label": W ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !W,
                "aria-keyshortcuts": "[",
                onClick: Ne,
                children: /* @__PURE__ */ e(Ae, { folded: W })
              }
            ) })
          ] }),
          /* @__PURE__ */ e(
            Vs,
            {
              id: `${_}-tree`,
              groups: s,
              current: o,
              open: X,
              rail: W,
              matches: ye ? _e : null,
              visible: E,
              query: ee,
              searchHint: S,
              reduced: g,
              onOpen: v,
              shut: Q,
              onToggle: (u, r) => ye ? ce((b) => ({ ...b, [u]: r === void 0 ? !b[u] : !r })) : re((b) => ({ ...b, [u]: r ?? !b[u] })),
              onExpand: () => J(!1),
              onClear: () => Y("")
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: m.srOnly, role: "status", "aria-live": "polite", children: se })
      ] }),
      /* @__PURE__ */ a("div", { className: m.main, children: [
        /* @__PURE__ */ e(Ks, { ids: _, page: o, sections: R.sections, active: be, reduced: g, onJump: ke }),
        /* @__PURE__ */ e("div", { ref: ve, className: m.scroller, children: /* @__PURE__ */ e(Ke, { swapKey: o, reduced: g, children: /* @__PURE__ */ a("article", { className: m.article, "aria-labelledby": `${_}-${o}-title`, "data-swap-item": "0", children: [
          w && F !== w && /* @__PURE__ */ a("aside", { className: m.versionNote, children: [
            /* @__PURE__ */ e(V, { name: "info" }),
            /* @__PURE__ */ a("p", { children: [
              H?.page === o && /* @__PURE__ */ e("span", { className: m.moved, children: H.text }),
              "You're reading ",
              F,
              ".",
              k && ` ${k}`
            ] }),
            /* @__PURE__ */ a(Me, { size: "sm", variant: "secondary", onClick: () => Z(w), children: [
              "Use ",
              w
            ] })
          ] }),
          /* @__PURE__ */ e("h2", { id: `${_}-${o}-title`, tabIndex: -1, children: R.title }),
          /* @__PURE__ */ e("p", { className: m.lede, children: R.lede }),
          /* @__PURE__ */ a("div", { className: m.byline, children: [
            /* @__PURE__ */ e(Ce, { person: R.author }),
            /* @__PURE__ */ a("span", { className: m.bylineText, children: [
              /* @__PURE__ */ e("strong", { children: R.author.name }),
              /* @__PURE__ */ a("span", { children: [
                "Updated ",
                R.updated
              ] })
            ] }),
            N && /* @__PURE__ */ e(Ct, { label: "Copy link", plain: !0, text: N(R) })
          ] }),
          R.sections.map((u) => /* @__PURE__ */ a("section", { className: m.section, "data-section": u.id, "aria-labelledby": `${_}-${o}-${u.id}`, children: [
            /* @__PURE__ */ e("h3", { id: `${_}-${o}-${u.id}`, tabIndex: -1, children: u.title }),
            u.blocks.map((r, b) => /* @__PURE__ */ e(qs, { block: r }, b))
          ] }, u.id)),
          /* @__PURE__ */ a("nav", { className: m.pager, "aria-label": "Previous and next page", children: [
            Le && /* @__PURE__ */ a("button", { type: "button", className: m.pagerLink, onClick: () => v(Le.id), children: [
              /* @__PURE__ */ a("span", { children: [
                /* @__PURE__ */ e(V, { name: "chevron-left", size: 14 }),
                "Previous"
              ] }),
              /* @__PURE__ */ e("strong", { children: Le.title })
            ] }),
            $e && /* @__PURE__ */ a("button", { type: "button", className: `${m.pagerLink} ${m.pagerNext}`, onClick: () => v($e.id), children: [
              /* @__PURE__ */ a("span", { children: [
                "Next",
                /* @__PURE__ */ e(V, { name: "chevron-right", size: 14 })
              ] }),
              /* @__PURE__ */ e("strong", { children: $e.title })
            ] })
          ] })
        ] }, o) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: m.srOnly, role: "status", "aria-live": "polite", children: L })
  ] });
}
function Xe({ parts: t }) {
  return /* @__PURE__ */ e(O, { children: t.map(
    (n, s) => typeof n == "string" ? n : /* @__PURE__ */ e("code", { className: m.inlineCode, children: n.code }, s)
  ) });
}
function qs({ block: t }) {
  if (t.kind === "p")
    return /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Xe, { parts: t.text }) });
  if (t.kind === "note")
    return /* @__PURE__ */ a("aside", { className: m.note, children: [
      /* @__PURE__ */ e(V, { name: "info" }),
      /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Xe, { parts: t.text }) })
    ] });
  if (t.kind === "steps")
    return /* @__PURE__ */ e("ol", { className: m.steps, children: t.items.map((s, i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Xe, { parts: s }) }, i)) });
  const n = t.tokens.map((s) => s[1]).join("");
  return /* @__PURE__ */ e("div", { className: m.code, children: /* @__PURE__ */ a("section", { className: m.codeBlock, "aria-label": `${t.title === "Source code" ? t.lang : t.title} source code`, children: [
    /* @__PURE__ */ a("header", { className: m.codeHeader, children: [
      /* @__PURE__ */ a("div", { className: m.codeFile, children: [
        /* @__PURE__ */ e(V, { name: "file-code-corner" }),
        /* @__PURE__ */ a("span", { className: m.filename, children: [
          /* @__PURE__ */ e("span", { "aria-hidden": "true", children: t.title }),
          /* @__PURE__ */ e("span", { className: m.srOnly, children: t.title })
        ] }),
        /* @__PURE__ */ e("span", { className: m.language, children: t.lang })
      ] }),
      /* @__PURE__ */ e(Ct, { label: "Copy code", text: n })
    ] }),
    /* @__PURE__ */ e("pre", { className: m.pre, tabIndex: 0, "aria-label": "Selectable source code", children: /* @__PURE__ */ e("code", { children: t.tokens.map(
      ([s, i], d) => s ? /* @__PURE__ */ e("span", { className: m[s], children: i }, d) : i
    ) }) })
  ] }) });
}
function Ct({ label: t, text: n, plain: s }) {
  const [i, d] = I("idle"), c = D(0);
  Se(() => () => clearTimeout(c.current), []);
  const p = async () => {
    let l = !0;
    try {
      await navigator.clipboard.writeText(n);
    } catch {
      l = !1;
    }
    d(l ? "copied" : "failed"), clearTimeout(c.current), c.current = window.setTimeout(() => d("idle"), 1600);
  }, k = i === "copied" ? "Copied" : i === "failed" ? "Failed" : t;
  return /* @__PURE__ */ a(O, { children: [
    /* @__PURE__ */ a("button", { type: "button", className: `${m.copy}${s ? ` ${m.copyPlain}` : ""}`, "aria-label": t, "data-copy-state": i, onClick: p, children: [
      /* @__PURE__ */ e("span", { className: m.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ e(V, { name: i === "copied" ? "check" : "copy" }) }),
      /* @__PURE__ */ e("span", { className: m.copyWord, "aria-hidden": "true", children: k })
    ] }),
    /* @__PURE__ */ e("span", { className: m.srOnly, role: "status", "aria-live": "polite", children: i === "idle" ? "" : `${t}: ${k}` })
  ] });
}
function Vs({ id: t, groups: n, current: s, open: i, rail: d, matches: c, visible: p, shut: k, query: l, searchHint: h, reduced: x, onOpen: N, onToggle: S, onExpand: M, onClear: z }) {
  const $ = D(null), g = (_) => {
    const j = [...$.current?.querySelectorAll("[data-nav-item]") ?? []].filter((F) => !F.closest("[inert]")), q = j.indexOf(document.activeElement);
    if (q < 0) return;
    const w = j[q], o = w.dataset.group;
    let T;
    if (_.key === "ArrowDown") T = j[q + 1];
    else if (_.key === "ArrowUp") T = j[q - 1];
    else if (_.key === "Home") T = j[0];
    else if (_.key === "End") T = j[j.length - 1];
    else if (_.key === "ArrowLeft")
      o && w.getAttribute("aria-expanded") === "true" ? S(o, !1) : o || (T = w.closest("[data-group-wrap]")?.querySelector("[data-group]") ?? void 0);
    else if (_.key === "ArrowRight")
      o && w.getAttribute("aria-expanded") === "false" ? S(o, !0) : o && (T = j[q + 1]);
    else return;
    _.preventDefault(), T?.focus();
  };
  return c && c.length === 0 ? /* @__PURE__ */ e("nav", { ref: $, className: m.nav, id: t, "aria-label": "Documentation", children: /* @__PURE__ */ a("div", { className: m.empty, children: [
    /* @__PURE__ */ a("p", { children: [
      "No pages match “",
      l.trim(),
      "”"
    ] }),
    /* @__PURE__ */ e("span", { children: h }),
    /* @__PURE__ */ e(Me, { size: "sm", variant: "secondary", className: m.emptyAction, onClick: z, children: "Clear search" })
  ] }) }) : /* @__PURE__ */ e("nav", { ref: $, className: m.nav, id: t, "aria-label": "Documentation", onKeyDown: g, children: n.map((_) => {
    const j = (c ? _.pages.filter((o) => c.some((T) => T.page === o.id)) : _.pages).filter(p);
    if (j.length === 0) return null;
    const q = _.pages.some((o) => o.id === s), w = c ? !k[_.id] : !!i[_.id];
    return /* @__PURE__ */ e(
      Ws,
      {
        id: `${t}-${_.id}`,
        group: _.id,
        title: _.title,
        icon: _.icon,
        expanded: w && !d,
        lit: q && (!w || d),
        rail: d,
        reduced: x,
        onToggle: () => {
          d ? (M(), S(_.id, !0)) : S(_.id);
        },
        children: j.map((o) => {
          const T = c?.find((F) => F.page === o.id);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: m.page, "data-nav-item": "true", "data-page": o.id, "aria-current": s === o.id ? "page" : void 0, onClick: () => N(o.id), children: [
            s === o.id && /* @__PURE__ */ e("span", { className: m.pageHighlight }),
            /* @__PURE__ */ a("span", { className: m.pageText, children: [
              /* @__PURE__ */ e("span", { className: m.pageTitle, children: /* @__PURE__ */ e(_t, { text: o.title, query: l }) }),
              T?.section && /* @__PURE__ */ e("span", { className: m.pageSection, children: /* @__PURE__ */ e(_t, { text: T.section, query: l }) })
            ] }),
            o.isNew && /* @__PURE__ */ e(Et, { tone: "info", size: "sm", children: "New" })
          ] }) }, o.id);
        })
      },
      _.id
    );
  }) });
}
function _t({ text: t, query: n }) {
  const s = n.trim(), i = s ? t.toLowerCase().indexOf(s.toLowerCase()) : -1;
  return i < 0 ? /* @__PURE__ */ e(O, { children: t }) : /* @__PURE__ */ a(O, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: m.mark, children: t.slice(i, i + s.length) }),
    t.slice(i + s.length)
  ] });
}
function Ws({ id: t, group: n, title: s, icon: i, expanded: d, lit: c, rail: p, reduced: k, onToggle: l, children: h }) {
  const [x, N] = I(d);
  return d && !x && N(!0), /* @__PURE__ */ a("div", { className: m.groupInner, "data-group-wrap": "", children: [
    /* @__PURE__ */ e(ie, { content: s, disabled: !p, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: m.groupButton,
        "data-nav-item": "true",
        "data-group": n,
        "aria-expanded": d,
        "aria-controls": d ? t : void 0,
        "data-current": c || void 0,
        onClick: l,
        children: [
          c && /* @__PURE__ */ e("span", { className: m.groupHighlight }),
          /* @__PURE__ */ e("span", { className: m.groupIcon, "aria-hidden": "true", children: i }),
          /* @__PURE__ */ e("span", { className: m.groupLabel, children: s }),
          c && /* @__PURE__ */ a(O, { children: [
            /* @__PURE__ */ e("span", { className: m.activeDot }),
            /* @__PURE__ */ e("span", { className: m.srOnly, children: "Contains the current page" })
          ] }),
          /* @__PURE__ */ e(V, { name: "chevron-right", size: 14, className: m.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e(et, { open: d, reduced: k, onClosed: () => N(!1), children: /* @__PURE__ */ e("div", { children: x && /* @__PURE__ */ e("ul", { className: m.pages, id: t, children: h }) }) })
  ] });
}
function Ks({ ids: t, page: n, sections: s, active: i, reduced: d, onJump: c }) {
  const p = D(null), k = D(null), [l, h] = I(!1), x = D(!1), N = s.find((S) => S.id === i) ?? s[0];
  return U(() => {
    const S = p.current?.querySelector(`[data-outline="${i}"]`), M = k.current;
    if (!S || !M) return;
    const z = S.offsetTop, $ = S.offsetHeight;
    if (!x.current || d) {
      M.style.transform = z ? `translateY(${z}px)` : "none", M.style.height = `${$}px`, x.current = !0;
      return;
    }
    const g = getComputedStyle(M);
    M.animate([{ transform: g.transform, height: g.height }, { transform: `translateY(${z}px)`, height: `${$}px` }], { duration: 360, easing: Rs }), M.style.transform = z ? `translateY(${z}px)` : "none", M.style.height = `${$}px`;
  }, [i, n, d]), /* @__PURE__ */ a("div", { className: m.outline, children: [
    /* @__PURE__ */ a("button", { type: "button", className: m.outlineToggle, "aria-expanded": l, "aria-controls": `${t}-outline`, "aria-label": `On this page, ${N.title}`, onClick: () => h((S) => !S), children: [
      /* @__PURE__ */ e(V, { name: "table-of-contents" }),
      /* @__PURE__ */ e("span", { className: m.togglePrefix, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ e("span", { className: m.currentSection, "aria-hidden": "true", children: /* @__PURE__ */ e(ge, { text: N.title, reduced: d }) }),
      /* @__PURE__ */ e(V, { name: "chevron-down", className: m.toggleChevron })
    ] }),
    /* @__PURE__ */ e("div", { className: m.outlinePanel, id: `${t}-outline`, "data-open": l, children: /* @__PURE__ */ a("nav", { className: m.outlineNav, "aria-label": "On this page", children: [
      /* @__PURE__ */ e("p", { className: m.outlineTitle, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ a("div", { ref: p, className: m.outlineBody, children: [
        /* @__PURE__ */ e("span", { ref: k, className: m.indicator, "aria-hidden": "true" }),
        /* @__PURE__ */ e("ol", { className: m.outlineList, children: s.map((S) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "a",
          {
            href: `#${t}-${n}-${S.id}`,
            "data-outline": S.id,
            "aria-current": S.id === i ? "location" : void 0,
            onClick: (M) => {
              M.preventDefault(), h(!1), c(S.id);
            },
            children: S.title
          }
        ) }, S.id)) })
      ] })
    ] }) })
  ] });
}
function Gs({ versions: t, version: n, reduced: s, onSelect: i }) {
  return /* @__PURE__ */ e("div", { role: "group", "aria-label": "Documentation version", children: /* @__PURE__ */ e(
    Je,
    {
      trigger: /* @__PURE__ */ a("button", { type: "button", className: m.versionTrigger, children: [
        /* @__PURE__ */ e("span", { className: m.versionLabel, children: /* @__PURE__ */ e(ge, { text: n, reduced: s }) }),
        /* @__PURE__ */ e(V, { name: "chevron-down", size: 15, strokeWidth: 1.8, className: m.versionChevron })
      ] }),
      items: [
        {
          type: "radio",
          label: "Documentation version",
          value: n,
          onValueChange: i,
          options: t.map((d) => ({ value: d, label: d }))
        }
      ]
    }
  ) });
}
export {
  fi as DocsSidebar,
  _i as InboxSidebar,
  pi as SidebarRail,
  mi as WorkspaceSidebar
};
