import { type RefObject } from "react";
type ElementRef = RefObject<HTMLElement | null>;
export declare function useDismissLayer(open: boolean, surface: ElementRef, dismiss: (restoreFocus: boolean) => void, anchor?: ElementRef | HTMLElement, portalSelector?: string): void;
export {};
