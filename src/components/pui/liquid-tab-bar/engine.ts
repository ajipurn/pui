import { Spring, Ticker } from "../lib/spring";
import { DRAG_LEAD, DRAG_TRAIL, MORPH, SNAP, THROWN_TRAIL } from "./motion";

/** The bar's metrics in px as its CSS resolves them for the size and theme: pad around the row, gap between tabs,
 * tab height, and a closed tab's width. */
export interface LiquidGeometry {
  pad: number;
  gap: number;
  height: number;
  slot: number;
}

/** The lg bar at scale 1, used until the bar is measured (and where nothing lays out, as in a test DOM). */
export const DEFAULT_GEOMETRY: LiquidGeometry = { pad: 4, gap: 2, height: 40, slot: 44 };

/** How far the lens leans toward a hovered tab, in tabs. */
const LEAN = 0.14;
/** How far the pressed lens draws in on every side, as a share of the tab height (2px at 40). */
const PRESS = 0.05;
/** Past either end the lens gives way like a rubber band: at most RUBBER_MAX tabs, RUBBER_K stiff. */
const RUBBER_MAX = 0.45;
const RUBBER_K = 0.55;
/**
 * A release lands where the pointer's tab index would be PROJECT seconds later, from its velocity over the last
 * 100 ms up to the release; past FLICK px/s it moves at least one tab.
 */
const PROJECT = 0.14;
const FLICK = 100;
/** A press that travels this far is a drag, and the click that follows it is swallowed. */
const DRAG_SLOP = 4;

export type LabelMode = "active" | "always" | "none";

/** The parts of the bar the engine writes to on every frame. */
export interface LiquidParts {
  bar: HTMLElement;
  lens: HTMLElement;
  tabs: HTMLElement[];
  copies: HTMLElement[];
  labels: (HTMLElement | null)[];
  rowLabels: (HTMLElement | null)[];
}

export interface LiquidConfig {
  selected: number;
  mode: LabelMode;
  reduced: boolean;
  /** Each label's open width: the measured label plus its padding, 0 when it never opens. */
  openWidths: number[];
  geometry: LiquidGeometry;
}

interface Drag {
  pointer: number;
  from: number;
  offset: number;
  startX: number;
  moved: boolean;
  samples: { t: number; x: number }[];
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Position along `edges` at fractional index `s`, extended past either end along the end segment. */
function along(edges: number[], s: number) {
  const n = edges.length;
  if (n === 1) return edges[0];
  const i = Math.min(n - 2, Math.max(0, Math.floor(s)));
  return edges[i] + (s - i) * (edges[i + 1] - edges[i]);
}

/** Fractional index of `x` along `edges`, extended past either end along the end segment. */
function indexOf(edges: number[], x: number) {
  const n = edges.length;
  if (n === 1) return 0;
  let i = 0;
  while (i < n - 2 && x > edges[i + 1]) i++;
  return i + (x - edges[i]) / (edges[i + 1] - edges[i]);
}

function rubber(s: number, last: number) {
  const band = (over: number) => RUBBER_MAX * (1 - 1 / ((over * RUBBER_K) / RUBBER_MAX + 1));
  if (s < 0) return -band(-s);
  if (s > last) return last + band(s - last);
  return s;
}

/**
 * Owns every moving part of the bar. Each tab has an open spring (its label's share of the width); the lens is two
 * edge springs in tab-index space, so it always takes the shape of the tabs it spans; a lean spring stretches the
 * edge facing a hovered tab and a press spring draws the lens in while it is held. Every frame recomputes the
 * layout from those springs and writes widths, label fades and the lens clip-path straight to the DOM.
 */
/** Steps a spring one frame on angular frequency `omega`, which can change from frame to frame. */
function stepOn(spring: Spring, dt: number, omega: number) {
  spring.tune({ omega });
  spring.step(dt);
}

export class LiquidEngine {
  parts: LiquidParts | null = null;
  config: LiquidConfig = { selected: 0, mode: "active", reduced: false, openWidths: [], geometry: DEFAULT_GEOMETRY };
  onSelect: (index: number) => void = () => {};
  private open: Spring[] = [];
  private left = new Spring(0, { omega: MORPH });
  private right = new Spring(0, { omega: MORPH });
  private lean = new Spring(0, { omega: SNAP });
  private press = new Spring(0, { omega: SNAP, eps: 0.01 });
  private drag: Drag | null = null;
  /** After a release the trailing edge settles on a softer spring until the lens comes to rest. */
  private thrown = false;
  private swallowClick = false;
  private placed = false;
  private ticker = new Ticker((dt) => this.frame(dt));

  /** Applies new props: snaps on first placement and under reduced motion, springs otherwise. */
  update(config: LiquidConfig) {
    const prev = this.config;
    this.config = config;
    const n = config.openWidths.length;
    while (this.open.length < n) this.open.push(new Spring(0, { omega: MORPH }));
    this.open.length = n;
    const instant = !this.placed || config.reduced;
    this.open.forEach((o, i) => {
      o.target = this.openTarget(i);
      // Icons only drops every label at once; labels then reopen from closed.
      if (instant || config.mode === "none") o.snap();
    });
    if (!this.drag) {
      if (prev.selected !== config.selected && this.left.target !== config.selected) this.thrown = false;
      this.left.target = this.right.target = config.selected;
      if (instant) {
        this.left.snap();
        this.right.snap();
      }
    }
    if (prev.selected !== config.selected) this.lean.target = 0;
    if (config.reduced) this.lean.snap(0);
    this.placed = true;
    this.draw();
    this.ticker.kick();
  }

  stop() {
    this.ticker.stop();
  }

  private openTarget(i: number) {
    const { mode, selected } = this.config;
    return mode === "always" ? 1 : mode === "active" && i === selected ? 1 : 0;
  }

  private layout() {
    const { pad, gap, slot } = this.config.geometry;
    const widths = this.open.map((o, i) => slot + o.x * this.config.openWidths[i]);
    const lefts: number[] = [];
    let x = pad;
    for (const w of widths) {
      lefts.push(x);
      x += w + gap;
    }
    const rights = lefts.map((l, i) => l + widths[i]);
    const centers = lefts.map((l, i) => l + widths[i] / 2);
    return { widths, lefts, rights, centers, barWidth: x - gap + pad };
  }

  private frame(dt: number) {
    const drag = this.drag;
    if (drag) {
      // While dragged, the edge facing the pointer leads and the far edge trails.
      const t = this.left.target;
      stepOn(this.left, dt, t < this.left.x ? DRAG_LEAD : DRAG_TRAIL);
      stepOn(this.right, dt, t > this.right.x ? DRAG_LEAD : DRAG_TRAIL);
    } else if (this.thrown) {
      const t = this.left.target;
      stepOn(this.left, dt, t < this.left.x ? MORPH : THROWN_TRAIL);
      stepOn(this.right, dt, t > this.right.x ? MORPH : THROWN_TRAIL);
      if (this.left.resting && this.right.resting) this.thrown = false;
    } else {
      stepOn(this.left, dt, MORPH);
      stepOn(this.right, dt, MORPH);
    }
    this.lean.step(dt);
    // The press draws in on the snap spring and lets go on the morph spring.
    stepOn(this.press, dt, this.press.target > this.press.x ? SNAP : MORPH);
    for (const o of this.open) o.step(dt);
    this.draw();
    const springs = [this.left, this.right, this.lean, this.press, ...this.open];
    return !!drag || springs.some((s) => !s.resting);
  }

  private draw() {
    const p = this.parts;
    if (!p) return;
    const { widths, lefts, rights, barWidth } = this.layout();
    const reduced = this.config.reduced;
    p.bar.style.width = `${barWidth}px`;
    this.open.forEach((o, i) => {
      const w = `${widths[i]}px`;
      if (p.tabs[i]) p.tabs[i].style.width = w;
      if (p.copies[i]) p.copies[i].style.width = w;
      // A label fades in over the last tenth of its opening and drops out at once when it starts to close.
      const opacity = o.target === 0 ? 0 : clamp01((o.x - 0.9) / 0.1);
      const shift = reduced || o.x >= 1 ? "none" : `translateX(${(-4 * (1 - o.x)).toFixed(3)}px)`;
      for (const label of [p.labels[i], p.rowLabels[i]]) {
        if (!label) continue;
        label.style.opacity = String(opacity);
        label.style.transform = shift;
      }
    });
    const lean = this.lean.x;
    const l = along(lefts, this.left.x + Math.min(0, lean));
    const r = along(rights, this.right.x + Math.max(0, lean));
    const d = this.press.x;
    const { pad, height } = this.config.geometry;
    const f = (v: number) => `${Math.round(v * 100) / 100}px`;
    p.lens.style.clipPath = `inset(${f(pad + d)} ${f(barWidth - r + d)} ${f(pad + d)} ${f(l + d)} round ${f(height / 2 - d)})`;
  }

  private barX(clientX: number) {
    const bar = this.parts?.bar;
    return bar ? clientX - bar.getBoundingClientRect().left : 0;
  }

  /** Hover lean: mouse only, toward the hovered tab, never under reduced motion. */
  hover(clientX: number | null, pointerType: string) {
    if (this.drag || pointerType !== "mouse" || this.config.reduced) return;
    let target = 0;
    if (clientX !== null) {
      const { lefts, rights } = this.layout();
      const x = this.barX(clientX);
      const i = lefts.findIndex((l, k) => x >= l && x <= rights[k]);
      if (i >= 0 && i !== this.config.selected) target = i > this.config.selected ? LEAN : -LEAN;
    }
    if (target === this.lean.target) return;
    this.lean.target = target;
    this.ticker.kick();
  }

  /** Starts a drag when the press lands on the selected tab. Returns whether it did. */
  down(pointer: number, clientX: number) {
    if (this.drag) return false;
    const { lefts, rights, centers } = this.layout();
    const sel = this.config.selected;
    const x = this.barX(clientX);
    if (x < lefts[sel] || x > rights[sel]) return false;
    const s = (this.left.x + this.right.x) / 2;
    this.drag = { pointer, from: sel, offset: indexOf(centers, x) - s, startX: x, moved: false, samples: [{ t: performance.now(), x }] };
    this.lean.target = 0;
    if (!this.config.reduced) this.press.target = PRESS * this.config.geometry.height;
    this.ticker.kick();
    return true;
  }

  move(pointer: number, clientX: number) {
    const drag = this.drag;
    if (!drag || drag.pointer !== pointer) return;
    const x = this.barX(clientX);
    if (Math.abs(x - drag.startX) > DRAG_SLOP) drag.moved = true;
    const now = performance.now();
    drag.samples.push({ t: now, x });
    while (drag.samples.length > 2 && now - drag.samples[0].t > 100) drag.samples.shift();
    const { centers } = this.layout();
    const s = rubber(indexOf(centers, x) - drag.offset, centers.length - 1);
    this.left.target = this.right.target = s;
    if (this.config.reduced) {
      this.left.snap();
      this.right.snap();
    }
    this.ticker.kick();
  }

  /** Lands the lens where its momentum reaches; a quick flick always moves at least one tab. */
  up(pointer: number, clientX: number | null) {
    const drag = this.drag;
    if (!drag || drag.pointer !== pointer) return;
    this.drag = null;
    this.press.target = 0;
    this.swallowClick = drag.moved;
    const { centers } = this.layout();
    const last = centers.length - 1;
    const x = clientX === null ? drag.samples[drag.samples.length - 1].x : this.barX(clientX);
    const now = performance.now();
    const recent = [...drag.samples.filter((p) => now - p.t <= 100), { t: now, x }];
    const a = recent[0];
    const v = now - a.t > 0 ? ((x - a.x) / (now - a.t)) * 1000 : 0;
    const at = indexOf(centers, x);
    const i = Math.min(last - 1, Math.max(0, Math.floor(at)));
    const spacing = last > 0 ? centers[i + 1] - centers[i] : 1;
    let land = Math.round(at - drag.offset + (v / spacing) * PROJECT);
    if (land === drag.from && Math.abs(v) > FLICK) land += Math.sign(v);
    land = Math.min(last, Math.max(0, land));
    this.left.target = this.right.target = land;
    this.thrown = true;
    if (this.config.reduced) {
      this.left.snap();
      this.right.snap();
      this.press.snap(0);
    }
    if (land !== this.config.selected) this.onSelect(land);
    this.ticker.kick();
  }

  /** True once for the click that ends a drag, so it does not select the pressed tab. */
  takeSwallowedClick() {
    const swallow = this.swallowClick;
    this.swallowClick = false;
    return swallow;
  }

  get dragging() {
    return this.drag !== null;
  }
}
