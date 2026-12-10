/** A critically damped spring (natural frequency omega, rad/s) sampled into a CSS easing, with its settle time. */
export declare function springEasing(omega: number): {
    easing: string;
    duration: number;
};
export declare const reducedMotion: () => boolean;
