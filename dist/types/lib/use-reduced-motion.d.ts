/** Whether the viewer asks for reduced motion right now; false where there is no window. */
export declare const prefersReducedMotion: () => boolean;
/** Respect both the nearest theme and the live system preference. */
export declare function useReducedMotion(): boolean;
