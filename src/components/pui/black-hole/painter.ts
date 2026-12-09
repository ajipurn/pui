/**
 * Paints a DOM subtree into two canvases: the content without the targets, and the targets alone. It covers what
 * list rows are made of: background colours, uniform borders, border radii, opacity, overflow clips, single and
 * multi-line text (with ellipsis), images and inline SVG icons. Box shadows, gradients, pseudo elements and cross
 * origin images are skipped.
 */

export interface Painting {
  content: HTMLCanvasElement;
  targets: HTMLCanvasElement;
}

type Ctx = CanvasRenderingContext2D;

const transparent = (c: string) => c === "transparent" || /rgba\(.*,\s*0\)$/.test(c) || /\/\s*0\)$/.test(c);

function radii(cs: CSSStyleDeclaration, w: number, h: number): [number, number, number, number] {
  const r = (v: string) => {
    const n = parseFloat(v);
    return v.endsWith("%") ? (n / 100) * Math.min(w, h) : n || 0;
  };
  const cap = (n: number) => Math.min(n, w / 2, h / 2);
  return [cap(r(cs.borderTopLeftRadius)), cap(r(cs.borderTopRightRadius)), cap(r(cs.borderBottomRightRadius)), cap(r(cs.borderBottomLeftRadius))];
}

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: [number, number, number, number]) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Inline SVG as an image, with currentColor resolved to the element's colour. */
function svgImage(svg: SVGSVGElement, w: number, h: number) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.style.color = getComputedStyle(svg).color;
  return loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`);
}

function fitEllipsis(ctx: Ctx, text: string, width: number) {
  if (ctx.measureText(text).width <= width) return text;
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(`${text.slice(0, mid)}…`).width <= width) lo = mid;
    else hi = mid - 1;
  }
  return `${text.slice(0, lo).trimEnd()}…`;
}

function drawText(ctx: Ctx, node: Text, origin: DOMRect, cs: CSSStyleDeclaration, clip: DOMRect | null) {
  const text = node.textContent ?? "";
  if (!text.trim()) return;
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
  ctx.fillStyle = cs.color;
  ctx.textBaseline = "alphabetic";
  const m = ctx.measureText("Hg");
  const line = (r: DOMRect) => r.top - origin.top + (r.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  const range = document.createRange();
  range.selectNodeContents(node);
  const rects = [...range.getClientRects()].filter((r) => r.width > 0);
  if (rects.length <= 1) {
    const r = rects[0] ?? range.getBoundingClientRect();
    const ellipsis = clip && cs.textOverflow === "ellipsis" ? fitEllipsis(ctx, text.trim(), clip.right - r.left) : text.trim();
    const lead = text.length - text.trimStart().length;
    let x = r.left - origin.left;
    if (lead) {
      range.setStart(node, lead);
      x = range.getBoundingClientRect().left - origin.left;
    }
    ctx.fillText(ellipsis, x, line(r));
    return;
  }
  // Wrapped text: place each word at its own rect.
  const re = /\S+/g;
  for (let match = re.exec(text); match; match = re.exec(text)) {
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].length);
    const r = range.getClientRects()[0];
    if (r) ctx.fillText(match[0], r.left - origin.left, line(r));
  }
}

/**
 * Paints `root` at `scale` device pixels per CSS pixel. Elements inside `targets` go to the targets canvas, the
 * rest to the content canvas. Targets the caller has hidden are painted as if visible.
 */
export async function paint(root: HTMLElement, targets: Element[], scale: number): Promise<Painting> {
  const origin = root.getBoundingClientRect();
  const make = () => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(origin.width * scale));
    c.height = Math.max(1, Math.round(origin.height * scale));
    const ctx = c.getContext("2d")!;
    ctx.scale(scale, scale);
    return [c, ctx] as const;
  };
  const [content, contentCtx] = make();
  const [target, targetCtx] = make();
  const targetSet = new Set(targets);
  // Images load asynchronously, so the walk records draw operations in paint order and runs them once every
  // image has loaded.
  const images: { promise: Promise<HTMLImageElement | null>; img: HTMLImageElement | null }[] = [];
  const ops: (() => void)[] = [];

  const visit = (el: Element, inTarget: boolean, alpha: number, clip: DOMRect | null) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none") return;
    const isTarget = inTarget || targetSet.has(el);
    if (!isTarget && cs.visibility === "hidden") return;
    const ctx = isTarget ? targetCtx : contentCtx;
    const a = alpha * parseFloat(cs.opacity || "1");
    const rect = el.getBoundingClientRect();
    const x = rect.left - origin.left;
    const y = rect.top - origin.top;
    const r = radii(cs, rect.width, rect.height);
    const clipped = (area: DOMRect | null, fn: () => void) => () => {
      ctx.save();
      ctx.globalAlpha = a;
      if (area) {
        ctx.beginPath();
        ctx.rect(area.left - origin.left, area.top - origin.top, area.width, area.height);
        ctx.clip();
      }
      fn();
      ctx.restore();
    };
    const withClip = (fn: () => void) => clipped(clip, fn);

    if (!transparent(cs.backgroundColor))
      ops.push(
        withClip(() => {
          ctx.fillStyle = cs.backgroundColor;
          roundRect(ctx, x, y, rect.width, rect.height, r);
          ctx.fill();
        }),
      );
    const bw = parseFloat(cs.borderTopWidth);
    if (bw > 0 && cs.borderTopStyle !== "none" && !transparent(cs.borderTopColor))
      ops.push(
        withClip(() => {
          ctx.strokeStyle = cs.borderTopColor;
          ctx.lineWidth = bw;
          roundRect(ctx, x + bw / 2, y + bw / 2, rect.width - bw, rect.height - bw, r.map((v) => Math.max(0, v - bw / 2)) as [number, number, number, number]);
          ctx.stroke();
        }),
      );

    if (el instanceof HTMLImageElement || el instanceof SVGSVGElement) {
      const promise = el instanceof HTMLImageElement ? loadImage(el.currentSrc || el.src) : svgImage(el, rect.width, rect.height);
      const slot = { promise, img: null as HTMLImageElement | null };
      images.push(slot);
      ops.push(
        withClip(() => {
          const img = slot.img;
          if (!img) return;
          roundRect(ctx, x, y, rect.width, rect.height, r);
          ctx.clip();
          if (el instanceof HTMLImageElement && cs.objectFit === "cover") {
            const s = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
            const w = img.naturalWidth * s;
            const h = img.naturalHeight * s;
            ctx.drawImage(img, x + (rect.width - w) / 2, y + (rect.height - h) / 2, w, h);
          } else ctx.drawImage(img, x, y, rect.width, rect.height);
        }),
      );
      return;
    }

    const childClip = cs.overflow !== "visible" ? (clip ? intersect(clip, rect) : rect) : clip;
    for (const node of el.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) ops.push(clipped(childClip, () => drawText(ctx, node as Text, origin, cs, cs.overflow !== "visible" ? rect : null)));
      else if (node instanceof Element) visit(node, isTarget, a, childClip);
    }
  };

  for (const child of root.children) visit(child, false, 1, null);
  await Promise.all(images.map(async (slot) => (slot.img = await slot.promise)));
  for (const op of ops) op();
  return { content, targets: target };
}

function intersect(a: DOMRect, b: DOMRect) {
  const left = Math.max(a.left, b.left);
  const top = Math.max(a.top, b.top);
  return new DOMRect(left, top, Math.max(0, Math.min(a.right, b.right) - left), Math.max(0, Math.min(a.bottom, b.bottom) - top));
}
