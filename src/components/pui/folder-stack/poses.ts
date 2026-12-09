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
export const ANCHOR_RISE = 160;
/** The click target covers the folder: from 18px above the anchor, 126px tall. */
export const TRIGGER_RISE = 178;

const FAN_STEP = 13;
const FAN_PUSH = 3.5;
const FAN_RADIUS = 320;
const FAN_TOP = 146;
const LIFT = 16;
const LIFT_GROW = 1.06;

const RAD = Math.PI / 180;

/** The hand shrinks with the stage, from full size at 460px wide down to 55%. */
export function fanScale(stage: Stage) {
  return Math.min(1, Math.max(0.55, stage.w / 460));
}

/** Tucked in the folder: a small fan peeking over the back. */
export function folderPose(offset: number): Pose {
  return { x: 12 * offset, y: 35 + 4 * Math.abs(offset), s: 0.44, r: 4 * offset };
}

/**
 * Fanned on an arc of radius 320 around a point below the folder. A lifted file rises 16px and grows 6%; every other
 * file leans 3.5° further away from it.
 */
export function fanPose(offset: number, liftOffset: number | null, stage: Stage): Pose {
  const f = fanScale(stage);
  const push = liftOffset === null || offset === liftOffset ? 0 : Math.sign(offset - liftOffset) * FAN_PUSH;
  const angle = FAN_STEP * offset + push;
  const x = FAN_RADIUS * f * Math.sin(angle * RAD);
  const y = -FAN_TOP * f + FAN_RADIUS * f * (1 - Math.cos(angle * RAD));
  const lifted = liftOffset !== null && offset === liftOffset;
  return { x, y: lifted ? y - LIFT : y, s: 0.5 * f * (lifted ? LIFT_GROW : 1), r: angle };
}

/** The preview card fits a 200×250 card into the stage, leaving room for its caption. */
export function previewScale(stage: Stage) {
  return Math.min(1, (stage.w - 40) / 200, (stage.h - 96) / 250);
}

/** Centred above the caption: its centre sits at (h - 28) / 2 from the stage top. */
export function previewPose(stage: Stage): Pose {
  return { x: 0, y: (stage.h - 28) / 2 - (stage.h - ANCHOR_RISE), s: previewScale(stage), r: 0 };
}

/** The caption sits 14px under the previewed card. */
export function previewTitleTop(stage: Stage) {
  return (stage.h - 28) / 2 + 125 * previewScale(stage) + 14;
}

/** Motion's transform order and its habit of dropping identity parts. */
export function transformOf({ x, y, s, r }: Pose) {
  const parts: string[] = [];
  if (x) parts.push(`translateX(${x}px)`);
  if (y) parts.push(`translateY(${y}px)`);
  if (s !== 1) parts.push(`scale(${s})`);
  if (r) parts.push(`rotate(${r}deg)`);
  return parts.length ? parts.join(" ") : "none";
}
