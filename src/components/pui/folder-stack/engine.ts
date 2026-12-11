import { ExactSpring, Ticker, type SpringConfig } from "../lib/spring";
import { BACK, FAN, FLAP, MORPH, TUCK } from "./motion";
import { transformOf, type Pose } from "./poses";

/** Where a file is headed: tucked in the folder, fanned in the hand, or flown out as the preview. */
export type Place = "folder" | "fan" | "preview";

export interface CardTarget {
  pose: Pose;
  place: Place;
  /** Distance from the middle of the hand, in files. */
  offset: number;
}

/** Fanning staggers from the middle outward; tucking waits a beat, then staggers from the ends inward. */
const FAN_STAGGER = 35;
const TUCK_BEAT = 12;
const TUCK_STAGGER = 20;
/** A flying file rides above the scrim (z 60) until it lands. */
const FLYING_Z = 61;

interface Rig {
  x: ExactSpring;
  y: ExactSpring;
  s: ExactSpring;
  r: ExactSpring;
  place: Place;
  target: Pose;
  /** A retarget waiting out its stagger; the springs keep their old course meanwhile. */
  pending: { at: number; pose: Pose; config: SpringConfig } | null;
  flying: boolean;
}

const samePose = (a: Pose, b: Pose) => a.x === b.x && a.y === b.y && a.s === b.s && a.r === b.r;

/**
 * Drives every moving part of the folder from one rAF loop and writes transforms straight to the DOM. React only
 * says where things should go; the springs decide how they get there.
 */
export class FolderEngine {
  cards: (HTMLButtonElement | null)[] = [];
  front: HTMLDivElement | null = null;
  back: HTMLDivElement | null = null;
  private rigs: Rig[] = [];
  private flap = new ExactSpring(0, FLAP);
  private lift = new ExactSpring(1, BACK);
  private ticker = new Ticker((dt, now) => this.frame(dt, now));

  update(targets: CardTarget[], open: boolean, reduced: boolean) {
    const now = performance.now();
    const outer = Math.max(0, ...targets.map((t) => Math.abs(t.offset)));
    this.rigs.length = Math.min(this.rigs.length, targets.length);
    targets.forEach((t, i) => {
      const rig = this.rigs[i];
      if (!rig) {
        this.rigs[i] = this.rest(t);
        return;
      }
      if (rig.place === t.place && samePose(rig.target, t.pose)) return;
      const returning = rig.place === "preview";
      const config = t.place === "preview" || returning ? MORPH : t.place === "fan" ? FAN : TUCK;
      const delay =
        t.place === "preview" || returning
          ? 0
          : t.place === "fan"
            ? FAN_STAGGER * Math.abs(t.offset)
            : TUCK_BEAT + TUCK_STAGGER * (outer - Math.abs(t.offset));
      rig.place = t.place;
      rig.target = t.pose;
      if (t.place === "preview") rig.flying = true;
      if (reduced) {
        rig.pending = null;
        this.aim(rig, t.pose, config);
        for (const s of [rig.x, rig.y, rig.s, rig.r]) s.snap();
        if (t.place !== "preview") rig.flying = false;
      } else if (delay > 0) {
        rig.pending = { at: now + delay, pose: t.pose, config };
      } else {
        rig.pending = null;
        this.aim(rig, t.pose, config);
      }
    });
    this.flap.set(open ? -34 : 0, FLAP);
    this.lift.set(open ? 1.04 : 1, BACK);
    if (reduced) {
      this.flap.snap();
      this.lift.snap();
    }
    this.write();
    if (reduced) this.ticker.stop();
    else this.ticker.kick();
  }

  stop() {
    this.ticker.stop();
  }

  private rest(t: CardTarget): Rig {
    const { x, y, s, r } = t.pose;
    return {
      x: new ExactSpring(x, FAN),
      y: new ExactSpring(y, FAN),
      s: new ExactSpring(s, FAN),
      r: new ExactSpring(r, FAN),
      place: t.place,
      target: t.pose,
      pending: null,
      flying: t.place === "preview",
    };
  }

  private aim(rig: Rig, pose: Pose, config: SpringConfig) {
    rig.x.set(pose.x, config);
    rig.y.set(pose.y, config);
    rig.s.set(pose.s, config);
    rig.r.set(pose.r, config);
  }

  private frame(frameDt: number, now: number) {
    // A long frame (a backgrounded tab) is capped at 64 ms, so the motion resumes rather than jumps.
    const dt = Math.min(frameDt, 0.064);
    let moving = false;
    for (const rig of this.rigs) {
      if (rig.pending && now >= rig.pending.at) {
        this.aim(rig, rig.pending.pose, rig.pending.config);
        rig.pending = null;
      }
      const springs = [rig.x, rig.y, rig.s, rig.r];
      for (const s of springs) if (s.x !== s.target || s.v) s.step(dt);
      const settled = springs.every((s) => s.x === s.target && !s.v) && !rig.pending;
      if (rig.flying && settled && rig.place !== "preview") rig.flying = false;
      if (!settled) moving = true;
    }
    for (const s of [this.flap, this.lift]) {
      if (s.x !== s.target || s.v) s.step(dt);
      if (s.x !== s.target || s.v) moving = true;
    }
    this.write();
    return moving;
  }

  private write() {
    this.rigs.forEach((rig, i) => {
      const el = this.cards[i];
      if (!el) return;
      el.style.transform = transformOf({ x: rig.x.x, y: rig.y.x, s: rig.s.x, r: rig.r.x });
      const li = el.parentElement;
      if (li) li.style.zIndex = String(rig.flying ? FLYING_Z : i + 1);
    });
    if (this.front) this.front.style.transform = this.flap.x ? `perspective(520px) rotateX(${this.flap.x}deg)` : "perspective(520px)";
    if (this.back) this.back.style.transform = this.lift.x === 1 ? "none" : `scaleY(${this.lift.x})`;
  }
}
