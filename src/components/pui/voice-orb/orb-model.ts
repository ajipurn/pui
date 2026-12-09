import type { OrbFrame, Rgb } from "./orb-renderer";

export type VoiceOrbState = "idle" | "listening" | "thinking" | "speaking";

/** The orb's look per state; muted is listening with the microphone ignored. */
type Mode = VoiceOrbState | "muted";

/**
 * Shape parameters, each followed by its own spring. `gain` lets the audio level through (listening and speaking
 * only), `ringOn` draws the ripples, `speed` and `swirlSpeed` drive the fluid clocks.
 */
interface Shape {
  scale: number;
  breath: number;
  wobble: number;
  speed: number;
  swirlSpeed: number;
  ringOn: number;
  halo: number;
  shimmer: number;
  mute: number;
  gain: number;
}

const SHAPES: Record<Mode, Shape> = {
  idle: { scale: 1, breath: 0.028, wobble: 0.014, speed: 0.32, swirlSpeed: 0.1, ringOn: 0, halo: 0.11, shimmer: 0, mute: 0, gain: 0 },
  listening: { scale: 1.03, breath: 0.01, wobble: 0.022, speed: 0.69, swirlSpeed: 0.22, ringOn: 1, halo: 0.15, shimmer: 0, mute: 0, gain: 1 },
  thinking: { scale: 0.92, breath: 0.004, wobble: 0.03, speed: 0.55, swirlSpeed: 1.24, ringOn: 0, halo: 0.2, shimmer: 1, mute: 0, gain: 0 },
  speaking: { scale: 1.02, breath: 0.008, wobble: 0.026, speed: 0.95, swirlSpeed: 0.3, ringOn: 0, halo: 0.18, shimmer: 0, mute: 0, gain: 1 },
  muted: { scale: 0.98, breath: 0.01, wobble: 0.01, speed: 0.32, swirlSpeed: 0.1, ringOn: 0, halo: 0.06, shimmer: 0, mute: 1, gain: 0 },
};

const KEYS = Object.keys(SHAPES.idle) as (keyof Shape)[];

/** Spring fitted to the original's state changes: stiffness 44, damping 14 (just over critical). */
const STIFFNESS = 44;
const DAMPING = 14;

/** Levels drawn in reduced motion, where no audio is read. */
const STILL_LEVEL: Record<VoiceOrbState, number> = { idle: 0, listening: 0.117, thinking: 0, speaking: 0.1976 };

export function modeOf(state: VoiceOrbState, muted: boolean): Mode {
  return state === "listening" && muted ? "muted" : state;
}

export interface OrbColors {
  c1: Rgb;
  c2: Rgb;
  c3: Rgb;
  dark: number;
}

/** Springs every shape parameter toward the current mode and integrates the fluid clocks. */
export class OrbModel {
  private x: Shape;
  private v: Shape;
  time = 0;
  swirl = 0;
  ringPhase = 0;
  shimmerAngle = 0;
  level = 0;

  constructor(mode: Mode) {
    this.x = { ...SHAPES[mode] };
    this.v = Object.fromEntries(KEYS.map((k) => [k, 0])) as unknown as Shape;
  }

  step(dt: number, mode: Mode, level: number) {
    const target = SHAPES[mode];
    const n = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      for (const k of KEYS) {
        const a = STIFFNESS * (target[k] - this.x[k]) - DAMPING * this.v[k];
        this.v[k] += a * h;
        this.x[k] += this.v[k] * h;
      }
    }
    this.level = level;
    this.time += (this.x.speed + 0.156 * this.loud) * dt;
    this.swirl += this.x.swirlSpeed * dt;
    this.ringPhase = (this.ringPhase + (0.42 + 0.156 * this.loud) * dt) % 1;
    this.shimmerAngle -= 2.3 * dt;
  }

  private get voice() {
    return Math.max(0, this.x.gain) * this.level;
  }

  /** The level in units of a typical speaking voice (0.13), which every voice response is scaled by. */
  private get loud() {
    return this.voice / 0.13;
  }

  frame(colors: OrbColors): OrbFrame {
    const s = this.x;
    const loud = this.loud;
    return {
      time: this.time,
      swirl: this.swirl,
      scale: s.scale + s.breath * Math.sin(this.time * 4.2) + 0.045 * loud,
      wobble: s.wobble,
      voice: this.voice,
      ring: Math.max(0, s.ringOn) * (0.35 + 0.3 * loud),
      ringPhase: this.ringPhase,
      shimmer: clamp01(s.shimmer),
      shimmerAngle: this.shimmerAngle,
      halo: s.halo * (1 + 0.4 * loud),
      mute: clamp01(s.mute),
      bright: 0.11 * loud,
      ...colors,
    };
  }
}

/** The single frame drawn per state under reduced motion: parameters at rest, fixed clocks, a fixed level. */
export function stillFrame(state: VoiceOrbState, muted: boolean, colors: OrbColors): OrbFrame {
  const mode = modeOf(state, muted);
  const model = new OrbModel(mode);
  model.time = 1.2;
  model.swirl = 0.6;
  model.ringPhase = 0.35;
  model.shimmerAngle = 2.2;
  model.level = mode === "muted" ? 0 : STILL_LEVEL[state];
  const frame = model.frame(colors);
  return { ...frame, scale: frame.scale - SHAPES[mode].breath * Math.sin(1.2 * 4.2) };
}

/** A deterministic speech envelope: syllable pulses inside slower phrases, 0 to about 0.25. */
export function speechEnvelope(t: number) {
  const syllables = Math.max(0, 0.6 * Math.sin(t * 9.1) + 0.4 * Math.sin(t * 5.3 + 1.1));
  const phrase = 0.55 + 0.45 * Math.sin(t * 1.3);
  return 0.06 + 0.17 * syllables * phrase;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
