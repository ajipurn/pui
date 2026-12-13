import { type MotionValue } from "./motion-value";
/** Where the level comes from: disabled, a pending permission prompt, the microphone, or a simulated voice. */
export type MicSource = "off" | "pending" | "microphone" | "simulated";
/**
 * Reads the microphone level as a motion value while enabled: one AnalyserNode (1024 samples) and a rAF loop of
 * its RMS with a fast attack and a soft release. Nothing is recorded. When the microphone is denied or missing the
 * level follows a simulated voice instead. Disabling stops every track and closes the AudioContext.
 */
export declare function useMicLevel(enabled: boolean): {
    level: MotionValue<number>;
    source: MicSource;
};
