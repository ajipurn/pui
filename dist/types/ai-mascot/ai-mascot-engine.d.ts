import { type Drawing, type Frame, type MascotStatus } from "./ai-mascot-model";
/** A status change blends the two poses over this long, eased in and out. */
export declare const BLEND = 0.42;
/**
 * The animation state of one mascot. Its clock only advances while frames are drawn, so a paused or hidden
 * mascot resumes on the frame it left. The gaze rides a critically damped spring whose rate comes from the
 * pose; glances, blinks and the error shake sit on top of the blended pose.
 */
export declare class MascotEngine {
    time: number;
    status: MascotStatus;
    since: number;
    private from;
    private changedAt;
    private pose;
    private gaze;
    private velocity;
    private glance;
    private nextGlance;
    private blinkStart;
    private nextBlink;
    private shakeStart;
    /** Pointer offset from the body centre in drawing units, and whether it is over the mascot. */
    pointer: {
        u: number;
        v: number;
    };
    hovering: boolean;
    /** How much the gaze follows the pointer; eases toward hovering at 10/s so entering and leaving glide. */
    private hover;
    constructor(status: MascotStatus, drawing: Drawing);
    setStatus(status: MascotStatus): void;
    frame(dt: number, drawing: Drawing): Frame;
    /** Critically damped, stepped at 240 Hz so it moves the same at any frame rate. */
    private springGaze;
}
