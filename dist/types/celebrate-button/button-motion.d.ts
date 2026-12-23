export declare const PRESS_SCALE = 0.96;
export declare class ButtonMotion {
    private width;
    private sized;
    private widthClock;
    private layers;
    private kick;
    private press;
    private ticker;
    private readonly buttonRef;
    private readonly popRef;
    constructor(buttonRef: {
        current: HTMLButtonElement | null;
    }, popRef: {
        current: HTMLElement | null;
    });
    get button(): HTMLButtonElement | null;
    setWidth(px: number, instant: boolean): void;
    enter(el: HTMLElement, offset: number, reduced: boolean): void;
    /** Pins the layer where it sat and fades it out; `done` runs when it can leave the DOM. */
    exit(el: HTMLElement, offset: number, reduced: boolean, done: () => void): void;
    kickOff(): void;
    pressIn(reduced: boolean): void;
    pressOut(): void;
    dispose(): void;
    private tweenPress;
    private wake;
    private writeWidth;
    private frame;
    private finish;
}
