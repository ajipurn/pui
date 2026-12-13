/** A value that changes every frame without re-rendering React. The orb reads it inside its own rAF loop. */
export interface MotionValue<T> {
    get(): T;
    set(value: T): void;
    on(event: "change", listener: (value: T) => void): () => void;
}
export declare function motionValue<T>(initial: T): MotionValue<T>;
/** A motion value that lives as long as the component. */
export declare function useMotionValue<T>(initial: T): MotionValue<T>;
