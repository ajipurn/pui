import { pointAt, type Layout } from "./layout";
import type { TraceModel } from "./model";
import { sample, T, type Cues } from "./story";

/** DOM nodes the loop writes to; filled by callback refs as React renders the static structure. */
export interface Parts {
  live: HTMLElement | null;
  count: HTMLElement | null;
  head: SVGGElement | null;
  rows: (HTMLElement | null)[];
  groups: (SVGGElement | null)[];
  bars: (SVGRectElement | null)[];
  ons: (SVGRectElement | null)[];
  bads: (SVGRectElement | null)[];
  durs: (SVGTextElement | null)[];
  chips: (SVGGElement | null)[];
  edges: (SVGPathElement | null)[];
  draws: (SVGPathElement | null)[];
  packets: (SVGCircleElement | null)[];
  nodes: (SVGGElement | null)[];
  discs: (SVGGElement | null)[];
  badges: (SVGGElement | null)[];
}

export const emptyParts = (): Parts => ({
  live: null,
  count: null,
  head: null,
  rows: [],
  groups: [],
  bars: [],
  ons: [],
  bads: [],
  durs: [],
  chips: [],
  edges: [],
  draws: [],
  packets: [],
  nodes: [],
  discs: [],
  badges: [],
});

interface Scene {
  model: TraceModel;
  layout: Layout;
  cue: Cues;
}

/** Pace changes (speed, pause, hover) ease on a critically damped spring, ω = √40 rad/s. */
const K = 40;
const C = 2 * Math.sqrt(K);
const MAX_DT = 100;

const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const css3 = (v: number) => String(Math.round(v * 1000) / 1000);
const css2 = (v: number) => String(Math.round(v * 100) / 100);

/**
 * One rAF loop advances story time and writes SVG attributes, transforms, opacity and the header count straight
 * to the DOM, and only when a value changed. React renders the structure and never re-renders per frame.
 */
export class Engine {
  private t = 0;
  private rate = 1;
  private rateV = 0;
  private target = 1;
  private last = 0;
  private raf = 0;
  private scene: Scene | null = null;
  private written = new WeakMap<Element, Map<string, string>>();
  visible = false;
  reduced = false;

  private readonly parts: Parts;
  constructor(parts: Parts) {
    this.parts = parts;
  }

  setScene(scene: Scene | null) {
    this.scene = scene;
    this.paint();
    this.kick();
  }

  /** The pace the story eases to; `snap` jumps there, as on first mount. Mounted still, the story rests on the settled trace. */
  setTarget(target: number, snap = false) {
    this.target = target;
    if (snap) {
      this.rate = target;
      this.rateV = 0;
      if (target === 0) {
        this.t = T.still;
        this.paint();
      }
    }
    this.kick();
  }

  setReduced(reduced: boolean) {
    this.reduced = reduced;
    this.paint();
    this.kick();
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    this.kick();
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  kick() {
    if (this.raf || !this.shouldRun()) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private shouldRun() {
    const moving = this.target !== 0 || this.rate !== 0;
    return this.visible && !this.reduced && this.scene !== null && !document.hidden && moving;
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(Math.max(now - this.last, 0), MAX_DT);
    this.last = now;
    const h = dt / 1000;
    this.rateV += (-K * (this.rate - this.target) - C * this.rateV) * h;
    this.rate += this.rateV * h;
    if (Math.abs(this.rate - this.target) < 1e-4 && Math.abs(this.rateV) < 1e-3) {
      this.rate = this.target;
      this.rateV = 0;
    }
    this.t = (((this.t + this.rate * dt) % T.loop) + T.loop) % T.loop;
    this.paint();
    if (this.shouldRun()) this.raf = requestAnimationFrame(this.frame);
  };

  private set(el: Element | null, name: string, value: string) {
    if (!el) return;
    let seen = this.written.get(el);
    if (!seen) this.written.set(el, (seen = new Map()));
    if (seen.get(name) === value) return;
    seen.set(name, value);
    if (name === "#text") el.textContent = value;
    else if (name.startsWith("--") || name === "opacity" || name === "transform" || name === "pointer-events") {
      if (el instanceof HTMLElement) el.style.setProperty(name, value);
      else el.setAttribute(name, value);
    } else el.setAttribute(name, value);
  }

  paint() {
    const scene = this.scene;
    if (!scene) return;
    const { model, layout, cue } = scene;
    const p = this.parts;
    const f = sample(model, layout, cue, this.reduced ? T.still : this.t);

    this.set(p.live, "data-on", f.live ? "1" : "0");
    this.set(p.count, "#text", `${f.count} ms`);
    this.set(p.count, "opacity", css3(f.countO));
    this.set(p.head, "opacity", f3(f.headO));
    this.set(p.head, "transform", `translate(${f2(f.headX)} 0)`);

    f.rows.forEach((r, i) => {
      const row = p.rows[i];
      this.set(row, "data-live", r.live ? "1" : "0");
      this.set(row, "opacity", css3(r.o));
      this.set(row, "transform", `translate3d(${css2(r.tx)}px, 0px, 0px)`);
      this.set(row, "pointer-events", r.pointer ? "auto" : "none");
      this.set(p.groups[i], "opacity", f3(r.o));
      const w = f2(r.w);
      this.set(p.bars[i], "width", w);
      this.set(p.ons[i], "width", w);
      this.set(p.ons[i], "opacity", f3(r.on));
      this.set(p.bads[i], "width", w);
      this.set(p.bads[i], "opacity", f3(r.bad));
      this.set(p.durs[i], "opacity", f3(r.dur));
      const chip = layout.rows[i].chip;
      if (chip) {
        this.set(p.chips[i], "opacity", f3(r.chipO));
        this.set(p.chips[i], "transform", `translate(${f2(chip.cx)} ${f2(chip.cy)}) scale(${f3(r.chipS)})`);
      }
    });

    f.edges.forEach((e, j) => {
      const box = layout.edges[j];
      this.set(p.edges[j], "data-seen", e.seen ? "1" : "0");
      this.set(p.draws[j], "stroke-dasharray", `${e.q.toFixed(4)} 2`);
      this.set(p.draws[j], "opacity", f3(e.o));
      const moving = e.packetO > 0 && e.q < 1;
      const [x, y] = moving ? pointAt(box, e.q) : [box.x0, box.y0];
      this.set(p.packets[j], "opacity", moving ? f3(e.packetO) : "0");
      this.set(p.packets[j], "transform", `translate(${f2(x)} ${f2(y)})`);
    });

    f.nodes.forEach((n, k) => {
      const box = layout.nodes[k];
      this.set(p.nodes[k], "opacity", f3(n.o));
      this.set(p.discs[k], "opacity", f3(n.on));
      this.set(p.badges[k], "opacity", f3(n.badO));
      this.set(p.badges[k], "transform", `translate(${f2(box.cx + box.r * 0.72)} ${f2(box.cy - box.r * 0.72)}) scale(${f3(n.badS)})`);
    });
  }
}
