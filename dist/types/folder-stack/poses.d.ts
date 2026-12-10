/**
 * Where every file sits, as pure functions of the stage size. A pose is the file's offset from the folder anchor
 * (a point 160px above the stage bottom, centred), its scale and its tilt. All numbers were read off the original.
 */
export interface Pose {
    x: number;
    y: number;
    s: number;
    r: number;
}
export interface Stage {
    w: number;
    h: number;
}
/** The anchor sits this far above the stage bottom; the folder hangs below it and the label sits under that. */
export declare const ANCHOR_RISE = 160;
/** The click target covers the folder: from 18px above the anchor, 126px tall. */
export declare const TRIGGER_RISE = 178;
/** The hand shrinks with the stage, from full size at 460px wide down to 55%. */
export declare function fanScale(stage: Stage): number;
/** Tucked in the folder: a small fan peeking over the back. */
export declare function folderPose(offset: number): Pose;
/**
 * Fanned on an arc of radius 320 around a point below the folder. A lifted file rises 16px and grows 6%; every other
 * file leans 3.5° further away from it.
 */
export declare function fanPose(offset: number, liftOffset: number | null, stage: Stage): Pose;
/** The preview card fits a 200×250 card into the stage, leaving room for its caption. */
export declare function previewScale(stage: Stage): number;
/** Centred above the caption: its centre sits at (h - 28) / 2 from the stage top. */
export declare function previewPose(stage: Stage): Pose;
/** The caption sits 14px under the previewed card. */
export declare function previewTitleTop(stage: Stage): number;
/** Motion's transform order and its habit of dropping identity parts. */
export declare function transformOf({ x, y, s, r }: Pose): string;
