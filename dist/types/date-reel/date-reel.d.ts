import { type CSSProperties } from "react";
import { type DateReelLabels, type DateReelMode } from "./reels";
import "../lib/pui-foundation.css";
export type { DateReelLabels, DateReelMode };
export interface DateReelPreset {
    label: string;
    value: Date | ((today: Date) => Date);
}
export interface DateReelProps {
    mode?: DateReelMode;
    value?: Date;
    defaultValue?: Date;
    /** Called once when the reels come to rest on a new moment, not on every frame. */
    onChange?: (value: Date) => void;
    /** Start of today, for the Today entry and relative words. */
    today?: Date;
    minDate?: Date;
    maxDate?: Date;
    minuteStep?: 1 | 5 | 10 | 15 | 30;
    hourCycle?: 12 | 24;
    locale?: string;
    presets?: DateReelPreset[] | false;
    title?: string;
    /** Adds a primary button. Return a promise to show pending, success and failure in place. */
    onConfirm?: (value: Date) => void | Promise<void>;
    labels?: DateReelLabels;
    intro?: boolean;
    speed?: number;
    paused?: boolean;
    accent?: string;
    label?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A 3D reel date and time picker, like the wheels on a phone. Each column is a drum laid on a cylinder: flick it and it
 * glides and snaps into a glass lens; a summary reads the moment back in words as the reels turn.
 */
export declare function DateReel({ mode, value: valueProp, defaultValue, onChange, today: todayProp, minDate, maxDate, minuteStep, hourCycle, locale, presets, title, onConfirm, labels: labelsProp, intro, speed, paused, accent, label, className, style, }: DateReelProps): import("react").JSX.Element;
