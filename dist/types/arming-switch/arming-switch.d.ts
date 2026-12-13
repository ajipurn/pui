import { type CSSProperties } from "react";
import "../lib/pui-foundation.css";
export type ArmingSwitchStatus = "safe" | "open" | "armed" | "running" | "done" | "failed";
export interface ArmingSwitchProps {
    title?: string;
    description?: string;
    armLabel?: string;
    safeLabel?: string;
    holdLabel?: string;
    readyLabel?: string;
    statusLabels?: Partial<Record<ArmingSwitchStatus, string>>;
    hints?: Partial<Record<ArmingSwitchStatus, string>>;
    /** How long the lamp must be held, in ms, from 300 to 6000. */
    holdDuration?: number;
    /** Return nothing or true for success; false, a throw or a rejection fails. A promise shows running. */
    onConfirm?: () => void | boolean | Promise<void | boolean>;
    /** After a success, close the cover a moment later, which throws the switch back to safe. */
    autoSafe?: boolean;
    disabled?: boolean;
    haptics?: boolean;
    /** Any CSS color for the hold ring. */
    accent?: string;
    /** Any CSS color for the translucent cover and its tinted shadow. */
    coverColor?: string;
    onStatusChange?: (status: ArmingSwitchStatus) => void;
    onCoverChange?: (open: boolean) => void;
    onArmChange?: (armed: boolean) => void;
    label?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * An aircraft style guarded switch for a dangerous action: lift the cover, throw the bat toggle to
 * arm, then press and hold the lamp to run. The cover, the switch and the lamp are real buttons laid
 * over a decorative drawing.
 */
export declare function ArmingSwitch({ title, description, armLabel, safeLabel, holdLabel, readyLabel, statusLabels, hints, holdDuration, onConfirm, autoSafe, disabled, haptics, accent, coverColor, onStatusChange, onCoverChange, onArmChange, label, className, style, }: ArmingSwitchProps): import("react").JSX.Element;
