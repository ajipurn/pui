/** A unit-mass spring's stiffness and damping. */
export interface SpringConfig {
    k: number;
    c: number;
}
/** Closed-form step: offset d0 and velocity v0 after t seconds, exact for any frame length. */
export declare function springStep(d0: number, v0: number, { k, c }: SpringConfig, t: number): [number, number];
/** Values chasing their targets on one spring each, stepped on a requestAnimationFrame loop until all rest. */
export declare class SpringSet {
    private readonly config;
    private readonly write;
    private readonly rest;
    x: number[];
    v: number[];
    target: number[];
    private raf;
    private last;
    constructor(initial: number[], config: SpringConfig, write: (x: readonly number[], done: boolean) => void, rest?: number);
    /** Retargets, keeping position and velocity, and runs until every value lands. */
    to(target: number[]): void;
    stop(): void;
    private frame;
}
