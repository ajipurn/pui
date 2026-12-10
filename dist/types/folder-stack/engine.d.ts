import { type Pose } from "./poses";
/** Where a file is headed: tucked in the folder, fanned in the hand, or flown out as the preview. */
export type Place = "folder" | "fan" | "preview";
export interface CardTarget {
    pose: Pose;
    place: Place;
    /** Distance from the middle of the hand, in files. */
    offset: number;
}
/**
 * Drives every moving part of the folder from one rAF loop and writes transforms straight to the DOM. React only
 * says where things should go; the springs decide how they get there.
 */
export declare class FolderEngine {
    cards: (HTMLButtonElement | null)[];
    front: HTMLDivElement | null;
    back: HTMLDivElement | null;
    private rigs;
    private flap;
    private lift;
    private ticker;
    update(targets: CardTarget[], open: boolean, reduced: boolean): void;
    stop(): void;
    private rest;
    private aim;
    private frame;
    private write;
}
