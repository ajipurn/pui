import "./rich-text-editor.css";
import "./pui-foundation.css";
import { jsxs as _e, jsx as g } from "react/jsx-runtime";
import { u as vn } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { c as _n } from "./chunks/edit-history-eSAt38Ga.js";
import { inputHints as On, isComposing as kt } from "@ui-sdk/core";
import { forwardRef as In, useId as Dn, useRef as x, useState as re, useEffect as le, useCallback as O, useLayoutEffect as Fe, useMemo as Hn, useImperativeHandle as $n } from "react";
import { u as Mn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as ye, useTransform as Bn, animate as Ee, AnimatePresence as St, motion as ct, useIsPresent as Pn } from "motion/react";
import { IconBold as qn, IconItalic as Un, IconStrikethrough as jn, IconCode as Kn, IconLink as Fn, IconH1 as rn, IconH2 as on, IconQuote as sn, IconArrowLeft as zn, IconUnlink as Wn, IconCheck as Vn, IconPilcrow as Xn, IconH3 as Qn, IconList as Gn, IconListNumbers as Jn, IconSourceCode as Yn, IconMinus as Zn } from "@tabler/icons-react";
import { m as Ce } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const er = "_root_1u171_2", tr = "_editor_1u171_12", nr = "_toolbar_1u171_100", rr = "_face_1u171_111", or = "_row_1u171_114", sr = "_linkRow_1u171_115", ar = "_blockTools_1u171_116", cr = "_divider_1u171_119", ir = "_tool_1u171_100", lr = "_apply_1u171_138", ur = "_linkInput_1u171_143", dr = "_slash_1u171_177", fr = "_slashBody_1u171_192", mr = "_slashList_1u171_193", pr = "_slashHighlight_1u171_194", hr = "_slashOption_1u171_195", gr = "_slashIcon_1u171_211", br = "_slashLabel_1u171_212", yr = "_slashHint_1u171_213", Er = "_srOnly_1u171_215", T = {
  root: er,
  editor: tr,
  toolbar: nr,
  face: rr,
  row: or,
  linkRow: sr,
  blockTools: ar,
  divider: cr,
  tool: ir,
  apply: lr,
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
}, Z = /\u200b/g, an = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), cn = (n) => /^(https?:|mailto:|tel:|\/|#)/i.test(n.trim());
function Nr(n) {
  const t = n.trim();
  return t ? /^[a-z][a-z\d+.-]*:/i.test(t) || t.startsWith("/") || t.startsWith("#") ? t : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? `mailto:${t}` : `https://${t}` : "";
}
function it(n) {
  const t = [];
  let r = an(n).replace(
    /`([^`]+)`/g,
    (i, c) => `\0${t.push(c) - 1}\0`
  );
  return r = r.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (i, c, d) => cn(d) ? `<a href="${d}">${c}</a>` : c
  ), r = r.replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "<strong>$2</strong>"), r = r.replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>"), r = r.replace(/(^|[^\w*])\*(?=\S)([^*]*?\S)\*(?!\*)/g, "$1<em>$2</em>"), r = r.replace(/(^|[^\w_])_(?=\S)([^_]*?\S)_(?![\w_])/g, "$1<em>$2</em>"), r.replace(
    /\u0000(\d+)\u0000/g,
    (i, c) => `<code>${t[Number(c)]}</code>`
  );
}
function Cr(n) {
  const t = n.map((c) => {
    const d = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(c);
    return {
      indent: d[1].replace(/\t/g, "  ").length,
      tag: /\d/.test(d[2]) ? "ol" : "ul",
      text: d[3]
    };
  });
  let r = "";
  const i = [];
  for (const c of t) {
    for (; i.length > 1 && c.indent < i[i.length - 1].indent; )
      r += `</li></${i.pop().tag}>`;
    const d = i[i.length - 1];
    !d || c.indent > d.indent ? (r += `<${c.tag}><li>`, i.push({ indent: c.indent, tag: c.tag })) : d.tag !== c.tag ? (r += `</li></${d.tag}><${c.tag}><li>`, d.tag = c.tag) : r += "</li><li>", r += it(c.text);
  }
  for (; i.length; ) r += `</li></${i.pop().tag}>`;
  return r;
}
function xt(n) {
  const t = n.replace(/\r\n?/g, `
`).split(`
`), r = [], i = [], c = () => {
    i.length && (r.push(`<p>${it(i.join(" "))}</p>`), i.length = 0);
  }, d = (a) => /^\s*([-*+]|\d+[.)])\s+/.test(a);
  for (let a = 0; a < t.length; ) {
    const h = t[a];
    if (/^\s*```/.test(h)) {
      c();
      const S = [];
      for (a++; a < t.length && !/^\s*```/.test(t[a]); )
        S.push(t[a++]);
      a++, r.push(`<pre>${an(S.join(`
`)) || "<br>"}</pre>`);
      continue;
    }
    if (!h.trim()) {
      c(), a++;
      continue;
    }
    const E = /^(#{1,6})\s+(.*)$/.exec(h);
    if (E) {
      c();
      const S = Math.min(3, E[1].length);
      r.push(`<h${S}>${it(E[2])}</h${S}>`), a++;
      continue;
    }
    if (/^ {0,3}([-*_])( *\1){2,} *$/.test(h)) {
      c(), r.push("<hr>"), a++;
      continue;
    }
    if (/^\s*>/.test(h)) {
      c();
      const S = [];
      for (; a < t.length && /^\s*>/.test(t[a]); )
        S.push(t[a++].replace(/^\s*>\s?/, ""));
      r.push(
        `<blockquote>${S.map(it).join("<br>")}</blockquote>`
      );
      continue;
    }
    if (d(h)) {
      c();
      const S = [];
      for (; a < t.length && d(t[a]); )
        S.push(t[a++]);
      r.push(Cr(S));
      continue;
    }
    i.push(h.trim()), a++;
  }
  return c(), r.join("") || "<p><br></p>";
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
    const i = r;
    switch (i.nodeName) {
      case "BR":
        t += `
`;
        break;
      case "STRONG":
      case "B":
        t += Tt(z(i), "**");
        break;
      case "EM":
      case "I":
        t += Tt(z(i), "_");
        break;
      case "S":
      case "STRIKE":
      case "DEL":
        t += Tt(z(i), "~~");
        break;
      case "CODE":
        t += `\`${(i.textContent ?? "").replace(Z, "")}\``;
        break;
      case "A":
        t += `[${z(i)}](${i.getAttribute("href") ?? ""})`;
        break;
      case "UL":
      case "OL":
        break;
      default:
        t += z(i);
    }
  }), t;
}
function ln(n, t) {
  let r = 1;
  return Array.from(n.children).filter((i) => i.nodeName === "LI").map((i) => {
    const c = n.nodeName === "OL" ? `${r++}. ` : "- ", d = Array.from(i.children).filter((a) => a.nodeName === "UL" || a.nodeName === "OL").map(
      (a) => ln(a, t + " ".repeat(c.length))
    );
    return [
      `${t}${c}${z(i).trim()}`,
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
      return ln(t, "");
    case "BLOCKQUOTE":
      return (Array.from(t.children).some(
        (c) => Ie.has(c.nodeName)
      ) ? Array.from(t.childNodes).map(un).filter(Boolean).join(`

`) : z(t).trim()).split(`
`).map((c) => c ? `> ${c}` : ">").join(`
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
  t.forEach((i) => {
    r.parentNode.insertBefore(i, r.nextSibling), r = i;
  });
}, fn = (n, ...t) => t.forEach((r) => n.parentNode.insertBefore(r, n)), P = (n, ...t) => {
  fn(n, ...t), n.parentNode.removeChild(n);
}, zt = (n, ...t) => t.forEach((r) => n.appendChild(r)), wr = {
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
}, kr = {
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
]), Ie = /* @__PURE__ */ new Set([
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
  const t = new DOMParser().parseFromString(n, "text/html").body, r = document.createElement("div"), i = (a, h) => {
    a.childNodes.forEach((E) => {
      if (E.nodeType === Node.TEXT_NODE) {
        h.appendChild(document.createTextNode(E.data));
        return;
      }
      if (E.nodeType !== Node.ELEMENT_NODE) return;
      const S = E;
      if (Sr.has(S.nodeName)) return;
      const we = S.getAttribute("style") ?? "";
      let V = wr[S.nodeName] ?? kr[S.nodeName];
      if (S.nodeName === "B" && /font-weight:\s*(normal|[1-4]00)/.test(we) && (V = ""), S.nodeName === "SPAN" && (V = /font-weight:\s*(bold|[6-9]00)/.test(we) ? "strong" : /font-style:\s*italic/.test(we) ? "em" : /line-through/.test(we) ? "s" : ""), !V) {
        i(S, h);
        return;
      }
      const ke = document.createElement(V);
      if (V === "a") {
        const Xe = S.getAttribute("href") ?? "";
        if (!cn(Xe)) {
          i(S, h);
          return;
        }
        ke.setAttribute("href", Xe);
      }
      V === "pre" ? ke.textContent = S.textContent ?? "" : V !== "br" && V !== "hr" && i(S, ke), h.appendChild(ke);
    });
  };
  i(t, r);
  const c = document.createElement("div");
  let d = null;
  return Array.from(r.childNodes).forEach((a) => {
    if (a.nodeType === Node.ELEMENT_NODE && Ie.has(a.nodeName)) {
      d = null, c.appendChild(a);
      return;
    }
    a.nodeType === Node.TEXT_NODE && !a.data.trim() && !d || (d || (d = document.createElement("p"), c.appendChild(d)), d.appendChild(a));
  }), c.querySelectorAll("li > p").forEach(
    (a) => P(a, ...Array.from(a.childNodes))
  ), [
    c,
    ...Array.from(c.querySelectorAll("ul, ol, blockquote, li"))
  ].forEach(
    (a) => Array.from(a.childNodes).forEach((h) => {
      oe(h) && !h.data.trim() && (a === c || a.nodeName === "UL" || a.nodeName === "OL" || h.previousSibling && Ie.has(h.previousSibling.nodeName) || h.nextSibling && Ie.has(h.nextSibling.nodeName)) && h.remove();
    })
  ), c.innerHTML;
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
  let i = 0, c = -1;
  const d = (a) => {
    if (c >= 0) return;
    if (oe(a)) {
      a === t ? c = i + r : i += a.data.length;
      return;
    }
    if (!W(a)) return;
    a !== n && ut.has(a.nodeName) && (i += 1), (a.nodeName === "BR" || a.nodeName === "HR") && (i += 1);
    const h = a.childNodes;
    for (let E = 0; E < h.length; E++) {
      if (a === t && E === r) {
        c = i;
        return;
      }
      if (d(h[E]), c >= 0) return;
    }
    a === t && (c = i);
  };
  return d(n), c < 0 ? i : c;
}
function Xt(n, t) {
  let r = 0, i = null;
  const c = (a) => {
    if (!i) {
      if (oe(a)) {
        if (t <= r + a.data.length) {
          i = [a, Math.max(0, t - r)];
          return;
        }
        r += a.data.length;
        return;
      }
      if (W(a)) {
        if (a !== n && ut.has(a.nodeName) && (r += 1), a.nodeName === "BR" || a.nodeName === "HR") {
          if (r === t && a.parentNode) {
            i = [
              a.parentNode,
              Array.prototype.indexOf.call(a.parentNode.childNodes, a)
            ];
            return;
          }
          r += 1;
          return;
        }
        a.childNodes.forEach(c), !i && r === t && a !== n && ut.has(a.nodeName) && (i = [a, a.childNodes.length]);
      }
    }
  };
  if (c(n), i) return i;
  const d = n.lastChild;
  return d && W(d) && d.nodeName !== "HR" ? [d, d.childNodes.length] : [n, n.childNodes.length];
}
function lt(n) {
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
  const i = document.createRange();
  if (!t)
    i.selectNodeContents(n.lastElementChild ?? n), i.collapse(!1);
  else {
    const [c, d] = Xt(n, t.start), [a, h] = t.end === t.start ? [c, d] : Xt(n, t.end);
    i.setStart(c, d), i.setEnd(a, h);
  }
  r.removeAllRanges(), r.addRange(i);
}
function Qt(n) {
  let t = 0, r = window.innerHeight;
  for (let i = n.parentElement; i; i = i.parentElement) {
    const c = getComputedStyle(i);
    if (c.overflowY !== "visible" || c.overflowX !== "visible") {
      const d = i.getBoundingClientRect();
      t = Math.max(t, d.top), r = Math.min(r, d.bottom);
    }
  }
  return { top: t, bottom: r };
}
function de(n, t) {
  const r = window.getSelection();
  if (!r) return;
  const i = document.createRange();
  i.setStart(n, t), i.collapse(!0), r.removeAllRanges(), r.addRange(i);
}
function K(n) {
  const r = document.createTreeWalker(n, NodeFilter.SHOW_TEXT).nextNode();
  de(r || n, 0);
}
function M(n, t) {
  let r = t;
  for (; r && r !== n; ) {
    if (W(r) && ut.has(r.nodeName)) return r;
    r = r.parentNode;
  }
  return null;
}
const D = (n) => (n.textContent ?? "").replace(Z, "");
function Y(n) {
  n.nodeName !== "HR" && !D(n) && !n.querySelector("br, hr, ul, ol") && n.appendChild(document.createElement("br"));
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
function De(n, t) {
  for (; n.firstChild; ) t.appendChild(n.firstChild);
}
function Tr(n) {
  let t = "";
  const r = (i) => i.childNodes.forEach((c) => {
    oe(c) ? t += c.data.replace(Z, "") : c.nodeName === "BR" ? t += `
` : r(c);
  });
  return r(n), t.replace(/\n$/, "");
}
function Jt(n) {
  const t = [];
  return n.replace(/\n$/, "").split(`
`).forEach((r, i) => {
    i && t.push(document.createElement("br")), r && t.push(document.createTextNode(r));
  }), t;
}
function Rr(n) {
  const t = n.nextElementSibling;
  t && t.nodeName === n.nodeName && (De(t, n), t.remove());
  const r = n.previousElementSibling;
  return r && r.nodeName === n.nodeName ? (De(n, r), n.remove(), r) : n;
}
function We(n) {
  const t = n.parentElement, r = t.parentElement, i = [];
  for (let h = n.nextSibling; h; h = h.nextSibling)
    i.push(h);
  if (r?.nodeName === "LI") {
    if (i.length) {
      const h = document.createElement(t.nodeName.toLowerCase());
      i.forEach((E) => h.appendChild(E)), n.appendChild(h);
    }
    return F(r, n), t.children.length || t.remove(), n;
  }
  const c = document.createElement("p"), d = [];
  Array.from(n.childNodes).forEach((h) => {
    h.nodeName === "UL" || h.nodeName === "OL" ? d.push(h) : c.appendChild(h);
  }), Y(c);
  const a = i.length || d.length ? document.createElement(t.nodeName.toLowerCase()) : null;
  return a && (d.forEach(
    (h) => h.childNodes.length && Array.from(h.childNodes).forEach((E) => a.appendChild(E))
  ), i.forEach((h) => a.appendChild(h))), F(t, c), a && F(c, a), n.remove(), t.children.length || t.remove(), c;
}
function Ar(n) {
  const t = n.previousElementSibling;
  if (!t || t.nodeName !== "LI") return !1;
  const r = n.parentElement.nodeName;
  let i = t.lastElementChild;
  return (!i || i.nodeName !== "UL" && i.nodeName !== "OL") && (i = document.createElement(r.toLowerCase()), t.appendChild(i)), i.appendChild(n), !0;
}
function Ne(n, t) {
  if (n.nodeName === "LI") {
    const c = n.parentElement;
    if (t === "ul" || t === "ol") {
      if (c.nodeName.toLowerCase() === t) return We(n);
      const a = document.createElement(t);
      return De(c, a), P(c, a), n;
    }
    const d = We(n);
    return d.nodeName === "P" && t !== "p" ? Ne(d, t) : d;
  }
  if (t === "ul" || t === "ol") {
    const c = document.createElement("li");
    n.nodeName === "PRE" ? zt(c, ...Jt(n.textContent ?? "")) : De(n, c), Y(c);
    const d = document.createElement(t);
    return d.appendChild(c), P(n, d), Rr(d), c;
  }
  const r = n.nodeName.toLowerCase() === t ? "p" : t, i = document.createElement(r);
  return r === "pre" ? i.textContent = Tr(n) : n.nodeName === "PRE" ? zt(i, ...Jt(n.textContent ?? "")) : De(n, i), Y(i), P(n, i), i;
}
function Rt(n) {
  const t = n.nextElementSibling;
  if (t && t.nodeName === "P") return t;
  const r = document.createElement("p");
  return r.appendChild(document.createElement("br")), F(n, r), r;
}
function ot(n) {
  if (!(Array.from(n.childNodes).some(
    (a) => oe(a) && a.data.trim() || W(a) && !Ie.has(a.nodeName)
  ) || !n.firstChild || n.querySelector("span, font, [style], div, b, i, strike"))) return;
  const i = lt(n);
  n.querySelectorAll("[style]").forEach((a) => {
    const h = a.getAttribute("style") ?? "";
    a.nodeName === "SPAN" && /font-weight:\s*(bold|[6-9]00)/.test(h) ? P(
      a,
      Object.assign(document.createElement("strong"), {
        innerHTML: a.innerHTML
      })
    ) : a.removeAttribute("style");
  });
  const c = (a, h) => n.querySelectorAll(a).forEach((E) => {
    const S = document.createElement(h);
    De(E, S), P(E, S);
  });
  c("b", "strong"), c("i", "em"), c("strike", "s"), c(":scope > div", "p"), n.querySelectorAll("span, font, div").forEach(
    (a) => P(a, ...Array.from(a.childNodes))
  );
  let d = null;
  Array.from(n.childNodes).forEach((a) => {
    if (W(a) && Ie.has(a.nodeName)) {
      d = null;
      return;
    }
    if (oe(a) && !a.data.trim() && !d) {
      a.remove();
      return;
    }
    d || (d = document.createElement("p"), fn(a, d)), d.appendChild(a);
  }), n.firstChild || (n.innerHTML = "<p><br></p>"), (n.contains(document.activeElement) || document.activeElement === n) && ze(n, i);
}
function st(n) {
  const t = n.cloneNode(!0);
  t.querySelectorAll("*").forEach((c) => {
    Array.from(c.attributes).forEach((d) => {
      c.nodeName === "A" && d.name === "href" || c.removeAttribute(d.name);
    });
  });
  const r = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), i = [];
  for (let c = r.nextNode(); c; c = r.nextNode())
    c.data = c.data.replace(Z, ""), c.data || i.push(c);
  for (i.forEach((c) => c.remove()), t.querySelectorAll("p, h1, h2, h3, li, blockquote").forEach((c) => {
    const d = c.lastChild;
    d?.nodeName === "BR" && D(c) && d.remove();
  }), t.querySelectorAll("pre").forEach((c) => {
    c.textContent = (c.textContent ?? "").replace(/\n$/, "");
  }); t.lastElementChild && t.lastElementChild.nodeName !== "HR" && !D(t.lastElementChild) && t.children.length > 1; )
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
  children: i
}) {
  const c = x(null), d = Pn();
  return Fe(() => {
    const a = c.current;
    if (!a || !d) return;
    const h = () => r(a.offsetWidth, a.offsetHeight);
    if (h(), typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(h);
    return E.observe(a), () => E.disconnect();
  }, [r, d]), /* @__PURE__ */ g(
    ct.div,
    {
      ref: c,
      className: T.face,
      custom: n,
      variants: t ? _r : vr,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      inert: !d || void 0,
      children: i
    }
  );
}
function ue({
  label: n,
  pressed: t,
  shortcut: r,
  onPress: i,
  children: c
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
      onClick: i,
      children: c
    }
  );
}
const jr = In(function({
  value: t,
  defaultValue: r,
  defaultMarkdown: i,
  onChange: c,
  onHistoryChange: d,
  placeholder: a = "Start writing",
  blockHint: h = "Type / for blocks",
  readOnly: E = !1,
  autoFocus: S = !1,
  "aria-label": we = "Editor",
  className: V,
  style: ke
}, Xe) {
  const _ = Mn(), He = Dn(), $e = x(null), Lt = x(null), w = x(null), se = x(!1), Qe = x(!1), vt = x(""), pt = x(!1), _t = x(null), [B] = re(() => _n(
    { html: "", selection: null, kind: "command", at: 0 },
    { limit: 299, groupDelay: 1e3 }
  )), ht = x({ onChange: c, onHistoryChange: d });
  le(() => {
    ht.current = { onChange: c, onHistoryChange: d };
  }, [c, d]);
  const [pn, hn] = re(!0), [X, gn] = re({
    bold: !1,
    italic: !1,
    strike: !1,
    code: !1,
    link: null,
    block: "p"
  }), [H, Se] = re(null), [fe, Ge] = re("format"), [gt, Ot] = re(""), [I, ae] = re(null), [bn, bt] = re(0), [yn, Me] = re(""), me = x(fe), Be = x(I), xe = x(null), It = x(null), Pe = x(null);
  le(() => {
    me.current = fe;
  }, [fe]), le(() => {
    Be.current = I;
  }, [I]);
  const A = O(() => {
    const e = w.current;
    if (!e) return;
    const o = st(e), s = o.innerHTML, u = Yt(o), l = !u && !o.querySelector("hr");
    _t.current = s, hn(l), ht.current.onChange?.({
      html: s,
      markdown: Ft(o),
      text: u,
      empty: l
    });
  }, []), Te = O(() => {
    ht.current.onHistoryChange?.({
      canUndo: B.canUndo(),
      canRedo: B.canRedo()
    });
  }, [B]), $ = O(
    (e, o = !1) => {
      const s = w.current;
      if (!s) return;
      const u = {
        html: s.innerHTML.replace(/ data-hint=""/g, ""),
        selection: lt(s),
        kind: e,
        at: Date.now()
      }, l = B.current;
      if (l.html === u.html) {
        l.selection = u.selection;
        return;
      }
      o || u.at - l.at >= 1e3 ? B.seal() : e === "type" && l.kind === "type" && (u.at = l.at), B.record(u, e === "type" ? "type" : void 0), Te();
    },
    [B, Te]
  ), Je = O(
    (e) => {
      const o = w.current;
      o && (o.innerHTML = e.html, Pe.current = null, o.focus({ preventScroll: !0 }), ze(o, e.selection), A(), Te());
    },
    [A, Te]
  ), qe = O(() => {
    const e = B.undo();
    e && (ae(null), Je(e), Me("Undone"));
  }, [B, Je]), Re = O(() => {
    const e = B.redo();
    e && (ae(null), Je(e), Me("Redone"));
  }, [B, Je]), U = O(() => {
    const e = w.current, o = $e.current;
    if (!e || !o || se.current) return;
    const s = window.getSelection(), l = !!s?.rangeCount && e.contains(s.anchorNode) ? s.getRangeAt(0) : null, m = l ? M(e, l.startContainer) : null, f = l?.collapsed && m && !D(m) && m.nodeName !== "PRE" ? m : null;
    if (Pe.current !== f && (Pe.current?.removeAttribute("data-hint"), f?.setAttribute("data-hint", ""), Pe.current = f), !l) {
      me.current !== "link" && Se(null), ae(null);
      return;
    }
    const k = W(l.startContainer) ? l.startContainer : l.startContainer.parentElement, N = (J) => {
      const v = k?.closest(J);
      return !!v && e.contains(v);
    }, b = k?.closest("a"), p = m?.nodeName === "LI" ? m.parentElement?.nodeName.toLowerCase() ?? "ul" : null, C = {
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
      const J = l.collapsed && l.startContainer === y.node && l.startOffset > y.offset && y.node.data[y.offset] === "/", v = J ? y.node.data.slice(y.offset + 1, l.startOffset) : "";
      !J || v.length > 24 || /^\s/.test(v) || /\s\s/.test(v) ? ae(null) : v !== y.query && ae({ ...y, query: v });
    }
    const Q = !!k?.closest("pre");
    if (l.collapsed || Qe.current || Q || Be.current || E) {
      me.current !== "link" && Se(null);
      return;
    }
    const G = l.getClientRects(), te = G.length ? G[0] : l.getBoundingClientRect(), ne = l.getBoundingClientRect(), L = o.getBoundingClientRect(), q = te.top - Qt(o).top < 60;
    Se({
      x: ne.left + ne.width / 2 - L.left,
      y: q ? ne.bottom - L.top + 8 : te.top - L.top - 8,
      below: q
    });
  }, [E]), j = O(
    (e) => {
      const o = w.current;
      if (o) {
        se.current = !0;
        try {
          e(), ot(o);
        } finally {
          se.current = !1;
        }
        $("command"), A(), U();
      }
    },
    [A, $, U]
  ), ce = O((e) => {
    const o = w.current;
    o && (o.innerHTML = Wt(e) || "<p><br></p>", o.querySelectorAll("p, h1, h2, h3, li, blockquote, pre").forEach((s) => Y(s)), Pe.current = null);
  }, []), En = x({ value: t, defaultValue: r, defaultMarkdown: i, autoFocus: S });
  Fe(() => {
    const e = w.current;
    if (!e) return;
    const o = En.current;
    ce(
      o.value ?? o.defaultValue ?? (o.defaultMarkdown !== void 0 ? xt(o.defaultMarkdown) : "<p><br></p>")
    ), B.reset({ html: e.innerHTML, selection: null, kind: "command", at: 0 }), A(), Te(), o.autoFocus && (e.focus(), ze(e, null));
  }, [A, B, ce, Te]), le(() => {
    t === void 0 || t === _t.current || (ce(t), $("command"), A());
  }, [A, ce, $, t]);
  const Nn = O((e) => {
    const o = w.current, s = window.getSelection();
    if (!o || !e || !s?.rangeCount) return !1;
    const u = s.getRangeAt(0);
    if (!u.collapsed) return !1;
    const l = M(o, u.startContainer);
    if (!l || l.nodeName === "PRE") return !1;
    const m = Gt(l, u), f = l.nodeName === "P" || l.nodeName === "DIV";
    if (e === " " && f && l.parentElement === o) {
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
        y.setStart(l, 0), y.setEnd(u.startContainer, u.startOffset), y.deleteContents();
        const Q = Ne(l, C[1]);
        return K(Q), !0;
      }
    }
    if (e === "-" && f && l.parentElement === o && m === "---" && D(l) === "---") {
      const p = document.createElement("hr");
      return P(l, p), K(Rt(p)), !0;
    }
    if (e === "`" && f && l.parentElement === o && m === "```" && D(l) === "```") {
      l.textContent = "";
      const p = Ne(l, "pre");
      return K(p), !0;
    }
    const k = u.startContainer;
    if (!oe(k) || k.parentElement?.closest("code")) return !1;
    const N = k.data.slice(0, u.startOffset), b = [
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
      k.splitText(u.startOffset);
      const ne = k.splitText(te), L = document.createElement(C);
      L.textContent = G, P(ne, L);
      const q = document.createTextNode("​");
      return F(L, q), de(q, 1), !0;
    }
    return !1;
  }, []), Cn = O((e) => {
    const o = w.current, s = $e.current, u = window.getSelection();
    if (e !== "/" || !o || !s || !u?.rangeCount) return;
    const l = u.getRangeAt(0), m = l.startContainer;
    if (!l.collapsed || !oe(m) || m.parentElement?.closest("pre, code"))
      return;
    const f = l.startOffset - 1;
    if (m.data[f] !== "/" || f > 0 && !/[\s\u00a0\u200b]/.test(m.data[f - 1]))
      return;
    const k = document.createRange();
    k.setStart(m, f), k.setEnd(m, f + 1);
    const N = k.getBoundingClientRect(), b = s.getBoundingClientRect(), p = Qt(s), C = p.bottom - N.bottom < 330 && N.top - p.top > p.bottom - N.bottom, y = C ? N.top - p.top - 12 : p.bottom - N.bottom - 12;
    ae({
      node: m,
      offset: f,
      query: "",
      x: Math.max(0, Math.min(N.left - b.left - 8, b.width - 244)),
      y: C ? N.top - b.top - 6 : N.bottom - b.top + 6,
      above: C,
      max: Math.max(150, y)
    }), bt(0), Se(null);
  }, []), pe = Hn(() => {
    const e = I?.query.trim().toLowerCase() ?? "";
    return e ? Zt.filter(
      (o) => `${o.label} ${o.keywords}`.toLowerCase().split(/\s+/).some((s) => s.startsWith(e)) || o.label.toLowerCase().includes(e)
    ) : Zt;
  }, [I?.query]), he = Math.min(
    bn,
    Math.max(0, pe.length - 1)
  ), ge = !!I && pe.length > 0, Ye = O(
    (e, o) => {
      const s = w.current, u = window.getSelection();
      if (!s || !u?.rangeCount) return;
      const l = u.getRangeAt(0), m = lt(s), f = o ?? M(s, l.startContainer);
      if (!f) return;
      if (e === "hr") {
        const p = f.nodeName === "LI" ? f.closest("ul, ol") : f, C = document.createElement("hr");
        !D(f) && f.nodeName !== "LI" ? P(f, C) : F(p, C), K(Rt(C));
        return;
      }
      const k = l.collapsed ? [f] : Array.from(
        s.querySelectorAll(
          "p, h1, h2, h3, li, blockquote, pre"
        )
      ).filter(
        (p) => l.intersectsNode(p) && !p.querySelector("p, li")
      ), N = (p) => p.nodeName === "LI" ? p.parentElement.nodeName.toLowerCase() : p.nodeName.toLowerCase(), b = k.every((p) => N(p) === e);
      if (k.forEach((p) => {
        (b || N(p) !== e) && Ne(p, e);
      }), ze(s, m), e === "pre") {
        const p = M(s, window.getSelection()?.anchorNode ?? null);
        p && !p.nextElementSibling && Rt(p);
      }
    },
    []
  ), Dt = (e) => {
    const o = Be.current, s = w.current;
    if (!e || !o || !s) return;
    const u = window.getSelection(), l = u?.rangeCount && u.getRangeAt(0).startContainer === o.node ? u.getRangeAt(0).startOffset : o.offset + 1 + o.query.length;
    ae(null), j(() => {
      o.node.deleteData(o.offset, Math.max(1, l - o.offset));
      const m = M(s, o.node);
      de(o.node, o.offset), m && (Y(m), Ye(e.type, m));
    }), Me(`${e.label} added`);
  }, ie = (e) => j(() => {
    const o = w.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    const u = s.getRangeAt(0);
    if (e !== "code") {
      document.execCommand("styleWithCSS", !1, "false"), document.execCommand(e === "strike" ? "strikeThrough" : e);
      return;
    }
    const m = (W(u.startContainer) ? u.startContainer : u.startContainer.parentElement)?.closest("code");
    if (m && o.contains(m) && !m.closest("pre")) {
      const N = document.createTextNode(m.textContent ?? "");
      P(m, N);
      const b = document.createRange();
      b.selectNodeContents(N), s.removeAllRanges(), s.addRange(b);
      return;
    }
    if (u.collapsed || M(o, u.startContainer) !== M(o, u.endContainer))
      return;
    const f = document.createElement("code");
    f.textContent = u.toString(), u.deleteContents(), u.insertNode(f);
    const k = document.createRange();
    k.selectNodeContents(f), s.removeAllRanges(), s.addRange(k);
  }), Ht = () => {
    const e = w.current, o = window.getSelection();
    if (!e || !o?.rangeCount) return;
    let s = o.getRangeAt(0);
    const l = (W(s.startContainer) ? s.startContainer : s.startContainer.parentElement)?.closest("a");
    l && e.contains(l) && (s = document.createRange(), s.selectNodeContents(l), o.removeAllRanges(), o.addRange(s)), !s.collapsed && (xe.current = s.cloneRange(), Ot(l?.getAttribute("href") ?? ""), Ge("link"), me.current = "link", U(), requestAnimationFrame(
      () => It.current?.focus({ preventScroll: !0 })
    ));
  }, Ze = (e = !0) => {
    Ge("format"), me.current = "format";
    const o = w.current, s = xe.current;
    if (xe.current = null, e && o && s) {
      o.focus({ preventScroll: !0 });
      const u = window.getSelection();
      u?.removeAllRanges(), u?.addRange(s);
    }
    U();
  }, $t = (e = !1) => {
    const o = xe.current, s = w.current, u = Nr(gt);
    if (!o || !s) {
      Ze();
      return;
    }
    s.focus({ preventScroll: !0 });
    const l = window.getSelection();
    l.removeAllRanges(), l.addRange(o), j(() => {
      const f = (W(o.startContainer) ? o.startContainer : o.startContainer.parentElement)?.closest("a");
      if (e || !u) {
        f && s.contains(f) ? P(f, ...Array.from(f.childNodes)) : document.execCommand("unlink");
        return;
      }
      if (f && s.contains(f) && o.toString() === f.textContent) {
        f.setAttribute("href", u);
        return;
      }
      if (M(s, o.startContainer) !== M(s, o.endContainer)) {
        document.execCommand("createLink", !1, u);
        return;
      }
      const k = o.extractContents();
      k.querySelectorAll("a").forEach(
        (p) => P(p, ...Array.from(p.childNodes))
      );
      const N = document.createElement("a");
      N.setAttribute("href", u), N.appendChild(k), o.insertNode(N);
      const b = document.createRange();
      b.setStartAfter(N), b.collapse(!0), l.removeAllRanges(), l.addRange(b);
    }), xe.current = null, Ge("format"), me.current = "format", Se(null), Me(e || !u ? "Link removed" : "Link added");
  }, Mt = O((e) => {
    const o = w.current, s = window.getSelection();
    if (!s?.rangeCount) return;
    let u = s.getRangeAt(0);
    u.collapsed || (u.deleteContents(), u = s.getRangeAt(0));
    const l = M(o, u.startContainer);
    if (!l) return;
    if (l.nodeName === "PRE") {
      const p = l.textContent ?? "", C = Gt(l, u).length, y = p.slice(0, C), Q = p.slice(C);
      if (!Q.replace(/\n$/, "") && y.endsWith(`
`) && !e) {
        l.textContent = y.slice(0, -1) || "", Y(l);
        const G = document.createElement("p");
        G.appendChild(document.createElement("br")), F(l, G), K(G);
        return;
      }
      l.textContent = y + `
` + (Q || `
`), de(l.firstChild, C + 1);
      return;
    }
    if (e) {
      const p = document.createElement("br");
      u.insertNode(p), (!p.nextSibling || oe(p.nextSibling) && !p.nextSibling.data && !p.nextSibling.nextSibling) && F(p, document.createElement("br"));
      const C = document.createRange();
      C.setStartAfter(p), C.collapse(!0), s.removeAllRanges(), s.addRange(C);
      return;
    }
    if (l.nodeName === "LI" && !D(l) && !l.querySelector("ul, ol")) {
      K(We(l));
      return;
    }
    if (l.nodeName === "BLOCKQUOTE" && !D(l)) {
      K(Ne(l, "p"));
      return;
    }
    const m = document.createRange();
    m.setStart(u.startContainer, u.startOffset), m.setEnd(l, l.childNodes.length);
    const f = !m.toString().replace(Z, "") && !m.cloneContents().querySelector("ul, ol"), k = /^H[1-3]$/.test(l.nodeName), N = m.extractContents(), b = document.createElement(
      k && f ? "p" : l.nodeName.toLowerCase()
    );
    k && f || b.appendChild(N), k && f && b.appendChild(document.createElement("br")), F(l, b), l.querySelectorAll(":scope > br:last-child").forEach((p) => {
      D(l) && p.remove();
    }), Y(l), Y(b), D(b) || b.querySelectorAll("strong, em, s, code, a").forEach((p) => {
      D(p) || p.remove();
    }), Y(b), K(b);
  }, []), Bt = O(() => {
    const e = w.current, o = window.getSelection();
    if (!o?.rangeCount) return !1;
    const s = o.getRangeAt(0), u = M(e, s.startContainer);
    if (!u || !xr(u, s)) return !1;
    if (/^(H[1-3]|BLOCKQUOTE|PRE)$/.test(u.nodeName))
      return K(Ne(u, "p")), !0;
    if (u.nodeName === "LI")
      return K(We(u)), !0;
    const l = u.previousElementSibling;
    if (l?.nodeName === "HR")
      return l.remove(), !0;
    if (!l && !D(u) && u.nextElementSibling) {
      const m = u.nextElementSibling;
      return u.remove(), K(m), !0;
    }
    return !1;
  }, []);
  le(() => {
    const e = w.current;
    if (!e) return;
    const o = (s) => {
      if (!E)
        switch (s.inputType) {
          case "historyUndo":
            s.preventDefault(), qe();
            return;
          case "historyRedo":
            s.preventDefault(), Re();
            return;
          case "insertParagraph":
          case "insertLineBreak":
            if (s.preventDefault(), Be.current) return;
            j(() => Mt(s.inputType === "insertLineBreak"));
            return;
          case "deleteContentBackward": {
            const u = window.getSelection();
            if (!u?.rangeCount || !u.getRangeAt(0).collapsed)
              return;
            se.current = !0;
            let l = !1;
            try {
              l = Bt();
            } finally {
              se.current = !1;
            }
            l && (s.preventDefault(), ot(e), $("command"), A(), U());
            return;
          }
          case "insertText": {
            const u = window.getSelection();
            if (!u?.rangeCount || M(e, u.anchorNode) || e.querySelector("p, h1, h2, h3, li, pre, blockquote"))
              return;
            s.preventDefault();
            const l = document.createElement("p"), m = document.createTextNode(s.data ?? "");
            l.appendChild(m), e.replaceChildren(l), de(m, m.length), $("type"), A(), U();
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
    Mt,
    E,
    $,
    Re,
    j,
    U,
    qe
  ]);
  const wn = (e) => {
    if (se.current) return;
    const o = w.current, s = e.nativeEvent;
    if (kt(s)) return;
    se.current = !0;
    let u = !1;
    try {
      ot(o), s.inputType === "insertText" && (u = Nn(s.data));
    } finally {
      se.current = !1;
    }
    u ? (ot(o), $("command"), Me("Formatted")) : $(
      "type",
      s.data === " " || s.inputType !== vt.current
    ), vt.current = s.inputType, A(), !u && s.inputType === "insertText" && Cn(s.data), U();
  }, kn = () => $e.current?.querySelector(`[data-toolbar="${He}"] button`)?.focus(), Sn = (e) => {
    if (kt(e) || E) return;
    const o = e.metaKey || e.ctrlKey, s = e.key.toLowerCase();
    if (ge) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(), pt.current = !0, bt(
          (he + (e.key === "ArrowDown" ? 1 : -1) + pe.length) % pe.length
        );
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault(), Dt(pe[he]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), ae(null);
        return;
      }
    }
    if (o && s === "z") {
      e.preventDefault(), e.shiftKey ? Re() : qe();
      return;
    }
    if (o && s === "y") {
      e.preventDefault(), Re();
      return;
    }
    if (o && !e.shiftKey && s === "b") {
      e.preventDefault(), ie("bold");
      return;
    }
    if (o && !e.shiftKey && s === "i") {
      e.preventDefault(), ie("italic");
      return;
    }
    if (o && e.shiftKey && s === "x") {
      e.preventDefault(), ie("strike");
      return;
    }
    if (o && s === "e") {
      e.preventDefault(), ie("code");
      return;
    }
    if (o && s === "k") {
      e.preventDefault(), Ht();
      return;
    }
    if (o && s === "u") {
      e.preventDefault();
      return;
    }
    if (e.altKey && e.key === "F10" && H) {
      e.preventDefault(), kn();
      return;
    }
    if (e.key === "Tab") {
      const u = w.current, l = window.getSelection(), m = l?.rangeCount ? M(u, l.anchorNode) : null;
      m?.nodeName === "LI" ? (e.preventDefault(), j(() => {
        const f = lt(u);
        e.shiftKey ? We(m) : Ar(m), ze(u, f);
      })) : m?.nodeName === "PRE" && !e.shiftKey && (e.preventDefault(), j(() => {
        const f = l.getRangeAt(0);
        f.deleteContents();
        const k = document.createTextNode("  ");
        f.insertNode(k), de(k, 2), m.normalize();
      }));
    }
  }, xn = (e) => {
    if (E) return;
    e.preventDefault();
    const o = w.current, s = e.clipboardData.getData("text/html"), u = e.clipboardData.getData("text/plain");
    j(() => {
      const l = window.getSelection();
      if (!l?.rangeCount) return;
      const m = l.getRangeAt(0);
      m.deleteContents();
      const f = M(o, m.startContainer), k = /(^|\n)\s*(#{1,3}\s|[-*+]\s|\d+[.)]\s|>|```)|\*\*|`[^`]+`|\[[^\]]+\]\(/.test(
        u
      ), N = s ? Wt(s) : k || u.includes(`

`) ? xt(u) : "", b = N ? dn(N) : null, p = b && b.children.length === 1 && b.firstElementChild.nodeName === "P";
      if (!b || !f || f.nodeName === "PRE" || f.nodeName === "LI" && !p) {
        const L = f?.nodeName === "PRE" ? u : u.replace(/\s*\n\s*/g, " "), q = document.createTextNode(L);
        m.insertNode(q), de(q, q.length);
        return;
      }
      if (p) {
        const L = Array.from(b.firstElementChild.childNodes), q = L[L.length - 1], J = document.createDocumentFragment();
        if (L.forEach((v) => J.appendChild(v)), m.insertNode(J), q) {
          const v = document.createRange();
          v.setStartAfter(q), v.collapse(!0), l.removeAllRanges(), l.addRange(v);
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
      }), (D(y) || y.querySelector("br")) && (F(te, y), Y(y)), !D(f) && f.nodeName === "P" && f.remove();
      const ne = document.createRange();
      ne.selectNodeContents(te), ne.collapse(!1), l.removeAllRanges(), l.addRange(ne);
    });
  };
  le(() => {
    let e = 0;
    const o = () => {
      cancelAnimationFrame(e), e = requestAnimationFrame(U);
    }, s = () => {
      Qe.current && (Qe.current = !1, o());
    };
    return document.addEventListener("selectionchange", o), document.addEventListener("pointerup", s), () => {
      cancelAnimationFrame(e), document.removeEventListener("selectionchange", o), document.removeEventListener("pointerup", s);
    };
  }, [U]), vn(fe === "link" && !!H && !E, Lt, (e) => {
    if (e) return Ze();
    xe.current = null, Ge("format"), me.current = "format", Se(null);
  }), $n(
    Xe,
    () => ({
      focus: () => w.current?.focus(),
      getHTML: () => w.current ? st(w.current).innerHTML : "",
      getMarkdown: () => w.current ? Ft(st(w.current)) : "",
      getText: () => w.current ? Yt(st(w.current)) : "",
      setHTML: (e) => {
        ce(e), $("command"), A();
      },
      setMarkdown: (e) => {
        ce(xt(e)), $("command"), A();
      },
      clear: () => {
        ce("<p><br></p>"), $("command"), A();
      },
      undo: qe,
      redo: Re,
      get element() {
        return w.current;
      }
    }),
    [A, ce, $, Re, qe]
  );
  const Ae = ye(0), Le = ye(0), ee = ye(0), ve = ye(0), et = x(!1), Tn = Bn(
    ee,
    (e) => e > 0 ? "visible" : "hidden"
  ), yt = x({ width: 0, height: 0 }), Pt = O(
    (e, o) => {
      if (yt.current = { width: e, height: o }, !et.current || _ || ee.get() === 0) {
        ee.jump(e), ve.jump(o);
        return;
      }
      Ee(ee, e, mt), Ee(ve, o, mt);
    },
    [_, ve, ee]
  ), Rn = !!H && !E, tt = x(0), nt = x(null), Ue = O(() => {
    const e = nt.current;
    if (!e) return;
    const { width: o, height: s } = yt.current;
    Ae.get() !== e.x && Ae.jump(e.x), Le.get() !== e.y && Le.jump(e.y), o && ee.get() !== o && (ee.jump(o), ve.jump(s));
  }, [ve, ee, Ae, Le]);
  Fe(() => {
    if (!H) {
      et.current = !1, nt.current = null, cancelAnimationFrame(tt.current);
      return;
    }
    const e = $e.current, o = (yt.current.width || 280) / 2, s = e ? Math.max(o + 4, Math.min(H.x, e.offsetWidth - o - 4)) : H.x;
    if (!et.current || _) {
      nt.current = { x: s, y: H.y }, Ue(), cancelAnimationFrame(tt.current), tt.current = requestAnimationFrame(() => {
        Ue(), et.current = !0, nt.current = null;
      });
      return;
    }
    Ee(Ae, s, at), Ee(Le, H.y, at);
  }, [H, Ue, _, Ae, Le]), le(() => {
    H && Ue();
  }, [H, Ue]), le(() => () => cancelAnimationFrame(tt.current), []);
  const Et = fe === "link" ? 1 : -1, qt = x(null), je = ye(0), be = ye(0), rt = ye("auto"), Ut = x(null), jt = x(null), Nt = I?.max ?? 320, Ct = x(!1), wt = x(!1);
  Fe(() => {
    const e = qt.current?.querySelector(
      `[data-index="${he}"]`
    );
    if (!e) return;
    if (_ || !wt.current || be.get() === 0) {
      je.jump(e.offsetTop), be.jump(e.offsetHeight), wt.current = !0;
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
      Ct.current = !1, wt.current = !1;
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
    e.key === "ArrowRight" || e.key === "ArrowLeft" ? (e.preventDefault(), o[(s + (e.key === "ArrowRight" ? 1 : -1) + o.length) % o.length]?.focus()) : e.key === "Escape" && (e.preventDefault(), w.current?.focus(), U());
  }, Kt = (e) => `${He}-slash-${e}`, Ln = {
    "--placeholder": JSON.stringify(a),
    "--hint": JSON.stringify(h)
  };
  return /* @__PURE__ */ _e(
    "div",
    {
      ref: $e,
      className: [T.root, V].filter(Boolean).join(" "),
      style: ke,
      children: [
        /* @__PURE__ */ g(
          "div",
          {
            ref: w,
            className: T.editor,
            style: Ln,
            contentEditable: !E,
            suppressContentEditableWarning: !0,
            role: "textbox",
            "aria-multiline": "true",
            "aria-label": we,
            "aria-readonly": E || void 0,
            "aria-controls": ge ? `${He}-slash` : void 0,
            "aria-activedescendant": ge ? Kt(he) : void 0,
            "data-empty": pn || void 0,
            spellCheck: !0,
            onInput: wn,
            onKeyDown: Sn,
            onPaste: xn,
            onDrop: (e) => e.preventDefault(),
            onPointerDown: () => {
              Qe.current = !0;
            },
            onCompositionEnd: () => {
              $("type", !0), A();
            }
          }
        ),
        /* @__PURE__ */ g("span", { className: T.srOnly, "aria-live": "polite", children: yn }),
        /* @__PURE__ */ g(St, { children: Rn && /* @__PURE__ */ g(
          ct.div,
          {
            ref: Lt,
            "data-toolbar": He,
            role: "toolbar",
            "aria-label": "Formatting",
            className: T.toolbar,
            "data-below": H.below || void 0,
            style: {
              left: Ae,
              top: Le,
              width: ee,
              height: ve,
              visibility: Tn,
              transformOrigin: H.below ? "50% 0" : "50% 100%"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: H.below ? -4 : 4 },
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
                onSize: Pt,
                children: /* @__PURE__ */ _e("div", { className: T.row, children: [
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Bold",
                      pressed: X.bold,
                      shortcut: "⌘B",
                      onPress: () => ie("bold"),
                      children: /* @__PURE__ */ g(qn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Italic",
                      pressed: X.italic,
                      shortcut: "⌘I",
                      onPress: () => ie("italic"),
                      children: /* @__PURE__ */ g(Un, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Strikethrough",
                      pressed: X.strike,
                      shortcut: "⌘⇧X",
                      onPress: () => ie("strike"),
                      children: /* @__PURE__ */ g(jn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: "Inline code",
                      pressed: X.code,
                      shortcut: "⌘E",
                      onPress: () => ie("code"),
                      children: /* @__PURE__ */ g(Kn, { ...R })
                    }
                  ),
                  /* @__PURE__ */ g(
                    ue,
                    {
                      label: X.link ? "Edit link" : "Link",
                      pressed: !!X.link,
                      shortcut: "⌘K",
                      onPress: Ht,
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
                onSize: Pt,
                children: /* @__PURE__ */ _e(
                  "form",
                  {
                    className: T.linkRow,
                    onSubmit: (e) => {
                      e.preventDefault(), $t();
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
                          ref: It,
                          className: T.linkInput,
                          value: gt,
                          onChange: (e) => Ot(e.target.value),
                          onKeyDown: (e) => {
                            kt(e) || e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), Ze());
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
                          onClick: () => $t(!0),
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
        /* @__PURE__ */ g(St, { children: ge && I && /* @__PURE__ */ g(
          ct.div,
          {
            ref: jt,
            className: T.slash,
            "data-above": I.above || void 0,
            style: {
              left: I.x,
              top: I.y,
              height: rt,
              maxHeight: Nt,
              transformOrigin: I.above ? "16px 100%" : "16px 0"
            },
            initial: _ ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: I.above ? 4 : -4 },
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
                ref: qt,
                id: `${He}-slash`,
                role: "listbox",
                "aria-label": "Blocks",
                className: T.slashList,
                children: [
                  /* @__PURE__ */ g(
                    ct.li,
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
                      onClick: () => Dt(e),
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
          `${I.offset}-${I.y}`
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
