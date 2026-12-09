import { useEffect, useState } from "react";
import { speechEnvelope } from "./orb-model";
import { useMotionValue, type MotionValue } from "./motion-value";

/** Where the level comes from: disabled, a pending permission prompt, the microphone, or a simulated voice. */
export type MicSource = "off" | "pending" | "microphone" | "simulated";

/** RMS to level: a loud voice close to the microphone peaks near 0.25. */
const GAIN = 0.7;
/** Release time constant (s): the level falls back about 30% every 100 ms. */
const RELEASE = 0.3;

/**
 * Reads the microphone level as a motion value while enabled: one AnalyserNode (1024 samples) and a rAF loop of
 * its RMS with a fast attack and a soft release. Nothing is recorded. When the microphone is denied or missing the
 * level follows a simulated voice instead. Disabling stops every track and closes the AudioContext.
 */
export function useMicLevel(enabled: boolean): { level: MotionValue<number>; source: MicSource } {
  const level = useMotionValue(0);
  const [source, setSource] = useState<MicSource>("off");

  useEffect(() => {
    if (!enabled) {
      level.set(0);
      setSource("off");
      return;
    }
    let cancelled = false;
    let frame = 0;
    let stream: MediaStream | null = null;
    let context: AudioContext | null = null;
    let last = performance.now();
    let value = 0;
    setSource("pending");

    const loop = (read: () => number) => {
      const tick = (now: number) => {
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        const raw = read();
        value = raw > value ? value + (raw - value) * 0.6 : value * Math.exp(-dt / RELEASE);
        level.set(value);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const simulate = () => {
      const start = performance.now();
      setSource("simulated");
      loop(() => speechEnvelope((performance.now() - start) / 1000));
    };

    if (!navigator.mediaDevices?.getUserMedia) simulate();
    else
      navigator.mediaDevices.getUserMedia({ audio: true }).then(
        (s) => {
          if (cancelled) {
            s.getTracks().forEach((t) => t.stop());
            return;
          }
          stream = s;
          context = new AudioContext();
          const analyser = context.createAnalyser();
          analyser.fftSize = 1024;
          context.createMediaStreamSource(s).connect(analyser);
          const samples = new Float32Array(analyser.fftSize);
          setSource("microphone");
          loop(() => {
            analyser.getFloatTimeDomainData(samples);
            let sum = 0;
            for (const x of samples) sum += x * x;
            return Math.min(1, Math.sqrt(sum / samples.length) * GAIN);
          });
        },
        () => {
          if (!cancelled) simulate();
        },
      );

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      void context?.close();
      level.set(0);
    };
  }, [enabled, level]);

  return { level, source };
}
