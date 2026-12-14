import { type SpringConfig } from "../lib/spring";
/** Values chasing their targets on one spring each, stepped on a requestAnimationFrame loop until all rest. */
export declare class SpringSet {
    private readonly config;
    private readonly write;
    private readonly rest;
    x: number[];
    v: number[];
    target: number[];
    private readonly ticker;
    constructor(initial: number[], config: SpringConfig, write: (x: readonly number[], done: boolean) => void, rest?: number);
    /** Retargets, keeping position and velocity, and runs until every value lands. */
    to(target: number[]): void;
    stop(): void;
    private frame;
}
