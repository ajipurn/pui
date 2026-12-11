/** Whether the viewer asks for reduced motion right now; false where there is no window. */
export declare const prefersReducedMotion: () => boolean;
/** The viewer's reduced-motion preference, kept current. False on the server and during hydration. */
export declare function useReducedMotion(): boolean;
