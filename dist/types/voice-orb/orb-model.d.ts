import type { OrbFrame, Rgb } from "./orb-renderer";
export type VoiceOrbState = "idle" | "listening" | "thinking" | "speaking";
/** The orb's look per state; muted is listening with the microphone ignored. */
type Mode = VoiceOrbState | "muted";
export declare function modeOf(state: VoiceOrbState, muted: boolean): Mode;
export interface OrbColors {
    c1: Rgb;
    c2: Rgb;
    c3: Rgb;
    dark: number;
}
/** Springs every shape parameter toward the current mode and integrates the fluid clocks. */
export declare class OrbModel {
    private x;
    private v;
    time: number;
    swirl: number;
    ringPhase: number;
    shimmerAngle: number;
    level: number;
    constructor(mode: Mode);
    step(dt: number, mode: Mode, level: number): void;
    private get voice();
    /** The level in units of a typical speaking voice (0.13), which every voice response is scaled by. */
    private get loud();
    frame(colors: OrbColors): OrbFrame;
}
/** The single frame drawn per state under reduced motion: parameters at rest, fixed clocks, a fixed level. */
export declare function stillFrame(state: VoiceOrbState, muted: boolean, colors: OrbColors): OrbFrame;
/** A deterministic speech envelope: syllable pulses inside slower phrases, 0 to about 0.25. */
export declare function speechEnvelope(t: number): number;
export {};
