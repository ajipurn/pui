import type { KeyboardEvent as ReactKey } from "react";
export declare function command(event: KeyboardEvent | ReactKey, key: string): boolean;
/** Logical navigation for single-row tabs, radio groups and segmented controls. */
export declare function groupIndex(event: ReactKey, index: number, count: number, vertical?: boolean): number;
export declare function focusGroup(event: ReactKey, items: HTMLElement[]): void;
export declare function rangeTarget(event: ReactKey, value: number, min: number, max: number, step: number, page: number): number | undefined;
