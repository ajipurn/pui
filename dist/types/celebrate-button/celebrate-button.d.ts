import { type ButtonHTMLAttributes, type ReactNode } from "react";
import "../lib/pui-foundation.css";
export type CelebrateStatus = "idle" | "pending" | "success" | "error";
export interface CelebrateButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
    /** The resting label. */
    children: ReactNode;
    /** Runs on press. A promise shows the pending state; a rejection shows the error label without a burst. */
    onAction?: () => void | Promise<unknown>;
    /** Controlled status. Moving to success plays the burst. */
    status?: CelebrateStatus;
    /** Called on every status change, including the reset to idle. */
    onStatusChange?: (status: CelebrateStatus) => void;
    successLabel?: ReactNode;
    /** Label while the action runs. Defaults to the resting label. */
    pendingLabel?: ReactNode;
    errorLabel?: ReactNode;
    /** Milliseconds before returning to rest. 0 stays done. */
    resetAfter?: number;
    /** Shortest time in ms between two bursts. */
    cooldown?: number;
    /** Confetti colours. Defaults to the accent in three tones, a sunny yellow and a little ink. */
    colors?: string[];
    /** Pieces per burst. */
    particles?: number;
    className?: string;
}
export declare function CelebrateButton({ children, onAction, status: controlled, onStatusChange, successLabel, pendingLabel, errorLabel, resetAfter, cooldown, colors, particles, className, onClick, onPointerDown, ...rest }: CelebrateButtonProps): import("react").JSX.Element;
