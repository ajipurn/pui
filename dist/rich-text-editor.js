import "./rich-text-editor.css";
import "./pui-foundation.css";
import { jsxs as _e, jsx as g } from "react/jsx-runtime";
import { u as vn } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { c as _n } from "./chunks/edit-history-eSAt38Ga.js";
import { inputHints as On, isComposing as wt } from "@ui-sdk/core";
import { forwardRef as Dn, useId as Hn, useRef as x, useState as re, useEffect as ce, useCallback as O, useLayoutEffect as Fe, useMemo as $n, useImperativeHandle as Mn } from "react";
import { u as In } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as ye, useTransform as Bn, animate as Ee, AnimatePresence as St, motion as it, useIsPresent as qn } from "motion/react";
import { Bold as Pn, Italic as Un, Strikethrough as jn, Code as Kn, Link as Fn, Heading1 as rn, Heading2 as on, Quote as sn, ArrowLeft as zn, Unlink as Wn, Check as Vn, Pilcrow as Xn, Heading3 as Qn, List as Gn, ListOrdered as Jn, SquareCode as Yn, Minus as Zn } from "lucide-react";
import { m as Ce } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const er = "_root_bbkag_2", tr = "_editor_bbkag_12", nr = "_toolbar_bbkag_100", rr = "_face_bbkag_111", or = "_row_bbkag_114", sr = "_linkRow_bbkag_115", ar = "_blockTools_bbkag_116", ir = "_divider_bbkag_119", lr = "_tool_bbkag_100", cr = "_apply_bbkag_138", ur = "_linkInput_bbkag_143", dr = "_slash_bbkag_177", fr = "_slashBody_bbkag_192", mr = "_slashList_bbkag_193", pr = "_slashHighlight_bbkag_194", hr = "_slashOption_bbkag_195", gr = "_slashIcon_bbkag_211", br = "_slashLabel_bbkag_212", yr = "_slashHint_bbkag_213", Er = "_srOnly_bbkag_215", T = {
  root: er,
  editor: tr,
  toolbar: nr,
  face: rr,
  row: or,
  linkRow: sr,
  blockTools: ar,
  divider: ir,
  tool: lr,
  apply: cr,
  linkInput: ur,
  slash: dr,
  slashBody: fr,
  slashList: mr,
  slashHighlight: pr,
  slashOption: hr,
  slashIcon: gr,
  slashLabel: br,
  slashHint: yr,
  srOnly: Er
}, Z = /\u200b/g, an = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), ln = (n) => /^(https?:|mailto:|tel:|\/|#)/i.test(n.trim());
function Nr(n) {
  const t = n.trim();
  return t ? /^[a-z][a-z\d+.-]*:/i.test(t) || t.startsWith("/") || t.startsWith("#") ? t : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? `mailto:${t}` : `https://${t}` : "";
}
function lt(n) {
  const t = [];
  let r = an(n).replace(
    /`([^`]+)`/g,
    (l, i) => `\0${t.push(i) - 1}\0`
  );
  return r = r.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (l, i, d) => ln(d) ? `<a href="${d}">${i}</a>` : i
  ), r = r.replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "<strong>$2</strong>"), r = r.replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>"), r = r.replace(/(^|[^\w*])\*(?=\S)([^*]*?\S)\*(?!\*)/g, "$1<em>$2</em>"), r = r.replace(/(^|[^\w_])_(?=\S)([^_]*?\S)_(?![\w_])/g, "$1<em>$2</em>"), r.replace(
    /\u0000(\d+)\u0000/g,
    (l, i) => `<code>${t[Number(i)]}</code>`
  );
}
function Cr(n) {
  const t = n.map((i) => {
    const d = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(i);
    return {
      indent: d[1].replace(/\t/g, "  ").length,
      tag: /\d/.test(d[2]) ? "ol" : "ul",
      text: d[3]
    };
  });
  let r = "";
  const l = [];
  for (const i of t) {
    for (; l.length > 1 && i.indent < l[l.length - 1].indent; )
      r += `</li></${l.pop().tag}>`;
    const d = l[l.length - 1];
    !d || i.indent > d.indent ? (r += `<${i.tag}><li>`, l.push({ indent: i.indent, tag: i.tag })) : d.tag !== i.tag ? (r += `</li></${d.tag}><${i.tag}><li>`, d.tag = i.tag) : r += "</li><li>", r += lt(i.text);
  }
  for (; l.length; ) r += `</li></${l.pop().tag}>`;
  return r;
}
function xt(n) {
  const t = n.replace(/\r\n?/g, `
`).split(`
`), r = [], l = [], i = () => {
    l.length && (r.push(`<p>${lt(l.join(" "))}</p>`), l.length = 0);
  }, d = (a) => /^\s*([-*+]|\d+[.)])\s+/.test(a);
  for (let a = 0; a < t.length; ) {
    const h = t[a];
    if (/^\s*```/.test(h)) {
      i();
      const S = [];
      for (a++; a < t.length && !/^\s*```/.test(t[a]); )
        S.push(t[a++]);
      a++, r.push(`<pre>${an(S.join(`
`)) || "<br>"}</pre>`);
      continue;
    }
    if (!h.trim()) {
      i(), a++;
      continue;
    }
    const E = /^(#{1,6})\s+(.*)$/.exec(h);
    if (E) {
      i();
      const S = Math.min(3, E[1].length);
      r.push(`<h${S}>${lt(E[2])}</h${S}>`), a++;
      continue;
    }
    if (/^ {0,3}([-*_])( *\1){2,} *$/.test(h)) {
      i(), r.push("<hr>"), a++;
      continue;
    }
    if (/^\s*>/.test(h)) {
      i();
      const S = [];
      for (; a < t.length && /^\s*>/.test(t[a]); )
        S.push(t[a++].replace(/^\s*>\s?/, ""));
      r.push(
        `<blockquote>${S.map(lt).join("<br>")}</blockquote>`
      );
      continue;
    }
    if (d(h)) {
      i();
      const S = [];
      for (; a < t.length && d(t[a]); )
        S.push(t[a++]);
      r.push(Cr(S));
      continue;
    }
    l.push(h.trim()), a++;
  }
  return i(), r.join("") || "<p><br></p>";
}
function Tt(n, t) {
  const r = /^(\s*)([\s\S]*?)(\s*)$/.exec(n);
  return r[2] ? `${r[1]}${t}${r[2]}${t}${r[3]}` : n;
}
function z(n) {
  let t = "";
  return n.childNodes.forEach((r) => {
    if (r.nodeType === Node.TEXT_NODE) {
      t += r.data.replace(Z, "");
      return;
    }
    if (r.nodeType !== Node.ELEMENT_NODE) return;
    const l = r;
    switch (l.nodeName) {
      case "BR":
        t += `
`;
        break;
      case "STRONG":
      case "B":
        t += Tt(z(l), "**");
        break;
      case "EM":
      case "I":
        t += Tt(z(l), "_");
        break;
      case "S":
      case "STRIKE":
      case "DEL":
        t += Tt(z(l), "~~");
        break;
      case "CODE":
        t += `\`${(l.textContent ?? "").replace(Z, "")}\``;
        break;
      case "A":
        t += `[${z(l)}](${l.getAttribute("href") ?? ""})`;
        break;
      case "UL":
      case "OL":
        break;
      default:
        t += z(l);
    }
  }), t;
}
function cn(n, t) {
  let r = 1;
  return Array.from(n.children).filter((l) => l.nodeName === "LI").map((l) => {
    const i = n.nodeName === "OL" ? `${r++}. ` : "- ", d = Array.from(l.children).filter((a) => a.nodeName === "UL" || a.nodeName === "OL").map(
      (a) => cn(a, t + " ".repeat(i.length))
    );
    return [
      `${t}${i}${z(l).trim()}`,
      ...d
    ].join(`
`);
  }).join(`
`);
}
function un(n) {
  if (n.nodeType === Node.TEXT_NODE)
    return n.data.replace(Z, "").trim();
  if (n.nodeType !== Node.ELEMENT_NODE) return "";
  const t = n;
  switch (t.nodeName) {
    case "H1":
      return `# ${z(t).trim()}`;
    case "H2":
      return `## ${z(t).trim()}`;
    case "H3":
      return `### ${z(t).trim()}`;
    case "HR":
      return "---";
    case "PRE":
      return `\`\`\`
${(t.textContent ?? "").replace(Z, "").replace(/\n$/, "")}
\`\`\``;
    case "UL":
    case "OL":
      return cn(t, "");
    case "BLOCKQUOTE":
      return (Array.from(t.children).some(
        (i) => De.has(i.nodeName)
      ) ? Array.from(t.childNodes).map(un).filter(Boolean).join(`

`) : z(t).trim()).split(`
`).map((i) => i ? `> ${i}` : ">").join(`
`);
    default:
      return z(t).trim();
  }
}
function Ft(n) {
  const t = typeof n == "string" ? dn(n) : n;
  return Array.from(t.childNodes).map(un).filter(Boolean).join(`

`);
}
function dn(n) {
  const t = document.createElement("template");
  t.innerHTML = n;
  const r = document.createElement("div");
  return r.appendChild(t.content), r;
}
const F = (n, ...t) => {
  let r = n;
  t.forEach((l) => {
    r.parentNode.insertBefore(l, r.nextSibling), r = l;
  });
}, fn = (n, ...t) => t.forEach((r) => n.parentNode.insertBefore(r, n)), q = (n, ...t) => {
  fn(n, ...t), n.parentNode.removeChild(n);
}, zt = (n, ...t) => t.forEach((r) => n.appendChild(r)), kr = {
  B: "strong",
  STRONG: "strong",
  I: "em",
  EM: "em",
  S: "s",
  STRIKE: "s",
  DEL: "s",
  CODE: "code",
  A: "a",
  BR: "br"
}, wr = {
  P: "p",
  H1: "h1",
  H2: "h2",
  H3: "h3",
  H4: "h3",
  H5: "h3",
  H6: "h3",
  UL: "ul",
  OL: "ol",
  LI: "li",
  BLOCKQUOTE: "blockquote",
  PRE: "pre",
  HR: "hr"
}, Sr = /* @__PURE__ */ new Set([
  "SCRIPT",
  "STYLE",
  "META",
  "LINK",
  "TITLE",
  "TEMPLATE",
  "IFRAME",
  "OBJECT",
  "EMBED",
  "SVG",
  "CANVAS",
  "IMG",
  "VIDEO",
  "AUDIO",
  "INPUT",
  "BUTTON",
  "SELECT",
  "TEXTAREA",
  "HEAD"
]), De = /* @__PURE__ */ new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "LI",
  "PRE",
  "BLOCKQUOTE",
  "DIV",
  "UL",
  "OL",
  "HR"
]);
function Wt(n) {
  const t = new DOMParser().parseFromString(n, "text/html").body, r = document.createElement("div"), l = (a, h) => {
    a.childNodes.forEach((E) => {
      if (E.nodeType === Node.TEXT_NODE) {
        h.appendChild(document.createTextNode(E.data));
        return;
      }
      if (E.nodeType !== Node.ELEMENT_NODE) return;
      const S = E;
      if (Sr.has(S.nodeName)) return;
      const ke = S.getAttribute("style") ?? "";
      let V = kr[S.nodeName] ?? wr[S.nodeName];
      if (S.nodeName === "B" && /font-weight:\s*(normal|[1-4]00)/.test(ke) && (V = ""), S.nodeName === "SPAN" && (V = /font-weight:\s*(bold|[6-9]00)/.test(ke) ? "strong" : /font-style:\s*italic/.test(ke) ? "em" : /line-through/.test(ke) ? "s" : ""), !V) {
        l(S, h);
        return;
      }
      const we = document.createElement(V);
      if (V === "a") {
        const Xe = S.getAttribute("href") ?? "";
        if (!ln(Xe)) {
          l(S, h);
          return;
        }
        we.setAttribute("href", Xe);
      }
      V === "pre" ? we.textContent = S.textContent ?? "" : V !== "br" && V !== "hr" && l(S, we), h.appendChild(we);
    });
  };
  l(t, r);
  const i = document.createElement("div");
  let d = null;
  return Array.from(r.childNodes).forEach((a) => {
    if (a.nodeType === Node.ELEMENT_NODE && De.has(a.nodeName)) {
      d = null, i.appendChild(a);
      return;
    }
    a.nodeType === Node.TEXT_NODE && !a.data.trim() && !d || (d || (d = document.createElement("p"), i.appendChild(d)), d.appendChild(a));
  }), i.querySelectorAll("li > p").forEach(
    (a) => q(a, ...Array.from(a.childNodes))
  ), [
    i,
    ...Array.from(i.querySelectorAll("ul, ol, blockquote, li"))
  ].forEach(
    (a) => Array.from(a.childNodes).forEach((h) => {
      oe(h) && !h.data.trim() && (a === i || a.nodeName === "UL" || a.nodeName === "OL" || h.previousSibling && De.has(h.previousSibling.nodeName) || h.nextSibling && De.has(h.nextSibling.nodeName)) && h.remove();
    })
  ), i.innerHTML;
}
const ut = /* @__PURE__ */ new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "LI",
  "PRE",
  "BLOCKQUOTE",
  "DIV"
]), W = (n) => !!n && n.nodeType === Node.ELEMENT_NODE, oe = (n) => !!n && n.nodeType === Node.TEXT_NODE;
function Vt(n, t, r) {
  let l = 0, i = -1;
  const d = (a) => {
    if (i >= 0) return;
    if (oe(a)) {
      a === t ? i = l + r : l += a.data.length;
      return;
    }
    if (!W(a)) return;
    a !== n && ut.has(a.nodeName) && (l += 1), (a.nodeName === "BR" || a.nodeName === "HR") && (l += 1);
    const h = a.childNodes;
    for (let E = 0; E < h.length; E++) {
      if (a === t && E === r) {
        i = l;
        return;
      }
      if (d(h[E]), i >= 0) return;
    }
    a === t && (i = l);
  };
  return d(n), i < 0 ? l : i;
}
function Xt(n, t) {
  let r = 0, l = null;
  const i = (a) => {
    if (!l) {
      if (oe(a)) {
        if (t <= r + a.data.length) {
          l = [a, Math.max(0, t - r)];
          return;
        }
        r += a.data.length;
        return;
      }
      if (W(a)) {
        if (a !== n && ut.has(a.nodeName) && (r += 1), a.nodeName === "BR" || a.nodeName === "HR") {
          if (r === t && a.parentNode) {
            l = [
              a.parentNode,
              Array.prototype.indexOf.call(a.parentNode.childNodes, a)
            ];
            return;
          }
          r += 1;
          return;
        }
        a.childNodes.forEach(i), !l && r === t && a !== n && ut.has(a.nodeName) && (l = [a, a.childNodes.length]);
      }
    }
  };
  if (i(n), l) return l;
  const d = n.lastChild;
  return d && W(d) && d.nodeName !== "HR" ? [d, d.childNodes.length] : [n, n.childNodes.length];
}
function ct(n) {
  const t = window.getSelection();
  if (!t?.rangeCount) return null;
  const r = t.getRangeAt(0);
  return !n.contains(r.startContainer) || !n.contains(r.endContainer) ? null : {
    start: Vt(n, r.startContainer, r.startOffset),
    end: Vt(n, r.endContainer, r.endOffset)
  };
}
function ze(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const l = document.createRange();
  if (!t)
    l.selectNodeContents(n.lastElementChild ?? n), l.collapse(!1);
  else {
    const [i, d] = Xt(n, t.start), [a, h] = t.end === t.start ? [i, d] : Xt(n, t.end);
    l.setStart(i, d), l.setEnd(a, h);
  }
  r.removeAllRanges(), r.addRange(l);
}
function Qt(n) {
  let t = 0, r = window.innerHeight;
  for (let l = n.parentElement; l; l = l.parentElement) {
    const i = getComputedStyle(l);
    if (i.overflowY !== "visible" || i.overflowX !== "visible") {
      const d = l.getBoundingClientRect();
      t = Math.max(t, d.top), r = Math.min(r, d.bottom);
    }
  }
  return { top: t, bottom: r };
}
function de(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const l = document.createRange();
  l.setStart(n, t), l.collapse(!0), r.removeAllRanges(), r.addRange(l);
}
function K(n) {
  const r = document.createTreeWalker(n, NodeFilter.SHOW_TEXT).nextNode();
  de(r || n, 0);
}
function I(n, t) {
  let r = t;
  for (; r && r !== n; ) {
    if (W(r) && ut.has(r.nodeName)) return r;
    r = r.parentNode;
  }
  return null;
}
const H = (n) => (n.textContent ?? "").replace(Z, "");
function Y(n) {
  n.nodeName !== "HR" && !H(n) && !n.querySelector("br, hr, ul, ol") && n.appendChild(document.createElement("br"));
}
function Gt(n, t) {
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), r.toString().replace(Z, "").replace(/\u00a0/g, " ");
}
function xr(n, t) {
  if (!t.collapsed) return !1;
  const r = document.createRange();
  return r.setStart(n, 0), r.setEnd(t.startContainer, t.startOffset), !r.toString().replace(Z, "") && !r.cloneContents().querySelector("br, hr");
}
function He(n, t) {
  for (; n.firstChild; ) t.appendChild(n.firstChild);
}
function Tr(n) {
  let t = "";
  const r = (l) => l.childNodes.forEach((i) => {
    oe(i) ? t += i.data.replace(Z, "") : i.nodeName === "BR" ? t += `
` : r(i);
  });
  return r(n), t.replace(/\n$/, "");
}
function Jt(n) {
  const t = [];
  return n.replace(/\n$/, "").split(`
`).forEach((r, l) => {
    l && t.push(document.createElement("br")), r && t.push(document.createTextNode(r));
  }), t;
}
function Rr(n) {
  const t = n.nextElementSibling;
  t && t.nodeName === n.nodeName && (He(t, n), t.remove());
  const r = n.previousElementSibling;
  return r && r.nodeName === n.nodeName ? (He(n, r), n.remove(), r) : n;
}
function We(n) {
  const t = n.parentElement, r = t.parentElement, l = [];
  for (let h = n.nextSibling; h; h = h.nextSibling)
    l.push(h);
  if (r?.nodeName === "LI") {
    if (l.length) {
      const h = document.createElement(t.nodeName.toLowerCase());
      l.forEach((E) => h.appendChild(E)), n.appendChild(h);
    }
    return F(r, n), t.children.length || t.remove(), n;
  }
  const i = document.createElement("p"), d = [];
  Array.from(n.childNodes).forEach((h) => {
    h.nodeName === "UL" || h.nodeName === "OL" ? d.push(h) : i.appendChild(h);
  }), Y(i);
  const a = l.length || d.length ? document.createElement(t.nodeName.toLowerCase()) : null;
  return a && (d.forEach(
    (h) => h.childNodes.length && Array.from(h.childNodes).forEach((E) => a.appendChild(E))
  ), l.forEach((h) => a.appendChild(h))), F(t, i), a && F(i, a), n.remove(), t.children.length || t.remove(), i;
}
function Ar(n) {
  const t = n.previousElementSibling;
  if (!t || t.nodeName !== "LI") return !1;
  const r = n.parentElement.nodeName;
  let l = t.lastElementChild;
  return (!l || l.nodeName !== "UL" && l.nodeName !== "OL") && (l = document.createElement(r.toLowerCase()), t.appendChild(l)), l.appendChild(n), !0;
}
function Ne(n, t) {
  if (n.nodeName === "LI") {
    const i = n.parentElement;
    if (t === "ul" || t === "ol") {
      if (i.nodeName.toLowerCase() === t) return We(n);
      const a = document.createElement(t);
      return He(i, a), q(i, a), n;
    }
    const d = We(n);
    return d.nodeName === "P" && t !== "p" ? Ne(d, t) : d;
  }
  if (t === "ul" || t === "ol") {
    const i = document.createElement("li");
    n.nodeName === "PRE" ? zt(i, ...Jt(n.textContent ?? "")) : He(n, i), Y(i);
    const d = document.createElement(t);
    return d.appendChild(i), q(n, d), Rr(d), i;
  }
  const r = n.nodeName.toLowerCase() === t ? "p" : t, l = document.createElement(r);
  return r === "pre" ? l.textContent = Tr(n) : n.nodeName === "PRE" ? zt(l, ...Jt(n.textContent ?? "")) : He(n, l), Y(l), q(n, l), l;
}
function Rt(n) {
  const t = n.nextElementSibling;
  if (t && t.nodeName === "P") return t;
  const r = document.createElement("p");
  return r.appendChild(document.createElement("br")), F(n, r), r;
}
function ot(n) {
  if (!(Array.from(n.childNodes).some(
    (a) => oe(a) && a.data.trim() || W(a) && !De.has(a.nodeName)
  ) || !n.firstChild || n.querySelector("span, font, [style], div, b, i, strike"))) return;
  const l = ct(n);
  n.querySelectorAll("[style]").forEach((a) => {
    const h = a.getAttribute("style") ?? "";
    a.nodeName === "SPAN" && /font-weight:\s*(bold|[6-9]00)/.test(h) ? q(
      a,
      Object.assign(document.createElement("strong"), {
        innerHTML: a.innerHTML
      })
    ) : a.removeAttribute("style");
  });
  const i = (a, h) => n.querySelectorAll(a).forEach((E) => {
    const S = document.createElement(h);
    He(E, S), q(E, S);
  });
  i("b", "strong"), i("i", "em"), i("strike", "s"), i(":scope > div", "p"), n.querySelectorAll("span, font, div").forEach(
    (a) => q(a, ...Array.from(a.childNodes))
  );
  let d = null;
  Array.from(n.childNodes).forEach((a) => {
    if (W(a) && De.has(a.nodeName)) {
      d = null;
      return;
    }
    if (oe(a) && !a.data.trim() && !d) {
      a.remove();
      return;
    }
    d || (d = document.createElement("p"), fn(a, d)), d.appendChild(a);
  }), n.firstChild || (n.innerHTML = "<p><br></p>"), (n.contains(document.activeElement) || document.activeElement === n) && ze(n, l);
}
function st(n) {
  const t = n.cloneNode(!0);
  t.querySelectorAll("*").forEach((i) => {
    Array.from(i.attributes).forEach((d) => {
      i.nodeName === "A" && d.name === "href" || i.removeAttribute(d.name);
    });
  });
  const r = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), l = [];
  for (let i = r.nextNode(); i; i = r.nextNode())
    i.data = i.data.replace(Z, ""), i.data || l.push(i);
  for (l.forEach((i) => i.remove()), t.querySelectorAll("p, h1, h2, h3, li, blockquote").forEach((i) => {
    const d = i.lastChild;
    d?.nodeName === "BR" && H(i) && d.remove();
  }), t.querySelectorAll("pre").forEach((i) => {
    i.textContent = (i.textContent ?? "").replace(/\n$/, "");
  }); t.lastElementChild && t.lastElementChild.nodeName !== "HR" && !H(t.lastElementChild) && t.children.length > 1; )
    t.lastElementChild.remove();
  return t;
}
function Yt(n) {
  return Array.from(
    n.querySelectorAll("p, h1, h2, h3, li, blockquote, pre")
  ).filter((t) => !t.querySelector("p, li")).map((t) => (t.textContent ?? "").trim()).filter(Boolean).join(`
`);
}
const R = { size: 16, strokeWidth: 1.75, "aria-hidden": !0 }, Zt = [
  {
    type: "p",
    label: "Text",
    hint: "",
    keywords: "paragraph plain body",
    icon: /* @__PURE__ */ g(Xn, { ...R })
  },
  {
    type: "h1",
    label: "Heading 1",
    hint: "#",
    keywords: "title h1 large",
    icon: /* @__PURE__ */ g(rn, { ...R })
  },
  {
    type: "h2",
    label: "Heading 2",
    hint: "##",
    keywords: "subtitle h2 section",
    icon: /* @__PURE__ */ g(on, { ...R })
  },
  {
    type: "h3",
    label: "Heading 3",
    hint: "###",
    keywords: "h3 small",
    icon: /* @__PURE__ */ g(Qn, { ...R })
  },
  {
    type: "ul",
    label: "Bulleted list",
    hint: "-",
    keywords: "bullet unordered ul points",
    icon: /* @__PURE__ */ g(Gn, { ...R })
  },
  {
    type: "ol",
    label: "Numbered list",
    hint: "1.",
    keywords: "ordered ol steps numbers",
    icon: /* @__PURE__ */ g(Jn, { ...R })
  },
  {
    type: "blockquote",
    label: "Quote",
    hint: ">",
    keywords: "blockquote citation callout",
    icon: /* @__PURE__ */ g(sn, { ...R })
  },
  {
    type: "pre",
    label: "Code block",
    hint: "```",
    keywords: "pre snippet monospace",
    icon: /* @__PURE__ */ g(Yn, { ...R })
  },
  {
    type: "hr",
    label: "Divider",
    hint: "---",
    keywords: "rule hr line separator",
    icon: /* @__PURE__ */ g(Zn, { ...R })
  }
], { spring: Ve, duration: Oe, ease: mn, blur: en } = Ce, dt = [...mn.enter], ft = [...mn.standard], At = (n, t) => {
  const r = 2 * Math.PI / (n * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - t) * r,
    mass: 1
  };
}, mt = At(Ve.morph.visualDuration, 0), at = At(Ve.morph.visualDuration, 0), Lr = At(Ve.smooth.visualDuration, 0), tn = 18, Ke = 4, vr = {
  hidden: (n) => ({
    opacity: 0,
    x: n * tn,
    filter: `blur(${en.subtle}px)`
  }),
  shown: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      x: mt,
      opacity: {
        duration: Ce.duration.standard,
        ease: dt,
        delay: 0.03
      },
      filter: {
        duration: Ce.duration.standard,
        ease: dt,
        delay: 0.03
      }
    }
  },
  gone: (n) => ({
    opacity: 0,
    x: n * -tn,
    filter: `blur(${en.subtle}px)`,
    transition: {
      x: mt,
      opacity: { duration: Ce.duration.instant, ease: ft },
      filter: { duration: Ce.duration.instant, ease: ft }
    }
  })
}, _r = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: Ce.duration.fast } },
  gone: { opacity: 0, transition: { duration: Ce.duration.instant } }
};
function nn({
  direction: n,
  reduced: t,
  onSize: r,
  children: l
}) {
  const i = x(null), d = qn();
  return Fe(() => {
    const a = i.current;
    if (!a || !d) return;
    const h = () => r(a.offsetWidth, a.offsetHeight);
    if (h(), typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(h);
    return E.observe(a), () => E.disconnect();
  }, [r, d]), /* @__PURE__ */ g(
    it.div,
    {
      ref: i,
      className: T.face,
      custom: n,
      variants: t ? _r : vr,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      inert: !d || void 0,
      children: l
    }
  );
}
function ue({
  label: n,
  pressed: t,
  shortcut: r,
  onPress: l,
  children: i
}) {
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: T.tool,
      "aria-label": n,
      "aria-pressed": t,
      title: r ? `${n} (${r})` : n,
      onMouseDown: (d) => d.preventDefault(),
      onClick: l,
      children: i
    }
  );
}
const jr = Dn(function({
  value: t,
  defaultValue: r,
  defaultMarkdown: l,
  onChange: i,
  onHistoryChange: d,
  placeholder: a = "Start writing",
  blockHint: h = "Type / for blocks",
  readOnly: E = !1,
  autoFocus: S = !1,
  "aria-label": ke = "Editor",
  className: V,
  style: we
}, Xe) {
  const _ = In(), $e = Hn(), Me = x(null), Lt = x(null), k = x(null), se = x(!1), Qe = x(!1), vt = x(""), pt = x(!1), _t = x(null), [B] = re(() => _n(
    { html: "", selection: null, kind: "command", at: 0 },
    { limit: 299, groupDelay: 1e3 }
  )), ht = x({ onChange: i, onHistoryChange: d });
  ce(() => {
    ht.current = { onChange: i, onHistoryChange: d };
  }, [i, d]);
  const [pn, hn] = re(!0), [X, gn] = re({
    bold: !1,
    italic: !1,
    strike: !1,
    code: !1,
    link: null,
    block: "p"
  }), [$, Se] = re(null), [fe, Ge] = re("format"), [gt, Ot] = re(""), [D, ae] = re(null), [bn, bt] = re(0), [yn, Ie] = re(""), me = x(fe), Be = x(D), xe = x(null), Dt = x(null), qe = x(null);
  ce(() => {
    me.current = fe;
  }, [fe]), ce(() => {
    Be.current = D;
  }, [D]);
  const A = O(() => {
    const e = k.current;
    if (!e) return;
    const o = st(e), s = o.innerHTML, u = Yt(o), c = !u && !o.querySelector("hr");
    _t.current = s, hn(c), ht.current.onChange?.({
      html: s,
      markdown: Ft(o),
      text: u,
      empty: c
    });
  }, []), Te = O(() => {
    ht.current.onHistoryChange?.({
      canUndo: B.canUndo(),
      canRedo: B.canRedo()
    });
  }, [B]), M = O(
    (e, o = !1) => {
      const s = k.current;
      if (!s) return;
      const u = {
        html: s.innerHTML.replace(/ data-hint=""/g, ""),
        selection: ct(s),
        kind: e,
        at: Date.now()
      }, c = B.current;
      if (c.html === u.html) {
        c.selection = u.selection;
        return;
      }
      o || u.at - c.at >= 1e3 ? B.seal() : e === "type" && c.kind === "type" && (u.at = c.at), B.record(u, e === "type" ? "type" : void 0), Te();
    },
    [B, Te]
  ), Je = O(
    (e) => {
      const o = k.current;
      o && (o.innerHTML = e.html, qe.current = null, o.focus({ preventScroll: !0 }), ze(o, e.selection), A(), Te());
    },
    [A, Te]
  ), Pe = O(() => {
    const e = B.undo();
    e && (ae(null), Je(e), Ie("Undone"));
  }, [B, Je]), Re = O(() => {
    const e = B.redo();
    e && (ae(null), Je(e), Ie("Redone"));
  }, [B, Je]), U = O(() => {
    const e = k.current, o = Me.current;
    if (!e || !o || se.current) return;
    const s = window.getSelection(), c = !!s?.rangeCount && e.contains(s.anchorNode) ? s.getRangeAt(0) : null, m = c ? I(e, c.startContainer) : null, f = c?.collapsed && m && !H(m) && m.nodeName !== "PRE" ? m : null;
    if (qe.current !== f && (qe.current?.removeAttribute("data-hint"), f?.setAttribute("data-hint", ""), qe.current = f), !c) {
      me.current !== "link" && Se(null), ae(null);
      return;
    }
    const w = W(c.startContainer) ? c.startContainer : c.startContainer.parentElement, N = (J) => {
      const v = w?.closest(J);
      return !!v && e.contains(v);
    }, b = w?.closest("a"), p = m?.nodeName === "LI" ? m.parentElement?.nodeName.toLowerCase() ?? "ul" : null, C = {
      bold: N("strong, b"),
      italic: N("em, i"),
      strike: N("s, strike, del"),
      code: N("code") && !N("pre"),
      link: b && e.contains(b) ? b.getAttribute("href") : null,
      block: p ?? m?.nodeName.toLowerCase() ?? "p"
    };
    gn(
      (J) => Object.keys(C).every(
        (v) => J[v] === C[v]
      ) ? J : C
    );
    const y = Be.current;
    if (y) {
      const J = c.collapsed && c.startContainer === y.node && c.startOffset > y.offset && y.node.data[y.offset] === "/", v = J ? y.node.data.slice(y.offset + 1, c.startOffset) : "";
      !J || v.length > 24 || /^\s/.test(v) || /\s\s/.test(v) ? ae(null) : v !== y.query && ae({ ...y, query: v });
    }
    const Q = !!w?.closest("pre");
    if (c.collapsed || Qe.current || Q || Be.current || E) {
      me.current !== "link" && Se(null);
      return;
    }
    const G = c.getClientRects(), te = G.length ? G[0] : c.getBoundingClientRect(), ne = c.getBoundingClientRect(), L = o.getBoundingClientRect(), P = te.top - Qt(o).top < 60;
    Se({
      x: ne.left + ne.width / 2 - L.left,
      y: P ? ne.bottom - L.top + 8 : te.top - L.top - 8,
      below: P
    });
  }, [E]), j = O(
    (e) => {
      const o = k.current;
      if (o) {
        se.current = !0;
        try {
          e(), ot(o);
        } finally {
          se.current = !1;
        }
        M("command"), A(), U();
      }
    },
    [A, M, U]
  ), ie = O((e) => {
    const o = k.current;
    o && (o.innerHTML = Wt(e) || "<p><br></p>", o.querySelectorAll("p, h1, h2, h3, li, blockquote, pre").forEach((s) => Y(s)), qe.current = null);
  }, []), En = x({ value: t, defaultValue: r, defaultMarkdown: l, autoFocus: S });
  Fe(() => {
    const e = k.current;
    if (!e) return;
    const o = En.current;
    ie(
      o.value ?? o.defaultValue ?? (o.defaultMarkdown !== void 0 ? xt(o.defaultMarkdown) : "<p><br></p>")
    ), B.reset({ html: e.innerHTML, selection: null, kind: "command", at: 0 }), A(), Te(), o.autoFocus && (e.focus(), ze(e, null));
  }, [A, B, ie, Te]), ce(() => {
    t === void 0 || t === _t.current || (ie(t), M("command"), A());
  }, [A, ie, M, t]);
  const Nn = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!o || !e || !s?.rangeCount) return !1;
    const u = s.getRangeAt(0);
    if (!u.collapsed) return !1;
    const c = I(o, u.startContainer);
    if (!c || c.nodeName === "PRE") return !1;
    const m = Gt(c, u), f = c.nodeName === "P" || c.nodeName === "DIV";
    if (e === " " && f && c.parentElement === o) {
      const C = [
        [/^# $/, "h1"],
        [/^## $/, "h2"],
        [/^### $/, "h3"],
        [/^[-*+] $/, "ul"],
        [/^\d+[.)] $/, "ol"],
        [/^> $/, "blockquote"]
      ].find(([y]) => y.test(m));
      if (C) {
        const y = document.createRange();
        y.setStart(c, 0), y.setEnd(u.startContainer, u.startOffset), y.deleteContents();
        const Q = Ne(c, C[1]);
        return K(Q), !0;
      }
    }
    if (e === "-" && f && c.parentElement === o && m === "---" && H(c) === "---") {
      const p = document.createElement("hr");
      return q(c, p), K(Rt(p)), !0;
    }
    if (e === "`" && f && c.parentElement === o && m === "```" && H(c) === "```") {
      c.textContent = "";
      const p = Ne(c, "pre");
      return K(p), !0;
    }
    const w = u.startContainer;
    if (!oe(w) || w.parentElement?.closest("code")) return !1;
    const N = w.data.slice(0, u.startOffset), b = [
      [/(\*\*|__)([^*_\s](?:[^*_]*[^*_\s])?)\1$/, "strong"],
      [/~~([^~\s](?:[^~]*[^~\s])?)~~$/, "s"],
      [/`([^`]+)`$/, "code"],
      [/(?:^|[^*\w])(\*([^*\s](?:[^*]*[^*\s])?)\*)$/, "em"],
      [/(?:^|[^_\w])(_([^_\s](?:[^_]*[^_\s])?)_)$/, "em"]
    ];
    for (const [p, C] of b) {
      const y = p.exec(N);
      if (!y) continue;
      const Q = C === "em" ? y[1] : y[0], G = C === "em" ? y[2] : C === "code" || C === "s" ? y[1] : y[2], te = u.startOffset - Q.length;
      w.splitText(u.startOffset);
      const ne = w.splitText(te), L = document.createElement(C);
      L.textContent = G, q(ne, L);
      const P = document.createTextNode("​");
      return F(L, P), de(P, 1), !0;
    }
    return !1;
  }, []), Cn = O((e) => {
    const o = k.current, s = Me.current, u = window.getSelection();
    if (e !== "/" || !o || !s || !u?.rangeCount) return;
    const c = u.getRangeAt(0), m = c.startContainer;
    if (!c.collapsed || !oe(m) || m.parentElement?.closest("pre, code"))
      return;
    const f = c.startOffset - 1;
    if (m.data[f] !== "/" || f > 0 && !/[\s\u00a0\u200b]/.test(m.data[f - 1]))
      return;
    const w = document.createRange();
    w.setStart(m, f), w.setEnd(m, f + 1);
    const N = w.getBoundingClientRect(), b = s.getBoundingClientRect(), p = Qt(s), C = p.bottom - N.bottom < 330 && N.top - p.top > p.bottom - N.bottom, y = C ? N.top - p.top - 12 : p.bottom - N.bottom - 12;
    ae({
      node: m,
      offset: f,
      query: "",
      x: Math.max(0, Math.min(N.left - b.left - 8, b.width - 244)),
      y: C ? N.top - b.top - 6 : N.bottom - b.top + 6,
      above: C,
      max: Math.max(150, y)
    }), bt(0), Se(null);
  }, []), pe = $n(() => {
    const e = D?.query.trim().toLowerCase() ?? "";
    return e ? Zt.filter(
      (o) => `${o.label} ${o.keywords}`.toLowerCase().split(/\s+/).some((s) => s.startsWith(e)) || o.label.toLowerCase().includes(e)
    ) : Zt;
  }, [D?.query]), he = Math.min(
    bn,
    Math.max(0, pe.length - 1)
  ), ge = !!D && pe.length > 0, Ye = O(
    (e, o) => {
      const s = k.current, u = window.getSelection();
      if (!s || !u?.rangeCount) return;
      const c = u.getRangeAt(0), m = ct(s), f = o ?? I(s, c.startContainer);
      if (!f) return;
      if (e === "hr") {
        const p = f.nodeName === "LI" ? f.closest("ul, ol") : f, C = document.createElement("hr");
        !H(f) && f.nodeName !== "LI" ? q(f, C) : F(p, C), K(Rt(C));
        return;
      }
      const w = c.collapsed ? [f] : Array.from(
        s.querySelectorAll(
          "p, h1, h2, h3, li, blockquote, pre"
        )
      ).filter(
        (p) => c.intersectsNode(p) && !p.querySelector("p, li")
      ), N = (p) => p.nodeName === "LI" ? p.parentElement.nodeName.toLowerCase() : p.nodeName.toLowerCase(), b = w.every((p) => N(p) === e);
      if (w.forEach((p) => {
        (b || N(p) !== e) && Ne(p, e);
      }), ze(s, m), e === "pre") {
        const p = I(s, window.getSelection()?.anchorNode ?? null);
        p && !p.nextElementSibling && Rt(p);
      }
    },
    []
  ), Ht = (e) => {
    const o = Be.current, s = k.current;
    if (!e || !o || !s) return;
    const u = window.getSelection(), c = u?.rangeCount && u.getRangeAt(0).startContainer === o.node ? u.getRangeAt(0).startOffset : o.offset + 1 + o.query.length;
    ae(null), j(() => {
      o.node.deleteData(o.offset, Math.max(1, c - o.offset));
      const m = I(s, o.node);
      de(o.node, o.offset), m && (Y(m), Ye(e.type, m));
    }), Ie(`${e.label} added`);
  }, le = (e) => j(() => {
    const o = k.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    const u = s.getRangeAt(0);
    if (e !== "code") {
      document.execCommand("styleWithCSS", !1, "false"), document.execCommand(e === "strike" ? "strikeThrough" : e);
      return;
    }
    const m = (W(u.startContainer) ? u.startContainer : u.startContainer.parentElement)?.closest("code");
    if (m && o.contains(m) && !m.closest("pre")) {
      const N = document.createTextNode(m.textContent ?? "");
      q(m, N);
      const b = document.createRange();
      b.selectNodeContents(N), s.removeAllRanges(), s.addRange(b);
      return;
    }
    if (u.collapsed || I(o, u.startContainer) !== I(o, u.endContainer))
      return;
    const f = document.createElement("code");
    f.textContent = u.toString(), u.deleteContents(), u.insertNode(f);
    const w = document.createRange();
    w.selectNodeContents(f), s.removeAllRanges(), s.addRange(w);
  }), $t = () => {
    const e = k.current, o = window.getSelection();
    if (!e || !o?.rangeCount) return;
    let s = o.getRangeAt(0);
    const c = (W(s.startContainer) ? s.startContainer : s.startContainer.parentElement)?.closest("a");
    c && e.contains(c) && (s = document.createRange(), s.selectNodeContents(c), o.removeAllRanges(), o.addRange(s)), !s.collapsed && (xe.current = s.cloneRange(), Ot(c?.getAttribute("href") ?? ""), Ge("link"), me.current = "link", U(), requestAnimationFrame(
      () => Dt.current?.focus({ preventScroll: !0 })
    ));
  }, Ze = (e = !0) => {
    Ge("format"), me.current = "format";
    const o = k.current, s = xe.current;
    if (xe.current = null, e && o && s) {
      o.focus({ preventScroll: !0 });
      const u = window.getSelection();
      u?.removeAllRanges(), u?.addRange(s);
    }
    U();
  }, Mt = (e = !1) => {
    const o = xe.current, s = k.current, u = Nr(gt);
    if (!o || !s) {
      Ze();
      return;
    }
    s.focus({ preventScroll: !0 });
    const c = window.getSelection();
    c.removeAllRanges(), c.addRange(o), j(() => {
      const f = (W(o.startContainer) ? o.startContainer : o.startContainer.parentElement)?.closest("a");
      if (e || !u) {
        f && s.contains(f) ? q(f, ...Array.from(f.childNodes)) : document.execCommand("unlink");
        return;
      }
      if (f && s.contains(f) && o.toString() === f.textContent) {
        f.setAttribute("href", u);
        return;
      }
      if (I(s, o.startContainer) !== I(s, o.endContainer)) {
        document.execCommand("createLink", !1, u);
        return;
      }
      const w = o.extractContents();
      w.querySelectorAll("a").forEach(
        (p) => q(p, ...Array.from(p.childNodes))
      );
      const N = document.createElement("a");
      N.setAttribute("href", u), N.appendChild(w), o.insertNode(N);
      const b = document.createRange();
      b.setStartAfter(N), b.collapse(!0), c.removeAllRanges(), c.addRange(b);
    }), xe.current = null, Ge("format"), me.current = "format", Se(null), Ie(e || !u ? "Link removed" : "Link added");
  }, It = O((e) => {
    const o = k.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    let u = s.getRangeAt(0);
    u.collapsed || (u.deleteContents(), u = s.getRangeAt(0));
    const c = I(o, u.startContainer);
    if (!c) return;
    if (c.nodeName === "PRE") {
      const p = c.textContent ?? "", C = Gt(c, u).length, y = p.slice(0, C), Q = p.slice(C);
      if (!Q.replace(/\n$/, "") && y.endsWith(`
`) && !e) {
        c.textContent = y.slice(0, -1) || "", Y(c);
        const G = document.createElement("p");
        G.appendChild(document.createElement("br")), F(c, G), K(G);
        return;
      }
      c.textContent = y + `
` + (Q || `
`), de(c.firstChild, C + 1);
      return;
    }
    if (e) {
      const p = document.createElement("br");
      u.insertNode(p), (!p.nextSibling || oe(p.nextSibling) && !p.nextSibling.data && !p.nextSibling.nextSibling) && F(p, document.createElement("br"));
      const C = document.createRange();
      C.setStartAfter(p), C.collapse(!0), s.removeAllRanges(), s.addRange(C);
      return;
    }
    if (c.nodeName === "LI" && !H(c) && !c.querySelector("ul, ol")) {
      K(We(c));
      return;
    }
    if (c.nodeName === "BLOCKQUOTE" && !H(c)) {
      K(Ne(c, "p"));
      return;
    }
    const m = document.createRange();
    m.setStart(u.startContainer, u.startOffset), m.setEnd(c, c.childNodes.length);
    const f = !m.toString().replace(Z, "") && !m.cloneContents().querySelector("ul, ol"), w = /^H[1-3]$/.test(c.nodeName), N = m.extractContents(), b = document.createElement(
      w && f ? "p" : c.nodeName.toLowerCase()
    );
    w && f || b.appendChild(N), w && f && b.appendChild(document.createElement("br")), F(c, b), c.querySelectorAll(":scope > br:last-child").forEach((p) => {
      H(c) && p.remove();
    }), Y(c), Y(b), H(b) || b.querySelectorAll("strong, em, s, code, a").forEach((p) => {
      H(p) || p.remove();
    }), Y(b), K(b);
  }, []), Bt = O(() => {
    const e = k.current, o = window.getSelection();
    if (!o?.rangeCount) return !1;
    const s = o.getRangeAt(0), u = I(e, s.startContainer);
    if (!u || !xr(u, s)) return !1;
    if (/^(H[1-3]|BLOCKQUOTE|PRE)$/.test(u.nodeName))
      return K(Ne(u, "p")), !0;
    if (u.nodeName === "LI")
      return K(We(u)), !0;
    const c = u.previousElementSibling;
    if (c?.nodeName === "HR")
      return c.remove(), !0;
    if (!c && !H(u) && u.nextElementSibling) {
      const m = u.nextElementSibling;
      return u.remove(), K(m), !0;
    }
    return !1;
  }, []);
  ce(() => {
    const e = k.current;
    if (!e) return;
    const o = (s) => {
      if (!E)
        switch (s.inputType) {
          case "historyUndo":
            s.preventDefault(), Pe();
            return;
          case "historyRedo":
            s.preventDefault(), Re();
            return;
          case "insertParagraph":
          case "insertLineBreak":
            if (s.preventDefault(), Be.current) return;
            j(() => It(s.inputType === "insertLineBreak"));
            return;
          case "deleteContentBackward": {
            const u = window.getSelection();
            if (!u?.rangeCount || !u.getRangeAt(0).collapsed)
              return;
            se.current = !0;
            let c = !1;
            try {
              c = Bt();
            } finally {
              se.current = !1;
            }
            c && (s.preventDefault(), ot(e), M("command"), A(), U());
            return;
          }
          case "insertText": {
            const u = window.getSelection();
            if (!u?.rangeCount || I(e, u.anchorNode) || e.querySelector("p, h1, h2, h3, li, pre, blockquote"))
              return;
            s.preventDefault();
            const c = document.createElement("p"), m = document.createTextNode(s.data ?? "");
            c.appendChild(m), e.replaceChildren(c), de(m, m.length), M("type"), A(), U();
            return;
          }
          case "insertFromDrop":
            s.preventDefault();
            return;
          case "formatUnderline":
            s.preventDefault();
            return;
        }
    };
    return e.addEventListener("beforeinput", o), () => e.removeEventListener("beforeinput", o);
  }, [
    Bt,
    A,
    It,
    E,
    M,
    Re,
    j,
    U,
    Pe
  ]);
  const kn = (e) => {
    if (se.current) return;
    const o = k.current, s = e.nativeEvent;
    if (wt(s)) return;
    se.current = !0;
    let u = !1;
    try {
      ot(o), s.inputType === "insertText" && (u = Nn(s.data));
    } finally {
      se.current = !1;
    }
    u ? (ot(o), M("command"), Ie("Formatted")) : M(
      "type",
      s.data === " " || s.inputType !== vt.current
    ), vt.current = s.inputType, A(), !u && s.inputType === "insertText" && Cn(s.data), U();
  }, wn = () => Me.current?.querySelector(`[data-toolbar="${$e}"] button`)?.focus(), Sn = (e) => {
    if (wt(e) || E) return;
    const o = e.metaKey || e.ctrlKey, s = e.key.toLowerCase();
    if (ge) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(), pt.current = !0, bt(
          (he + (e.key === "ArrowDown" ? 1 : -1) + pe.length) % pe.length
        );
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault(), Ht(pe[he]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), ae(null);
        return;
      }
    }
    if (o && s === "z") {
      e.preventDefault(), e.shiftKey ? Re() : Pe();
      return;
    }
    if (o && s === "y") {
      e.preventDefault(), Re();
      return;
    }
    if (o && !e.shiftKey && s === "b") {
      e.preventDefault(), le("bold");
      return;
    }
    if (o && !e.shiftKey && s === "i") {
      e.preventDefault(), le("italic");
      return;
    }
    if (o && e.shiftKey && s === "x") {
      e.preventDefault(), le("strike");
      return;
    }
    if (o && s === "e") {
      e.preventDefault(), le("code");
      return;
    }
    if (o && s === "k") {
      e.preventDefault(), $t();
      return;
    }
    if (o && s === "u") {
      e.preventDefault();
      return;
    }
    if (e.altKey && e.key === "F10" && $) {
      e.preventDefault(), wn();
      return;
    }
    if (e.key === "Tab") {
      const u = k.current, c = window.getSelection(), m = c?.rangeCount ? I(u, c.anchorNode) : null;
      m?.nodeName === "LI" ? (e.preventDefault(), j(() => {
        const f = ct(u);
        e.shiftKey ? We(m) : Ar(m), ze(u, f);
      })) : m?.nodeName === "PRE" && !e.shiftKey && (e.preventDefault(), j(() => {
        const f = c.getRangeAt(0);
        f.deleteContents();
        const w = document.createTextNode("  ");
        f.insertNode(w), de(w, 2), m.normalize();
      }));
    }
  }, xn = (e) => {
    if (E) return;
    e.preventDefault();
    const o = k.current, s = e.clipboardData.getData("text/html"), u = e.clipboardData.getData("text/plain");
    j(() => {
      const c = window.getSelection();
      if (!c?.rangeCount) return;
      const m = c.getRangeAt(0);
      m.deleteContents();
      const f = I(o, m.startContainer), w = /(^|\n)\s*(#{1,3}\s|[-*+]\s|\d+[.)]\s|>|```)|\*\*|`[^`]+`|\[[^\]]+\]\(/.test(
        u
      ), N = s ? Wt(s) : w || u.includes(`

`) ? xt(u) : "", b = N ? dn(N) : null, p = b && b.children.length === 1 && b.firstElementChild.nodeName === "P";
      if (!b || !f || f.nodeName === "PRE" || f.nodeName === "LI" && !p) {
        const L = f?.nodeName === "PRE" ? u : u.replace(/\s*\n\s*/g, " "), P = document.createTextNode(L);
        m.insertNode(P), de(P, P.length);
        return;
      }
      if (p) {
        const L = Array.from(b.firstElementChild.childNodes), P = L[L.length - 1], J = document.createDocumentFragment();
        if (L.forEach((v) => J.appendChild(v)), m.insertNode(J), P) {
          const v = document.createRange();
          v.setStartAfter(P), v.collapse(!0), c.removeAllRanges(), c.addRange(v);
        }
        return;
      }
      const C = document.createRange();
      C.setStart(m.startContainer, m.startOffset), C.setEnd(f, f.childNodes.length);
      const y = document.createElement(
        f.nodeName === "LI" ? "p" : f.nodeName.toLowerCase()
      );
      y.appendChild(C.extractContents());
      const Q = f.nodeName === "LI" ? f.closest("ul, ol") : f, G = Array.from(b.childNodes);
      let te = Q;
      G.forEach((L) => {
        F(te, L), W(L) && (te = L);
      }), (H(y) || y.querySelector("br")) && (F(te, y), Y(y)), !H(f) && f.nodeName === "P" && f.remove();
      const ne = document.createRange();
      ne.selectNodeContents(te), ne.collapse(!1), c.removeAllRanges(), c.addRange(ne);
    });
  };
  ce(() => {
    let e = 0;
    const o = () => {
      cancelAnimationFrame(e), e = requestAnimationFrame(U);
    }, s = () => {
      Qe.current && (Qe.current = !1, o());
    };
    return document.addEventListener("selectionchange", o), document.addEventListener("pointerup", s), () => {
      cancelAnimationFrame(e), document.removeEventListener("selectionchange", o), document.removeEventListener("pointerup", s);
    };
  }, [U]), vn(fe === "link" && !!$ && !E, Lt, (e) => {
    if (e) return Ze();
    xe.current = null, Ge("format"), me.current = "format", Se(null);
  }), Mn(
    Xe,
    () => ({
      focus: () => k.current?.focus(),
      getHTML: () => k.current ? st(k.current).innerHTML : "",
      getMarkdown: () => k.current ? Ft(st(k.current)) : "",
      getText: () => k.current ? Yt(st(k.current)) : "",
      setHTML: (e) => {
        ie(e), M("command"), A();
      },
      setMarkdown: (e) => {
        ie(xt(e)), M("command"), A();
      },
      clear: () => {
        ie("<p><br></p>"), M("command"), A();
      },
      undo: Pe,
      redo: Re,
      get element() {
        return k.current;
      }
    }),
    [A, ie, M, Re, Pe]
  );
  const Ae = ye(0), Le = ye(0), ee = ye(0), ve = ye(0), et = x(!1), Tn = Bn(
    ee,
    (e) => e > 0 ? "visible" : "hidden"
  ), yt = x({ width: 0, height: 0 }), qt = O(
    (e, o) => {
      if (yt.current = { width: e, height: o }, !et.current || _ || ee.get() === 0) {
        ee.jump(e), ve.jump(o);
        return;
      }
      Ee(ee, e, mt), Ee(ve, o, mt);
    },
    [_, ve, ee]
  ), Rn = !!$ && !E, tt = x(0), nt = x(null), Ue = O(() => {
    const e = nt.current;
    if (!e) return;
    const { width: o, height: s } = yt.current;
    Ae.get() !== e.x && Ae.jump(e.x), Le.get() !== e.y && Le.jump(e.y), o && ee.get() !== o && (ee.jump(o), ve.jump(s));
  }, [ve, ee, Ae, Le]);
  Fe(() => {
    if (!$) {
      et.current = !1, nt.current = null, cancelAnimationFrame(tt.current);
      return;
    }
    const e = Me.current, o = (yt.current.width || 280) / 2, s = e ? Math.max(o + 4, Math.min($.x, e.offsetWidth - o - 4)) : $.x;
    if (!et.current || _) {
      nt.current = { x: s, y: $.y }, Ue(), cancelAnimationFrame(tt.current), tt.current = requestAnimationFrame(() => {
        Ue(), et.current = !0, nt.current = null;
      });
      return;
    }
    Ee(Ae, s, at), Ee(Le, $.y, at);
  }, [$, Ue, _, Ae, Le]), ce(() => {
    $ && Ue();
  }, [$, Ue]), ce(() => () => cancelAnimationFrame(tt.current), []);
  const Et = fe === "link" ? 1 : -1, Pt = x(null), je = ye(0), be = ye(0), rt = ye("auto"), Ut = x(null), jt = x(null), Nt = D?.max ?? 320, Ct = x(!1), kt = x(!1);
  Fe(() => {
    const e = Pt.current?.querySelector(
      `[data-index="${he}"]`
    );
    if (!e) return;
    if (_ || !kt.current || be.get() === 0) {
      je.jump(e.offsetTop), be.jump(e.offsetHeight), kt.current = !0;
      return;
    }
    pt.current ? (je.jump(e.offsetTop), be.jump(e.offsetHeight)) : (Ee(je, e.offsetTop, at), Ee(be, e.offsetHeight, at));
    const o = jt.current;
    if (o) {
      const s = e.offsetTop + Ke, u = s + e.offsetHeight;
      s - Ke < o.scrollTop ? o.scrollTop = s - Ke : u + Ke > o.scrollTop + o.clientHeight && (o.scrollTop = u + Ke - o.clientHeight);
    }
  }, [be, je, _, he, pe, ge]), Fe(() => {
    if (!ge) {
      Ct.current = !1, kt.current = !1;
      return;
    }
    const e = Ut.current;
    if (!e) return;
    const o = () => {
      const u = Math.min(e.offsetHeight, Nt);
      if (!Ct.current || _) {
        rt.jump(u), Ct.current = !0;
        return;
      }
      Ee(rt, u, Lr);
    };
    if (o(), typeof ResizeObserver > "u") return;
    const s = new ResizeObserver(o);
    return s.observe(e), () => s.disconnect();
  }, [be, rt, _, Nt, ge]);
  const An = (e) => {
    if (fe !== "format") return;
    const o = Array.from(
      e.currentTarget.querySelectorAll("button")
    ), s = o.indexOf(document.activeElement);
    e.key === "ArrowRight" || e.key === "ArrowLeft" ? (e.preventDefault(), o[(s + (e.key === "ArrowRight" ? 1 : -1) + o.length) % o.length]?.focus()) : e.key === "Escape" && (e.preventDefault(), k.current?.focus(), U());
  }, Kt = (e) => `${$e}-slash-${e}`, Ln = {
    "--placeholder": JSON.stringify(a),
    "--hint": JSON.stringify(h)
  };
  return /* @__PURE__ */ _e(
    "div",
    {
      ref: Me,
      className: [T.root, V].filter(Boolean).join(" "),
      style: we,
      children: [
        /* @__PURE__ */ g(
          "div",
          {
            ref: k,
            className: T.editor,
            style: Ln,
            contentEditable: !E,
            suppressContentEditableWarning: !0,
            role: "textbox",
            "aria-multiline": "true",
            "aria-label": ke,
            "aria-readonly": E || void 0,
            "aria-controls": ge ? `${$e}-slash` : void 0,
            "aria-activedescendant": ge ? Kt(he) : void 0,
            "data-empty": pn || void 0,
            spellCheck: !0,
            onInput: kn,
            onKeyDown: Sn,
            onPaste: xn,
            onDrop: (e) => e.preventDefault(),
            onPointerDown: () => {
              Qe.current = !0;
            },
            onCompositionEnd: () => {
              M("type", !0), A();
            }
          }
        ),
        /* @__PURE__ */ g("span", { className: T.srOnly, "aria-live": "polite", children: yn }),
        /* @__PURE__ */ g(St, { children: Rn && /* @__PURE__ */ g(
          it.div,
          {
            ref: Lt,
            "data-toolbar": $e,
            role: "toolbar",
            "aria-label": "Formatting",
            className: T.toolbar,
            "data-below": $.below || void 0,
            style: {
              left: Ae,
              top: Le,
              width: ee,
              height: ve,
              visibility: Tn,
              transformOrigin: $.below ? "50% 0" : "50% 100%"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: $.below ? -4 : 4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.96,
              transition: {
                duration: Oe.exit * 0.8,
                ease: ft
              }
            },
            transition: _ ? { duration: Oe.fast } : {
              ...Ve.snappy,
              opacity: { duration: Oe.fast, ease: dt }
            },
            onKeyDown: An,
            children: /* @__PURE__ */ g(St, { initial: !1, custom: Et, children: fe === "format" ? /* @__PURE__ */ g(
              nn,
              {
                direction: Et,
                reduced: _,
                onSize: qt,
                children: /* @__PURE__ */ _e("div", { className: T.row, children: [
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Bold",
                      pressed: X.bold,
                      shortcut: "⌘B",
                      onPress: () => le("bold"),
                      children: /* @__PURE__ */ g(Pn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Italic",
                      pressed: X.italic,
                      shortcut: "⌘I",
                      onPress: () => le("italic"),
                      children: /* @__PURE__ */ g(Un, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Strikethrough",
                      pressed: X.strike,
                      shortcut: "⌘⇧X",
                      onPress: () => le("strike"),
                      children: /* @__PURE__ */ g(jn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Inline code",
                      pressed: X.code,
                      shortcut: "⌘E",
                      onPress: () => le("code"),
                      children: /* @__PURE__ */ g(Kn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: X.link ? "Edit link" : "Link",
                      pressed: !!X.link,
                      shortcut: "⌘K",
                      onPress: $t,
                      children: /* @__PURE__ */ g(Fn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ _e("span", { className: T.blockTools, children: [
                    /* @__PURE__ */ g("span", { className: T.divider, "aria-hidden": "true" }),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 1",
                        pressed: X.block === "h1",
                        onPress: () => j(() => Ye("h1")),
                        children: /* @__PURE__ */ g(rn, { ...R })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Heading 2",
                        pressed: X.block === "h2",
                        onPress: () => j(() => Ye("h2")),
                        children: /* @__PURE__ */ g(on, { ...R })
                      }
                    ),
                    /* @__PURE__ */ g(
                      ue,
                      {
                        label: "Quote",
                        pressed: X.block === "blockquote",
                        onPress: () => j(() => Ye("blockquote")),
                        children: /* @__PURE__ */ g(sn, { ...R })
                      }
                    )
                  ] })
                ] })
              },
              "format"
            ) : /* @__PURE__ */ g(
              nn,
              {
                direction: Et,
                reduced: _,
                onSize: qt,
                children: /* @__PURE__ */ _e(
                  "form",
                  {
                    className: T.linkRow,
                    onSubmit: (e) => {
                      e.preventDefault(), Mt();
                    },
                    children: [
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: T.tool,
                          "aria-label": "Back to formatting",
                          onClick: () => Ze(),
                          children: /* @__PURE__ */ g(zn, { ...R })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "input",
                        {
                          ref: Dt,
                          className: T.linkInput,
                          value: gt,
                          onChange: (e) => Ot(e.target.value),
                          onKeyDown: (e) => {
                            wt(e) || e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), Ze());
                          },
                          placeholder: "Paste or type a link",
                          "aria-label": "Link address",
                          ...On("url", { enter: "done" }),
                          autoComplete: "off",
                          spellCheck: !1
                        }
                      ),
                      X.link && /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          className: T.tool,
                          "aria-label": "Remove link",
                          onClick: () => Mt(!0),
                          children: /* @__PURE__ */ g(Wn, { ...R })
                        }
                      ),
                      /* @__PURE__ */ g(
                        "button",
                        {
                          type: "submit",
                          className: T.apply,
                          "aria-label": "Apply link",
                          "data-ready": !!gt.trim() || void 0,
                          children: /* @__PURE__ */ g(Vn, { size: 16, strokeWidth: 2, "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              },
              "link"
            ) })
          },
          "toolbar"
        ) }),
        /* @__PURE__ */ g(St, { children: ge && D && /* @__PURE__ */ g(
          it.div,
          {
            ref: jt,
            className: T.slash,
            "data-above": D.above || void 0,
            style: {
              left: D.x,
              top: D.y,
              height: rt,
              maxHeight: Nt,
              transformOrigin: D.above ? "16px 100%" : "16px 0"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: D.above ? 4 : -4 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: _ ? { opacity: 0 } : {
              opacity: 0,
              scale: 0.97,
              transition: {
                duration: Oe.exit * 0.8,
                ease: ft
              }
            },
            transition: _ ? { duration: Oe.fast } : {
              ...Ve.snappy,
              opacity: { duration: Oe.fast, ease: dt }
            },
            onMouseDown: (e) => e.preventDefault(),
            children: /* @__PURE__ */ g("div", { ref: Ut, className: T.slashBody, children: /* @__PURE__ */ _e(
              "ul",
              {
                ref: Pt,
                id: `${$e}-slash`,
                role: "listbox",
                "aria-label": "Blocks",
                className: T.slashList,
                children: [
                  /* @__PURE__ */ g(
                    it.li,
                    {
                      "aria-hidden": "true",
                      className: T.slashHighlight,
                      style: { y: je, height: be }
                    }
                  ),
                  pe.map((e, o) => /* @__PURE__ */ _e(
                    "li",
                    {
                      id: Kt(o),
                      role: "option",
                      "aria-selected": o === he,
                      "data-index": o,
                      className: T.slashOption,
                      onPointerMove: () => {
                        pt.current = !1, o !== he && bt(o);
                      },
                      onClick: () => Ht(e),
                      children: [
                        /* @__PURE__ */ g("span", { className: T.slashIcon, children: e.icon }),
                        /* @__PURE__ */ g("span", { className: T.slashLabel, children: e.label }),
                        e.hint && /* @__PURE__ */ g("kbd", { className: T.slashHint, children: e.hint })
                      ]
                    },
                    e.type
                  ))
                ]
              }
            ) })
          },
          `${D.offset}-${D.y}`
        ) })
      ]
    }
  );
});
export {
  jr as RichTextEditor,
  jr as default,
  Ft as htmlToMarkdown,
  xt as markdownToHtml,
  Nr as normalizeUrl,
  Wt as sanitizeHtml
};
