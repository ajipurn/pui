/**
 * State an app may own: `value` when it is passed (controlled), otherwise the hook's own, starting at `initial`.
 * The setter is stable; it updates the hook's own copy only while uncontrolled and always reports to `onChange`.
 */
export declare function useControllable<T>(value: T | undefined, initial: T | (() => T), onChange?: (next: T) => void): readonly [T, (next: T) => void];
