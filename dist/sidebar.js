import "./sidebar.css";
import { jsxs as a, jsx as e, Fragment as L } from "react/jsx-runtime";
import { useRef as j, useMemo as Lt, useEffect as $e, useLayoutEffect as K, useId as Ie, useState as D, useCallback as Ee } from "react";
import { S as We, T as Ke } from "./chunks/spring-D7E6BJgv.js";
import { u as Ne } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Ye } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { Tooltip as pe } from "./tooltip.js";
import { S as At, a as Ot } from "./chunks/swap-BqmEHyVP.js";
import { Button as Ce } from "./button.js";
import { DropdownMenu as tt } from "./dropdown-menu.js";
import { A as Fe } from "./chunks/animated-counter-DY0HqEAo.js";
import { SearchField as bt } from "./search-field.js";
import { TextMorph as yt } from "./text-morph.js";
import { createPortal as Et } from "react-dom";
import { Badge as Dt } from "./badge.js";
const It = "_avatar_ges8d_1", Ht = "_img_ges8d_11", Bt = "_initials_ges8d_23", Pt = "_status_ges8d_32", Ft = "_md_ges8d_45", Rt = "_online_ges8d_51", qt = "_away_ges8d_55", Me = {
  avatar: It,
  img: Ht,
  initials: Bt,
  status: Pt,
  md: Ft,
  online: Rt,
  away: qt
}, Vt = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => [...n][0].toUpperCase()).join("");
function ze({ person: t, size: n = 28, presence: r, label: c, className: u }) {
  const { name: d, avatar: p } = t, N = c ?? (r === "online" ? `${d}, online` : r === "away" ? `${d}, offline` : d);
  return /* @__PURE__ */ a(
    "span",
    {
      className: `${Me.avatar}${n >= 32 ? ` ${Me.md}` : ""}${u ? ` ${u}` : ""}`,
      style: { width: n, height: n },
      role: "img",
      "aria-label": N,
      children: [
        p ? /* @__PURE__ */ e("img", { className: Me.img, src: p, alt: "", draggable: !1 }) : /* @__PURE__ */ e("span", { className: Me.initials, "aria-hidden": "true", children: Vt(d) }),
        r && /* @__PURE__ */ e("i", { className: `${Me.status} ${Me[r]}`, "aria-hidden": "true" })
      ]
    }
  );
}
const Wt = {
  house: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }),
    /* @__PURE__ */ e("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })
  ] }),
  inbox: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ e("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] }),
  folder: /* @__PURE__ */ e("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }),
  "chevron-right": /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  route: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "6", cy: "19", r: "3" }),
    /* @__PURE__ */ e("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "5", r: "3" })
  ] }),
  "flask-conical": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }),
    /* @__PURE__ */ e("path", { d: "M6.453 15h11.094" }),
    /* @__PURE__ */ e("path", { d: "M8.5 2h7" })
  ] }),
  "file-text": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  "message-square-text": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
    /* @__PURE__ */ e("path", { d: "M7 11h10" }),
    /* @__PURE__ */ e("path", { d: "M7 15h6" }),
    /* @__PURE__ */ e("path", { d: "M7 7h8" })
  ] }),
  settings: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
  ] }),
  frame: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "6", y2: "6" }),
    /* @__PURE__ */ e("line", { x1: "22", x2: "2", y1: "18", y2: "18" }),
    /* @__PURE__ */ e("line", { x1: "6", x2: "6", y1: "2", y2: "22" }),
    /* @__PURE__ */ e("line", { x1: "18", x2: "18", y1: "2", y2: "22" })
  ] }),
  map: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }),
    /* @__PURE__ */ e("path", { d: "M15 5.764v15" }),
    /* @__PURE__ */ e("path", { d: "M9 3.236v15" })
  ] }),
  "layout-grid": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" })
  ] }),
  "chevrons-up-down": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  plus: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  "square-pen": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    /* @__PURE__ */ e("path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" })
  ] }),
  star: /* @__PURE__ */ e("path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }),
  "clock-3": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 6v6h4" })
  ] }),
  send: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }),
    /* @__PURE__ */ e("path", { d: "m21.854 2.147-10.94 10.939" })
  ] }),
  archive: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }),
    /* @__PURE__ */ e("path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }),
    /* @__PURE__ */ e("path", { d: "M10 12h4" })
  ] }),
  tag: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }),
    /* @__PURE__ */ e("circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" })
  ] }),
  ellipsis: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "19", cy: "12", r: "1" }),
    /* @__PURE__ */ e("circle", { cx: "5", cy: "12", r: "1" })
  ] }),
  "folder-input": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" }),
    /* @__PURE__ */ e("path", { d: "M2 13h10" }),
    /* @__PURE__ */ e("path", { d: "m9 16 3-3-3-3" })
  ] }),
  mail: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  "shield-alert": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "M12 8v4" }),
    /* @__PURE__ */ e("path", { d: "M12 16h.01" })
  ] }),
  trash: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M10 11v6" }),
    /* @__PURE__ */ e("path", { d: "M14 11v6" }),
    /* @__PURE__ */ e("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
    /* @__PURE__ */ e("path", { d: "M3 6h18" }),
    /* @__PURE__ */ e("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ] }),
  "undo-2": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M9 14 4 9l5-5" }),
    /* @__PURE__ */ e("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })
  ] }),
  "chevron-down": /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  "chevron-left": /* @__PURE__ */ e("path", { d: "m15 18-6-6 6-6" }),
  menu: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  rocket: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }),
    /* @__PURE__ */ e("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" }),
    /* @__PURE__ */ e("path", { d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" }),
    /* @__PURE__ */ e("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" })
  ] }),
  boxes: /* @__PURE__ */ a(L, { children: [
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
  "credit-card": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
    /* @__PURE__ */ e("line", { x1: "2", x2: "22", y1: "10", y2: "10" }),
    /* @__PURE__ */ e("path", { d: "M6 14h2" })
  ] }),
  webhook: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }),
    /* @__PURE__ */ e("path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }),
    /* @__PURE__ */ e("path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" })
  ] }),
  code: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "m16 18 6-6-6-6" }),
    /* @__PURE__ */ e("path", { d: "m8 6-6 6 6 6" })
  ] }),
  "table-of-contents": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M16 5H3" }),
    /* @__PURE__ */ e("path", { d: "M16 12H3" }),
    /* @__PURE__ */ e("path", { d: "M16 19H3" }),
    /* @__PURE__ */ e("path", { d: "M21 5h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 12h.01" }),
    /* @__PURE__ */ e("path", { d: "M21 19h.01" })
  ] }),
  copy: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  "file-code-corner": /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "m5 16-3 3 3 3" }),
    /* @__PURE__ */ e("path", { d: "m9 22 3-3-3-3" })
  ] }),
  info: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ e("path", { d: "M12 8h.01" })
  ] }),
  x: /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] })
};
function q({ name: t, size: n = 16, strokeWidth: r = 1.75, className: c }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: c,
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: r,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: Wt[t]
    }
  );
}
function De({ folded: t, className: n }) {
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
const Kt = "_swap_1inct_1", Yt = "_ghost_1inct_11", Je = {
  swap: Kt,
  ghost: Yt
}, qe = "cubic-bezier(0.22, 1, 0.36, 1)", wt = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" }
], xt = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" }
];
function Gt(t, n = 35) {
  if (!t) return;
  t.querySelectorAll("[data-swap-item]").forEach((c, u) => {
    const d = Number(c.dataset.swapItem) || 0;
    c.animate(wt, { duration: 320, delay: (d || u) * n, easing: qe, fill: "backwards" });
  });
}
function Ge({ swapKey: t, reduced: n, className: r, children: c }) {
  return /* @__PURE__ */ e(
    At,
    {
      as: "div",
      swapKey: t,
      reduced: n,
      className: r ? `${Je.swap} ${r}` : Je.swap,
      order: "enter-first",
      onEnter: (u) => Gt(u),
      onExit: (u) => {
        u.animate(xt, { duration: 260, easing: qe, fill: "forwards" });
      },
      children: c
    }
  );
}
function ve({ text: t, reduced: n, className: r }) {
  const c = j(null), u = Lt(() => ({ get current() {
    return c.current?.parentElement ?? null;
  } }), []);
  return Ot(u, t, n, {
    enter: (d) => d.animate(wt, { duration: 320, easing: qe, fill: "backwards" }),
    exit: (d) => d.animate(xt, { duration: 240, easing: qe, fill: "forwards" }).finished,
    ghostClassName: Je.ghost
  }), /* @__PURE__ */ e("span", { ref: c, "data-swap": "", className: r, children: t }, t);
}
function Ut(t) {
  const n = t;
  return !n || !n.closest ? !1 : n.isContentEditable || n.closest("input, textarea, select") ? !0 : !!n.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}
const Xt = "cubic-bezier(0.22, 1, 0.36, 1)";
function nt(t, n, r, c = 420, u) {
  const d = j(!0), p = j(null), N = j(u);
  N.current = u, K(() => {
    const l = t.current;
    if (!l) return;
    l.inert = !n;
    const h = () => {
      l.style.height = n ? "auto" : "0px", l.style.opacity = n ? "1" : "0", l.style.overflow = n ? "visible" : "hidden", N.current?.(n);
    };
    if (d.current || r) {
      d.current = !1, p.current?.cancel(), h();
      return;
    }
    const T = l.getBoundingClientRect().height, v = getComputedStyle(l).opacity;
    p.current?.cancel(), l.style.height = "auto";
    const x = n ? l.scrollHeight : 0;
    l.style.overflow = "hidden", l.style.height = `${x}px`, l.style.opacity = n ? "1" : "0";
    const g = l.animate(
      [
        { height: `${T}px`, opacity: v },
        { height: `${x}px`, opacity: n ? 1 : 0 }
      ],
      { duration: c, easing: Xt }
    );
    p.current = g, g.onfinish = () => {
      p.current = null, h();
    };
  }, [n, r, c, t]);
}
function Ue(t, n, r = !0) {
  const c = j(n);
  c.current = n, $e(() => {
    if (!r) return;
    const u = (d) => {
      if (d.key !== "[" || d.metaKey || d.ctrlKey || d.altKey || d.defaultPrevented || Ut(d.target)) return;
      const p = [...document.querySelectorAll("[data-fold-shortcut]")];
      (p.find((l) => l.contains(document.activeElement)) ?? p[0]) === t.current && (d.preventDefault(), c.current());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [t, r]);
}
const Xe = 17.5, Zt = "_shell_1p708_1", Qt = "_srOnly_1p708_66", Jt = "_slot_1p708_80", en = "_sidebar_1p708_86", tn = "_brand_1p708_103", nn = "_profile_1p708_104", an = "_sheetHead_1p708_105", rn = "_mark_1p708_119", on = "_stack_1p708_143", sn = "_nav_1p708_168", cn = "_section_1p708_178", ln = "_list_1p708_182", dn = "_footerList_1p708_188", un = "_heading_1p708_193", pn = "_headingText_1p708_200", hn = "_divider_1p708_214", mn = "_item_1p708_226", _n = "_lit_1p708_251", fn = "_highlight_1p708_260", gn = "_icon_1p708_270", vn = "_label_1p708_291", bn = "_count_1p708_300", yn = "_dot_1p708_307", wn = "_chevron_1p708_323", xn = "_children_1p708_339", Nn = "_nested_1p708_364", $n = "_main_1p708_401", kn = "_topbar_1p708_411", Sn = "_iconButton_1p708_421", Tn = "_menuButton_1p708_441", Mn = "_crumbs_1p708_445", Cn = "_crumbRoot_1p708_459", zn = "_crumbParent_1p708_460", jn = "_crumbCurrent_1p708_461", Ln = "_crumbSwap_1p708_491", An = "_team_1p708_502", On = "_group_1p708_507", En = "_lift_1p708_513", Dn = "_groupAvatar_1p708_520", In = "_overflow_1p708_530", Hn = "_tip_1p708_545", Bn = "_content_1p708_571", Pn = "_railToggle_1p708_585", Fn = "_scrim_1p708_597", Rn = "_sheet_1p708_105", qn = "_close_1p708_631", C = {
  shell: Zt,
  srOnly: Qt,
  slot: Jt,
  sidebar: en,
  brand: tn,
  profile: nn,
  sheetHead: an,
  mark: rn,
  stack: on,
  nav: sn,
  section: cn,
  list: ln,
  footerList: dn,
  heading: un,
  headingText: pn,
  divider: hn,
  item: mn,
  lit: _n,
  highlight: fn,
  icon: gn,
  label: vn,
  count: bn,
  dot: yn,
  chevron: wn,
  children: xn,
  nested: Nn,
  main: $n,
  topbar: kn,
  iconButton: Sn,
  menuButton: Tn,
  crumbs: Mn,
  crumbRoot: Cn,
  crumbParent: zn,
  crumbCurrent: jn,
  crumbSwap: Ln,
  team: An,
  group: On,
  lift: En,
  groupAvatar: Dn,
  overflow: In,
  tip: Hn,
  content: Bn,
  railToggle: Pn,
  scrim: Fn,
  sheet: Rn,
  close: qn
}, Be = 240, Vn = 64, it = 760, ot = 480, Nt = (t) => "items" in t;
function Wn(t, n, r) {
  for (const u of t)
    for (const d of u.entries)
      if (Nt(d)) {
        const p = d.items.find((N) => N.id === r);
        if (p) return { item: p, parent: d.label };
      } else if (d.id === r) return { item: d, parent: u.heading ?? null };
  const c = n.find((u) => u.id === r);
  return c ? { item: c, parent: null } : null;
}
function cs({
  brand: t,
  user: n,
  sections: r,
  footer: c = [],
  activeId: u,
  defaultActiveId: d,
  onActiveIdChange: p,
  people: N = [],
  morePeople: l = 0,
  children: h,
  className: T
}) {
  const v = Ye(), x = Ie(), [g, E] = Ne(u, d), [w, S] = D(!1), [m, A] = D(!1), [$, k] = D({}), [o, z] = D(!1), [P, I] = D(""), H = j(null), Y = j(null), ne = j(null), Z = j(null), Q = j(null), oe = Wn(r, c, g), le = w && !m, ae = j(null);
  if (!ae.current) {
    const O = new We(Be, { omega: Xe, eps: 0.05 }), R = new Ke((G) => (O.step(G), J(O.x), !O.resting));
    ae.current = { spring: O, ticker: R };
  }
  function J(O) {
    const R = `${Math.round(O * 1e3) / 1e3}px`;
    Y.current && (Y.current.style.width = R), ne.current && (ne.current.style.width = R);
  }
  K(() => {
    const { spring: O, ticker: R } = ae.current;
    if (O.target = w ? Vn : Be, v || !H.current?.dataset.ready) {
      R.stop(), O.snap(), J(O.x);
      return;
    }
    R.kick();
  }, [w, v]), K(() => () => ae.current?.ticker.stop(), []), K(() => {
    const O = H.current;
    if (!O) return;
    let R = O.offsetWidth >= it;
    S(!R), A(O.offsetWidth < ot);
    const G = new ResizeObserver(() => {
      const re = O.offsetWidth, te = re >= it;
      te !== R && S(!te), R = te, A(re < ot);
    });
    return G.observe(O), requestAnimationFrame(() => O.dataset.ready = "1"), () => G.disconnect();
  }, []), $e(() => {
    m || z(!1);
  }, [m]);
  const F = Ee((O) => {
    S(O), I(O ? "Sidebar collapsed" : "Sidebar expanded");
  }, []), ie = Ee(() => {
    m ? z((O) => !O) : F(!w);
  }, [m, w, F]);
  Ue(H, ie, !(m && o));
  const he = (O) => {
    const R = H.current?.querySelector(`[data-highlight="${o ? "sheet" : "side"}"]`);
    Q.current = R?.getBoundingClientRect() ?? null, E(O.id), p?.(O.id, O), I(`${O.label} opened`), o && z(!1);
  };
  K(() => {
    const O = Q.current;
    Q.current = null;
    const R = H.current?.querySelector('[data-highlight="side"]');
    if (!O || !R || v || le) return;
    const G = R.getBoundingClientRect();
    G.width && R.animate(
      [
        { transform: `translate(${O.left - G.left}px, ${O.top - G.top}px)`, width: `${O.width}px`, height: `${O.height}px` },
        { transform: "none", width: `${G.width}px`, height: `${G.height}px` }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [g, v, le]);
  const ee = (O) => /* @__PURE__ */ e(
    Kn,
    {
      where: O,
      ids: x,
      label: t.name,
      sections: r,
      footer: c,
      activeId: g,
      rail: O === "side" && le,
      shut: $,
      reduced: v,
      onOpen: he,
      onToggleGroup: (R) => k((G) => ({ ...G, [R]: !G[R] }))
    }
  );
  return /* @__PURE__ */ a(
    "section",
    {
      ref: H,
      "data-fold-shortcut": "",
      className: `${C.shell}${T ? ` ${T}` : ""}`,
      "aria-label": t.name,
      "data-rail": le || void 0,
      "data-narrow": m || void 0,
      children: [
        /* @__PURE__ */ e("div", { ref: Y, className: C.slot, style: { width: Be }, children: /* @__PURE__ */ a("div", { ref: ne, className: C.sidebar, id: `${x}-sidebar`, style: { width: Be }, children: [
          /* @__PURE__ */ e($t, { brand: t }),
          ee("side"),
          /* @__PURE__ */ e(kt, { user: n })
        ] }) }),
        /* @__PURE__ */ a("div", { className: C.main, children: [
          /* @__PURE__ */ a("header", { className: C.topbar, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${C.iconButton} ${C.railToggle}`,
                "aria-label": w ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !w,
                "aria-controls": `${x}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: () => F(!w),
                children: /* @__PURE__ */ e(De, { folded: w })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                ref: Z,
                type: "button",
                className: `${C.iconButton} ${C.menuButton}`,
                "aria-label": "Open navigation",
                "aria-haspopup": "dialog",
                "aria-expanded": o,
                "aria-keyshortcuts": "[",
                onClick: () => z(!0),
                children: /* @__PURE__ */ e(De, { folded: !1 })
              }
            ),
            /* @__PURE__ */ e(Gn, { root: t.name, parent: oe?.parent ?? null, title: oe?.item.label ?? "", reduced: v }),
            (N.length > 0 || l > 0) && /* @__PURE__ */ e("div", { className: C.team, children: /* @__PURE__ */ e(Un, { people: N, extra: l, reduced: v }) })
          ] }),
          /* @__PURE__ */ e("div", { className: C.content, children: h })
        ] }),
        /* @__PURE__ */ e("p", { className: C.srOnly, role: "status", "aria-live": "polite", children: P }),
        m && /* @__PURE__ */ e(Xn, { open: o, reduced: v, returnFocus: Z, onClose: () => z(!1), ids: x, brand: t, user: n, children: ee("sheet") })
      ]
    }
  );
}
function $t({ brand: t, onClose: n }) {
  return /* @__PURE__ */ a("div", { className: n ? C.sheetHead : C.brand, children: [
    /* @__PURE__ */ e("span", { className: C.mark, "data-logo": "", "aria-hidden": "true", children: t.logo ?? [...t.name][0] }),
    /* @__PURE__ */ a("span", { className: C.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.description && /* @__PURE__ */ e("span", { children: t.description })
    ] }),
    n && /* @__PURE__ */ e("button", { type: "button", className: `${C.iconButton} ${C.close}`, "aria-label": "Close navigation", onClick: n, children: /* @__PURE__ */ e(q, { name: "x", size: 18 }) })
  ] });
}
function kt({ user: t }) {
  return /* @__PURE__ */ a("div", { className: C.profile, children: [
    /* @__PURE__ */ e(ze, { person: t, presence: "online" }),
    /* @__PURE__ */ a("span", { className: C.stack, children: [
      /* @__PURE__ */ e("strong", { children: t.name }),
      t.detail && /* @__PURE__ */ e("span", { children: t.detail })
    ] })
  ] });
}
function Kn({ where: t, ids: n, label: r, sections: c, footer: u, activeId: d, rail: p, shut: N, reduced: l, onOpen: h, onToggleGroup: T }) {
  const v = `${n}-${t}`, x = (g) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
    et,
    {
      label: g.label,
      icon: g.icon,
      count: g.count,
      current: d === g.id,
      rail: p,
      where: t,
      onClick: () => h(g)
    }
  ) }, g.id);
  return /* @__PURE__ */ a("nav", { className: C.nav, "aria-label": r, children: [
    c.map((g) => /* @__PURE__ */ a(
      "div",
      {
        className: C.section,
        role: g.heading ? "group" : void 0,
        "aria-labelledby": g.heading ? `${v}-${g.id}` : void 0,
        children: [
          g.heading && /* @__PURE__ */ a("div", { className: C.heading, children: [
            /* @__PURE__ */ e("span", { className: C.headingText, id: `${v}-${g.id}`, children: g.heading }),
            /* @__PURE__ */ e("span", { className: C.divider, "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ e("ul", { className: C.list, role: "list", children: g.entries.map(
            (E) => Nt(E) ? /* @__PURE__ */ e(
              Yn,
              {
                group: E,
                listId: `${v}-${E.id}-list`,
                activeId: d,
                open: !N[E.id] && !p,
                rail: p,
                where: t,
                reduced: l,
                onOpen: h,
                onToggle: () => T(E.id)
              },
              E.id
            ) : x(E)
          ) })
        ]
      },
      g.id
    )),
    u.length > 0 && /* @__PURE__ */ e("ul", { className: `${C.list} ${C.footerList}`, role: "list", children: u.map(x) })
  ] });
}
function Yn({ group: t, listId: n, activeId: r, open: c, rail: u, where: d, reduced: p, onOpen: N, onToggle: l }) {
  const h = j(null);
  nt(h, c, p);
  const T = t.items.some((v) => v.id === r);
  return /* @__PURE__ */ a("li", { children: [
    /* @__PURE__ */ e(
      et,
      {
        label: t.label,
        icon: t.icon,
        rail: u,
        where: d,
        lit: T && !c,
        expanded: c,
        controls: n,
        onClick: l
      }
    ),
    /* @__PURE__ */ e("ul", { ref: h, className: C.children, id: n, role: "list", children: t.items.map((v) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(et, { label: v.label, nested: !0, current: r === v.id, rail: u, where: d, onClick: () => N(v) }) }, v.id)) })
  ] });
}
function et({ label: t, icon: n, count: r, current: c, lit: u, nested: d, rail: p, where: N, expanded: l, controls: h, onClick: T }) {
  const v = c || u;
  return /* @__PURE__ */ e(pe, { content: t, disabled: !p, side: "right", children: /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: `${C.item}${d ? ` ${C.nested}` : ""}${v ? ` ${C.lit}` : ""}`,
      "aria-current": c ? "page" : void 0,
      "aria-expanded": l,
      "aria-controls": h,
      onClick: T,
      children: [
        v && /* @__PURE__ */ e("span", { className: C.highlight, "data-highlight": N }),
        n && /* @__PURE__ */ e("span", { className: C.icon, "aria-hidden": "true", children: n }),
        /* @__PURE__ */ a("span", { className: C.label, children: [
          t,
          r !== void 0 && /* @__PURE__ */ a("span", { className: C.srOnly, children: [
            ", ",
            r,
            " unread"
          ] })
        ] }),
        r !== void 0 && /* @__PURE__ */ a(L, { children: [
          /* @__PURE__ */ e("span", { className: C.count, "aria-hidden": "true", children: r }),
          /* @__PURE__ */ e("span", { className: C.dot, "aria-hidden": "true" })
        ] }),
        l !== void 0 && /* @__PURE__ */ e("span", { className: C.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: "chevron-right", size: 14 }) })
      ]
    }
  ) });
}
function Gn({ root: t, parent: n, title: r, reduced: c }) {
  const u = j(null), [d, p] = D(n);
  n && n !== d && p(n);
  const N = j(n), l = j(0), h = j(null);
  return K(() => {
    const T = u.current, v = N.current;
    if (N.current = n, v !== n)
      if (h.current?.cancel(), h.current = null, n) {
        if (T && !c) {
          const x = T.offsetWidth;
          h.current = T.animate([{ width: `${v ? l.current : 0}px`, opacity: v ? 1 : 0 }, { width: `${x}px`, opacity: 1 }], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else if (!T || c) p(null);
      else {
        const x = T.animate([{ width: `${l.current}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
        x.onfinish = () => {
          N.current || p(null);
        }, h.current = x;
      }
    n && T && (l.current = T.scrollWidth);
  }, [n, c]), /* @__PURE__ */ e("nav", { className: C.crumbs, "aria-label": "Breadcrumb", children: /* @__PURE__ */ a("ol", { children: [
    /* @__PURE__ */ e("li", { className: C.crumbRoot, children: t }),
    d && /* @__PURE__ */ e("li", { ref: u, className: C.crumbParent, "aria-hidden": n ? void 0 : !0, children: /* @__PURE__ */ e("span", { className: C.crumbSwap, children: /* @__PURE__ */ e(ve, { text: d, reduced: c }) }) }),
    /* @__PURE__ */ e("li", { className: C.crumbCurrent, "aria-current": "page", children: /* @__PURE__ */ e("span", { className: C.crumbSwap, children: /* @__PURE__ */ e(ve, { text: r, reduced: c }) }) })
  ] }) });
}
function Un({ people: t, extra: n, reduced: r }) {
  const c = j(!1);
  $e(() => {
    c.current = !0;
  }, []);
  const u = (d) => {
    !d || d.dataset.shown || (d.dataset.shown = "1", !(!c.current || r) && d.animate(
      [
        { opacity: 0, transform: "scale(0.6)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ));
  };
  return /* @__PURE__ */ a("div", { className: C.group, role: "group", "aria-label": "People on this page", children: [
    t.map((d) => /* @__PURE__ */ a("span", { className: C.lift, ref: u, children: [
      /* @__PURE__ */ e(ze, { person: d, className: C.groupAvatar }),
      /* @__PURE__ */ e("span", { className: C.tip, "aria-hidden": "true", children: d.name })
    ] }, d.name)),
    n > 0 && /* @__PURE__ */ e("span", { ref: u, className: `${C.lift} ${C.overflow}`, role: "img", "aria-label": `${n} more people on this page`, children: /* @__PURE__ */ a("span", { "aria-hidden": "true", children: [
      "+",
      n
    ] }) }, `more-${n}`)
  ] });
}
function Xn({ open: t, reduced: n, ids: r, brand: c, user: u, returnFocus: d, onClose: p, children: N }) {
  const l = j(null), [h, T] = D(t);
  t && !h && T(!0);
  const v = j(null);
  if (K(() => {
    const w = l.current;
    if (!w) return;
    if (t) {
      n || w.animate([{ transform: "translateX(-100%)" }, { transform: "none" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), (w.querySelector('[aria-current="page"]') ?? w).focus();
      return;
    }
    const S = () => {
      T(!1), d.current?.focus();
    };
    if (n) return S();
    const m = getComputedStyle(w).transform, A = w.animate([{ transform: m === "none" ? "none" : m }, { transform: "translateX(-100%)" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    A.onfinish = S;
  }, [t, h, n, d]), $e(() => {
    if (!t) return;
    const w = (S) => {
      if (S.key === "Escape" && (S.preventDefault(), p()), S.key === "Tab" && l.current) {
        const m = [...l.current.querySelectorAll("button:not([disabled])")].filter((k) => k.offsetParent), A = m[0], $ = m[m.length - 1];
        S.shiftKey && document.activeElement === A ? (S.preventDefault(), $?.focus()) : !S.shiftKey && document.activeElement === $ && (S.preventDefault(), A?.focus());
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [t, p]), !h) return null;
  const x = (w) => {
    w.button !== 0 || w.target.closest("button") || (v.current = { x: w.clientX, dx: 0, t: performance.now() }, w.currentTarget.setPointerCapture(w.pointerId));
  }, g = (w) => {
    const S = v.current;
    S && (S.dx = Math.min(0, w.clientX - S.x), w.currentTarget.style.transform = S.dx ? `translateX(${S.dx}px)` : "none");
  }, E = (w) => {
    const S = v.current;
    if (v.current = null, !S) return;
    const m = -S.dx / Math.max(1, performance.now() - S.t);
    if (-S.dx > w.currentTarget.offsetWidth / 3 || m > 0.6) p();
    else {
      const A = w.currentTarget;
      A.animate([{ transform: A.style.transform || "none" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }), A.style.transform = "none";
    }
  };
  return /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ e("div", { className: C.scrim, "aria-hidden": "true", "data-open": t || void 0, onClick: p }),
    /* @__PURE__ */ a(
      "div",
      {
        ref: l,
        className: C.sheet,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${r}-sheet-title`,
        tabIndex: -1,
        onPointerDown: x,
        onPointerMove: g,
        onPointerUp: E,
        onPointerCancel: E,
        children: [
          /* @__PURE__ */ e("h2", { className: C.srOnly, id: `${r}-sheet-title`, children: "Navigation" }),
          /* @__PURE__ */ e($t, { brand: c, onClose: p }),
          N,
          /* @__PURE__ */ e(kt, { user: u })
        ]
      }
    )
  ] });
}
const Zn = "_sidebar_ihiwf_1", Qn = "_srOnly_ihiwf_78", Jn = "_switcherText_ihiwf_91", ea = "_searchClip_ihiwf_92", ta = "_sectionText_ihiwf_93", na = "_name_ihiwf_94", aa = "_trail_ihiwf_95", ra = "_composerField_ihiwf_96", ia = "_composerNote_ihiwf_97", oa = "_storage_ihiwf_98", sa = "_userText_ihiwf_99", ca = "_userHint_ihiwf_100", la = "_chevron_ihiwf_101", da = "_header_ihiwf_117", ua = "_switcher_ihiwf_91", pa = "_markSwap_ihiwf_144", ha = "_mark_ihiwf_144", ma = "_markFace_ihiwf_157", _a = "_markSmall_ihiwf_182", fa = "_workspaceName_ihiwf_196", ga = "_workspaceMeta_ihiwf_202", va = "_searchRow_ihiwf_221", ba = "_toggle_ihiwf_230", ya = "_scroll_ihiwf_252", wa = "_stack_ihiwf_261", xa = "_panel_ihiwf_262", Na = "_section_ihiwf_93", $a = "_footer_ihiwf_265", ka = "_sectionTitle_ihiwf_282", Sa = "_divider_ihiwf_303", Ta = "_list_ihiwf_327", Ma = "_item_ihiwf_333", Ca = "_row_ihiwf_343", za = "_highlight_ihiwf_381", ja = "_lead_ihiwf_389", La = "_match_ihiwf_426", Aa = "_unread_ihiwf_438", Oa = "_railDot_ihiwf_447", Ea = "_dot_ihiwf_472", Da = "_composerWrap_ihiwf_512", Ia = "_composer_ihiwf_96", Ha = "_plus_ihiwf_550", Ba = "_composerLabel_ihiwf_565", Pa = "_composerInput_ihiwf_571", Fa = "_composerTrigger_ihiwf_594", Ra = "_empty_ihiwf_604", qa = "_showAll_ihiwf_619", Va = "_storageFold_ihiwf_633", Wa = "_storageHead_ihiwf_651", Ka = "_storageLabel_ihiwf_658", Ya = "_percent_ihiwf_670", Ga = "_track_ihiwf_678", Ua = "_fill_ihiwf_686", Xa = "_storageDetail_ihiwf_701", Za = "_user_ihiwf_99", Qa = "_userName_ihiwf_729", Ja = "_userStatus_ihiwf_737", y = {
  sidebar: Zn,
  srOnly: Qn,
  switcherText: Jn,
  searchClip: ea,
  sectionText: ta,
  name: na,
  trail: aa,
  composerField: ra,
  composerNote: ia,
  storage: oa,
  userText: sa,
  userHint: ca,
  chevron: la,
  header: da,
  switcher: ua,
  markSwap: pa,
  mark: ha,
  markFace: ma,
  markSmall: _a,
  workspaceName: fa,
  workspaceMeta: ga,
  searchRow: va,
  toggle: ba,
  scroll: ya,
  stack: wa,
  panel: xa,
  section: Na,
  footer: $a,
  sectionTitle: ka,
  divider: Sa,
  list: Ta,
  item: Ma,
  row: Ca,
  highlight: za,
  lead: ja,
  match: La,
  unread: Aa,
  railDot: Oa,
  dot: Ea,
  composerWrap: Da,
  composer: Ia,
  plus: Ha,
  composerLabel: Ba,
  composerInput: Pa,
  composerTrigger: Fa,
  empty: Ra,
  showAll: qa,
  storageFold: Va,
  storageHead: Wa,
  storageLabel: Ka,
  percent: Ya,
  track: Ga,
  fill: Ua,
  storageDetail: Xa,
  user: Za,
  userName: Qa,
  userStatus: Ja
}, st = 32, ct = "cubic-bezier(0.22, 1, 0.36, 1)", lt = ["blue", "green", "violet", "amber", "coral", "slate"], er = 0.9, Pe = (t, n) => t.toLowerCase().includes(n.toLowerCase());
function ls({
  workspaces: t,
  user: n,
  workspaceId: r,
  defaultWorkspaceId: c,
  onWorkspaceIdChange: u,
  activeId: d,
  defaultActiveId: p,
  onActiveIdChange: N,
  presence: l,
  defaultPresence: h = "active",
  onPresenceChange: T,
  onFavoritesReorder: v,
  onProjectCreate: x,
  className: g,
  defaultCollapsed: E = !1,
  onCollapsedChange: w
}) {
  const S = Ye(), m = Ie(), [A, $] = Ne(r, c ?? t[0]?.id), [k, o] = Ne(d, p), [z, P] = Ne(l, h), [I, H] = D(E), [Y, ne] = D(""), [Z, Q] = D(""), [oe, le] = D(!1), ae = j(null), J = j(null), F = t.find((b) => b.id === A) ?? t[0], ie = z === "away", he = Y.trim() !== "", ee = j(null);
  if (!ee.current) {
    const b = new We(E ? 0 : 1, { omega: Xe, eps: 5e-4 }), V = new Ke((X) => (b.step(X), ae.current?.style.setProperty("--open", String(Math.round(b.x * 1e4) / 1e4)), !b.resting));
    ee.current = { spring: b, ticker: V };
  }
  K(() => {
    const { spring: b, ticker: V } = ee.current;
    if (b.target = I ? 0 : 1, S || !ae.current?.dataset.ready) {
      V.stop(), b.snap(), ae.current?.style.setProperty("--open", String(b.x)), ae.current && (ae.current.dataset.ready = "1");
      return;
    }
    V.kick();
  }, [I, S]), K(() => () => ee.current?.ticker.stop(), []);
  const O = Ee(() => {
    const b = !I;
    H(b), Q(b ? "Sidebar collapsed" : "Sidebar expanded"), w?.(b);
  }, [I, w]);
  K(() => {
    const b = J.current;
    if (!b || b.workspaceId !== F.id) return;
    const V = F.projects.find((X) => !b.known.has(X.id));
    V && (J.current = null, ae.current?.querySelector(`[data-row-id="${CSS.escape(V.id)}"]`)?.focus(), Q(`Created ${V.name}`));
  }), Ue(ae, O);
  const R = (b) => {
    o(b.id), N?.(b.id, b, F);
  }, G = (b) => {
    b.id !== F.id && ($(b.id), u?.(b.id, b), ne(""), J.current = null, Q(`Switched to ${b.name}`));
  }, re = (b) => {
    P(b), T?.(b), Q(`Status set to ${b}`);
  }, te = he ? F.favorites.filter((b) => Pe(b.name, Y)) : F.favorites, fe = he ? F.projects.filter((b) => Pe(b.name, Y)) : F.projects, ce = te.length + fe.length, W = !!v && !he, ye = !!x && !he, me = (b) => {
    if (ne(b), b.trim()) {
      const V = F.favorites.filter((X) => Pe(X.name, b)).length + F.projects.filter((X) => Pe(X.name, b)).length;
      Q(V ? `${V} result${V === 1 ? "" : "s"}` : `No results for ${b.trim()}`);
    } else Y && Q("Showing all favorites and projects");
  }, we = (b, V) => {
    const X = [...F.favorites], [ke] = X.splice(b, 1);
    X.splice(V, 0, ke), v?.(F.id, X), Q(`${ke.name} moved to position ${V + 1} of ${X.length}`);
  }, de = F.storage, xe = de && de.total > 0 ? Math.min(1, Math.max(0, de.used / de.total)) : 0, ge = Math.round(xe * 100), be = xe >= er;
  return /* @__PURE__ */ a(
    "nav",
    {
      ref: ae,
      "data-fold-shortcut": "",
      id: `${m}-sidebar`,
      className: `${y.sidebar}${g ? ` ${g}` : ""}`,
      "aria-label": "Workspace",
      "data-rail": I || void 0,
      children: [
        /* @__PURE__ */ a("div", { className: y.header, "aria-hidden": oe || void 0, children: [
          /* @__PURE__ */ e(rr, { workspaces: t, workspace: F, rail: I, reduced: S, onSelect: G, onOpenChange: le }),
          /* @__PURE__ */ a("div", { className: y.searchRow, children: [
            /* @__PURE__ */ e("div", { className: y.searchClip, "data-rail-hidden": "", inert: I || void 0, children: /* @__PURE__ */ e(
              bt,
              {
                id: `${m}-search`,
                label: "Search favorites and projects",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search",
                autoComplete: "off",
                value: Y,
                onValueChange: me,
                onKeyDown: (b) => {
                  b.key === "Escape" && Y && (b.preventDefault(), me(""));
                }
              }
            ) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: y.toggle,
                "aria-label": I ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !I,
                "aria-controls": `${m}-sidebar`,
                "aria-keyshortcuts": "[",
                onClick: O,
                children: /* @__PURE__ */ e(De, { folded: I })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: y.scroll, "aria-hidden": oe || void 0, children: /* @__PURE__ */ e(Ge, { swapKey: F.id, reduced: S, className: y.stack, children: /* @__PURE__ */ e("div", { className: y.panel, "data-swap-item": "0", children: he && ce === 0 ? /* @__PURE__ */ a("div", { className: y.empty, children: [
          /* @__PURE__ */ a("p", { children: [
            "Nothing matches “",
            Y.trim(),
            "”"
          ] }),
          /* @__PURE__ */ a("span", { children: [
            "Search looks at favorites and projects in ",
            F.name,
            "."
          ] }),
          /* @__PURE__ */ e(Ce, { variant: "secondary", size: "sm", className: y.showAll, onClick: () => me(""), children: "Show all projects" })
        ] }) : /* @__PURE__ */ a(L, { children: [
          te.length > 0 && /* @__PURE__ */ a(dt, { id: `${m}-${F.id}-favorites`, title: "Favorites", children: [
            W && /* @__PURE__ */ e("p", { className: y.srOnly, id: `${m}-hint`, children: "Drag, or press Alt with the up and down arrows, to reorder." }),
            /* @__PURE__ */ e(
              nr,
              {
                items: te,
                current: k,
                hint: `${m}-hint`,
                query: Y,
                rail: I,
                reorderable: W,
                reduced: S,
                onOpen: R,
                onMove: we
              },
              F.id
            )
          ] }),
          (fe.length > 0 || ye) && /* @__PURE__ */ a(dt, { id: `${m}-${F.id}-projects`, title: "Projects", children: [
            /* @__PURE__ */ e("ul", { className: y.list, children: fe.map((b) => /* @__PURE__ */ e("li", { className: y.item, children: /* @__PURE__ */ e(
              St,
              {
                id: b.id,
                name: b.name,
                query: Y,
                rail: I,
                current: k === b.id,
                unread: b.unread,
                lead: /* @__PURE__ */ e("span", { className: y.dot, "data-tone": b.tone }),
                onClick: () => R(b)
              }
            ) }, b.id)) }),
            ye && /* @__PURE__ */ e(
              ar,
              {
                id: `${m}-${F.id}-composer`,
                tone: lt[F.projects.length % lt.length],
                taken: F.projects.map((b) => b.name),
                rail: I,
                reduced: S,
                onCreate: (b, V) => {
                  J.current = { workspaceId: F.id, known: new Set(F.projects.map((X) => X.id)) }, x?.({ workspaceId: F.id, name: b, tone: V });
                }
              }
            )
          ] })
        ] }) }) }) }),
        /* @__PURE__ */ a("div", { className: y.footer, "aria-hidden": oe || void 0, children: [
          de && /* @__PURE__ */ e("div", { className: y.storageFold, "data-rail-hidden": "", inert: I || void 0, children: /* @__PURE__ */ a("div", { className: y.storage, children: [
            /* @__PURE__ */ a("div", { className: y.storageHead, children: [
              /* @__PURE__ */ e("span", { className: y.storageLabel, "data-full": be || void 0, children: /* @__PURE__ */ e(ve, { text: be ? "Storage almost full" : "Storage", reduced: S }) }),
              /* @__PURE__ */ e("span", { className: y.percent, children: /* @__PURE__ */ e(Fe, { value: `${ge}%`, reduced: S }) })
            ] }),
            /* @__PURE__ */ e(
              "div",
              {
                className: y.track,
                role: "meter",
                "aria-label": "Storage used",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": ge,
                "aria-valuetext": `${ge}%, ${de.used} of ${de.total} GB`,
                children: /* @__PURE__ */ e("span", { className: y.fill, "data-full": be || void 0, style: { transform: `scaleX(${xe})` } })
              }
            ),
            /* @__PURE__ */ e("span", { className: y.storageDetail, children: /* @__PURE__ */ e(ve, { text: `${de.used} GB of ${de.total} GB`, reduced: S }) })
          ] }) }),
          /* @__PURE__ */ e(pe, { content: `${n.name}, ${ie ? "away" : "active"}`, disabled: !I, side: "right", children: /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: y.user,
              "aria-label": ie ? `${n.name}, away. Set status to active` : `${n.name}, active. Set status to away`,
              onClick: () => re(ie ? "active" : "away"),
              children: [
                /* @__PURE__ */ e(ze, { person: n, size: 36, presence: ie ? "away" : "online" }),
                /* @__PURE__ */ a("span", { className: y.userText, children: [
                  /* @__PURE__ */ e("span", { className: y.userName, children: n.name }),
                  /* @__PURE__ */ e("span", { className: y.userStatus, children: /* @__PURE__ */ e(yt, { children: ie ? "Away" : "Active" }) })
                ] }),
                /* @__PURE__ */ e("span", { className: y.userHint, children: /* @__PURE__ */ e(ve, { text: ie ? "Set active" : "Set away", reduced: S }) })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ e("p", { className: y.srOnly, role: "status", "aria-live": "polite", children: Z })
      ]
    }
  );
}
function dt({ id: t, title: n, children: r }) {
  return /* @__PURE__ */ a("section", { className: y.section, "aria-labelledby": t, children: [
    /* @__PURE__ */ a("h2", { className: y.sectionTitle, id: t, children: [
      /* @__PURE__ */ e("span", { className: y.sectionText, children: n }),
      /* @__PURE__ */ e("span", { className: y.divider, "aria-hidden": "true" })
    ] }),
    r
  ] });
}
function tr({ text: t, query: n }) {
  const r = n.trim(), c = r ? t.toLowerCase().indexOf(r.toLowerCase()) : -1;
  return c < 0 ? /* @__PURE__ */ e(L, { children: t }) : /* @__PURE__ */ a(L, { children: [
    t.slice(0, c),
    /* @__PURE__ */ e("mark", { className: y.match, children: t.slice(c, c + r.length) }),
    t.slice(c + r.length)
  ] });
}
function St({ id: t, name: n, query: r, rail: c, current: u, unread: d, lead: p, describedBy: N, onClick: l, onKeyDown: h }) {
  return /* @__PURE__ */ e(pe, { content: n, disabled: !c, side: "right", children: /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: y.row,
      "data-row-id": t,
      "aria-current": u ? "page" : void 0,
      "aria-describedby": N,
      onClick: l,
      onKeyDown: h,
      children: [
        u && /* @__PURE__ */ e("span", { className: y.highlight, "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: y.lead, children: p }),
        /* @__PURE__ */ e("span", { className: y.name, "data-unread": d || void 0, children: /* @__PURE__ */ e(tr, { text: n, query: r }) }),
        /* @__PURE__ */ e("span", { className: y.trail, children: d && /* @__PURE__ */ e("span", { className: y.unread, children: /* @__PURE__ */ e("span", { className: y.srOnly, children: ", new activity" }) }) }),
        /* @__PURE__ */ e("span", { className: y.railDot, "aria-hidden": "true", "data-on": d || void 0 })
      ]
    }
  ) });
}
function nr({ items: t, current: n, hint: r, query: c, rail: u, reorderable: d, reduced: p, onOpen: N, onMove: l }) {
  const h = j(null), T = j(/* @__PURE__ */ new Map()), v = j(null), x = j(null), [g, E] = D(null);
  K(() => {
    const $ = h.current;
    if (!$) return;
    for (const o of $.querySelectorAll(":scope > li")) {
      const z = o.dataset.id, P = T.current.get(z), I = o.offsetTop;
      T.current.set(z, I), !(P === void 0 || P === I || p || z === v.current?.id) && o.animate([{ transform: `translateY(${P - I}px)` }, { transform: "none" }], { duration: 300, easing: ct });
    }
    const k = v.current;
    k?.moved && (k.el.style.transform = `translateY(${k.startY + k.pointer - k.el.offsetTop}px)`), x.current && ($.querySelector(`li[data-id="${CSS.escape(x.current)}"] button`)?.focus(), x.current = null);
  });
  const w = ($, k, o) => {
    !d || $.button !== 0 || (v.current = { id: k, origin: $.clientY, pointer: 0, startY: $.currentTarget.offsetTop, index: o, moved: !1, el: $.currentTarget }, $.currentTarget.setPointerCapture($.pointerId));
  }, S = ($) => {
    const k = v.current;
    if (!k) return;
    const o = $.clientY - k.origin;
    if (!k.moved && Math.abs(o) < 4) return;
    k.moved || (k.moved = !0, E(k.id));
    const z = (t.length - 1) * st;
    k.pointer = Math.max(-k.startY - 6, Math.min(z - k.startY + 6, o));
    const P = Math.max(0, Math.min(t.length - 1, Math.round((k.startY + k.pointer) / st)));
    P !== k.index ? (l(k.index, P), k.index = P) : k.el.style.transform = `translateY(${k.startY + k.pointer - k.el.offsetTop}px)`;
  }, m = () => {
    const $ = v.current;
    if (v.current = null, !$?.moved) return;
    E(null);
    const k = $.el.style.transform || "none";
    $.el.style.transform = "", p || $.el.animate([{ transform: k }, { transform: "none" }], { duration: 280, easing: ct }), window.addEventListener("click", (o) => o.stopPropagation(), { capture: !0, once: !0 });
  }, A = ($, k, o) => {
    if (!d || !$.altKey || $.key !== "ArrowUp" && $.key !== "ArrowDown") return;
    $.preventDefault();
    const z = k + ($.key === "ArrowUp" ? -1 : 1);
    z < 0 || z >= t.length || (x.current = o, l(k, z));
  };
  return /* @__PURE__ */ e("ul", { ref: h, className: y.list, style: { overflowAnchor: "none" }, children: t.map(($, k) => /* @__PURE__ */ e(
    "li",
    {
      "data-id": $.id,
      className: y.item,
      "data-dragging": g === $.id || void 0,
      onPointerDown: (o) => w(o, $.id, k),
      onPointerMove: S,
      onPointerUp: m,
      onPointerCancel: m,
      children: /* @__PURE__ */ e(
        St,
        {
          name: $.name,
          query: c,
          rail: u,
          current: n === $.id,
          describedBy: d ? r : void 0,
          lead: $.icon,
          onClick: () => N($),
          onKeyDown: (o) => A(o, k, $.id)
        }
      )
    },
    $.id
  )) });
}
function ar({ id: t, tone: n, taken: r, rail: c, reduced: u, onCreate: d }) {
  const [p, N] = D(!1), [l, h] = D(""), [T, v] = D(""), x = j(null), g = j(null), E = j(!1);
  K(() => {
    p ? x.current?.focus() : E.current && g.current?.focus(), E.current = !1;
  }, [p]);
  const w = (m) => {
    E.current = m, N(!1), h(""), v("");
  }, S = (m) => {
    m?.preventDefault();
    const A = l.trim();
    if (!A) return w(!0);
    if (r.some(($) => $.toLowerCase() === A.toLowerCase())) {
      v(`There is already a project named ${A}`);
      return;
    }
    w(!1), d(A, n);
  };
  return /* @__PURE__ */ e("div", { className: y.composerWrap, children: /* @__PURE__ */ a("form", { className: y.composer, "data-state": p ? "open" : "idle", onSubmit: S, children: [
    /* @__PURE__ */ e("span", { className: y.lead, "aria-hidden": "true", children: p ? /* @__PURE__ */ e("span", { className: y.dot, "data-tone": n, "data-hollow": "" }) : /* @__PURE__ */ e("span", { className: y.plus, children: /* @__PURE__ */ e(q, { name: "plus", size: 15 }) }) }),
    /* @__PURE__ */ e("span", { className: y.composerField, children: p ? /* @__PURE__ */ e(
      "input",
      {
        ref: x,
        className: y.composerInput,
        maxLength: 32,
        placeholder: "Project name",
        "aria-label": "Project name",
        "aria-describedby": `${t}-help`,
        "aria-invalid": T ? !0 : void 0,
        autoComplete: "off",
        enterKeyHint: "done",
        value: l,
        onChange: (m) => {
          h(m.target.value), v("");
        },
        onKeyDown: (m) => {
          m.key === "Escape" && (m.preventDefault(), w(!0));
        },
        onBlur: () => {
          l.trim() && !T ? S() : l.trim() || w(!1);
        }
      }
    ) : /* @__PURE__ */ e("span", { className: y.composerLabel, "aria-hidden": "true", children: "New project" }) }),
    /* @__PURE__ */ e("span", { className: y.composerNote, "aria-hidden": "true", children: T ? "Name taken" : "" }),
    !p && /* @__PURE__ */ e(pe, { content: "New project", disabled: !c, side: "right", children: /* @__PURE__ */ e(
      "button",
      {
        ref: g,
        type: "button",
        className: y.composerTrigger,
        onClick: () => {
          u || x.current?.focus(), N(!0);
        },
        children: "New project"
      }
    ) }),
    /* @__PURE__ */ e("span", { className: y.srOnly, id: `${t}-help`, children: "Press Enter to create the project or Escape to cancel." }),
    /* @__PURE__ */ e("span", { className: y.srOnly, id: `${t}-error`, role: "alert", children: T })
  ] }) });
}
function ut({ logo: t, small: n }) {
  return /* @__PURE__ */ e("span", { className: `${y.mark}${n ? ` ${y.markSmall}` : ""}`, "aria-hidden": "true", children: "image" in t ? /* @__PURE__ */ e("span", { className: y.markFace, "data-photo": "", children: /* @__PURE__ */ e("img", { src: t.image, alt: "", draggable: !1 }) }) : /* @__PURE__ */ e("span", { className: y.markFace, "data-logo": "", style: { background: t.color }, children: t.icon }) });
}
function rr({ workspaces: t, workspace: n, rail: r, reduced: c, onSelect: u, onOpenChange: d }) {
  const [p, N] = D(!1);
  return /* @__PURE__ */ e(
    tt,
    {
      open: p,
      onOpenChange: (l) => {
        N(l), d(l);
      },
      align: "start",
      trigger: /* @__PURE__ */ e(pe, { content: n.name, disabled: !r || p, side: "right", children: /* @__PURE__ */ a("button", { type: "button", className: y.switcher, "aria-label": `${n.name}, ${n.plan} plan. Switch workspace`, children: [
        /* @__PURE__ */ e(Ge, { swapKey: n.id, reduced: c, className: y.markSwap, children: /* @__PURE__ */ e("span", { "data-swap-item": "0", children: /* @__PURE__ */ e(ut, { logo: n.logo }) }) }),
        /* @__PURE__ */ a("span", { className: y.switcherText, children: [
          /* @__PURE__ */ e("span", { className: y.workspaceName, children: /* @__PURE__ */ e(yt, { children: n.name }) }),
          /* @__PURE__ */ e("span", { className: y.workspaceMeta, children: /* @__PURE__ */ e(ve, { text: `${n.plan} · ${n.members}`, reduced: c }) })
        ] }),
        /* @__PURE__ */ e(q, { name: "chevrons-up-down", className: y.chevron })
      ] }) }),
      items: [
        {
          type: "radio",
          label: "Switch workspace",
          value: n.id,
          onValueChange: (l) => u(t.find((h) => h.id === l)),
          options: t.map((l) => ({
            value: l.id,
            label: l.name,
            description: `${l.plan} plan · ${l.members}`,
            icon: /* @__PURE__ */ e(ut, { logo: l.logo, small: !0 })
          }))
        }
      ]
    }
  );
}
const ir = "_root_j7bnp_1", or = "_ghost_j7bnp_37", sr = "_srOnly_j7bnp_73", cr = "_shell_j7bnp_90", lr = "_sidebar_j7bnp_102", dr = "_composeText_j7bnp_127", ur = "_navLabel_j7bnp_128", pr = "_navTrail_j7bnp_129", hr = "_sectionTitle_j7bnp_130", mr = "_chevron_j7bnp_131", _r = "_accountText_j7bnp_132", fr = "_composeSlot_j7bnp_146", gr = "_compose_j7bnp_127", vr = "_composeInner_j7bnp_169", br = "_nav_j7bnp_128", yr = "_navList_j7bnp_189", wr = "_navItem_j7bnp_195", xr = "_navActive_j7bnp_234", Nr = "_navIcon_j7bnp_242", $r = "_navCount_j7bnp_264", kr = "_navDot_j7bnp_275", Sr = "_navDotFace_j7bnp_290", Tr = "_swatch_j7bnp_303", Mr = "_section_j7bnp_130", Cr = "_sectionRule_j7bnp_341", zr = "_sectionToggle_j7bnp_350", jr = "_sectionIcon_j7bnp_372", Lr = "_sectionBody_j7bnp_398", Ar = "_account_j7bnp_132", Or = "_pane_j7bnp_434", Er = "_paneHeader_j7bnp_442", Dr = "_paneTitle_j7bnp_452", Ir = "_paneToggle_j7bnp_459", Hr = "_title_j7bnp_482", Br = "_titleText_j7bnp_492", Pr = "_summary_j7bnp_497", Fr = "_num_j7bnp_504", Rr = "_unreadClause_j7bnp_508", qr = "_viewport_j7bnp_514", Vr = "_list_j7bnp_521", Wr = "_row_j7bnp_525", Kr = "_rowMain_j7bnp_543", Yr = "_dot_j7bnp_558", Gr = "_rowText_j7bnp_569", Ur = "_rowTop_j7bnp_575", Xr = "_sender_j7bnp_584", Zr = "_subject_j7bnp_590", Qr = "_rowLabels_j7bnp_594", Jr = "_meta_j7bnp_606", ei = "_starMark_j7bnp_621", ti = "_line_j7bnp_630", ni = "_preview_j7bnp_638", ai = "_actions_j7bnp_643", ri = "_action_j7bnp_643", ii = "_empty_j7bnp_691", oi = "_statusBar_j7bnp_708", si = "_statusText_j7bnp_719", ci = "_undo_j7bnp_734", li = "_composer_j7bnp_740", di = "_composerForm_j7bnp_754", ui = "_composerHeader_j7bnp_759", pi = "_field_j7bnp_775", hi = "_body_j7bnp_796", mi = "_composerFooter_j7bnp_824", _ = {
  root: ir,
  ghost: or,
  srOnly: sr,
  shell: cr,
  sidebar: lr,
  composeText: dr,
  navLabel: ur,
  navTrail: pr,
  sectionTitle: hr,
  chevron: mr,
  accountText: _r,
  composeSlot: fr,
  compose: gr,
  composeInner: vr,
  nav: br,
  navList: yr,
  navItem: wr,
  navActive: xr,
  navIcon: Nr,
  navCount: $r,
  navDot: kr,
  navDotFace: Sr,
  swatch: Tr,
  section: Mr,
  sectionRule: Cr,
  sectionToggle: zr,
  sectionIcon: jr,
  sectionBody: Lr,
  account: Ar,
  pane: Or,
  paneHeader: Er,
  paneTitle: Dr,
  paneToggle: Ir,
  title: Hr,
  titleText: Br,
  summary: Pr,
  num: Fr,
  unreadClause: Rr,
  viewport: qr,
  list: Vr,
  row: Wr,
  rowMain: Kr,
  dot: Yr,
  rowText: Gr,
  rowTop: Ur,
  sender: Xr,
  subject: Zr,
  rowLabels: Qr,
  meta: Jr,
  starMark: ei,
  line: ti,
  preview: ni,
  actions: ai,
  action: ri,
  empty: ii,
  statusBar: oi,
  statusText: si,
  undo: ci,
  composer: li,
  composerForm: di,
  composerHeader: ui,
  field: pi,
  body: hi,
  composerFooter: mi
}, Ve = "cubic-bezier(0.22, 1, 0.36, 1)", pt = "Drag a message onto a folder, or use Move to", ht = 720, _i = { trash: { title: "Trash is empty" } }, Tt = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: "unread" },
  { id: "starred", name: "Starred", icon: "star", count: "all" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3", count: "all" },
  { id: "sent", name: "Sent", icon: "send", count: null },
  { id: "drafts", name: "Drafts", icon: "file-text", count: "all" },
  { id: "archive", name: "Archive", icon: "archive", count: null }
], Mt = [
  { id: "all", name: "All mail", icon: "mail", count: null },
  { id: "spam", name: "Spam", icon: "shield-alert", count: "unread" },
  { id: "trash", name: "Trash", icon: "trash", count: null }
], Ct = (t, n) => t.some((r) => r.id === n);
function mt(t, n, r) {
  const c = n.folder !== "drafts" && n.folder !== "spam" && n.folder !== "trash";
  return t === "starred" ? c && !!n.starred : t === "all" ? c : Ct(r, t) ? c && n.labelId === t : n.folder === t;
}
const Ze = (t, n) => Tt.find((r) => r.id === t)?.name ?? Mt.find((r) => r.id === t)?.name ?? n.find((r) => r.id === t)?.name ?? t, fi = (t, n) => Object.fromEntries(Object.keys(n).map((r) => [r, t[r]])), _e = (t) => `“${t.subject}”`, Re = ["archive", "spam", "trash"], gi = (t, n) => `${t} ${n}${t === 1 ? "" : "s"}`;
function ds({
  messages: t,
  labels: n,
  user: r,
  activeId: c,
  defaultActiveId: u = "inbox",
  onActiveIdChange: d,
  onMessageChange: p,
  onSend: N,
  onSaveDraft: l,
  emptyStates: h = _i,
  className: T,
  defaultCollapsed: v = !1,
  onCollapsedChange: x
}) {
  const g = Ye(), E = Ie(), [w, S] = Ne(c, u), [m, A] = D(v), [$, k] = D(!1), [o, z] = D(!0), [P, I] = D(!1), [H, Y] = D(pt), [ne, Z] = D(null), [Q, oe] = D(!1), [le, ae] = D(!1), [J, F] = D(null), [ie, he] = D(null), ee = j(null), O = j(null), R = j(null), G = j(!1), re = m || $;
  K(() => {
    if (R.current) {
      const s = ee.current?.querySelector(`[data-message="${R.current}"]`);
      s && (s.focus(), R.current = null);
    }
    G.current && ee.current?.querySelector("[data-compose]")?.focus(), G.current = !1;
  });
  const te = j(null);
  if (!te.current) {
    const s = new We(v ? 0 : 1, { omega: Xe, eps: 5e-4 }), i = new Ke((M) => (s.step(M), O.current?.style.setProperty(
      "--open",
      String(Math.round(s.x * 1e4) / 1e4)
    ), !s.resting));
    te.current = { spring: s, ticker: i };
  }
  K(() => {
    const { spring: s, ticker: i } = te.current;
    if (s.target = re ? 0 : 1, g || !ee.current?.dataset.ready) {
      i.stop(), s.snap(), O.current?.style.setProperty("--open", String(s.x));
      return;
    }
    i.kick();
  }, [re, g]), K(() => () => te.current?.ticker.stop(), []), K(() => {
    const s = ee.current;
    if (!s) return;
    k(s.offsetWidth < ht);
    const i = new ResizeObserver(() => k(s.offsetWidth < ht));
    return i.observe(s), requestAnimationFrame(() => s.dataset.ready = "1"), () => i.disconnect();
  }, []);
  const fe = Ee(() => {
    if ($) return;
    const s = !m;
    A(s), Y(s ? "Sidebar collapsed" : "Sidebar expanded"), x?.(s);
  }, [m, $, x]);
  Ue(ee, fe);
  const ce = (s, i) => {
    Y(s), Z(i ?? null);
  }, W = (s, i, M, B = !1) => {
    p?.(s, i), ce(M, B ? { id: s.id, old: fi(s, i) } : void 0);
  }, ye = (s) => W(s, { starred: !s.starred }, s.starred ? `Removed the star from ${_e(s)}` : `Starred ${_e(s)}`), me = (s, i) => {
    s.folder !== i && (he((M) => ({ view: i, n: (M?.n ?? 0) + 1 })), W(
      s,
      { folder: i },
      i === "archive" ? `Archived ${_e(s)}` : `Moved ${_e(s)} to ${Ze(i, n)}`,
      !0
    ));
  }, we = (s, i) => {
    he((M) => ({ view: i, n: (M?.n ?? 0) + 1 })), W(s, { labelId: i }, `Labeled ${_e(s)} ${Ze(i, n)}`);
  }, de = (s) => me(s, Re.includes(s.folder) ? "inbox" : "archive"), xe = (s, i) => {
    i === "starred" ? s.starred || ye(s) : Ct(n, i) ? we(s, i) : i !== "all" && me(s, i);
  }, ge = (s) => {
    s.unread && W(s, { unread: !1 }, `Marked ${_e(s)} as read`, !0);
  }, be = () => {
    const s = ne && t.find((i) => i.id === ne.id);
    !ne || !s || (p?.(s, ne.old), ce(`Restored ${_e(s)}`), R.current = s.id);
  }, b = (s) => {
    S(s), d?.(s), R.current = null, ce(pt);
  }, V = t.filter((s) => mt(w, s, n)), X = V.filter((s) => s.unread).length, ke = (s, i) => {
    if (!i) return null;
    const M = t.filter((B) => mt(s, B, n));
    return i === "unread" ? M.filter((B) => B.unread).length : M.length;
  }, je = (s, i) => {
    if (s.pointerType !== "mouse" || s.button !== 0) return;
    const M = s.clientX, B = s.clientY;
    let U = !1, ue = null;
    const Le = (se, He) => document.elementFromPoint(se, He)?.closest("[data-drop]")?.dataset.drop ?? null, Ae = (se) => {
      !U && Math.hypot(se.clientX - M, se.clientY - B) < 6 || (U = !0, ue = Le(se.clientX, se.clientY), F({ id: i.id, x: se.clientX, y: se.clientY, over: ue }));
    }, Oe = (se) => {
      if (window.removeEventListener("pointermove", Ae), window.removeEventListener("pointerup", at), window.removeEventListener("keydown", rt, !0), !U) return;
      F(null);
      const He = (jt) => jt.stopPropagation();
      window.addEventListener("click", He, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", He, { capture: !0 })), se && ue ? xe(i, ue) : se || ce("Drag cancelled");
    }, at = () => Oe(!0), rt = (se) => {
      se.key !== "Escape" || !U || (se.preventDefault(), se.stopPropagation(), Oe(!1));
    };
    window.addEventListener("pointermove", Ae), window.addEventListener("pointerup", at), window.addEventListener("keydown", rt, !0);
  }, Se = (s, i, M, B) => {
    const U = ke(s, B);
    return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(pe, { content: i, disabled: !re, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: _.navItem,
        "aria-current": w === s ? "page" : void 0,
        "data-drop": s,
        "data-over": J?.over === s || void 0,
        onClick: () => b(s),
        children: [
          w === s && /* @__PURE__ */ e("span", { className: _.navActive }),
          /* @__PURE__ */ e(
            "span",
            {
              className: _.navIcon,
              "aria-hidden": "true",
              ref: (ue) => {
                ue && ie?.view === s && !g && !ue.dataset.pulsed && (ue.dataset.pulsed = "1", ue.animate(
                  [
                    { transform: "scale(1)" },
                    { transform: "scale(1.35)" },
                    { transform: "scale(1)" }
                  ],
                  { duration: 420, easing: Ve }
                ));
              },
              children: "icon" in M ? /* @__PURE__ */ e(q, { name: M.icon }) : /* @__PURE__ */ e("i", { className: _.swatch, "data-tone": M.tone })
            },
            ie?.view === s ? ie.n : 0
          ),
          /* @__PURE__ */ e("span", { className: _.navLabel, children: i }),
          /* @__PURE__ */ e("span", { className: _.navTrail, children: U ? /* @__PURE__ */ e(
            "span",
            {
              className: _.navCount,
              "data-strong": s === "inbox" && U > 0 || void 0,
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(Fe, { value: String(U), reduced: g })
            }
          ) : null }),
          B === "unread" && s === "inbox" && /* @__PURE__ */ e(
            "span",
            {
              className: _.navDot,
              "aria-hidden": "true",
              "data-on": (U ?? 0) > 0 || void 0,
              children: /* @__PURE__ */ e("span", { className: _.navDotFace })
            }
          ),
          U ? /* @__PURE__ */ a("span", { className: _.srOnly, children: [
            ", ",
            B === "unread" ? `${U} unread` : gi(U, "message")
          ] }) : null
        ]
      }
    ) }) }, s);
  }, Te = J && t.find((s) => s.id === J.id);
  return /* @__PURE__ */ a("div", { ref: ee, "data-fold-shortcut": "", className: T ? `${_.root} ${T}` : _.root, "data-dragging": J ? "" : void 0, children: [
    /* @__PURE__ */ a("section", { className: _.shell, "aria-label": "Mail", children: [
      /* @__PURE__ */ a(
        "div",
        {
          ref: O,
          className: _.sidebar,
          id: `${E}-sidebar`,
          "data-rail": re || void 0,
          "aria-hidden": le || void 0,
          children: [
            /* @__PURE__ */ e("div", { className: _.composeSlot, children: /* @__PURE__ */ e(pe, { content: "Compose", disabled: !re || Q, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: _.compose,
                "aria-haspopup": "dialog",
                "data-compose": "",
                style: { visibility: Q ? "hidden" : void 0 },
                onClick: () => oe(!0),
                children: /* @__PURE__ */ a("span", { className: _.composeInner, children: [
                  /* @__PURE__ */ e(q, { name: "square-pen" }),
                  /* @__PURE__ */ e("span", { className: _.composeText, children: "Compose" })
                ] })
              }
            ) }) }),
            /* @__PURE__ */ a("nav", { className: _.nav, "aria-label": "Mailboxes", children: [
              /* @__PURE__ */ e("ul", { className: _.navList, children: Tt.map((s) => Se(s.id, s.name, s, s.count)) }),
              /* @__PURE__ */ e(
                _t,
                {
                  id: `${E}-labels`,
                  title: "Labels",
                  icon: "tag",
                  open: o,
                  rail: re,
                  reduced: g,
                  onToggle: () => z((s) => !s),
                  children: /* @__PURE__ */ e("ul", { className: _.navList, children: n.map((s) => Se(s.id, s.name, s, "all")) })
                }
              ),
              /* @__PURE__ */ e(
                _t,
                {
                  id: `${E}-more`,
                  title: "More",
                  icon: "ellipsis",
                  open: P,
                  rail: re,
                  reduced: g,
                  onToggle: () => I((s) => !s),
                  children: /* @__PURE__ */ e("ul", { className: _.navList, children: Mt.map((s) => Se(s.id, s.name, s, s.count)) })
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: _.account, children: [
              /* @__PURE__ */ e(ze, { person: r, presence: "online" }),
              /* @__PURE__ */ a("span", { className: _.accountText, children: [
                /* @__PURE__ */ e("span", { children: r.name }),
                r.detail && /* @__PURE__ */ e("span", { children: r.detail })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ a("div", { className: _.pane, children: [
        /* @__PURE__ */ a("header", { className: _.paneHeader, "aria-hidden": le || void 0, children: [
          /* @__PURE__ */ a("div", { className: _.paneTitle, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: _.paneToggle,
                "aria-label": re ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !re,
                "aria-controls": `${E}-sidebar`,
                "aria-keyshortcuts": "[",
                disabled: $ || void 0,
                onClick: fe,
                children: /* @__PURE__ */ e(De, { folded: re })
              }
            ),
            /* @__PURE__ */ e("h2", { className: _.title, id: `${E}-title`, tabIndex: -1, children: /* @__PURE__ */ e(
              ve,
              {
                text: Ze(w, n),
                reduced: g,
                className: _.titleText
              }
            ) })
          ] }),
          /* @__PURE__ */ a("p", { className: _.summary, children: [
            /* @__PURE__ */ e("span", { className: _.num, children: /* @__PURE__ */ e(
              Fe,
              {
                value: String(V.length),
                reduced: g
              }
            ) }),
            " ",
            V.length === 1 ? "message" : "messages",
            X > 0 && /* @__PURE__ */ e("span", { className: _.unreadClause, children: /* @__PURE__ */ a("span", { children: [
              ",",
              " ",
              /* @__PURE__ */ e("span", { className: _.num, children: /* @__PURE__ */ e(
                Fe,
                {
                  value: String(X),
                  reduced: g
                }
              ) }),
              " ",
              "unread"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: _.viewport, "aria-hidden": le || void 0, children: /* @__PURE__ */ e(Ge, { swapKey: w, reduced: g, children: /* @__PURE__ */ e("div", { className: _.page, "data-swap-item": "0", children: V.length === 0 && h[w] ? /* @__PURE__ */ a("div", { className: _.empty, children: [
          /* @__PURE__ */ e("p", { children: h[w].title }),
          h[w].body && /* @__PURE__ */ e("span", { children: h[w].body })
        ] }) : /* @__PURE__ */ e(
          vi,
          {
            messages: V,
            labels: n,
            labelledBy: `${E}-title`,
            draggingId: J?.id,
            reduced: g,
            onRead: ge,
            onStar: ye,
            onQuick: de,
            onMove: me,
            onLabel: we,
            onDragStart: je,
            onMenuChange: ae
          }
        ) }) }) }),
        /* @__PURE__ */ a("div", { className: _.statusBar, children: [
          /* @__PURE__ */ e("p", { className: _.statusText, "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { text: H, reduced: g }) }),
          /* @__PURE__ */ e("p", { className: _.srOnly, role: "status", "aria-live": "polite", children: H }),
          ne && /* @__PURE__ */ a(
            Ce,
            {
              variant: "ghost",
              size: "sm",
              className: _.undo,
              "aria-hidden": le || void 0,
              onClick: be,
              children: [
                /* @__PURE__ */ e(q, { name: "undo-2" }),
                "Undo"
              ]
            }
          )
        ] })
      ] }),
      Q && /* @__PURE__ */ e(
        wi,
        {
          reduced: g,
          onClose: (s) => {
            oe(!1), G.current = !0, s.kind === "sent" && (N?.(s.draft), ce(`Sent ${s.draft.subject ? `“${s.draft.subject}”` : "your message"}`)), s.kind === "draft" && (l?.(s.draft), ce("Draft saved")), s.kind === "discarded" && ce("Draft discarded");
          }
        }
      )
    ] }),
    J && Te && Et(
      /* @__PURE__ */ a(
        "div",
        {
          className: _.ghost,
          style: {
            transform: `translate(${J.x + 12}px, ${J.y + 10}px)`,
            colorScheme: ee.current ? getComputedStyle(ee.current).colorScheme : void 0
          },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e(q, { name: "mail" }),
            /* @__PURE__ */ e("span", { children: Te.subject })
          ]
        }
      ),
      document.body
    )
  ] });
}
function _t({
  id: t,
  title: n,
  icon: r,
  open: c,
  rail: u,
  reduced: d,
  onToggle: p,
  children: N
}) {
  const l = j(null), [h, T] = D(c);
  return c && !h && T(!0), nt(
    l,
    c,
    d,
    420,
    (v) => !v && T(!1)
  ), /* @__PURE__ */ a("div", { className: _.section, children: [
    /* @__PURE__ */ e("span", { className: _.sectionRule, "aria-hidden": "true" }),
    /* @__PURE__ */ e(pe, { content: n, disabled: !u, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: _.sectionToggle,
        "aria-expanded": c,
        "aria-controls": t,
        onClick: p,
        children: [
          /* @__PURE__ */ e(q, { name: r, className: _.sectionIcon }),
          /* @__PURE__ */ e("span", { className: _.sectionTitle, children: n }),
          /* @__PURE__ */ e(q, { name: "chevron-right", size: 14, className: _.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e("div", { ref: l, className: _.sectionBody, id: t, children: h && N })
  ] });
}
function vi({
  messages: t,
  labels: n,
  labelledBy: r,
  draggingId: c,
  reduced: u,
  onRead: d,
  onStar: p,
  onQuick: N,
  onMove: l,
  onLabel: h,
  onDragStart: T,
  onMenuChange: v
}) {
  const [x, g] = D([]), E = j(t), w = j(null), S = j(null), m = (o, z) => o.some((P) => P.id === z);
  K(() => {
    const o = E.current;
    E.current = t;
    const z = o.filter((I) => !m(t, I.id));
    (z.length || x.some((I) => m(t, I.m.id))) && g((I) => [
      ...I.filter((H) => !m(t, H.m.id)),
      ...u ? [] : z.map((H) => ({ m: H, at: o.indexOf(H) }))
    ]);
    const P = S.current;
    P && !m(t, P.from) && (S.current = null, P.to && w.current?.querySelector(`[data-message="${P.to}"]`)?.focus());
  }, [t, x, u]);
  const A = [...t];
  for (const { m: o, at: z } of x)
    m(A, o.id) || A.splice(Math.min(z, A.length), 0, o);
  const $ = (o, z) => {
    S.current = { from: o.id, to: (t[z + 1] ?? t[z - 1])?.id ?? null }, N(o);
  }, k = (o, z, P) => {
    const I = o.key.toLowerCase();
    o.metaKey || o.ctrlKey || o.altKey || (I === "s" ? (o.preventDefault(), p(z)) : I === "e" && (o.preventDefault(), $(z, P)));
  };
  return /* @__PURE__ */ e("ul", { ref: w, className: _.list, "aria-labelledby": r, children: A.map((o) => {
    const z = !m(t, o.id), P = t.findIndex((H) => H.id === o.id), I = n.find((H) => H.id === o.labelId);
    return /* @__PURE__ */ a(
      "li",
      {
        className: _.row,
        "data-unread": o.unread || void 0,
        "data-dragging": c === o.id || void 0,
        inert: z || void 0,
        "aria-hidden": z || void 0,
        ref: (H) => {
          if (H) {
            if (!z) {
              H.dataset.leaving && (delete H.dataset.leaving, H.getAnimations().forEach((Y) => Y.cancel()));
              return;
            }
            H.dataset.leaving || (H.dataset.leaving = "1", H.animate(
              [
                { height: `${H.offsetHeight}px`, opacity: 1 },
                { height: "0px", opacity: 0 }
              ],
              { duration: 320, easing: Ve, fill: "forwards" }
            ).onfinish = () => g((Y) => Y.filter((ne) => ne.m.id !== o.id)));
          }
        },
        children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: _.rowMain,
              "data-message": o.id,
              "aria-keyshortcuts": "E S",
              onClick: () => d(o),
              onKeyDown: (H) => k(H, o, P),
              onPointerDown: (H) => T(H, o),
              children: [
                o.unread && /* @__PURE__ */ e("span", { className: _.dot }),
                /* @__PURE__ */ e(ze, { person: o.from, size: 36 }),
                /* @__PURE__ */ a("span", { className: _.rowText, children: [
                  /* @__PURE__ */ a("span", { className: _.rowTop, children: [
                    /* @__PURE__ */ e("span", { className: _.sender, children: o.folder === "sent" ? `To ${o.from.name}` : o.from.name }),
                    /* @__PURE__ */ e("span", { className: _.rowLabels, "aria-hidden": "true", children: I && /* @__PURE__ */ e("i", { className: _.swatch, "data-tone": I.tone }) }),
                    /* @__PURE__ */ a("span", { className: _.meta, children: [
                      o.starred && /* @__PURE__ */ e("span", { className: _.starMark, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: "star", size: 12 }) }),
                      /* @__PURE__ */ e("time", { children: o.time })
                    ] })
                  ] }),
                  /* @__PURE__ */ a("span", { className: _.line, children: [
                    /* @__PURE__ */ e("span", { className: _.subject, children: o.subject }),
                    /* @__PURE__ */ e("span", { className: _.preview, children: o.preview })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: _.srOnly, children: [o.unread && "unread", o.starred && "starred", I && `labeled ${I.name}`].filter(Boolean).map((H) => `, ${H}`).join("") })
              ]
            }
          ),
          /* @__PURE__ */ a("div", { className: _.actions, children: [
            /* @__PURE__ */ e(pe, { content: o.starred ? "Unstar" : "Star", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: _.action,
                "aria-label": `Star ${_e(o)}`,
                "aria-pressed": !!o.starred,
                onClick: () => p(o),
                children: /* @__PURE__ */ e(q, { name: "star" })
              }
            ) }),
            /* @__PURE__ */ e(pe, { content: Re.includes(o.folder) ? "Move to Inbox" : "Archive", side: "top", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: _.action,
                "aria-label": Re.includes(o.folder) ? `Move to Inbox: ${_e(o)}` : `Archive: ${_e(o)}`,
                onClick: () => $(o, P),
                children: /* @__PURE__ */ e(
                  q,
                  {
                    name: Re.includes(o.folder) ? "inbox" : "archive"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ e(
              yi,
              {
                message: o,
                labels: n,
                onMove: l,
                onLabel: h,
                onStar: p,
                onOpenChange: v
              }
            )
          ] })
        ]
      },
      o.id
    );
  }) });
}
const bi = [
  { id: "inbox", name: "Inbox", icon: "inbox" },
  { id: "starred", name: "Starred", icon: "star" },
  { id: "snoozed", name: "Snoozed", icon: "clock-3" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "spam", name: "Spam", icon: "shield-alert" },
  { id: "trash", name: "Trash", icon: "trash" }
];
function yi({ message: t, labels: n, onMove: r, onLabel: c, onStar: u, onOpenChange: d }) {
  const [p, N] = D(!1);
  $e(() => (d(p), () => {
    p && d(!1);
  }), [p, d]);
  const l = [
    { type: "label", label: "Move to" },
    ...bi.filter((h) => h.id !== "inbox" || t.folder !== "inbox").map((h) => ({
      label: h.name,
      icon: /* @__PURE__ */ e(q, { name: h.icon }),
      disabled: h.id === "starred" ? !!t.starred : t.folder === h.id,
      onSelect: () => h.id === "starred" ? u(t) : r(t, h.id)
    }))
  ];
  return n.length > 0 && l.push(
    { type: "label", label: "Label as", separatorBefore: !0 },
    ...n.map((h) => ({
      label: h.name,
      icon: /* @__PURE__ */ e("i", { className: _.swatch, "data-tone": h.tone }),
      disabled: t.labelId === h.id,
      onSelect: () => c(t, h.id)
    }))
  ), /* @__PURE__ */ e(
    tt,
    {
      open: p,
      onOpenChange: N,
      trigger: /* @__PURE__ */ e(pe, { content: "Move to", disabled: p, side: "top", children: /* @__PURE__ */ e("button", { type: "button", className: _.action, "aria-label": `Move ${_e(t)}`, children: /* @__PURE__ */ e(q, { name: "folder-input" }) }) }),
      items: l
    }
  );
}
function wi({
  reduced: t,
  onClose: n
}) {
  const r = Ie(), c = j(null), u = j(null), [d, p] = D({ to: "", subject: "", body: "" });
  K(() => {
    const l = c.current;
    u.current?.focus();
    const h = l?.parentElement?.querySelector("[data-compose]")?.getBoundingClientRect();
    if (!l || !h || t) return;
    const T = l.getBoundingClientRect();
    l.animate(
      [
        {
          transform: `translate(${h.left - T.left}px, ${h.top - T.top}px) scale(${h.width / T.width}, ${h.height / T.height})`,
          borderRadius: "10px",
          opacity: 0.4
        },
        { transform: "none", borderRadius: "16px", opacity: 1 }
      ],
      { duration: 380, easing: Ve }
    );
  }, [t]);
  const N = (l) => {
    const h = { to: d.to.trim(), subject: d.subject.trim(), body: d.body.trim() }, T = !h.to && !h.subject && !h.body, v = l === "discarded" || l === "closed" ? { kind: l } : l === "draft" && T ? { kind: "closed" } : { kind: l, draft: h }, x = c.current, g = () => n(v);
    if (!x || t) return g();
    x.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 160, easing: Ve, fill: "forwards" }
    ).onfinish = g;
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      className: _.composer,
      role: "dialog",
      "aria-labelledby": `${r}-title`,
      onKeyDown: (l) => {
        l.key === "Escape" && (l.preventDefault(), l.stopPropagation(), N("draft")), l.key === "Enter" && (l.metaKey || l.ctrlKey) && (l.preventDefault(), N("sent"));
      },
      children: /* @__PURE__ */ a(
        "form",
        {
          className: _.composerForm,
          noValidate: !0,
          onSubmit: (l) => {
            l.preventDefault(), N("sent");
          },
          children: [
            /* @__PURE__ */ a("header", { className: _.composerHeader, children: [
              /* @__PURE__ */ e("h3", { id: `${r}-title`, children: "New message" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: _.action,
                  "aria-label": "Save draft and close",
                  onClick: () => N("draft"),
                  children: /* @__PURE__ */ e(q, { name: "x" })
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: _.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${r}-to`, children: "To" }),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: u,
                  id: `${r}-to`,
                  autoComplete: "off",
                  placeholder: "Name or email",
                  value: d.to,
                  onChange: (l) => p((h) => ({ ...h, to: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: _.field, children: [
              /* @__PURE__ */ e("label", { htmlFor: `${r}-subject`, children: "Subject" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${r}-subject`,
                  autoComplete: "off",
                  value: d.subject,
                  onChange: (l) => p((h) => ({ ...h, subject: l.target.value }))
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                className: _.body,
                "aria-label": "Message",
                placeholder: "Write a message",
                rows: 6,
                value: d.body,
                onChange: (l) => p((h) => ({ ...h, body: l.target.value }))
              }
            ),
            /* @__PURE__ */ a("footer", { className: _.composerFooter, children: [
              /* @__PURE__ */ a(Ce, { type: "submit", variant: "primary", size: "sm", children: [
                /* @__PURE__ */ e(q, { name: "send", size: 15 }),
                "Send"
              ] }),
              /* @__PURE__ */ e(Ce, { type: "button", variant: "ghost", size: "sm", onClick: () => N("discarded"), children: "Discard" })
            ] })
          ]
        }
      )
    }
  );
}
const xi = "_docs_1xzm7_1", Ni = "_srOnly_1xzm7_77", $i = "_frame_1xzm7_89", ki = "_sidebar_1xzm7_100", Si = "_wordmark_1xzm7_121", Ti = "_brandActions_1xzm7_122", Mi = "_searchClip_1xzm7_123", Ci = "_groupLabel_1xzm7_124", zi = "_chevron_1xzm7_125", ji = "_activeDot_1xzm7_126", Li = "_pages_1xzm7_127", Ai = "_brand_1xzm7_122", Oi = "_versionTrigger_1xzm7_179", Ei = "_versionLabel_1xzm7_198", Di = "_versionChevron_1xzm7_203", Ii = "_navPanel_1xzm7_208", Hi = "_navInner_1xzm7_215", Bi = "_searchRow_1xzm7_221", Pi = "_railToggle_1xzm7_230", Fi = "_nav_1xzm7_208", Ri = "_groupInner_1xzm7_258", qi = "_groupButton_1xzm7_262", Vi = "_page_1xzm7_127", Wi = "_groupHighlight_1xzm7_308", Ki = "_pageHighlight_1xzm7_309", Yi = "_groupIcon_1xzm7_320", Gi = "_pageText_1xzm7_324", Ui = "_pageTitle_1xzm7_394", Xi = "_pageSection_1xzm7_395", Zi = "_mark_1xzm7_407", Qi = "_empty_1xzm7_413", Ji = "_emptyAction_1xzm7_430", eo = "_main_1xzm7_437", to = "_outline_1xzm7_445", no = "_outlineToggle_1xzm7_453", ao = "_outlineTitle_1xzm7_457", ro = "_outlineBody_1xzm7_463", io = "_indicator_1xzm7_477", oo = "_outlineList_1xzm7_487", so = "_scroller_1xzm7_503", co = "_article_1xzm7_513", lo = "_lede_1xzm7_526", uo = "_byline_1xzm7_533", po = "_bylineText_1xzm7_542", ho = "_section_1xzm7_558", mo = "_inlineCode_1xzm7_580", _o = "_note_1xzm7_589", fo = "_steps_1xzm7_613", go = "_code_1xzm7_636", vo = "_codeBlock_1xzm7_640", bo = "_codeHeader_1xzm7_648", yo = "_codeFile_1xzm7_659", wo = "_filename_1xzm7_675", xo = "_language_1xzm7_683", No = "_pre_1xzm7_697", $o = "_punctuation_1xzm7_707", ko = "_number_1xzm7_711", So = "_keyword_1xzm7_715", To = "_string_1xzm7_719", Mo = "_comment_1xzm7_727", Co = "_copy_1xzm7_731", zo = "_copyPlain_1xzm7_755", jo = "_copyGlyph_1xzm7_761", Lo = "_copyWord_1xzm7_768", Ao = "_pager_1xzm7_772", Oo = "_pagerLink_1xzm7_781", Eo = "_pagerNext_1xzm7_809", Do = "_versionNote_1xzm7_818", Io = "_moved_1xzm7_840", Ho = "_togglePrefix_1xzm7_891", Bo = "_currentSection_1xzm7_895", Po = "_toggleChevron_1xzm7_904", Fo = "_outlinePanel_1xzm7_908", f = {
  docs: xi,
  srOnly: Ni,
  frame: $i,
  sidebar: ki,
  wordmark: Si,
  brandActions: Ti,
  searchClip: Mi,
  groupLabel: Ci,
  chevron: zi,
  activeDot: ji,
  pages: Li,
  brand: Ai,
  versionTrigger: Oi,
  versionLabel: Ei,
  versionChevron: Di,
  navPanel: Ii,
  navInner: Hi,
  searchRow: Bi,
  railToggle: Pi,
  nav: Fi,
  groupInner: Ri,
  groupButton: qi,
  page: Vi,
  groupHighlight: Wi,
  pageHighlight: Ki,
  groupIcon: Yi,
  pageText: Gi,
  pageTitle: Ui,
  pageSection: Xi,
  mark: Zi,
  empty: Qi,
  emptyAction: Ji,
  main: eo,
  outline: to,
  outlineToggle: no,
  outlineTitle: ao,
  outlineBody: ro,
  indicator: io,
  outlineList: oo,
  scroller: so,
  article: co,
  lede: lo,
  byline: uo,
  bylineText: po,
  section: ho,
  inlineCode: mo,
  note: _o,
  steps: fo,
  code: go,
  codeBlock: vo,
  codeHeader: bo,
  codeFile: yo,
  filename: wo,
  language: xo,
  pre: No,
  punctuation: $o,
  number: ko,
  keyword: So,
  string: To,
  function: "_function_1xzm7_723",
  comment: Mo,
  copy: Co,
  copyPlain: zo,
  copyGlyph: jo,
  copyWord: Lo,
  pager: Ao,
  pagerLink: Oo,
  pagerNext: Eo,
  versionNote: Do,
  moved: Io,
  togglePrefix: Ho,
  currentSection: Bo,
  toggleChevron: Po,
  outlinePanel: Fo
}, Ro = "cubic-bezier(0.22, 1, 0.36, 1)", ft = 880;
function gt(t, n) {
  const r = n.trim().toLowerCase();
  return r ? t.flatMap(
    (c) => c.pages.flatMap((u) => {
      const d = u.title.toLowerCase().includes(r) || c.title.toLowerCase().includes(r), p = d ? void 0 : u.sections.find((N) => N.title.toLowerCase().includes(r))?.title;
      return d || p ? [{ page: u.id, title: u.title, section: p }] : [];
    })
  ) : [];
}
function us({
  brand: t,
  label: n = "Documentation",
  groups: r,
  versions: c,
  version: u,
  defaultVersion: d,
  onVersionChange: p,
  latestNote: N,
  activeId: l,
  defaultActiveId: h,
  onActiveIdChange: T,
  pageUrl: v,
  searchHint: x = "Check the spelling, or try a broader word.",
  defaultCollapsed: g = !1,
  onCollapsedChange: E,
  className: w
}) {
  const S = Ye(), m = Ie(), A = r.flatMap((i) => i.pages), $ = (i) => r.find((M) => M.pages.some((B) => B.id === i)), k = c?.[0], [o, z] = Ne(l, h ?? A[0].id), [P, I] = Ne(u, d ?? k), H = (i) => P === k || !i.isNew, [Y, ne] = D(
    () => Object.fromEntries(r.filter((i) => i.defaultOpen || i.pages.some((M) => M.id === o)).map((i) => [i.id, !0]))
  ), [Z, Q] = D(g), [oe, le] = D(""), [ae, J] = D({}), [F, ie] = D(null), [he, ee] = D(""), [O, R] = D(""), [G, re] = D(null), te = j(null), fe = j(null), ce = j(null), W = A.find((i) => i.id === o), ye = G?.page === o ? G.section : W.sections[0].id, me = gt(r, oe), we = oe.trim() !== "", [de, xe] = D(o);
  de !== o && (xe(o), ne((i) => ({ ...i, [$(o).id]: !0 }))), K(() => {
    ce.current?.scrollTo({ top: 0 });
  }, [o]);
  const ge = j(null);
  if (!ge.current) {
    const i = new We(g ? 0 : 1, { omega: Xe, eps: 5e-4 }), M = new Ke((B) => (i.step(B), fe.current?.style.setProperty("--open", String(Math.round(i.x * 1e4) / 1e4)), !i.resting));
    ge.current = { spring: i, ticker: M };
  }
  K(() => {
    const { spring: i, ticker: M } = ge.current;
    if (i.target = Z ? 0 : 1, S || !te.current?.dataset.ready) {
      M.stop(), i.snap(), fe.current?.style.setProperty("--open", String(i.x));
      return;
    }
    M.kick();
  }, [Z, S]), K(() => () => ge.current?.ticker.stop(), []), K(() => {
    const i = te.current;
    if (!i) return;
    let M = i.offsetWidth >= ft;
    M || Q(!0);
    const B = new ResizeObserver(() => {
      const U = i.offsetWidth >= ft;
      U !== M && Q(!U), M = U;
    });
    return B.observe(i), requestAnimationFrame(() => i.dataset.ready = "1"), () => B.disconnect();
  }, []);
  const be = Ee(() => {
    const i = !Z;
    Q(i), R(i ? "Sidebar collapsed" : "Sidebar expanded"), E?.(i);
  }, [Z, E]);
  Ue(te, be);
  const b = (i) => {
    const M = A.find((B) => B.id === i);
    ie(null), z(i), R(M.title), T?.(i, M);
  }, V = (i) => {
    I(i), p?.(i);
    const M = (ue) => i === k || !ue.isNew;
    if (M(W))
      return ie(null), R(`Showing ${i}`);
    const B = $(o).pages.find(M) ?? A.find(M);
    b(B.id);
    const U = `${W.title} isn't part of ${i}, so you're on ${B.title}.`;
    ie({ page: B.id, text: U }), R(`Showing ${i}. ${U}`);
  }, X = (i) => {
    le(i), J({});
    const M = gt(r, i).length;
    ee(i.trim() ? M ? `${M} ${M === 1 ? "page matches" : "pages match"} ${i.trim()}` : `No pages match ${i.trim()}` : "");
  };
  $e(() => {
    const i = ce.current;
    if (!i) return;
    let M = 0;
    const B = () => {
      M = 0;
      const ue = i.getBoundingClientRect().top + 80;
      let Le = W.sections[0].id;
      for (const Ae of W.sections) {
        const Oe = i.querySelector(`[data-section="${Ae.id}"]`);
        Oe && Oe.getBoundingClientRect().top <= ue && (Le = Ae.id);
      }
      i.scrollTop + i.clientHeight >= i.scrollHeight - 2 && (Le = W.sections[W.sections.length - 1].id), re({ page: W.id, section: Le });
    }, U = () => {
      M || (M = requestAnimationFrame(B));
    };
    return i.addEventListener("scroll", U, { passive: !0 }), () => {
      i.removeEventListener("scroll", U), cancelAnimationFrame(M);
    };
  }, [W]);
  const ke = (i) => {
    const M = ce.current, B = M?.querySelector(`[data-section="${i}"]`);
    !M || !B || (M.scrollTo({ top: B.offsetTop - 36, behavior: S ? "auto" : "smooth" }), B.querySelector("h3")?.focus({ preventScroll: !0 }));
  }, je = A.filter(H), Se = je.findIndex((i) => i.id === o), Te = je[Se - 1], s = je[Se + 1];
  return /* @__PURE__ */ a("section", { ref: te, "data-fold-shortcut": "", className: w ? `${f.docs} ${w}` : f.docs, "aria-label": n, children: [
    /* @__PURE__ */ a("div", { className: f.frame, children: [
      /* @__PURE__ */ a("div", { ref: fe, className: f.sidebar, "data-rail": Z || void 0, children: [
        /* @__PURE__ */ a("div", { className: f.brand, "data-rail-hidden": "", inert: Z || void 0, children: [
          /* @__PURE__ */ a("span", { className: f.wordmark, children: [
            t.name,
            t.suffix && /* @__PURE__ */ a(L, { children: [
              " ",
              /* @__PURE__ */ e("span", { children: t.suffix })
            ] })
          ] }),
          c && P && /* @__PURE__ */ e("div", { className: f.brandActions, children: /* @__PURE__ */ e(Yo, { versions: c, version: P, reduced: S, onSelect: V }) })
        ] }),
        /* @__PURE__ */ e("div", { className: f.navPanel, children: /* @__PURE__ */ a("div", { className: f.navInner, children: [
          /* @__PURE__ */ a("div", { className: f.searchRow, children: [
            /* @__PURE__ */ e("div", { className: f.searchClip, "data-rail-hidden": "", inert: Z || void 0, children: /* @__PURE__ */ e(
              bt,
              {
                id: `${m}-search`,
                label: "Search docs",
                hideLabel: !0,
                size: "sm",
                placeholder: "Search docs",
                "aria-controls": `${m}-tree`,
                autoComplete: "off",
                value: oe,
                onValueChange: X,
                onKeyDown: (i) => {
                  i.key === "Enter" ? (i.preventDefault(), me[0] && b(me[0].page)) : i.key === "Escape" && oe ? (i.preventDefault(), X("")) : i.key === "ArrowDown" && (i.preventDefault(), te.current?.querySelector("[data-nav-item]")?.focus());
                }
              }
            ) }),
            /* @__PURE__ */ e(pe, { content: Z ? "Expand sidebar" : "Collapse sidebar", disabled: !Z, side: "right", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: f.railToggle,
                "aria-label": Z ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !Z,
                "aria-keyshortcuts": "[",
                onClick: be,
                children: /* @__PURE__ */ e(De, { folded: Z })
              }
            ) })
          ] }),
          /* @__PURE__ */ e(
            Vo,
            {
              id: `${m}-tree`,
              groups: r,
              current: o,
              open: Y,
              rail: Z,
              matches: we ? me : null,
              visible: H,
              query: oe,
              searchHint: x,
              reduced: S,
              onOpen: b,
              shut: ae,
              onToggle: (i, M) => we ? J((B) => ({ ...B, [i]: M === void 0 ? !B[i] : !M })) : ne((B) => ({ ...B, [i]: M ?? !B[i] })),
              onExpand: () => Q(!1),
              onClear: () => X("")
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: f.srOnly, role: "status", "aria-live": "polite", children: he })
      ] }),
      /* @__PURE__ */ a("div", { className: f.main, children: [
        /* @__PURE__ */ e(Ko, { ids: m, page: o, sections: W.sections, active: ye, reduced: S, onJump: ke }),
        /* @__PURE__ */ e("div", { ref: ce, className: f.scroller, children: /* @__PURE__ */ e(Ge, { swapKey: o, reduced: S, children: /* @__PURE__ */ a("article", { className: f.article, "aria-labelledby": `${m}-${o}-title`, "data-swap-item": "0", children: [
          k && P !== k && /* @__PURE__ */ a("aside", { className: f.versionNote, children: [
            /* @__PURE__ */ e(q, { name: "info" }),
            /* @__PURE__ */ a("p", { children: [
              F?.page === o && /* @__PURE__ */ e("span", { className: f.moved, children: F.text }),
              "You're reading ",
              P,
              ".",
              N && ` ${N}`
            ] }),
            /* @__PURE__ */ a(Ce, { size: "sm", variant: "secondary", onClick: () => V(k), children: [
              "Use ",
              k
            ] })
          ] }),
          /* @__PURE__ */ e("h2", { id: `${m}-${o}-title`, tabIndex: -1, children: W.title }),
          /* @__PURE__ */ e("p", { className: f.lede, children: W.lede }),
          /* @__PURE__ */ a("div", { className: f.byline, children: [
            /* @__PURE__ */ e(ze, { person: W.author }),
            /* @__PURE__ */ a("span", { className: f.bylineText, children: [
              /* @__PURE__ */ e("strong", { children: W.author.name }),
              /* @__PURE__ */ a("span", { children: [
                "Updated ",
                W.updated
              ] })
            ] }),
            v && /* @__PURE__ */ e(zt, { label: "Copy link", plain: !0, text: v(W) })
          ] }),
          W.sections.map((i) => /* @__PURE__ */ a("section", { className: f.section, "data-section": i.id, "aria-labelledby": `${m}-${o}-${i.id}`, children: [
            /* @__PURE__ */ e("h3", { id: `${m}-${o}-${i.id}`, tabIndex: -1, children: i.title }),
            i.blocks.map((M, B) => /* @__PURE__ */ e(qo, { block: M }, B))
          ] }, i.id)),
          /* @__PURE__ */ a("nav", { className: f.pager, "aria-label": "Previous and next page", children: [
            Te && /* @__PURE__ */ a("button", { type: "button", className: f.pagerLink, onClick: () => b(Te.id), children: [
              /* @__PURE__ */ a("span", { children: [
                /* @__PURE__ */ e(q, { name: "chevron-left", size: 14 }),
                "Previous"
              ] }),
              /* @__PURE__ */ e("strong", { children: Te.title })
            ] }),
            s && /* @__PURE__ */ a("button", { type: "button", className: `${f.pagerLink} ${f.pagerNext}`, onClick: () => b(s.id), children: [
              /* @__PURE__ */ a("span", { children: [
                "Next",
                /* @__PURE__ */ e(q, { name: "chevron-right", size: 14 })
              ] }),
              /* @__PURE__ */ e("strong", { children: s.title })
            ] })
          ] })
        ] }, o) }) })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: f.srOnly, role: "status", "aria-live": "polite", children: O })
  ] });
}
function Qe({ parts: t }) {
  return /* @__PURE__ */ e(L, { children: t.map(
    (n, r) => typeof n == "string" ? n : /* @__PURE__ */ e("code", { className: f.inlineCode, children: n.code }, r)
  ) });
}
function qo({ block: t }) {
  if (t.kind === "p")
    return /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Qe, { parts: t.text }) });
  if (t.kind === "note")
    return /* @__PURE__ */ a("aside", { className: f.note, children: [
      /* @__PURE__ */ e(q, { name: "info" }),
      /* @__PURE__ */ e("p", { children: /* @__PURE__ */ e(Qe, { parts: t.text }) })
    ] });
  if (t.kind === "steps")
    return /* @__PURE__ */ e("ol", { className: f.steps, children: t.items.map((r, c) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(Qe, { parts: r }) }, c)) });
  const n = t.tokens.map((r) => r[1]).join("");
  return /* @__PURE__ */ e("div", { className: f.code, children: /* @__PURE__ */ a("section", { className: f.codeBlock, "aria-label": `${t.title === "Source code" ? t.lang : t.title} source code`, children: [
    /* @__PURE__ */ a("header", { className: f.codeHeader, children: [
      /* @__PURE__ */ a("div", { className: f.codeFile, children: [
        /* @__PURE__ */ e(q, { name: "file-code-corner" }),
        /* @__PURE__ */ a("span", { className: f.filename, children: [
          /* @__PURE__ */ e("span", { "aria-hidden": "true", children: t.title }),
          /* @__PURE__ */ e("span", { className: f.srOnly, children: t.title })
        ] }),
        /* @__PURE__ */ e("span", { className: f.language, children: t.lang })
      ] }),
      /* @__PURE__ */ e(zt, { label: "Copy code", text: n })
    ] }),
    /* @__PURE__ */ e("pre", { className: f.pre, tabIndex: 0, "aria-label": "Selectable source code", children: /* @__PURE__ */ e("code", { children: t.tokens.map(
      ([r, c], u) => r ? /* @__PURE__ */ e("span", { className: f[r], children: c }, u) : c
    ) }) })
  ] }) });
}
function zt({ label: t, text: n, plain: r }) {
  const [c, u] = D("idle"), d = j(0);
  $e(() => () => clearTimeout(d.current), []);
  const p = async () => {
    let l = !0;
    try {
      await navigator.clipboard.writeText(n);
    } catch {
      l = !1;
    }
    u(l ? "copied" : "failed"), clearTimeout(d.current), d.current = window.setTimeout(() => u("idle"), 1600);
  }, N = c === "copied" ? "Copied" : c === "failed" ? "Failed" : t;
  return /* @__PURE__ */ a(L, { children: [
    /* @__PURE__ */ a("button", { type: "button", className: `${f.copy}${r ? ` ${f.copyPlain}` : ""}`, "aria-label": t, "data-copy-state": c, onClick: p, children: [
      /* @__PURE__ */ e("span", { className: f.copyGlyph, "aria-hidden": "true", children: /* @__PURE__ */ e(q, { name: c === "copied" ? "check" : "copy" }) }),
      /* @__PURE__ */ e("span", { className: f.copyWord, "aria-hidden": "true", children: N })
    ] }),
    /* @__PURE__ */ e("span", { className: f.srOnly, role: "status", "aria-live": "polite", children: c === "idle" ? "" : `${t}: ${N}` })
  ] });
}
function Vo({ id: t, groups: n, current: r, open: c, rail: u, matches: d, visible: p, shut: N, query: l, searchHint: h, reduced: T, onOpen: v, onToggle: x, onExpand: g, onClear: E }) {
  const w = j(null), S = (m) => {
    const A = [...w.current?.querySelectorAll("[data-nav-item]") ?? []].filter((P) => !P.closest("[inert]")), $ = A.indexOf(document.activeElement);
    if ($ < 0) return;
    const k = A[$], o = k.dataset.group;
    let z;
    if (m.key === "ArrowDown") z = A[$ + 1];
    else if (m.key === "ArrowUp") z = A[$ - 1];
    else if (m.key === "Home") z = A[0];
    else if (m.key === "End") z = A[A.length - 1];
    else if (m.key === "ArrowLeft")
      o && k.getAttribute("aria-expanded") === "true" ? x(o, !1) : o || (z = k.closest("[data-group-wrap]")?.querySelector("[data-group]") ?? void 0);
    else if (m.key === "ArrowRight")
      o && k.getAttribute("aria-expanded") === "false" ? x(o, !0) : o && (z = A[$ + 1]);
    else return;
    m.preventDefault(), z?.focus();
  };
  return d && d.length === 0 ? /* @__PURE__ */ e("nav", { ref: w, className: f.nav, id: t, "aria-label": "Documentation", children: /* @__PURE__ */ a("div", { className: f.empty, children: [
    /* @__PURE__ */ a("p", { children: [
      "No pages match “",
      l.trim(),
      "”"
    ] }),
    /* @__PURE__ */ e("span", { children: h }),
    /* @__PURE__ */ e(Ce, { size: "sm", variant: "secondary", className: f.emptyAction, onClick: E, children: "Clear search" })
  ] }) }) : /* @__PURE__ */ e("nav", { ref: w, className: f.nav, id: t, "aria-label": "Documentation", onKeyDown: S, children: n.map((m) => {
    const A = (d ? m.pages.filter((o) => d.some((z) => z.page === o.id)) : m.pages).filter(p);
    if (A.length === 0) return null;
    const $ = m.pages.some((o) => o.id === r), k = d ? !N[m.id] : !!c[m.id];
    return /* @__PURE__ */ e(
      Wo,
      {
        id: `${t}-${m.id}`,
        group: m.id,
        title: m.title,
        icon: m.icon,
        expanded: k && !u,
        lit: $ && (!k || u),
        rail: u,
        reduced: T,
        onToggle: () => {
          u ? (g(), x(m.id, !0)) : x(m.id);
        },
        children: A.map((o) => {
          const z = d?.find((P) => P.page === o.id);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: f.page, "data-nav-item": "true", "data-page": o.id, "aria-current": r === o.id ? "page" : void 0, onClick: () => v(o.id), children: [
            r === o.id && /* @__PURE__ */ e("span", { className: f.pageHighlight }),
            /* @__PURE__ */ a("span", { className: f.pageText, children: [
              /* @__PURE__ */ e("span", { className: f.pageTitle, children: /* @__PURE__ */ e(vt, { text: o.title, query: l }) }),
              z?.section && /* @__PURE__ */ e("span", { className: f.pageSection, children: /* @__PURE__ */ e(vt, { text: z.section, query: l }) })
            ] }),
            o.isNew && /* @__PURE__ */ e(Dt, { tone: "info", size: "sm", children: "New" })
          ] }) }, o.id);
        })
      },
      m.id
    );
  }) });
}
function vt({ text: t, query: n }) {
  const r = n.trim(), c = r ? t.toLowerCase().indexOf(r.toLowerCase()) : -1;
  return c < 0 ? /* @__PURE__ */ e(L, { children: t }) : /* @__PURE__ */ a(L, { children: [
    t.slice(0, c),
    /* @__PURE__ */ e("mark", { className: f.mark, children: t.slice(c, c + r.length) }),
    t.slice(c + r.length)
  ] });
}
function Wo({ id: t, group: n, title: r, icon: c, expanded: u, lit: d, rail: p, reduced: N, onToggle: l, children: h }) {
  const T = j(null), [v, x] = D(u);
  return u && !v && x(!0), nt(T, u, N, 420, (g) => !g && x(!1)), /* @__PURE__ */ a("div", { className: f.groupInner, "data-group-wrap": "", children: [
    /* @__PURE__ */ e(pe, { content: r, disabled: !p, side: "right", children: /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: f.groupButton,
        "data-nav-item": "true",
        "data-group": n,
        "aria-expanded": u,
        "aria-controls": u ? t : void 0,
        onClick: l,
        children: [
          d && /* @__PURE__ */ e("span", { className: f.groupHighlight }),
          /* @__PURE__ */ e("span", { className: f.groupIcon, "aria-hidden": "true", children: c }),
          /* @__PURE__ */ e("span", { className: f.groupLabel, children: r }),
          d && /* @__PURE__ */ a(L, { children: [
            /* @__PURE__ */ e("span", { className: f.activeDot }),
            /* @__PURE__ */ e("span", { className: f.srOnly, children: "Contains the current page" })
          ] }),
          /* @__PURE__ */ e(q, { name: "chevron-right", size: 14, className: f.chevron })
        ]
      }
    ) }),
    /* @__PURE__ */ e("div", { ref: T, children: v && /* @__PURE__ */ e("ul", { className: f.pages, id: t, children: h }) })
  ] });
}
function Ko({ ids: t, page: n, sections: r, active: c, reduced: u, onJump: d }) {
  const p = j(null), N = j(null), [l, h] = D(!1), T = j(!1), v = r.find((x) => x.id === c) ?? r[0];
  return K(() => {
    const x = p.current?.querySelector(`[data-outline="${c}"]`), g = N.current;
    if (!x || !g) return;
    const E = x.offsetTop, w = x.offsetHeight;
    if (!T.current || u) {
      g.style.transform = E ? `translateY(${E}px)` : "none", g.style.height = `${w}px`, T.current = !0;
      return;
    }
    const S = getComputedStyle(g);
    g.animate([{ transform: S.transform, height: S.height }, { transform: `translateY(${E}px)`, height: `${w}px` }], { duration: 360, easing: Ro }), g.style.transform = E ? `translateY(${E}px)` : "none", g.style.height = `${w}px`;
  }, [c, n, u]), /* @__PURE__ */ a("div", { className: f.outline, children: [
    /* @__PURE__ */ a("button", { type: "button", className: f.outlineToggle, "aria-expanded": l, "aria-controls": `${t}-outline`, "aria-label": `On this page, ${v.title}`, onClick: () => h((x) => !x), children: [
      /* @__PURE__ */ e(q, { name: "table-of-contents" }),
      /* @__PURE__ */ e("span", { className: f.togglePrefix, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ e("span", { className: f.currentSection, "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { text: v.title, reduced: u }) }),
      /* @__PURE__ */ e(q, { name: "chevron-down", className: f.toggleChevron })
    ] }),
    /* @__PURE__ */ e("div", { className: f.outlinePanel, id: `${t}-outline`, "data-open": l, children: /* @__PURE__ */ a("nav", { className: f.outlineNav, "aria-label": "On this page", children: [
      /* @__PURE__ */ e("p", { className: f.outlineTitle, "aria-hidden": "true", children: "On this page" }),
      /* @__PURE__ */ a("div", { ref: p, className: f.outlineBody, children: [
        /* @__PURE__ */ e("span", { ref: N, className: f.indicator, "aria-hidden": "true" }),
        /* @__PURE__ */ e("ol", { className: f.outlineList, children: r.map((x) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "a",
          {
            href: `#${t}-${n}-${x.id}`,
            "data-outline": x.id,
            "aria-current": x.id === c ? "location" : void 0,
            onClick: (g) => {
              g.preventDefault(), h(!1), d(x.id);
            },
            children: x.title
          }
        ) }, x.id)) })
      ] })
    ] }) })
  ] });
}
function Yo({ versions: t, version: n, reduced: r, onSelect: c }) {
  return /* @__PURE__ */ e("div", { role: "group", "aria-label": "Documentation version", children: /* @__PURE__ */ e(
    tt,
    {
      trigger: /* @__PURE__ */ a("button", { type: "button", className: f.versionTrigger, children: [
        /* @__PURE__ */ e("span", { className: f.versionLabel, children: /* @__PURE__ */ e(ve, { text: n, reduced: r }) }),
        /* @__PURE__ */ e(q, { name: "chevron-down", size: 15, strokeWidth: 1.8, className: f.versionChevron })
      ] }),
      items: [
        {
          type: "radio",
          label: "Documentation version",
          value: n,
          onValueChange: c,
          options: t.map((u) => ({ value: u, label: u }))
        }
      ]
    }
  ) });
}
export {
  us as DocsSidebar,
  ds as InboxSidebar,
  cs as SidebarRail,
  ls as WorkspaceSidebar
};
