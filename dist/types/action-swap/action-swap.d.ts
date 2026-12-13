import { type ButtonHTMLAttributes, type ReactNode } from "react";
import "../lib/pui-foundation.css";
export type ActionSwapTone = "neutral" | "accent" | "success" | "warning" | "quiet";
export interface ActionSwapState {
    id: string;
    label: string;
    icon?: ReactNode;
    tone?: ActionSwapTone;
    /** Shown while `onAction` runs on the way into this state, such as "Sending" before "Sent". Without it the pill folds into a round spinner. */
    pendingLabel?: string;
    /** Milliseconds to hold this state before moving on by itself, for brief confirmations such as "Sent". */
    holdFor?: number;
}
export interface ActionSwapProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange" | "onClick" | "value" | "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart"> {
    states: ActionSwapState[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string, state: ActionSwapState) => void;
    /** Runs on press before the control moves on. Return a promise to show the working phase; a rejection shows `failureLabel`, then returns to the current state. */
    onAction?: (next: ActionSwapState, current: ActionSwapState) => void | PromiseLike<unknown>;
    failureLabel?: string;
    size?: "sm" | "md" | "lg";
}
/** A compact action that morphs through a small set of related states: idle, working, done, and back.
 *  Width, padding, tone, icon, and letters move together on one spring, and every change can be interrupted mid-flight. */
export declare function ActionSwap({ states, value, defaultValue, onValueChange, onAction, failureLabel, size, className, disabled, style, ...props }: ActionSwapProps): import("react").JSX.Element | null;
export default ActionSwap;
