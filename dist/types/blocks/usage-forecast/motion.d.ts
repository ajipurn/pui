export declare const DT: number;
/** A damped spring stepped at a fixed rate. `t` is the target. */
export declare class Spring {
    x: number;
    private readonly k;
    private readonly c;
    private readonly eps;
    v: number;
    t: number;
    constructor(x: number, k: number, c: number, eps?: number);
    step(dt: number): void;
    snap(to?: number): void;
    get resting(): boolean;
}
/** cubic-bezier(0.22, 1, 0.36, 1), the block's ease-out, solved for x. */
export declare function easeOut(x: number): number;
export declare function useReducedMotion(): boolean;
