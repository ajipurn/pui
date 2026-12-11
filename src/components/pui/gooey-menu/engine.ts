import { Spring, Ticker, type SpringConfig } from "../lib/spring";
import { CLOSE, OPEN, PRESS, REST, TURN } from "./motion";

export type Direction = "up" | "down" | "left" | "right";

/** Bubbles leave one after another 40 ms apart and return last-first 26 ms apart. */
const OPEN_STAGGER = 40;
const CLOSE_STAGGER = 26;
/** Closed bubbles shrink to this inside the trigger. */
const TUCKED = 0.7;
/** Hovered or focused bubbles swell, pressed ones dip; a pressed trigger dips less. */
const SWELL = 1.12;
const DIP = 0.9;
const TRIGGER_DIP = 0.92;

export interface GooeyParts {
  blobs: HTMLElement[];
  main: HTMLElement;
  items: HTMLElement[];
  icon: HTMLElement;
}

/** Sends a spring to `target` on `config`, keeping where it is and how fast it moves. */
function aim(spring: Spring, target: number, config: SpringConfig) {
  spring.target = target;
  spring.tune(config);
}

const AXIS: Record<Direction, [string, number]> = { up: ["Y", -1], down: ["Y", 1], left: ["X", -1], right: ["X", 1] };

/**
 * Owns the moving parts. Each bubble has a travel spring (0 at the trigger, 1 at its slot), a grow spring (tucked
 * size to full) and a swell spring (hover, focus, press); the trigger has a dip spring and its icon a turn spring.
 * Every frame writes transforms straight to the bubbles, the crisp icon layer and the trigger icon.
 */
export class GooeyEngine {
  parts: GooeyParts | null = null;
  offsets: number[] = [];
  direction: Direction = "up";
  private travel: Spring[] = [];
  private grow: Spring[] = [];
  private swell: Spring[] = [];
  private dip = new Spring(1, { ...REST, eps: 0.0005 });
  private turn = new Spring(0, { ...TURN, eps: 0.01 });
  private queue: { at: number; run: () => void }[] = [];
  /** Springs started part-way through the current frame, with the time they started. */
  private late = new Map<Spring, number>();
  private open = false;
  private placed = false;
  private ticker = new Ticker((dt, now) => this.frame(dt, now));

  /** Sizes the spring set to the items and lays them at rest, open or closed. */
  layout(offsets: number[], direction: Direction, open: boolean) {
    this.offsets = offsets;
    this.direction = direction;
    if (!this.placed) this.open = open;
    this.placed = true;
    while (this.travel.length < offsets.length) {
      this.travel.push(new Spring(open ? 1 : 0, { ...OPEN, eps: 0.0005 }));
      this.grow.push(new Spring(open ? 1 : TUCKED, { ...OPEN, eps: 0.0005 }));
      this.swell.push(new Spring(1, { ...PRESS, eps: 0.0005 }));
    }
    this.travel.length = this.grow.length = this.swell.length = offsets.length;
    this.draw();
  }

  stop() {
    this.ticker.stop();
  }

  /** Opens with a staggered bounce or closes last-first, critically damped; reduced motion holds bubbles in place. */
  setOpen(open: boolean, reduced: boolean) {
    if (open === this.open) return;
    this.open = open;
    this.queue = [];
    const n = this.travel.length;
    const now = performance.now();
    aim(this.turn, open ? 45 : 0, TURN);
    if (reduced) {
      this.turn.snap();
      this.travel.forEach((t, i) => {
        t.snap(1);
        this.grow[i].snap(1);
      });
      this.draw();
      return;
    }
    this.travel.forEach((t, i) => {
      const at = now + (open ? i * OPEN_STAGGER : (n - 1 - i) * CLOSE_STAGGER);
      this.queue.push({
        at,
        run: () => {
          aim(t, open ? 1 : 0, open ? OPEN : CLOSE);
          aim(this.grow[i], open ? 1 : TUCKED, open ? OPEN : CLOSE);
          this.late.set(t, at);
          this.late.set(this.grow[i], at);
        },
      });
    });
    this.flush(now);
    this.late.clear();
    this.ticker.kick();
  }

  /** Swell for hover or focus, dip for press; letting go settles with a slow bounce. */
  setSwell(i: number, state: "rest" | "swell" | "dip") {
    const s = this.swell[i];
    if (!s) return;
    aim(s, state === "swell" ? SWELL : state === "dip" ? DIP : 1, state === "rest" ? REST : PRESS);
    this.ticker.kick();
  }

  setTriggerDip(pressed: boolean) {
    aim(this.dip, pressed ? TRIGGER_DIP : 1, pressed ? PRESS : REST);
    this.ticker.kick();
  }

  private flush(now: number) {
    this.queue = this.queue.filter((q) => {
      if (q.at > now) return true;
      q.run();
      return false;
    });
  }

  private frame(dt: number, now: number) {
    this.flush(now);
    const springs = [this.dip, this.turn, ...this.travel, ...this.grow, ...this.swell];
    // A staggered spring that started inside this frame only moves for the part of the frame since its start.
    for (const s of springs) s.step(this.late.has(s) ? Math.min(dt, Math.max(0, (now - this.late.get(s)!) / 1000)) : dt);
    this.late.clear();
    this.draw();
    return this.queue.length > 0 || springs.some((s) => !s.resting);
  }

  private draw() {
    const p = this.parts;
    if (!p) return;
    const [axis, sign] = AXIS[this.direction];
    const scale = (v: number) => (Math.abs(v - 1) < 1e-4 ? "" : ` scale(${v.toFixed(4)})`);
    this.travel.forEach((t, i) => {
      const d = t.x * this.offsets[i] * sign;
      const move = Math.abs(d) < 1e-3 ? "" : `translate${axis}(${d.toFixed(2)}px)`;
      const grow = this.grow[i].x;
      if (p.blobs[i]) p.blobs[i].style.transform = `${move}${scale(grow * this.swell[i].x)}`.trim() || "none";
      if (p.items[i]) p.items[i].style.transform = `${move}${scale(grow)}`.trim() || "none";
    });
    const dip = this.dip.x;
    p.main.style.transform = scale(dip).trim() || "none";
    const turn = this.turn.x;
    p.icon.style.transform = `${Math.abs(turn) < 1e-3 ? "" : `rotate(${turn.toFixed(2)}deg)`}${scale(dip)}`.trim() || "none";
  }
}
