/**
 * The confetti engine. Pieces leave from points on the button's pill outline, aimed away from a point near the
 * bottom of the pill's spine (so side pieces lean upward), then fall under gravity with air drag and a sideways
 * flutter. Every constant was fitted to per-frame traces of the original's canvas.
 */

type Shape = "ribbon" | "circle" | "triangle" | "square";

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
  flip: number;
  flipRate: number;
  phase: number;
  age: number;
  life: number;
  size: number;
  shape: Shape;
  color: string;
}

/** Canvas reach around the button, in CSS pixels. */
export const REACH = { side: 150, top: 190, bottom: 110 };
const MAX_PIECES = 180;
const GRAVITY = 900;
const DRAG = 2.08;
const FLUTTER = 186.75;
const FLUTTER_RATE = 7;
const GROW = 0.08;
const FADE = 0.35;
const SPREAD = 0.45;

const SHAPES: [Shape, number][] = [
  ["ribbon", 0.4],
  ["circle", 0.25],
  ["triangle", 0.2],
  ["square", 0.15],
];

const between = (a: number, b: number) => a + Math.random() * (b - a);

function pickShape(): Shape {
  let r = Math.random();
  for (const [shape, weight] of SHAPES) {
    if (r < weight) return shape;
    r -= weight;
  }
  return "square";
}

/** A point on the pill outline at arc length u, walking clockwise from the top-left end of the straight edge. */
function outlinePoint(u: number, w: number, h: number): [number, number] {
  const r = Math.min(h, w) / 2;
  const straight = Math.max(0, w - 2 * r);
  const arc = Math.PI * r;
  if (u < straight) return [r + u, 0];
  u -= straight;
  if (u < arc) {
    const a = -Math.PI / 2 + u / r;
    return [w - r + Math.cos(a) * r, h / 2 + Math.sin(a) * r];
  }
  u -= arc;
  if (u < straight) return [w - r - u, h];
  u -= straight;
  const a = Math.PI / 2 + u / r;
  return [r + Math.cos(a) * r, h / 2 + Math.sin(a) * r];
}

export class Confetti {
  private pieces: Piece[] = [];
  /** Frame time of the last step; null right after a burst into an empty sky. */
  private last: number | null = null;
  private spawnedAt = 0;

  get alive() {
    return this.pieces.length > 0;
  }

  burst(count: number, w: number, h: number, colors: string[], now: number) {
    const r = Math.min(h, w) / 2;
    const perimeter = 2 * Math.max(0, w - 2 * r) + 2 * Math.PI * r;
    for (let i = 0; i < count; i++) {
      const [x, y] = outlinePoint(Math.random() * perimeter, w, h);
      const ox = Math.min(w - r, Math.max(r, x));
      const angle = Math.atan2(y - h * 0.95, x - ox) + between(-SPREAD, SPREAD);
      const speed = between(255, 680);
      this.pieces.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: Math.random() * Math.PI * 2,
        spin: between(-6, 6),
        flip: Math.random() * Math.PI * 2,
        flipRate: between(6, 16),
        phase: Math.random() * Math.PI * 2,
        age: 0,
        life: between(1.1, 1.8),
        size: between(5, 9),
        shape: pickShape(),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    if (this.pieces.length > MAX_PIECES) this.pieces.splice(0, this.pieces.length - MAX_PIECES);
    this.spawnedAt = now;
  }

  /**
   * Advances every piece to the frame time and drops the ones whose life ran out. The first step after a burst
   * covers the wall time since the spawn, which can fall after the frame began.
   */
  step(frameTime: number) {
    const elapsed = this.last === null ? performance.now() - this.spawnedAt : frameTime - this.last;
    const dt = Math.min(0.05, Math.max(0, elapsed / 1000));
    this.last = frameTime;
    for (const p of this.pieces) {
      p.vx += (-DRAG * p.vx + FLUTTER * Math.sin(FLUTTER_RATE * p.age + p.phase)) * dt;
      p.vy += (GRAVITY - DRAG * p.vy) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
      p.flip += p.flipRate * dt;
      p.age += dt;
    }
    this.pieces = this.pieces.filter((p) => p.age < p.life);
    if (!this.pieces.length) this.last = null;
  }

  /** Draws in CSS pixels with the origin at the button's top-left corner. */
  draw(ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.translate(REACH.side, REACH.top);
    for (const p of this.pieces) {
      const grow = Math.min(1, p.age / GROW);
      const squash = p.shape === "circle" ? 1 : Math.max(0.12, Math.abs(Math.cos(p.flip)));
      const s = p.size;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (p.life - p.age) / FADE);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(grow, grow * squash);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.shape === "square") ctx.roundRect(-s / 2, -s / 2, s, s, 1.5);
      else if (p.shape === "ribbon") ctx.roundRect(-0.35 * s, -s, 0.7 * s, 2 * s, 0.3 * s);
      else if (p.shape === "circle") ctx.arc(0, 0, 0.43 * s, 0, Math.PI * 2);
      else {
        ctx.moveTo(0, -0.6 * s);
        ctx.lineTo(0.55 * s, 0.45 * s);
        ctx.lineTo(-0.55 * s, 0.45 * s);
        ctx.closePath();
      }
      ctx.fill();
      ctx.restore();
    }
  }
}
