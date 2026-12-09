// Falling-sand simulation for SandText: a grid of grain cells, no DOM.
// Grains are "home" (packed into a letter), "pouring" (falling to a reserved letter cell), "flying"
// (thrown by the pointer) or "loose" (piling up under a falling-sand automaton).

export type GrainState = "home" | "pouring" | "flying" | "loose";

export interface Grain {
  state: GrainState;
  /** Position in cells; settled grains sit on whole cells. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Target cell while pouring. */
  tx: number;
  ty: number;
  /** Palette entry and shade step (-2..2) chosen when the grain is made. */
  tone: number;
  shade: number;
  /** Seconds a loose grain has rested; resting grains outside the letters drift away. */
  rest: number;
}

const GRAVITY = 900; // cells/s², for thrown grains
const POUR_SPEED = 215; // cells/s: poured grains stream down at a steady speed
const POUR_TIME = 0.9; // a whole word pours in about this long
const SHADES = 5;
const HEAL_AFTER = 0.3; // s of pointer stillness before missing grains pour back
const DRIFT_RATE = 12; // 1/s: share of resting stray grains that leave each second
const DRIFT_AFTER = 0.28; // s a stray grain rests before it can drift away

export interface Sand {
  readonly width: number;
  readonly height: number;
  readonly grains: Grain[];
  /** Forms new letters: "pour" from above, "swap" collapses the old word first, "instant" places them. */
  setTarget(mask: Uint8Array, mode: "pour" | "swap" | "instant"): void;
  /** Pointer at (x, y) in cells moving at (vx, vy) cells/s; digs a radius of `r` cells. */
  dig(
    x: number,
    y: number,
    vx: number,
    vy: number,
    r: number,
    now: number,
  ): void;
  /** The pointer left or lifted. */
  release(now: number): void;
  /** Advances by dt seconds; returns false once every grain has settled and nothing is pending. */
  step(dt: number, now: number): boolean;
  /** Writes RGBA pixels, one per cell, using the palette's base colours. */
  paint(
    out: Uint32Array,
    palette: readonly (readonly [number, number, number])[],
  ): void;
}

export function createSand(width: number, height: number, tones: number): Sand {
  const cells = new Int32Array(width * height).fill(-1);
  const grains: Grain[] = [];
  let target: Uint8Array = new Uint8Array(width * height);
  /** Letter cells waiting for a grain, bottom rows first. */
  let queue: number[] = [];
  const reserved = new Uint8Array(width * height);
  const moved = new Uint8Array(width * height);
  let pourRate = 0;
  let pointerAt = -Infinity;
  let pointerDown = false;

  const at = (x: number, y: number) => y * width + x;
  const inside = (x: number, y: number) =>
    x >= 0 && x < width && y >= 0 && y < height;
  const make = (state: GrainState, x: number, y: number): Grain => ({
    state,
    x,
    y,
    vx: 0,
    vy: 0,
    tx: x,
    ty: y,
    tone: Math.floor(Math.random() * tones),
    shade: Math.floor(Math.random() * SHADES) - 2,
    rest: 0,
  });

  const occupy = (index: number, g: Grain) => (cells[at(g.x, g.y)] = index);

  function compact() {
    // Drop removed grains (marked with NaN) and renumber the grid.
    let w = 0;
    cells.fill(-1);
    for (let r = 0; r < grains.length; r++) {
      const g = grains[r];
      if (Number.isNaN(g.x)) continue;
      grains[w] = g;
      if (g.state === "home" || g.state === "loose") cells[at(g.x, g.y)] = w;
      w++;
    }
    grains.length = w;
  }

  /** Queues every empty, unreserved letter cell, bottom rows first with a little jitter. */
  function queueMissing() {
    const missing: [number, number][] = [];
    for (let c = 0; c < target.length; c++)
      if (target[c] && cells[c] < 0 && !reserved[c])
        missing.push([c, Math.floor(c / width) + Math.random() * 1.5]);
    missing.sort((a, b) => b[1] - a[1]);
    queue = missing.map(([c]) => c);
    pourRate = Math.max(60, queue.length / POUR_TIME);
  }

  /** Starts up to `budget` grains streaming down from the top edge, spread over one frame's travel. */
  function spawn(budget: number, dt: number) {
    for (let n = 0; n < budget && queue.length; n++) {
      const c = queue.shift()!;
      if (cells[c] >= 0 || reserved[c] || !target[c]) continue;
      reserved[c] = 1;
      const g = make("pouring", c % width, -Math.random() * POUR_SPEED * dt);
      g.tx = c % width;
      g.ty = Math.floor(c / width);
      g.vy = POUR_SPEED;
      grains.push(g);
    }
  }

  /** Puts a moving grain into the first free cell at or above (x, y). */
  function land(i: number, g: Grain) {
    let x = Math.min(width - 1, Math.max(0, Math.round(g.x)));
    let y = Math.min(height - 1, Math.floor(g.y));
    while (y >= 0 && cells[at(x, y)] >= 0) y--;
    if (y < 0) {
      g.x = NaN;
      return;
    }
    g.x = x;
    g.y = y;
    g.vx = g.vy = 0;
    g.state = "loose";
    g.rest = 0;
    occupy(i, g);
  }

  let pourCarry = 0;
  const sand: Sand = {
    width,
    height,
    grains,
    setTarget(mask, mode) {
      target = mask;
      reserved.fill(0);
      for (const g of grains) {
        if (g.state === "pouring") g.x = NaN;
        else if (mode === "swap" && g.state === "home") {
          g.state = "loose";
          g.rest = 0;
        }
      }
      compact();
      if (mode === "instant") {
        for (const g of grains) g.x = NaN;
        compact();
        for (let c = 0; c < mask.length; c++)
          if (mask[c])
            grains.push(make("home", c % width, Math.floor(c / width)));
        compact();
        queue = [];
        return;
      }
      queueMissing();
    },
    dig(px, py, vx, vy, r, now) {
      pointerAt = now;
      pointerDown = true;
      const r2 = r * r;
      for (
        let y = Math.max(0, Math.floor(py - r));
        y <= Math.min(height - 1, Math.ceil(py + r));
        y++
      )
        for (
          let x = Math.max(0, Math.floor(px - r));
          x <= Math.min(width - 1, Math.ceil(px + r));
          x++
        ) {
          const dx = x - px,
            dy = y - py,
            d2 = dx * dx + dy * dy;
          if (d2 > r2) continue;
          const i = cells[at(x, y)];
          if (i < 0) continue;
          const g = grains[i];
          cells[at(x, y)] = -1;
          const d = Math.sqrt(d2) || 1;
          const kick = 25 + Math.random() * 55;
          g.state = "flying";
          g.vx = vx * 0.55 + (dx / d) * kick + (Math.random() - 0.5) * 20;
          g.vy = vy * 0.55 + (dy / d) * kick - 25 - Math.random() * 25;
        }
      queue = [];
      reserved.fill(0);
      for (const g of grains)
        if (g.state === "pouring") reserved[at(g.tx, g.ty)] = 1;
    },
    release(now) {
      pointerDown = false;
      pointerAt = Math.min(pointerAt, now - HEAL_AFTER);
    },
    step(dt, now) {
      let busy = false;
      const healing = now - pointerAt >= HEAL_AFTER || !pointerDown;
      if (healing && !queue.length) {
        let gaps = false;
        for (let c = 0; c < target.length && !gaps; c++)
          if (target[c] && cells[c] < 0 && !reserved[c]) gaps = true;
        if (gaps) queueMissing();
      }
      if (queue.length && healing) {
        pourCarry += pourRate * dt;
        const n = Math.floor(pourCarry);
        pourCarry -= n;
        spawn(n, dt);
        busy = true;
      }

      // Pouring and flying grains move freely; they join the grid when they land.
      for (let i = 0; i < grains.length; i++) {
        const g = grains[i];
        if (g.state === "pouring") {
          busy = true;
          g.y += g.vy * dt;
          if (g.y >= g.ty) {
            const c = at(g.tx, g.ty);
            reserved[c] = 0;
            g.x = g.tx;
            g.vy = 0;
            if (cells[c] < 0) {
              g.y = g.ty;
              g.state = "home";
              cells[c] = i;
            } else {
              g.y = g.ty;
              land(i, g);
            }
          }
        } else if (g.state === "flying") {
          busy = true;
          g.vy += GRAVITY * dt;
          const steps = Math.max(
            1,
            Math.ceil((Math.abs(g.vx) + Math.abs(g.vy)) * dt),
          );
          for (let s = 0; s < steps; s++) {
            const nx = g.x + (g.vx * dt) / steps;
            const ny = g.y + (g.vy * dt) / steps;
            const cx = Math.round(nx),
              cy = Math.floor(ny);
            if (nx < -1 || nx > width) {
              g.x = NaN;
              break;
            }
            if (
              cy >= height ||
              (inside(cx, cy) && cells[at(cx, cy)] >= 0 && g.vy > 0)
            ) {
              land(i, g);
              break;
            }
            g.x = nx;
            g.y = ny;
          }
        }
      }

      // Loose sand: a falling-sand automaton, bottom row first, up to two cells a frame.
      for (let pass = 0; pass < 2; pass++) {
        moved.fill(0);
        for (let y = height - 1; y >= 0; y--) {
          const flip = Math.random() < 0.5;
          for (let k = 0; k < width; k++) {
            const x = flip ? width - 1 - k : k;
            const i = cells[at(x, y)];
            if (i < 0 || moved[at(x, y)]) continue;
            const g = grains[i];
            if (g.state !== "loose" || g.y !== y) continue;
            let nx = x,
              ny = y;
            if (y + 1 < height && cells[at(x, y + 1)] < 0) ny = y + 1;
            else if (y + 1 < height) {
              const dir = Math.random() < 0.5 ? -1 : 1;
              for (const d of [dir, -dir]) {
                if (
                  inside(x + d, y + 1) &&
                  cells[at(x + d, y + 1)] < 0 &&
                  cells[at(x + d, y)] < 0
                ) {
                  nx = x + d;
                  ny = y + 1;
                  break;
                }
              }
            }
            if (nx === x && ny === y) {
              // Grains that come to rest inside a letter stick again.
              if (target[at(x, y)]) g.state = "home";
              continue;
            }
            cells[at(x, y)] = -1;
            g.x = nx;
            g.y = ny;
            g.rest = 0;
            occupy(i, g);
            moved[at(nx, ny)] = 1;
            busy = true;
          }
        }
      }

      // Resting stray sand drifts away once the pointer is still.
      let removed = false;
      for (const g of grains) {
        if (g.state !== "loose") continue;
        g.rest += dt;
        if (!healing || g.rest < DRIFT_AFTER) {
          busy = true;
          continue;
        }
        busy = true;
        if (Math.random() < DRIFT_RATE * dt) {
          cells[at(g.x, g.y)] = -1;
          g.x = NaN;
          removed = true;
        }
      }
      if (removed || grains.some((g) => Number.isNaN(g.x))) compact();
      return busy || queue.length > 0;
    },
    paint(out, palette) {
      out.fill(0);
      for (const g of grains) {
        const x = Math.round(g.x),
          y = Math.floor(g.y);
        if (!inside(x, y)) continue;
        const [r, gr, b] = palette[g.tone] ?? palette[0];
        const s = g.shade * 18;
        const ch = (v: number) => Math.min(255, Math.max(0, v + s));
        // Little-endian RGBA.
        out[at(x, y)] = (255 << 24) | (ch(b) << 16) | (ch(gr) << 8) | ch(r);
      }
    },
  };
  return sand;
}
