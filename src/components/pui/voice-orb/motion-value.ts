import { useState } from "react";

/** A value that changes every frame without re-rendering React. The orb reads it inside its own rAF loop. */
export interface MotionValue<T> {
  get(): T;
  set(value: T): void;
  on(event: "change", listener: (value: T) => void): () => void;
}

export function motionValue<T>(initial: T): MotionValue<T> {
  let current = initial;
  const listeners = new Set<(value: T) => void>();
  return {
    get: () => current,
    set(value) {
      if (Object.is(value, current)) return;
      current = value;
      for (const listener of listeners) listener(value);
    },
    on(_event, listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** A motion value that lives as long as the component. */
export function useMotionValue<T>(initial: T): MotionValue<T> {
  return useState(() => motionValue(initial))[0];
}
