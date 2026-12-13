import { type UndoStackOptions } from "@ui-sdk/core";
export declare function createEditHistory<T>(initial: T, options: UndoStackOptions): {
    readonly current: T;
    seal: () => void;
    canUndo: () => boolean;
    canRedo: () => boolean;
    undo: () => T | undefined;
    redo: () => T | undefined;
    record(next: T, group?: string): void;
    reset(next: T): void;
};
