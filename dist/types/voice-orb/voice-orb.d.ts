import { type ReactNode } from "react";
import type { MotionValue } from "./motion-value";
import { type VoiceOrbState } from "./orb-model";
import "../lib/pui-foundation.css";
export type { VoiceOrbState } from "./orb-model";
export type { MotionValue } from "./motion-value";
export { motionValue, useMotionValue } from "./motion-value";
export { useMicLevel, type MicSource } from "./mic-level";
export interface VoiceOrbProps {
    /** Current voice state. Every shape parameter springs toward the new state, so changes blend mid-motion. */
    state: VoiceOrbState;
    /** Microphone level from 0 to 1, read every frame while listening. Simulated when omitted. */
    inputLevel?: MotionValue<number>;
    /** Voice level from 0 to 1 while speaking. A deterministic speech envelope is used when omitted. */
    outputLevel?: MotionValue<number>;
    /** Calms and desaturates the orb while listening and ignores the input level. */
    muted?: boolean;
    /** Rendered width and height in px. The sphere fills about 60% of it. */
    size?: number;
    /** Accessible description. Defaults to a sentence about the state, or "Muted" while listening muted. */
    label?: string;
    /** Extra class on the canvas. */
    className?: string;
}
/**
 * A luminous fluid sphere drawn with WebGL (canvas gradients without it). One rAF loop springs every shape
 * parameter toward the state and feeds the live level in; it pauses offscreen and in background tabs, and under
 * reduced motion draws one still frame per state instead.
 */
export declare function VoiceOrb({ state, inputLevel, outputLevel, muted, size, label, className }: VoiceOrbProps): import("react").JSX.Element;
export interface VoiceTranscriptProps {
    /** Transcript text so far. Words are split on whitespace. */
    text: string;
    /** Change it when a new turn begins so the old line crossfades out. */
    turn?: string | number;
    /** Assistant reads in the foreground colour, the person in secondary, system smaller and muted. */
    speaker?: "user" | "assistant" | "system";
    /** Set when the turn is finished to announce it to screen readers. */
    complete?: boolean;
    /** Extra class on the wrapper. */
    className?: string;
}
/**
 * One line of live transcript. Words settle in from a soft blur, two lines are kept under a top fade, and a new
 * turn crossfades the old line out. Only the completed turn is announced, through a polite live region.
 */
export declare function VoiceTranscript({ text, turn, speaker, complete, className }: VoiceTranscriptProps): import("react").JSX.Element;
export interface VoiceControlsProps {
    /** Whether a session is live. */
    active: boolean;
    /** Pressed state of the mute button. */
    muted?: boolean;
    /** Seconds since the session began, shown as m:ss with tabular numerals. */
    elapsed?: number;
    /** Called by the start button. */
    onStart?: () => void;
    /** Called with the next muted value. */
    onMuteChange?: (muted: boolean) => void;
    /** Called by the end button. */
    onEnd?: () => void;
    /** Content of the start button. */
    startLabel?: ReactNode;
    /** Extra class on the pill. */
    className?: string;
}
/**
 * Call controls in one pill: a start button at rest; mute, a running clock and end once live. The pill springs
 * its width to fit while the faces crossfade, and focus follows to mute on start and back to start on end when it
 * was inside the pill.
 */
export declare function VoiceControls({ active, muted, elapsed, onStart, onMuteChange, onEnd, startLabel, className }: VoiceControlsProps): import("react").JSX.Element;
